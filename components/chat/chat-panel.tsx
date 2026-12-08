"use client";

import { useState, type SubmitEvent } from "react";
import type { Dictionary } from "@/i18n/get-dictionary";
import styles from "./chat.module.css";
import { MessageContent } from "./message-content";
import { textMessage, type ChatMessage, type ChatStatus } from "./types";

type Props = {
  dict: Dictionary["chat"];
};

export function ChatPanel({ dict }: Props) {
  // TODO(ai): replace this local state with `useChat()` from `@ai-sdk/react`
  // (messages, status, sendMessage). Rendering below already uses its shape.
  const [messages, setMessages] = useState<ChatMessage[]>(() =>
    dict.demo.map((m, i) => textMessage(`demo-${i}`, m.role, m.text)),
  );
  const [status] = useState<ChatStatus>("ready");
  const [input, setInput] = useState("");

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || status !== "ready") return;
    setMessages((prev) => [...prev, textMessage(crypto.randomUUID(), "user", trimmed)]);
    // TODO(ai): send to the chat API here.
  };

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    sendMessage(input);
    setInput("");
  };

  const lastMessage = messages.at(-1);
  const busy = status === "submitted" || status === "streaming";

  return (
    <>
      <section className={styles.panel} aria-label={dict.inputLabel}>
        <header className={styles.panelHeader}>
          <span className={styles.status}>
            <span className={styles.statusDot} aria-hidden />
            {dict.status}
          </span>
        </header>

        <div className={styles.messages} role="log" aria-live="polite">
          {messages.map((message) => {
            const text = message.parts.map((p) => p.text).join("");
            if (message.role === "user") {
              return (
                <div key={message.id} className={styles.userRow}>
                  <p className={styles.userBubble}>{text}</p>
                </div>
              );
            }
            return (
              <div key={message.id} className={styles.assistantRow}>
                {/*<span className={styles.aiBadge} aria-hidden>
                  {dict.aiBadge}
                </span>*/}
                <p className={styles.assistantText}>
                  <MessageContent text={text} />
                  {message === lastMessage && <span className={styles.cursor} aria-hidden />}
                </p>
              </div>
            );
          })}
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <input
            className={styles.input}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={dict.placeholder}
            aria-label={dict.inputLabel}
            autoComplete="off"
          />
          <button className={styles.send} type="submit" disabled={busy || !input.trim()}>
            {dict.send}
          </button>
        </form>
      </section>

      <ul className={styles.suggestions}>
        {dict.suggestions.map((s) => (
          <li key={s.label}>
            <button
              type="button"
              className={styles.suggestion}
              onClick={() => sendMessage(s.question)}
              disabled={busy}
            >
              {s.label}
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
