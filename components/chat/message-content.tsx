import styles from "./chat.module.css";

/** Renders text, turning `backtick` spans into inline code chips. */
export function MessageContent({ text }: { text: string }) {
  return text.split(/(`[^`]+`)/g).map((chunk, i) =>
    chunk.startsWith("`") && chunk.endsWith("`") && chunk.length > 1 ? (
      <code key={i} className={styles.inlineCode}>
        {chunk.slice(1, -1)}
      </code>
    ) : (
      chunk
    ),
  );
}
