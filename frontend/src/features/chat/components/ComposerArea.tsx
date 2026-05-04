import { useState } from "react";
import { ComposerPrimitive } from "@assistant-ui/react";
import { PlusIcon, CornerDownLeftIcon, CheckIcon } from "lucide-react";

export const ComposerArea = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedModel, setSelectedModel] = useState("gpt-4o");

  const models = [
    { id: "gpt-4o", label: "GPT-4o" },
    { id: "gpt-4o-mini", label: "GPT-4o mini" },
    { id: "claude-3-5", label: "Claude 3.5 Sonnet" }
  ];

  return (
    <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-white via-white dark:from-[#0a0a0a] dark:via-[#0a0a0a] to-transparent pt-12 pb-6 px-4 flex flex-col items-center z-10 select-none transition-colors duration-300">
      <div className="max-w-3xl w-full">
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
          />

          {/* Right Toolbar Area */}
          <div className="flex items-center gap-2 flex-shrink-0">
            {/* Custom Dropdown Model Switcher */}
            <div className="relative select-none flex items-center">
              <button 
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="bg-transparent text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white text-sm font-semibold tracking-wide px-2 py-1 flex items-center gap-1 cursor-pointer outline-none select-none rounded hover:bg-black/5 dark:hover:bg-white/5 transition"
              >
                <span>{models.find(m => m.id === selectedModel)?.label || "GPT-4o"}</span>
                <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              {isOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
                  <div className="absolute right-0 bottom-full mb-2 w-48 bg-white dark:bg-[#181818] border border-gray-200/60 dark:border-white/10 rounded-xl shadow-xl z-50 overflow-hidden flex flex-col p-1 animate-fade-in duration-200">
                    {models.map(model => (
                      <button
                        key={model.id}
                        type="button"
                        onClick={() => {
                          setSelectedModel(model.id);
                          setIsOpen(false);
                        }}
                        className={`flex items-center justify-between w-full px-3 py-2 text-sm text-left rounded-lg transition select-none cursor-pointer ${
                          selectedModel === model.id 
                            ? "bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-300 font-bold" 
                            : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white"
                        }`}
                      >
                        <span>{model.label}</span>
                        {selectedModel === model.id && <CheckIcon className="w-4 h-4 text-purple-600 dark:text-purple-300" />}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Circular Send Button */}
            <ComposerPrimitive.Send className="bg-black dark:bg-white hover:bg-gray-800 dark:hover:bg-gray-200 text-white dark:text-black rounded-full w-9 h-9 flex items-center justify-center transition disabled:opacity-30 disabled:cursor-not-allowed select-none flex-shrink-0 cursor-pointer shadow-sm outline-none">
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
