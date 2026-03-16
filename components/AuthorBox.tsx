import type { AuthorBox as AuthorBoxType } from "@/types/content";
import styles from "./AuthorBox.module.css";

interface Props {
  author?: AuthorBoxType;
  authorNote?: string;
  lastUpdated: string;
}

export default function AuthorBox({ author, authorNote, lastUpdated }: Props) {
  return (
    <aside className={styles.box}>
      {author?.name && (
        <div className={styles.authorInfo}>
          <strong className={styles.name}>{author.name}</strong>
          {author.role && (
            <span className={styles.role}>{author.role}</span>
          )}
          {author.credentials && (
            <span className={styles.credentials}>{author.credentials}</span>
          )}
        </div>
      )}
      {authorNote && <p className={styles.note}>{authorNote}</p>}
      <time className={styles.updated} dateTime={lastUpdated}>
        Last updated: {new Date(lastUpdated + "T00:00:00").toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
      </time>
    </aside>
  );
}
