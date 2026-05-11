import { AssistantRuntimeRoot } from "@/app/providers/AssistantRuntimeProvider";
import { Chat } from "@/features/chat/components/Chat";
import "./App.css";


function App() {
  return (
    <AssistantRuntimeRoot>
      <Chat />
    </AssistantRuntimeRoot>
  );
}

export default App;
