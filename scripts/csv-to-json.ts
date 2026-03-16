#!/usr/bin/env ts-node
/**
 * csv-to-json.ts
 * ──────────────
 * Converts rows from content-template.csv into individual JSON files
 * inside the /content directory, one file per slug.
 *
 * Usage:
 *   npm run csv-to-json
 *   # or directly:
 *   npx ts-node --compiler-options '{"module":"commonjs"}' scripts/csv-to-json.ts [path-to-csv]
 *
 * If no path is provided it defaults to ../content-template.csv (repo root sibling).
 *
 * Note: The CSV template uses double-quote escaping for embedded JSON fields.
 * This script handles that by first un-doubling quotes after standard CSV field
 * extraction, then parsing JSON from the resulting strings.
 */

import fs from "fs";
import path from "path";

const csvPath = process.argv[2] || path.join(__dirname, "..", "..", "content-template.csv");
const outDir = path.join(__dirname, "..", "content");

if (!fs.existsSync(csvPath)) {
  console.error(`CSV file not found: ${csvPath}`);
  process.exit(1);
}

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

// ── Minimal CSV parser that handles double-quote escaping ──────────

function parseCSVLine(line: string): string[] {
  const fields: string[] = [];
  let current = "";
  let inQuotes = false;
  let i = 0;

  while (i < line.length) {
    const ch = line[i];

    if (inQuotes) {
      if (ch === '"') {
        // Look ahead: is the next char also a quote? → escaped quote
        if (i + 1 < line.length && line[i + 1] === '"') {
          current += '"';
          i += 2;
          continue;
        } else {
          // End of quoted field
          inQuotes = false;
          i++;
          continue;
        }
      } else {
        current += ch;
        i++;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
        i++;
      } else if (ch === ",") {
        fields.push(current);
        current = "";
        i++;
      } else {
        current += ch;
        i++;
      }
    }
  }
  fields.push(current);
  return fields;
}

function parseCSV(text: string): Record<string, string>[] {
  const lines = text.split(/\r?\n/).filter((l) => l.trim() !== "");
  if (lines.length < 2) return [];

  const headers = parseCSVLine(lines[0]);
  const records: Record<string, string>[] = [];

  // Handle multi-line quoted fields by joining lines until quotes balance
  let i = 1;
  while (i < lines.length) {
    let raw = lines[i];
    // Count unescaped quotes to check if the line is complete
    while ((raw.split('"').length - 1) % 2 !== 0 && i + 1 < lines.length) {
      i++;
      raw += "\n" + lines[i];
    }
    const values = parseCSVLine(raw);
    const record: Record<string, string> = {};
    for (let j = 0; j < headers.length; j++) {
      record[headers[j]] = (values[j] || "").trim();
    }
    records.push(record);
    i++;
  }

  return records;
}

// ── JSON parsing helper ────────────────────────────────

function tryParseJSON(val: string): unknown {
  if (!val || val.trim() === "") return undefined;
  try {
    return JSON.parse(val);
  } catch {
    return val;
  }
}

// ── Main conversion ────────────────────────────────────

const csvRaw = fs.readFileSync(csvPath, "utf-8");
const records = parseCSV(csvRaw);

let count = 0;

for (const row of records) {
  const slug = row.slug?.trim();
  if (!slug) {
    console.warn("Skipping row with empty slug");
    continue;
  }

  const page: Record<string, unknown> = {
    slug,
    primary_keyword: row.primary_keyword || "",
    secondary_keywords: tryParseJSON(row.secondary_keywords) ?? [],
    title: row.title || "",
    meta_title: row.meta_title || "",
    meta_description: row.meta_description || "",
    page_type: row.page_type || "guide",
    intro_summary: row.intro_summary || "",
    audience: row.audience || "",
    intent_type: row.intent_type || "informational",
    top_picks: {
      overall: { tool_name: row.top_pick_overall || "", reason: "" },
      budget: { tool_name: row.top_pick_budget || "", reason: "" },
      power_user: { tool_name: row.top_pick_power_user || "", reason: "" },
    },
    comparison_rows: tryParseJSON(row.comparison_rows_json) ?? [],
    tool_cards: tryParseJSON(row.tool_cards_json) ?? [],
    verdict_by_use_case: tryParseJSON(row.verdict_by_use_case_json) ?? [],
    workflow_steps: tryParseJSON(row.workflow_steps_json) ?? [],
    faq_items: tryParseJSON(row.faq_items_json) ?? [],
    author_note: row.author_note || undefined,
    affiliate_disclosure: row.affiliate_disclosure || undefined,
    author_box: {
      name: row.author_name || undefined,
      role: row.author_role || undefined,
      credentials: row.author_credentials || undefined,
      bio: row.author_bio || undefined,
    },
    source_urls: tryParseJSON(row.source_urls_json) ?? [],
    last_updated: row.last_updated || new Date().toISOString().slice(0, 10),
  };

  const outPath = path.join(outDir, `${slug}.json`);
  fs.writeFileSync(outPath, JSON.stringify(page, null, 2), "utf-8");
  console.log(`✓ ${outPath}`);
  count++;
}

console.log(`\nConverted ${count} row(s) → JSON files in ${outDir}`);
