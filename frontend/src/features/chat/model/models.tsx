import { SparklesIcon } from "lucide-react";

export const CHAT_MODELS = [
  {
    id: "gpt-4o",
    name: "GPT-4o",
    description: "Most capable model",
    icon: <SparklesIcon className="text-purple-500" />,
  },
  {
    id: "gpt-4o-mini",
    name: "GPT-4o mini",
    description: "Fast and efficient",
    icon: <SparklesIcon className="text-blue-500" />,
  },
  {
    id: "gemini-1.5-flash",
    name: "Gemini 1.5 Flash",
    description: "Google's high-speed model",
    icon: <SparklesIcon className="text-yellow-500" />,
  },
  {
    id: "llama-3.3-70b-versatile",
    name: "Llama 3.3 70B",
    description: "Groq's powerful open model",
    icon: <SparklesIcon className="text-orange-500" />,
  },
  {
    id: "groq/compound",
    name: "Groq Compound",
    description: "Optimized Groq research model",
    icon: <SparklesIcon className="text-green-500" />,
  },
  {
    id: "deepseek-ai/deepseek-r1",
    name: "Deepseek R1",
    description: "Nvidia NIM Deepseek",
    icon: <SparklesIcon className="text-red-500" />,
  },
  {
    id: "meta/llama-3.3-70b-instruct",
    name: "Llama 3.3 70B",
    description: "Nvidia NIM Llama 3.3",
    icon: <SparklesIcon className="text-emerald-500" />,
  },
  {
    id: "mistralai/mixtral-8x22b-instruct-v0.1",
    name: "Mixtral 8x22B",
    description: "Nvidia NIM Mixtral",
    icon: <SparklesIcon className="text-blue-400" />,
  },
  {
    id: "google/gemma-2-27b-it",
    name: "Gemma 2 27B",
    description: "Nvidia NIM Gemma",
    icon: <SparklesIcon className="text-yellow-400" />,
  },
  {
    id: "nvidia/nemotron-4-340b-instruct",
    name: "Nemotron-4 340B",
    description: "Nvidia NIM Nemotron",
    icon: <SparklesIcon className="text-green-400" />,
  },
  {
    id: "microsoft/phi-3-medium-4k-instruct",
    name: "Phi-3 Medium",
    description: "Nvidia NIM Phi-3",
    icon: <SparklesIcon className="text-indigo-400" />,
  },
] as const;

export const DEFAULT_CHAT_MODEL = "groq/compound";
