const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://127.0.0.1:8000";

type ChatStreamPayload = {
  query: string;
  model: string;
};

type ChatStateChunk = {
  final_response?: string;
  response?: string;
  critique?: string;
  research_notes?: string;
  search_results?: string[];
  enhanced_query?: string;
};

type ChatStreamEvent =
  | { event: "chunk"; value?: ChatStateChunk }
  | { event: "done"; ok: boolean }
  | { event: "error"; message?: string };

function parseSseFrame(frame: string): ChatStreamEvent | null {
  const line = frame.split("\n").find((item) => item.startsWith("data: "));
  if (!line) return null;

  return JSON.parse(line.slice("data: ".length)) as ChatStreamEvent;
}

export type ChatStreamUpdate = {
  type: "intermediate" | "final";
  text: string;
};

export async function* streamChatResponse({ query, model }: ChatStreamPayload): AsyncGenerator<ChatStreamUpdate> {
  const response = await fetch(`${API_BASE_URL}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, model }),
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  if (!response.body) {
    throw new Error("No response body for streaming");
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let currentIntermediateText = "";
  let currentFinalText = "";

  while (true) {
    const { value, done } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });

    const frames = buffer.split("\n\n");
    buffer = frames.pop() || "";

    for (const frame of frames) {
      const payload = parseSseFrame(frame);
      if (!payload) continue;

      if (payload.event === "done") {
        return;
      }

      if (payload.event === "error") {
        throw new Error(payload.message || "Unknown server error");
      }

      const finalResponse = payload.value?.final_response;
      if (finalResponse) {
        if (finalResponse !== currentFinalText) {
          currentFinalText = finalResponse;
          yield { type: "final", text: currentFinalText };
        }
        continue;
      }

      // Try to get the most complete response available in the current chunk
      let nextText = "";
      if (payload.value?.critique) {
        nextText = "Critique: " + payload.value.critique;
      } else if (payload.value?.research_notes) {
        nextText = "Research Notes: " + payload.value.research_notes;
      } else if (payload.value?.search_results && payload.value.search_results.length > 0) {
        nextText = "Found " + payload.value.search_results.length + " search results...";
      } else if (payload.value?.enhanced_query) {
        nextText = "Enhanced Query: " + payload.value.enhanced_query;
      } else if (payload.value?.response) {
        nextText = payload.value.response;
      } else {
        nextText = "Analyzing query...";
      }

      if (nextText && nextText !== currentIntermediateText) {
        currentIntermediateText = nextText;
        yield { type: "intermediate", text: currentIntermediateText };
      }
    }
  }
}
