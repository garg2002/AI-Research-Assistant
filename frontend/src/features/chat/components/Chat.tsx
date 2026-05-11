import { useState, useEffect } from "react";
import { ThreadPrimitive, SelectionToolbarPrimitive, useThread } from "@assistant-ui/react";
import { Sidebar } from "./Sidebar";
import { ChatHeader } from "./ChatHeader";
import { WelcomeScreen } from "./WelcomeScreen";
import { MessageList } from "./MessageList";
import { ComposerArea } from "./ComposerArea";

export const Chat = () => {
  const [isDark, setIsDark] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);
  useThread((s) => s.messages);

  return (
    <div className="w-full h-full">
      <div className="flex h-screen w-full bg-white dark:bg-[#0a0a0a] text-gray-800 dark:text-[#ECECEC] font-sans overflow-hidden transition-colors duration-300">

        {/* Sidebar */}
        <Sidebar isOpen={isSidebarOpen} onToggle={() => setIsSidebarOpen(!isSidebarOpen)} />

        {/* Main Content Area */}
        <div className="flex flex-col flex-1 h-screen bg-white dark:bg-[#0a0a0a] relative overflow-hidden transition-colors duration-300">

          {/* Top bar */}
          <ChatHeader
            isDark={isDark}
            onToggleTheme={() => setIsDark(!isDark)}
            isSidebarOpen={isSidebarOpen}
            onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          />

          {/* ThreadPrimitive.Root */}
          <ThreadPrimitive.Root className="flex flex-col flex-1 min-h-0 w-full relative overflow-hidden">
            <SelectionToolbarPrimitive.Root className="bg-[#1a1a1a] text-white rounded-lg shadow-lg border border-white/10 px-2 py-1 flex items-center gap-2 animate-in fade-in zoom-in duration-200">
              <SelectionToolbarPrimitive.Quote className="flex items-center gap-1.5 text-xs font-medium hover:bg-white/10 rounded px-2 py-1 transition cursor-pointer">
                Quote
              </SelectionToolbarPrimitive.Quote>
            </SelectionToolbarPrimitive.Root>

            {/* Viewport for messages */}
            <ThreadPrimitive.Viewport className="flex-1 flex flex-col items-center overflow-y-auto pt-6 pb-40 px-4 h-0 min-h-0">

              {/* Empty State / Welcome Screen */}
              <ThreadPrimitive.Empty>
                <WelcomeScreen />
              </ThreadPrimitive.Empty>

              {/* Message List */}
              <MessageList />
            </ThreadPrimitive.Viewport>

            {/* Sticky Composer Area */}
            <ComposerArea />

          </ThreadPrimitive.Root>
        </div>

      </div>
    </div>
  );
};

export default Chat;
