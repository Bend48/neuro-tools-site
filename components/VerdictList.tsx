import type { UseCaseVerdict } from "@/types/content";
import styles from "./VerdictList.module.css";

interface Props {
  verdicts: UseCaseVerdict[];
}

export default function VerdictList({ verdicts }: Props) {
  if (!verdicts || verdicts.length === 0) return null;

  return (
    <div className={styles.list}>
      {verdicts.map((v, i) => (
        <div key={i} className={styles.item}>
          <p className={styles.useCase}>{v.use_case}</p>
          <p className={styles.rec}>
            <strong>{v.recommended_tool}</strong> — {v.reason}
          </p>
        </div>
      ))}
    </div>
  );
}
