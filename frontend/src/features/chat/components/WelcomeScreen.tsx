import { BrainIcon } from "lucide-react";

export const WelcomeScreen = () => {
  return (
    <div className="flex grow flex-col items-center justify-center px-4 max-w-4xl mx-auto w-full pt-12 pb-16 select-none">
      <div className="w-16 h-16 bg-white flex items-center justify-center mb-8 rounded-2xl shadow-lg dark:shadow-xl border border-gray-200 dark:border-white/20 transform hover:scale-105 transition duration-200">
        <BrainIcon className="w-9 h-9 text-gray-900 dark:text-black" />
      </div>
      <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-center tracking-tight leading-tight select-none text-gray-900 dark:text-white">
        What are we <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-indigo-600 to-gray-800 dark:from-purple-400 dark:via-indigo-300 dark:to-gray-400">researching</span> today?
      </h1>
      <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base text-center max-w-xl select-none leading-relaxed">
        Deep dive into any topic. Lumina connects complex patterns to provide detailed, structured insights.
      </p>
    </div>
  );
};
