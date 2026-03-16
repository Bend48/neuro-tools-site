/* ────────────────────────────────────────────────────────
 * TypeScript types matching content-schema.json
 * ──────────────────────────────────────────────────────── */

export type PageType = "comparison" | "roundup" | "workflow" | "guide" | "faq";
export type IntentType = "informational" | "commercial" | "transactional" | "mixed";
export type PickCategory = "yes" | "no" | "conditional";
export type LearningCurve = "low" | "medium" | "high";

export interface TopPick {
  tool_name: string;
  reason: string;
}

export interface TopPicks {
  overall: TopPick;
  budget: TopPick;
  power_user: TopPick;
}

export interface ComparisonRow {
  tool: string;
  best_for: string;
  price: string;
  platforms: string[];
  strength: string;
  weakness: string;
  my_pick: PickCategory;
  affiliate_url?: string;
  source_url?: string;
}

export interface ToolCard {
  tool_name: string;
  best_for: string;
  pros: string[];
  cons: string[];
  pricing: string;
  platform: string[];
  learning_curve: LearningCurve;
  affiliate_url?: string;
  source_url: string;
  your_verdict: string;
}

export interface UseCaseVerdict {
  use_case: string;
  recommended_tool: string;
  reason: string;
}

export interface WorkflowStep {
  step: number;
  action: string;
  recommended_tool?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface AuthorBox {
  name?: string;
  role?: string;
  credentials?: string;
  bio?: string;
}

export interface GuidePage {
  slug: string;
  primary_keyword: string;
  secondary_keywords?: string[];
  title: string;
  meta_title: string;
  meta_description: string;
  page_type: PageType;
  intro_summary: string;
  audience: string;
  intent_type: IntentType;
  top_picks: TopPicks;
  comparison_rows: ComparisonRow[];
  tool_cards: ToolCard[];
  verdict_by_use_case?: UseCaseVerdict[];
  workflow_steps: WorkflowStep[];
  faq_items: FaqItem[];
  author_note?: string;
  affiliate_disclosure?: string;
  author_box?: AuthorBox;
  source_urls: string[];
  last_updated: string; // ISO date string YYYY-MM-DD
}
