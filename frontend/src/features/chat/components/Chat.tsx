import { useState, useEffect } from "react";
import { ThreadPrimitive } from "@assistant-ui/react";
import { Sidebar } from "./Sidebar";
import { BrainIcon } from "lucide-react";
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
            
            {/* Viewport for messages */}
            <ThreadPrimitive.Viewport className="flex-1 flex flex-col items-center overflow-y-auto pt-6 pb-40 px-4 h-0 min-h-0">
              
              {/* Empty State / Welcome Screen */}
              <ThreadPrimitive.Empty>
                <WelcomeScreen />
              </ThreadPrimitive.Empty>

              {/* Message List */}
              <MessageList />

              {/* Spinner while loading */}
              <ThreadPrimitive.If running>
                <div className="max-w-3xl w-full mx-auto flex justify-start items-center gap-3 py-4 px-1 select-none">
                  {/* Lumina Icon */}
                  <div className="w-7 h-7 rounded-full flex items-center justify-center bg-black dark:bg-white text-white dark:text-[#0a0a0a] border border-gray-200 dark:border-white/10 flex-shrink-0 select-none font-bold">
                    <BrainIcon className="w-3.5 h-3.5" />
                  </div>
                  {/* Bouncing dots typing indicator */}
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                  </div>
                </div>
              </ThreadPrimitive.If>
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
