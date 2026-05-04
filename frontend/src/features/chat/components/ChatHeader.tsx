import { SunIcon, MoonIcon, PanelLeftIcon } from "lucide-react";

interface ChatHeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
}

export const ChatHeader = ({
  isDark,
  onToggleTheme,
  isSidebarOpen,
  onToggleSidebar
}: ChatHeaderProps) => {
  return (
    <div className="flex items-center justify-between px-4 sm:px-6 py-3 bg-white dark:bg-[#0a0a0a] select-none flex-shrink-0 z-10 transition-colors duration-300">
      <div className="flex items-center gap-2">
        {/* Toggle Sidebar Button (Only visible on mobile - on desktop toggle icon is inside sidebar) */}
        <button
          onClick={onToggleSidebar}
          className="lg:hidden p-2 mr-1 rounded-xl border border-gray-200 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/10 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition select-none flex items-center justify-center cursor-pointer"
          title={isSidebarOpen ? "Collapse Sidebar" : "Expand Sidebar"}
        >
          <PanelLeftIcon className="w-4 h-4" />
        </button>

      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        {/* Theme Toggle */}
        <button
          onClick={onToggleTheme}
          className="p-2 rounded-xl border border-gray-200 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/10 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition select-none flex items-center justify-center cursor-pointer"
          title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {isDark ? <SunIcon className="w-4 h-4" /> : <MoonIcon className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
};
