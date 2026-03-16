import type { ToolCard } from "@/types/content";
import styles from "./ToolCardList.module.css";

interface Props {
  cards: ToolCard[];
}

const curveLabels: Record<string, string> = {
  low: "Easy",
  medium: "Moderate",
  high: "Steep",
};

export default function ToolCardList({ cards }: Props) {
  return (
    <div className={styles.list}>
      {cards.map((card) => (
        <article key={card.tool_name} className={styles.card} id={`tool-${card.tool_name.toLowerCase().replace(/\s+/g, "-")}`}>
          <div className={styles.cardHeader}>
            <h3 className={styles.name}>{card.tool_name}</h3>
            <span className={styles.meta}>
              {card.pricing} · {curveLabels[card.learning_curve]} learning curve
            </span>
          </div>

          <p className={styles.bestFor}>
            <strong>Best for:</strong> {card.best_for}
          </p>

          <div className={styles.prosConsGrid}>
            <div>
              <h4 className={styles.prosLabel}>Pros</h4>
              <ul className={styles.prosList}>
                {card.pros.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className={styles.consLabel}>Cons</h4>
              <ul className={styles.consList}>
                {card.cons.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>
          </div>

          <p className={styles.verdict}>
            <strong>Verdict:</strong> {card.your_verdict}
          </p>

          <div className={styles.cardFooter}>
            <span className={styles.platforms}>
              {card.platform.join(", ")}
            </span>
            {card.source_url && (
              <a
                href={card.source_url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                Visit site &rarr;
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
