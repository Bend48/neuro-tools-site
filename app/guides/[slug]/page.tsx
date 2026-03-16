import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getGuide, getAllGuideSlugs } from "@/lib/content";
import { guideJsonLd } from "@/lib/structured-data";
import TopPicks from "@/components/TopPicks";
import ComparisonTable from "@/components/ComparisonTable";
import ToolCardList from "@/components/ToolCardList";
import VerdictList from "@/components/VerdictList";
import WorkflowSteps from "@/components/WorkflowSteps";
import FaqSection from "@/components/FaqSection";
import AuthorBox from "@/components/AuthorBox";
import styles from "./page.module.css";

interface PageProps {
  params: Promise<{ slug: string }>;
}

/* ── Static generation ──────────────────────────── */

export async function generateStaticParams() {
  return getAllGuideSlugs().map((slug) => ({ slug }));
}

/* ── Dynamic metadata ───────────────────────────── */

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};

  return {
    title: guide.meta_title,
    description: guide.meta_description,
    openGraph: {
      title: guide.meta_title,
      description: guide.meta_description,
      type: "article",
    },
  };
}

/* ── Page component ─────────────────────────────── */

export default async function GuidePage({ params }: PageProps) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const jsonLdSchemas = guideJsonLd(guide);

  return (
    <article className={styles.article}>
      {/* JSON-LD structured data */}
      {jsonLdSchemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <div className={styles.container}>
        {/* Header */}
        <header className={styles.header}>
          <div className={styles.headerMeta}>
            <span className={styles.badge}>
              {guide.page_type}
            </span>
            <span className={styles.audience}>For {guide.audience.toLowerCase()}</span>
          </div>
          <h1 className={styles.title}>{guide.title}</h1>
          <time className={styles.updated} dateTime={guide.last_updated}>
            Updated {new Date(guide.last_updated + "T00:00:00").toLocaleDateString("en-US", {
              month: "long",
              year: "numeric",
            })}
          </time>
        </header>

        {/* Quick answer */}
        <section className={styles.intro}>
          <div className={styles.introLabel}>Quick Answer</div>
          <p>{guide.intro_summary}</p>
        </section>

        {/* Affiliate disclosure */}
        {guide.affiliate_disclosure && (
          <p className={styles.disclosure}>{guide.affiliate_disclosure}</p>
        )}

        {/* Top picks */}
        <h2>My Top Picks</h2>
        <TopPicks picks={guide.top_picks} />

        {/* Comparison table */}
        <h2>Comparison Table</h2>
        <ComparisonTable rows={guide.comparison_rows} />

        {/* Detailed reviews */}
        <h2>Detailed Reviews</h2>
        <ToolCardList cards={guide.tool_cards} />

        {/* Verdict by use case */}
        {guide.verdict_by_use_case && guide.verdict_by_use_case.length > 0 && (
          <>
            <h2>Which Tool Should You Pick?</h2>
            <VerdictList verdicts={guide.verdict_by_use_case} />
          </>
        )}

        {/* Workflow */}
        {guide.workflow_steps.length > 0 && (
          <>
            <h2>Recommended Workflow</h2>
            <WorkflowSteps steps={guide.workflow_steps} />
          </>
        )}

        {/* FAQ */}
        {guide.faq_items.length > 0 && (
          <>
            <h2>Frequently Asked Questions</h2>
            <FaqSection items={guide.faq_items} />
          </>
        )}

        {/* Sources */}
        {guide.source_urls.length > 0 && (
          <section className={styles.sources}>
            <h2>Sources</h2>
            <ol className={styles.sourceList}>
              {guide.source_urls.map((url, i) => (
                <li key={i}>
                  <a href={url} target="_blank" rel="noopener noreferrer">
                    {url}
                  </a>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* Author box */}
        <AuthorBox
          author={guide.author_box}
          authorNote={guide.author_note}
          lastUpdated={guide.last_updated}
        />
      </div>
    </article>
  );
}
