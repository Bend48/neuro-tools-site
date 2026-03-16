import type { ComparisonRow } from "@/types/content";
import styles from "./ComparisonTable.module.css";

interface Props {
  rows: ComparisonRow[];
}

export default function ComparisonTable({ rows }: Props) {
  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Tool</th>
            <th>Best For</th>
            <th>Price</th>
            <th>Platforms</th>
            <th>Strength</th>
            <th>Weakness</th>
            <th>Pick?</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.tool}>
              <td className={styles.toolName}>
                {row.source_url ? (
                  <a href={row.source_url} target="_blank" rel="noopener noreferrer">
                    {row.tool}
                  </a>
                ) : (
                  row.tool
                )}
              </td>
              <td>{row.best_for}</td>
              <td className={styles.price}>{row.price}</td>
              <td className={styles.platforms}>
                {row.platforms.join(", ")}
              </td>
              <td>{row.strength}</td>
              <td>{row.weakness}</td>
              <td className={styles.pick}>
                {row.my_pick === "yes" && (
                  <span className={`${styles.badge} ${styles.badgeYes}`}>Yes</span>
                )}
                {row.my_pick === "conditional" && (
                  <span className={`${styles.badge} ${styles.badgeMaybe}`}>Maybe</span>
                )}
                {row.my_pick === "no" && (
                  <span className={`${styles.badge} ${styles.badgeNo}`}>No</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
