import fs from "fs";
import path from "path";
import type { GuidePage } from "@/types/content";

const CONTENT_DIR = path.join(process.cwd(), "content");

/**
 * Load a single guide page by slug.
 * Returns null if the file does not exist.
 */
export function getGuide(slug: string): GuidePage | null {
  const filePath = path.join(CONTENT_DIR, `${slug}.json`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw) as GuidePage;
}

/**
 * List all available guide slugs (from JSON filenames in /content).
 */
export function getAllGuideSlugs(): string[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => f.replace(/\.json$/, ""));
}

/**
 * Load all guides (for the homepage listing, sitemap, etc.).
 */
export function getAllGuides(): GuidePage[] {
  return getAllGuideSlugs()
    .map((slug) => getGuide(slug))
    .filter((g): g is GuidePage => g !== null);
}
