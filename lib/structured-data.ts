import type { GuidePage } from "@/types/content";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://neuro-tools.vercel.app";

/**
 * Generate JSON-LD structured data for a guide page.
 * Includes Article schema + FAQPage schema when FAQ items exist.
 */
export function guideJsonLd(guide: GuidePage): object[] {
  const schemas: object[] = [];

  // Article
  schemas.push({
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.meta_description,
    dateModified: guide.last_updated,
    author: guide.author_box?.name
      ? { "@type": "Person", name: guide.author_box.name }
      : undefined,
    publisher: {
      "@type": "Organization",
      name: "Neuro Tools",
      url: BASE_URL,
    },
    mainEntityOfPage: `${BASE_URL}/guides/${guide.slug}`,
  });

  // FAQ
  if (guide.faq_items.length > 0) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: guide.faq_items.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    });
  }

  return schemas;
}
