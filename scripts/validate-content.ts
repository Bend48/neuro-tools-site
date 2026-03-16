#!/usr/bin/env ts-node
/**
 * validate-content.ts
 * ───────────────────
 * Validates every JSON file in /content against the expected schema shape.
 * Does not require ajv — uses hand-written checks that match the TypeScript types.
 *
 * Usage:
 *   npm run validate
 *   # or directly:
 *   npx ts-node --compiler-options '{"module":"commonjs"}' scripts/validate-content.ts
 */

import fs from "fs";
import path from "path";

const contentDir = path.join(__dirname, "..", "content");

const VALID_PAGE_TYPES = ["comparison", "roundup", "workflow", "guide", "faq"];
const VALID_INTENT_TYPES = ["informational", "commercial", "transactional", "mixed"];
const VALID_PICK_VALUES = ["yes", "no", "conditional"];
const VALID_LEARNING_CURVES = ["low", "medium", "high"];

interface ValidationError {
  file: string;
  field: string;
  message: string;
}

function validateFile(filePath: string): ValidationError[] {
  const errors: ValidationError[] = [];
  const fileName = path.basename(filePath);

  let data: Record<string, unknown>;
  try {
    const raw = fs.readFileSync(filePath, "utf-8");
    data = JSON.parse(raw);
  } catch (e) {
    return [{ file: fileName, field: "(root)", message: `Invalid JSON: ${e}` }];
  }

  function requireString(field: string, maxLength?: number) {
    const val = data[field];
    if (typeof val !== "string" || val.trim() === "") {
      errors.push({ file: fileName, field, message: "Required non-empty string" });
    } else if (maxLength && val.length > maxLength) {
      errors.push({ file: fileName, field, message: `Exceeds max length ${maxLength} (got ${val.length})` });
    }
  }

  function requireEnum(field: string, allowed: string[]) {
    const val = data[field];
    if (!allowed.includes(val as string)) {
      errors.push({ file: fileName, field, message: `Must be one of: ${allowed.join(", ")}` });
    }
  }

  function requireArray(field: string, minItems = 1): unknown[] {
    const val = data[field];
    if (!Array.isArray(val)) {
      errors.push({ file: fileName, field, message: "Must be an array" });
      return [];
    }
    if (val.length < minItems) {
      errors.push({ file: fileName, field, message: `Must have at least ${minItems} item(s)` });
    }
    return val;
  }

  // Required string fields
  requireString("slug");
  requireString("primary_keyword");
  requireString("title");
  requireString("meta_title", 65);
  requireString("meta_description", 160);
  requireString("intro_summary");
  requireString("audience");
  requireString("last_updated");

  // Enums
  requireEnum("page_type", VALID_PAGE_TYPES);
  requireEnum("intent_type", VALID_INTENT_TYPES);

  // Top picks
  const picks = data.top_picks as Record<string, unknown> | undefined;
  if (!picks || typeof picks !== "object") {
    errors.push({ file: fileName, field: "top_picks", message: "Required object" });
  } else {
    for (const key of ["overall", "budget", "power_user"]) {
      const pick = (picks as Record<string, unknown>)[key] as Record<string, unknown> | undefined;
      if (!pick || typeof pick.tool_name !== "string" || pick.tool_name.trim() === "") {
        errors.push({ file: fileName, field: `top_picks.${key}.tool_name`, message: "Required non-empty string" });
      }
    }
  }

  // Comparison rows
  const rows = requireArray("comparison_rows");
  for (let i = 0; i < rows.length; i++) {
    const row = rows[i] as Record<string, unknown>;
    if (typeof row.tool !== "string") errors.push({ file: fileName, field: `comparison_rows[${i}].tool`, message: "Required string" });
    if (!VALID_PICK_VALUES.includes(row.my_pick as string)) {
      errors.push({ file: fileName, field: `comparison_rows[${i}].my_pick`, message: `Must be one of: ${VALID_PICK_VALUES.join(", ")}` });
    }
  }

  // Tool cards
  const cards = requireArray("tool_cards");
  for (let i = 0; i < cards.length; i++) {
    const card = cards[i] as Record<string, unknown>;
    if (typeof card.tool_name !== "string") errors.push({ file: fileName, field: `tool_cards[${i}].tool_name`, message: "Required string" });
    if (!VALID_LEARNING_CURVES.includes(card.learning_curve as string)) {
      errors.push({ file: fileName, field: `tool_cards[${i}].learning_curve`, message: `Must be one of: ${VALID_LEARNING_CURVES.join(", ")}` });
    }
  }

  // FAQ items
  const faqs = requireArray("faq_items");
  for (let i = 0; i < faqs.length; i++) {
    const faq = faqs[i] as Record<string, unknown>;
    if (typeof faq.question !== "string") errors.push({ file: fileName, field: `faq_items[${i}].question`, message: "Required string" });
    if (typeof faq.answer !== "string") errors.push({ file: fileName, field: `faq_items[${i}].answer`, message: "Required string" });
  }

  // Workflow steps
  const steps = requireArray("workflow_steps");
  for (let i = 0; i < steps.length; i++) {
    const step = steps[i] as Record<string, unknown>;
    if (typeof step.step !== "number") errors.push({ file: fileName, field: `workflow_steps[${i}].step`, message: "Required number" });
    if (typeof step.action !== "string") errors.push({ file: fileName, field: `workflow_steps[${i}].action`, message: "Required string" });
  }

  // Source URLs
  requireArray("source_urls");

  return errors;
}

// ── Main ──────────────────────────────────────────

if (!fs.existsSync(contentDir)) {
  console.error(`Content directory not found: ${contentDir}`);
  process.exit(1);
}

const files = fs.readdirSync(contentDir).filter((f) => f.endsWith(".json"));

if (files.length === 0) {
  console.warn("No JSON files found in /content");
  process.exit(0);
}

let totalErrors = 0;

for (const file of files) {
  const errs = validateFile(path.join(contentDir, file));
  if (errs.length === 0) {
    console.log(`✓ ${file}`);
  } else {
    console.log(`✗ ${file} — ${errs.length} error(s):`);
    for (const e of errs) {
      console.log(`    ${e.field}: ${e.message}`);
    }
    totalErrors += errs.length;
  }
}

console.log(`\n${files.length} file(s) checked, ${totalErrors} error(s) found.`);
process.exit(totalErrors > 0 ? 1 : 0);
