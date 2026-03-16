import type { WorkflowStep } from "@/types/content";
import styles from "./WorkflowSteps.module.css";

interface Props {
  steps: WorkflowStep[];
}

export default function WorkflowSteps({ steps }: Props) {
  return (
    <ol className={styles.list}>
      {steps.map((s) => (
        <li key={s.step} className={styles.step}>
          <span className={styles.number}>{s.step}</span>
          <div>
            <p className={styles.action}>{s.action}</p>
            {s.recommended_tool && (
              <span className={styles.tool}>
                Recommended: {s.recommended_tool}
              </span>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
