import type { FaqItem } from "@/types/content";
import styles from "./FaqSection.module.css";

interface Props {
  items: FaqItem[];
}

export default function FaqSection({ items }: Props) {
  return (
    <div className={styles.list}>
      {items.map((item, i) => (
        <details key={i} className={styles.item}>
          <summary className={styles.question}>{item.question}</summary>
          <p className={styles.answer}>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
