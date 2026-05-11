import { useState } from "react";
import { ComposerPrimitive, useAuiState } from "@assistant-ui/react";
import { PlusIcon, CornerDownLeftIcon } from "lucide-react";
import { ModelSelector } from "@/components/assistant-ui/model-selector";
import { CHAT_MODELS, DEFAULT_CHAT_MODEL } from "@/features/chat/model/models";

export const ComposerArea = () => {
  const [selectedModel, setSelectedModel] = useState(DEFAULT_CHAT_MODEL);
  const isRunning = useAuiState((state) => state.thread.isRunning);

  return (
    <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-white via-white dark:from-[#0a0a0a] dark:via-[#0a0a0a] to-transparent pt-12 pb-6 px-4 flex flex-col items-center z-10 select-none transition-colors duration-300">
      <div className="max-w-3xl w-full flex flex-col gap-3">
        
        <ComposerPrimitive.Root className="flex items-center gap-3 bg-[#f4f4f4] dark:bg-[#1f1f1f] border border-gray-100 dark:border-white/5 rounded-full p-2 shadow-sm focus-within:ring-1 focus-within:ring-purple-500/20 dark:focus-within:ring-purple-500/40 focus-within:bg-white dark:focus-within:bg-[#141414] focus-within:border-gray-300 dark:focus-within:border-white/20 transition-all duration-300">
          
          {/* Plus / Action Button */}
          <button type="button" className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 rounded-full transition flex-shrink-0 outline-none select-none cursor-pointer">
            <PlusIcon className="w-4 h-4" />
          </button>

          {/* Input Area */}
          <ComposerPrimitive.Input
            placeholder="Ask anything"
            className="bg-transparent text-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 outline-none flex-1 resize-none h-6 py-0 text-sm md:text-base leading-relaxed overflow-hidden select-none"
            rows={1}
            disabled={isRunning}
          />

          {/* Right Toolbar Area */}
          <div className="flex items-center gap-2 flex-shrink-0 pr-1">
            {/* Model Selector Integrated */}
            <ModelSelector 
              models={CHAT_MODELS} 
              value={selectedModel} 
              onValueChange={setSelectedModel}
              disabled={isRunning}
              variant="ghost"
              size="sm"
              className="h-8 rounded-full text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/5 transition-colors border-none shadow-none focus:ring-0 px-2"
            />

            {/* Circular Send Button */}
            <ComposerPrimitive.Send
              disabled={isRunning}
              className="bg-black dark:bg-white hover:bg-gray-800 dark:hover:bg-gray-200 text-white dark:text-black rounded-full w-9 h-9 flex items-center justify-center transition disabled:opacity-30 disabled:cursor-not-allowed select-none flex-shrink-0 cursor-pointer shadow-sm outline-none"
            >
              <CornerDownLeftIcon className="w-4 h-4" />
            </ComposerPrimitive.Send>
          </div>
        </ComposerPrimitive.Root>

        {/* Powered by text */}
        <div className="text-center text-[10px] text-gray-500 dark:text-gray-600 uppercase tracking-widest mt-3 select-none font-bold">
          Powered by Lumina AI Engine
        </div>
      </div>
    </div>
  );
};
