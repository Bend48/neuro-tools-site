# Neuro Tools

An informational site for neuroscience and psychology students — honest, research-backed guides to the best tools and workflows.

Built with **Next.js 15** (App Router), **TypeScript**, and **CSS Modules**. Designed for GitHub + Vercel deployment.

---

## Quick Start

```bash
# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Project Structure

```
neuro-tools-site/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout (header, footer, fonts)
│   ├── page.tsx            # Homepage — lists all guides
│   ├── globals.css         # Global styles and design tokens
│   ├── sitemap.ts          # Dynamic sitemap.xml generation
│   ├── robots.ts           # robots.txt generation
│   ├── not-found.tsx       # 404 page
│   ├── about/              # /about page
│   └── guides/[slug]/      # Dynamic guide pages
├── components/             # Shared React components
│   ├── Header.tsx          # Site header with logo and nav
│   ├── Footer.tsx          # Site footer
│   ├── TopPicks.tsx        # Quick-pick cards (overall/budget/power)
│   ├── ComparisonTable.tsx # Side-by-side tool comparison table
│   ├── ToolCardList.tsx    # Detailed review cards
│   ├── VerdictList.tsx     # Use-case-based recommendations
│   ├── WorkflowSteps.tsx   # Numbered workflow steps
│   ├── FaqSection.tsx      # Expandable FAQ accordion
│   └── AuthorBox.tsx       # Author info + last-updated date
├── content/                # JSON content files (one per guide)
│   └── best-reference-manager-for-psychology-students.json
├── lib/                    # Utility modules
│   ├── content.ts          # Content loader (reads /content JSON files)
│   └── structured-data.ts  # JSON-LD structured data helpers
├── scripts/                # Content pipeline scripts
│   ├── csv-to-json.ts      # Convert CSV → individual JSON files
│   └── validate-content.ts # Validate JSON files against schema rules
├── types/                  # TypeScript type definitions
│   └── content.ts          # Types matching content-schema.json
├── package.json
├── tsconfig.json
├── next.config.ts
└── README.md
```

---

## Content Model

Every guide is a single JSON file in `/content/` that follows the schema defined in `types/content.ts` (derived from `content-schema.json`).

Each JSON file includes:

| Field              | Description                                  |
| ------------------ | -------------------------------------------- |
| `slug`             | URL path segment                             |
| `title`            | On-page H1                                   |
| `meta_title`       | SEO title (≤ 65 chars)                       |
| `meta_description` | SEO description (≤ 160 chars)                |
| `page_type`        | `comparison` / `roundup` / `workflow` / `guide` / `faq` |
| `intro_summary`    | 40-60 word quick-answer block                |
| `top_picks`        | Overall, budget, and power-user picks        |
| `comparison_rows`  | Comparison table data                        |
| `tool_cards`       | Detailed tool reviews                        |
| `faq_items`        | FAQ pairs                                    |
| `workflow_steps`   | Step-by-step setup workflow                  |
| `source_urls`      | Canonical source links                       |
| `last_updated`     | ISO date string (`YYYY-MM-DD`)               |

---

## Content Pipeline

### Convert CSV to JSON

If you author content in a spreadsheet (matching `content-template.csv`), convert it:

```bash
npm run csv-to-json
# or specify a custom path:
npx ts-node --compiler-options '{"module":"commonjs"}' scripts/csv-to-json.ts path/to/file.csv
```

This creates one JSON file per row in `/content/`.

### Validate Content

Check all JSON files in `/content/` for schema compliance:

```bash
npm run validate
```

---

## Adding a New Guide

1. Create a JSON file in `/content/` named `your-slug.json`
2. Follow the structure in `types/content.ts` (or copy the sample guide)
3. Run `npm run validate` to check for errors
4. The guide will appear automatically on the homepage and at `/guides/your-slug`

---

## Deployment

### Vercel (recommended)

1. Push the repository to GitHub
2. Import the repo in [Vercel](https://vercel.com/new)
3. Vercel auto-detects Next.js — no additional configuration needed
4. Optionally set `NEXT_PUBLIC_SITE_URL` in environment variables to your production domain (used for sitemap and structured data)

### Manual build

```bash
npm run build   # Creates a production build
npm start       # Runs the production server
```

---

## Environment Variables

| Variable               | Default                              | Description                 |
| ---------------------- | ------------------------------------ | --------------------------- |
| `NEXT_PUBLIC_SITE_URL` | `https://neuro-tools.vercel.app`     | Canonical site URL for SEO  |

---

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** CSS Modules with custom design tokens
- **Fonts:** Inter (sans) + Lora (serif) via Google Fonts
- **SEO:** Dynamic metadata, sitemap.xml, robots.txt, JSON-LD structured data
- **Hosting:** Vercel (zero-config) or any Node.js host

---


MIT
