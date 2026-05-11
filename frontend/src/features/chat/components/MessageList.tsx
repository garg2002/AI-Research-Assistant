import {
  ThreadPrimitive,
  MessagePrimitive,
  ActionBarPrimitive,
  BranchPickerPrimitive
} from "@assistant-ui/react";
import { MarkdownText } from "@/components/assistant-ui/markdown-text";
import { ToolFallback } from "@/components/assistant-ui/tool-fallback";
import { ToolGroup } from "@/components/assistant-ui/tool-group";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CopyIcon,
  EditIcon,
  BrainIcon,
  Loader,
} from "lucide-react";
import { TooltipIconButton } from "@/components/assistant-ui/tooltip-icon-button";

const ThinkingIndicator = () => (
  <div className="flex items-center gap-3 animate-in fade-in slide-in-from-bottom-2 duration-500">
    <div className="w-8 h-8 rounded-full bg-white dark:bg-[#2f2f2f] border border-gray-200 dark:border-white/10 flex items-center justify-center shadow-sm">
      <BrainIcon className="w-4 h-4 text-black dark:text-white" />
    </div>
    <div className="flex gap-1.5 items-center bg-[#f4f4f4] dark:bg-[#1f1f1f] px-3 py-2 rounded-2xl border border-gray-100 dark:border-white/5">
      <div className="w-2 h-2 rounded-full bg-[var(--thinking-dot-bg)] animate-bounce [animation-delay:-0.3s]" />
      <div className="w-2 h-2 rounded-full bg-[var(--thinking-dot-bg)] animate-bounce [animation-delay:-0.15s]" />
      <div className="w-2 h-2 rounded-full bg-[var(--thinking-dot-bg)] animate-bounce" />
    </div>
  </div>
);

export const MessageList = () => {
  return (
    <ThreadPrimitive.Messages>
      {({ message }) => (
        <MessagePrimitive.Root
          className="max-w-3xl w-full mx-auto py-6 flex flex-col gap-3 select-text animate-fade-in duration-300 group"
        >
          {message.role === "user" ? (
            <div className="flex flex-col items-end gap-1 select-text">
              <div
                className="px-5 py-3 rounded-2xl text-sm md:text-base max-w-[85%] whitespace-pre-wrap select-text shadow-sm border transition duration-200"
                style={{
                  backgroundColor: "var(--user-msg-bg)",
                  borderColor: "var(--user-msg-border)",
                  color: "var(--user-msg-text)"
                }}
              >
                <MessagePrimitive.Content />
              </div>

              {/* User Action Bar & Branch Picker */}
              <div className="flex items-center gap-3 px-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <BranchPickerPrimitive.Root className="flex items-center gap-1.5 text-[10px] text-muted-foreground bg-muted/30 rounded-full px-2 py-0.5">
                  <BranchPickerPrimitive.Previous className="hover:text-foreground transition cursor-pointer">
                    <ChevronLeftIcon className="w-3 h-3" />
                  </BranchPickerPrimitive.Previous>
                  <BranchPickerPrimitive.Number />
                  <BranchPickerPrimitive.Next className="hover:text-foreground transition cursor-pointer">
                    <ChevronRightIcon className="w-3 h-3" />
                  </BranchPickerPrimitive.Next>
                </BranchPickerPrimitive.Root>

                <ActionBarPrimitive.Root className="flex items-center gap-1">
                  <ActionBarPrimitive.Copy asChild>
                    <TooltipIconButton tooltip="Copy">
                      <CopyIcon className="w-3 h-3" />
                    </TooltipIconButton>
                  </ActionBarPrimitive.Copy>
                  <ActionBarPrimitive.Edit asChild>
                    <TooltipIconButton tooltip="Edit">
                      <EditIcon className="w-3 h-3" />
                    </TooltipIconButton>
                  </ActionBarPrimitive.Edit>
                </ActionBarPrimitive.Root>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-3 select-text text-sm md:text-base leading-relaxed max-w-full">

              {/* Assistant Content or Thinking */}
              {message.status?.type === "running" && !message.content.length ? (
                <ThinkingIndicator />
              ) : (
                <div className="flex items-start gap-4">
                  {/* Assistant Avatar */}
                  <div className="w-8 h-8 rounded-full bg-white dark:bg-[#2f2f2f] border border-gray-200 dark:border-white/10 flex-shrink-0 flex items-center justify-center shadow-sm mt-0.5">
                    <BrainIcon className="w-4 h-4 text-black dark:text-white" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <MessagePrimitive.Content
                      components={{
                        Text: MarkdownText,
                        tools: { Fallback: ToolFallback },
                        ToolGroup: ToolGroup,
                      }}
                    />
                  </div>
                </div>
              )}

              {/* Assistant Action Bar - Only show copy when fully complete */}
              {message.status?.type === "complete" && (
                <div className="flex items-center gap-3 mt-1 px-1 pl-12 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ActionBarPrimitive.Root className="flex items-center gap-1">
                    <ActionBarPrimitive.Copy asChild>
                      <TooltipIconButton tooltip="Copy">
                        <CopyIcon className="w-3.5 h-3.5" />
                      </TooltipIconButton>
                    </ActionBarPrimitive.Copy>
                  </ActionBarPrimitive.Root>
                </div>
              )}

              {/* Error Message */}
              {message.status?.type === "incomplete" && (
                <div className="mt-2 ml-12 p-3 rounded-xl border border-destructive/20 bg-destructive/5 text-destructive text-xs flex flex-col gap-2">
                  <p className="font-semibold">Something went wrong</p>
                  <ActionBarPrimitive.Root>
                    <ActionBarPrimitive.Reload className="flex items-center gap-1.5 hover:underline transition cursor-pointer">
                      <Loader className="w-3 h-3" />
                      Retry
                    </ActionBarPrimitive.Reload>
                  </ActionBarPrimitive.Root>
                </div>
              )}
            </div>
          )}
        </MessagePrimitive.Root>
      )}
    </ThreadPrimitive.Messages>
  );
};
