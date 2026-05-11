import { 
  PlusIcon, 
  SearchIcon, 
  MessageSquareIcon, 
  BookIcon, 
  SettingsIcon, 
  BrainIcon,
  PanelLeftIcon
} from "lucide-react";
import { ThreadListPrimitive } from "@assistant-ui/react";


interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

export const Sidebar = ({ isOpen, onToggle }: SidebarProps) => {
  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/30 dark:bg-black/60 z-40 lg:hidden backdrop-blur-sm"
          onClick={onToggle}
        />
      )}

      {/* Sidebar Drawer */}
      <div className={`
        fixed lg:relative inset-y-0 left-0 z-50 h-full
        bg-[#f9f9f9] dark:bg-[#121212] flex flex-col border-r border-[#e5e5e5] dark:border-[#1a1a1a] select-none justify-between flex-shrink-0 transition-[width] duration-300 ease-in-out p-3 overflow-hidden
        ${isOpen ? "w-64 translate-x-0 opacity-100" : "hidden lg:flex w-16 items-center translate-x-0 opacity-100"}
      `}>
        <div className={`flex flex-col gap-4 w-full overflow-hidden ${isOpen ? "" : "items-center"}`}>
          
          {/* Header Area */}
          <div className={`flex items-center justify-between select-none px-1 w-full ${isOpen ? "" : "flex-col gap-4"}`}>
            {isOpen ? (
              <div className="flex items-center gap-2 whitespace-nowrap overflow-hidden flex-shrink-0">
                <div className="w-8 h-8 bg-black/5 dark:bg-white/5 flex items-center justify-center rounded-lg border border-black/10 dark:border-white/10 shadow-sm flex-shrink-0">
                  <BrainIcon className="w-4 h-4 text-gray-900 dark:text-white" />
                </div>
                <span className="text-lg font-bold text-gray-900 dark:text-white tracking-wide whitespace-nowrap overflow-hidden">Lumina</span>
              </div>
            ) : (
              <div 
                onClick={onToggle}
                className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer transition select-none mt-1 group outline-none focus:outline-none ring-0 focus:ring-0 flex-shrink-0"
                title="Expand Sidebar"
              >
                <BrainIcon className="w-[18px] h-[18px] text-gray-900 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition" />
              </div>
            )}

            {/* Collapse button INSIDE sidebar - ONLY visible when open */}
            {isOpen && (
              <button 
                onClick={onToggle}
                className="p-1.5 rounded-lg text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 transition flex items-center justify-center select-none outline-none focus:outline-none ring-0 focus:ring-0 flex-shrink-0"
                title="Collapse Sidebar"
              >
                <PanelLeftIcon className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* New Research Button */}
          {isOpen ? (
            <button className="flex items-center gap-3 w-full bg-transparent hover:bg-black/5 dark:hover:bg-white/5 text-gray-800 dark:text-white rounded-xl py-2.5 px-4 transition-all duration-200 font-medium text-sm outline-none focus:outline-none ring-0 focus:ring-0 border border-transparent select-none whitespace-nowrap overflow-hidden flex-shrink-0">
              <PlusIcon className="w-4 h-4 text-gray-600 dark:text-gray-300 flex-shrink-0" />
              <span className="whitespace-nowrap overflow-hidden">New Research</span>
            </button>
          ) : (
            <button 
              onClick={onToggle}
              className="flex items-center justify-center w-10 h-10 hover:bg-black/5 dark:hover:bg-white/5 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white rounded-xl transition cursor-pointer select-none group outline-none focus:outline-none ring-0 focus:ring-0 flex-shrink-0"
              title="New Research"
            >
              <PlusIcon className="w-[18px] h-[18px] group-hover:scale-105 transition duration-150" />
            </button>
          )}

          {/* Search */}
          {isOpen ? (
            <div className="relative w-full flex-shrink-0">
              <SearchIcon className="w-4 h-4 text-gray-400 dark:text-gray-500 absolute left-3 top-3 flex-shrink-0" />
              <input
                type="text"
                placeholder="Search threads..."
                className="bg-transparent hover:bg-black/5 dark:hover:bg-white/5 border border-transparent w-full rounded-xl py-2 pl-10 pr-4 text-sm outline-none focus:outline-none ring-0 focus:ring-0 text-gray-800 dark:text-white transition placeholder:text-gray-500 select-none whitespace-nowrap overflow-hidden flex-shrink-0"
              />
            </div>
          ) : (
            <button 
              onClick={onToggle}
              className="flex items-center justify-center w-10 h-10 hover:bg-black/5 dark:hover:bg-white/5 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white rounded-xl transition cursor-pointer select-none group outline-none focus:outline-none ring-0 focus:ring-0 flex-shrink-0"
              title="Search threads"
            >
              <SearchIcon className="w-[18px] h-[18px] group-hover:scale-105 transition duration-150" />
            </button>
          )}

          {/* Recent History / Thread List */}
          <div className={`flex flex-col mt-1 w-full overflow-hidden flex-shrink-0 ${isOpen ? "" : "items-center"}`}>
            {isOpen && <div className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-wider px-2 mb-1 select-none whitespace-nowrap overflow-hidden flex-shrink-0">Recent History</div>}
            
            <div className="flex flex-col gap-1 mt-1 p-1 select-none flex-shrink-0 overflow-y-auto max-h-[40vh]">
              <ThreadListPrimitive.Root className="flex flex-col gap-1">
                <ThreadListPrimitive.Items>
                  {({ threadListItem }) => (
                    <div 
                      key={threadListItem.id} 
                      className="flex items-center gap-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/5 rounded-lg px-3 py-2 cursor-pointer transition select-none w-full outline-none group"
                    >
                      <MessageSquareIcon className="w-4 h-4 text-gray-500 dark:text-gray-400 flex-shrink-0" />
                      {isOpen && (
                        <div className="flex flex-1 items-center justify-between min-w-0">
                          <span className="truncate whitespace-nowrap overflow-hidden">
                            {threadListItem.title || "New Research"}
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </ThreadListPrimitive.Items>
              </ThreadListPrimitive.Root>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className={`flex flex-col gap-3 w-full overflow-hidden flex-shrink-0 ${isOpen ? "" : "items-center"}`}>
          <div className={`flex flex-col gap-1 w-full overflow-hidden flex-shrink-0 ${isOpen ? "" : "items-center"}`}>
            {isOpen ? (
              <>
                <button className="flex items-center gap-3 px-3 py-2 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white rounded-lg transition hover:bg-black/5 dark:hover:bg-white/5 w-full outline-none focus:outline-none ring-0 focus:ring-0 whitespace-nowrap overflow-hidden flex-shrink-0">
                  <BookIcon className="w-4 h-4 flex-shrink-0" />
                  <span className="whitespace-nowrap overflow-hidden">Resources</span>
                </button>
                <button className="flex items-center gap-3 px-3 py-2 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white rounded-lg transition hover:bg-black/5 dark:hover:bg-white/5 w-full outline-none focus:outline-none ring-0 focus:ring-0 whitespace-nowrap overflow-hidden flex-shrink-0">
                  <SettingsIcon className="w-4 h-4 flex-shrink-0" />
                  <span className="whitespace-nowrap overflow-hidden">Settings</span>
                </button>
              </>
            ) : (
              <button 
                onClick={onToggle}
                className="flex items-center justify-center w-10 h-10 hover:bg-black/5 dark:hover:bg-white/5 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white rounded-xl transition cursor-pointer select-none group outline-none focus:outline-none ring-0 focus:ring-0 flex-shrink-0"
                title="Settings"
              >
                <SettingsIcon className="w-[18px] h-[18px] group-hover:scale-105 transition duration-150" />
              </button>
            )}
          </div>

          {/* User Profile */}
          {isOpen ? (
            <div className="flex items-center gap-3 bg-white dark:bg-white/5 rounded-xl px-3 py-2 border border-gray-200 dark:border-white/10 select-none whitespace-nowrap overflow-hidden flex-shrink-0">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 flex items-center justify-center text-white text-xs font-bold border border-white/20 select-none flex-shrink-0">
                U
              </div>
              <div className="flex flex-col min-w-0 whitespace-nowrap overflow-hidden">
                <span className="text-sm font-semibold text-gray-800 dark:text-white truncate leading-none mb-1 whitespace-nowrap overflow-hidden">Researcher</span>
                <span className="text-[10px] text-gray-400 dark:text-gray-500 truncate leading-none font-medium whitespace-nowrap overflow-hidden">Free Plan</span>
              </div>
            </div>
          ) : (
            <div 
              onClick={onToggle}
              className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 flex items-center justify-center text-white text-xs font-bold border border-white/20 select-none flex-shrink-0 cursor-pointer self-center hover:scale-105 transition outline-none focus:outline-none ring-0 focus:ring-0 mt-1 flex-shrink-0" 
              title="Researcher (Free Plan)"
            >
              U
            </div>
          )}
        </div>
      </div>
    </>
  );
};
