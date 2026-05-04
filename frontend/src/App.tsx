import { Chat } from './components/Chat'
import { AssistantRuntimeProvider, useLocalRuntime } from "@assistant-ui/react"
import './App.css'

const MyModelAdapter = {
  async run(options: any) {
    const userMessages = options.messages.filter((m: any) => m.role === "user");
    const lastUserMessage = userMessages[userMessages.length - 1];
    let query = "";
    if (lastUserMessage && typeof lastUserMessage.content === "string") {
      query = lastUserMessage.content;
    } else if (lastUserMessage && Array.isArray(lastUserMessage.content)) {
      const textPart = lastUserMessage.content.find((c: any) => c.type === "text");
      if (textPart && "text" in textPart) {
        query = textPart.text;
      }
    }

    try {
      const res = await fetch("http://127.0.0.1:8000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);

      return {
        content: [{ type: "text" as const, text: data.response || "No response generated." }]
      };
    } catch (err: any) {
      console.error(err);
      return {
        content: [{ type: "text" as const, text: `Error connecting to AI: ${err.message}` }]
      };
    }
  }
};

function App() {
  const runtime = useLocalRuntime(MyModelAdapter);

  return (
    <AssistantRuntimeProvider runtime={runtime}>
      <Chat />
    </AssistantRuntimeProvider>
  )
}

export default App
