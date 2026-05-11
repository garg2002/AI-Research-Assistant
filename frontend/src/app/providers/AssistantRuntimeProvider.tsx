import {
  AssistantRuntimeProvider,
  useLocalRuntime,
  type ChatModelAdapter,
  type ChatModelRunOptions,
} from "@assistant-ui/react";
import type { ReactNode } from "react";

import { streamChatResponse } from "@/features/chat/api/chatStream";
import { getLastUserMessageText } from "@/features/chat/api/messageContent";

type AssistantRuntimeRootProps = {
  children: ReactNode;
};

const chatModelAdapter: ChatModelAdapter = {
  async *run(options: ChatModelRunOptions) {
    const query = getLastUserMessageText(options.messages);
    const model = options.context.config?.modelName || "gpt-4o-mini";
    
    if (query === "__static_test__") {
      yield {
        content: [{ type: "text" as const, text: "Static test response." }],
      };
      return;
    }

    let hasYielded = false;
    let lastIntermediateText = "Initializing...";

    for await (const update of streamChatResponse({ query, model })) {
      hasYielded = true;

      if (update.type === "intermediate") {
        lastIntermediateText = update.text;
        yield {
          content: [
            {
              type: "tool-call" as const,
              toolName: "AI_Researcher",
              toolCallId: "call_researcher",
              args: { status: update.text },
              argsText: JSON.stringify({ status: update.text }),
            },
          ],
        };
      } else if (update.type === "final") {
        yield {
          content: [
            {
              type: "tool-call" as const,
              toolName: "AI_Researcher",
              toolCallId: "call_researcher",
              args: { status: lastIntermediateText },
              argsText: JSON.stringify({ status: lastIntermediateText }),
              result: "Research complete.",
            },
            {
              type: "text" as const,
              text: update.text,
            },
          ],
        };
      }
    }

    if (!hasYielded) {
      yield {
        content: [{ type: "text" as const, text: "No response generated." }],
      };
    }
  },
};

export function AssistantRuntimeRoot({ children }: AssistantRuntimeRootProps) {
  const runtime = useLocalRuntime(chatModelAdapter);

  return (
    <AssistantRuntimeProvider runtime={runtime}>
      {children}
    </AssistantRuntimeProvider>
  );
}
