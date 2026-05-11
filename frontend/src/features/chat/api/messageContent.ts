import type { ChatModelRunOptions } from "@assistant-ui/react";

export function getLastUserMessageText(messages: ChatModelRunOptions["messages"]) {
  const userMessages = messages.filter((message) => message.role === "user");
  const lastUserMessage = userMessages.at(-1);

  if (!lastUserMessage) return "";

  return lastUserMessage.content.find((part) => part.type === "text")?.text ?? "";
}
