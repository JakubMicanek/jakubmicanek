/**
 * Mirrors the shape of the AI SDK `UIMessage` (id, role, parts) so the
 * local state in ChatPanel can later be swapped for `useChat()` from
 * `@ai-sdk/react` without touching the rendering components.
 */
export type ChatRole = "user" | "assistant";

export type ChatTextPart = { type: "text"; text: string };

export type ChatMessage = {
  id: string;
  role: ChatRole;
  parts: ChatTextPart[];
};

/** Same values as `useChat().status`. */
export type ChatStatus = "ready" | "submitted" | "streaming" | "error";

export const textMessage = (id: string, role: ChatRole, text: string): ChatMessage => ({
  id,
  role,
  parts: [{ type: "text", text }],
});
