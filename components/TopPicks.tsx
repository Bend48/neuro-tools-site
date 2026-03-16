import type { TopPicks as TopPicksType } from "@/types/content";
import styles from "./TopPicks.module.css";

interface Props {
  picks: TopPicksType;
}

const labels: Record<string, string> = {
  overall: "Best Overall",
  budget: "Best Budget",
  power_user: "Best for Power Users",
};

export default function TopPicks({ picks }: Props) {
  return (
    <div className={styles.grid}>
      {(["overall", "budget", "power_user"] as const).map((key) => (
        <div key={key} className={styles.card}>
          <span className={styles.label}>{labels[key]}</span>
          <strong className={styles.tool}>{picks[key].tool_name}</strong>
          <p className={styles.reason}>{picks[key].reason}</p>
        </div>
      ))}
    </div>
  );
}
