import { ThreadPrimitive, MessagePrimitive } from "@assistant-ui/react";
import { MessageMarkdown } from "./MessageMarkdown";

export const MessageList = () => {
  return (
    <ThreadPrimitive.Messages>
      {({ message }) => (
        <div className="max-w-3xl w-full mx-auto py-5 flex flex-col gap-2 select-text border-b last:border-b-0 animate-fade-in duration-300" style={{ borderBottomColor: "var(--user-msg-border)" }}>
          {message.role === "user" ? (
            <div className="flex justify-end select-text">
              <div 
                className="px-5 py-3 rounded-2xl text-sm md:text-base max-w-[75%] whitespace-pre-wrap select-text shadow-sm border transition duration-200"
                style={{
                  backgroundColor: "var(--user-msg-bg)",
                  borderColor: "var(--user-msg-border)",
                  color: "var(--user-msg-text)"
                }}
              >
                <MessagePrimitive.Root>
                  <MessagePrimitive.Content>
                    {({ part }) => part.type === "text" ? part.text : null}
                  </MessagePrimitive.Content>
                </MessagePrimitive.Root>
              </div>
            </div>
          ) : (
            <div className="flex justify-start select-text text-sm md:text-base leading-relaxed max-w-full">
              <MessagePrimitive.Root>
                <MessagePrimitive.Content>
                  {({ part }) => part.type === "text" ? (
                    <MessageMarkdown text={part.text} />
                  ) : null}
                </MessagePrimitive.Content>
              </MessagePrimitive.Root>
            </div>
          )}
        </div>
      )}
    </ThreadPrimitive.Messages>
  );
};
