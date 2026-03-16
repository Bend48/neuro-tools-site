import Link from "next/link";
import { getAllGuides } from "@/lib/content";
import styles from "./page.module.css";

const PAGE_TYPE_LABELS: Record<string, string> = {
  comparison: "Comparison",
  roundup: "Roundup",
  workflow: "Workflow",
  guide: "Guide",
  faq: "FAQ",
};

export default function HomePage() {
  const guides = getAllGuides();

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroBadge}>
          <span className={styles.heroBadgeIcon}>&#9679;</span>
          By a neuroscience researcher
        </div>
        <h1 className={styles.heroTitle}>
          Tools &amp; Workflows for Neuro&shy;science &amp; Psychology Students
        </h1>
        <p className={styles.heroSub}>
          Practical, tested guides to help you choose the right software,
          build better workflows, and spend more time on actual research.
        </p>
      </section>

      {/* Guide listing */}
      <section className={styles.guides}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Latest Guides</h2>
          <span className={styles.sectionCount}>
            {guides.length} {guides.length === 1 ? "guide" : "guides"}
          </span>
        </div>

        {guides.length === 0 && (
          <p className={styles.empty}>
            No guides published yet. Add JSON files to <code>/content</code> to
            get started.
          </p>
        )}

        <div className={styles.grid}>
          {guides.map((g) => (
            <Link
              key={g.slug}
              href={`/guides/${g.slug}`}
              className={styles.card}
            >
              <div className={styles.cardTop}>
                <span className={styles.badge}>
                  {PAGE_TYPE_LABELS[g.page_type] || g.page_type}
                </span>
                <span className={styles.cardDate}>
                  {new Date(g.last_updated + "T00:00:00").toLocaleDateString("en-US", {
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </div>
              <h3 className={styles.cardTitle}>{g.title}</h3>
              <p className={styles.cardDesc}>{g.meta_description}</p>
              <span className={styles.cardMeta}>
                For {g.audience.toLowerCase()}
              </span>
              <span className={styles.cardArrow}>&rarr;</span>
            </Link>
          ))}
        </div>
      </section>

      {/* About section */}
      <section className={styles.about}>
        <h2 className={styles.aboutTitle}>What is Neuro Tools?</h2>
        <div className={styles.aboutGrid}>
          <div className={styles.aboutCard}>
            <div className={styles.aboutIcon}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
              </svg>
            </div>
            <h3 className={styles.aboutCardTitle}>Tested in my own work</h3>
            <p>
              I&apos;m a neuroscience researcher with hands-on experience in fMRI,
              olfactometry, and data analysis. Every tool here is one I&apos;ve
              used in real projects — not a sponsored placement.
            </p>
          </div>
          <div className={styles.aboutCard}>
            <div className={styles.aboutIcon}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <line x1="3" y1="9" x2="21" y2="9" />
                <line x1="9" y1="21" x2="9" y2="9" />
              </svg>
            </div>
            <h3 className={styles.aboutCardTitle}>Structured &amp; methodical</h3>
            <p>
              Every guide follows a consistent format: quick-answer summary,
              detailed comparison table, in-depth analysis, and a step-by-step
              workflow so you can get started fast.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
