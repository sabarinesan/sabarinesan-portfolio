# Sabarinesan Portfolio — Agent Instructions (`agent.md`)

## 1. Project Overview

Build a fast, modern, editorial-grade personal portfolio and technical blog for **Sabarinesan Subramaniam**, a Senior Data Engineer based in Coimbatore, Tamil Nadu, India.

The site should highlight:
- **End-to-End Data Engineering**: 8+ years of experience owning features from stakeholder requirements gathering and ideation through development, testing, deployment, and maintenance.
- **Core Technical Depth**: Databricks (Unity Catalog, Delta Lake, Pipelines, Alerting, Asset Bundles), PySpark, Python, SQL, Azure Data Factory, Power BI, and modern monorepo/CI-CD workflows (GitHub Stacked PRs, `gh stack rebase`, GitHub Actions, Rust/Parquet tooling).
- **Featured Work & Experience**:
  - Current: Lateral Data Engineering role at Cognizant (since July 2025).
  - Previous: Data Engineer at Tata Consultancy Services (until July 2025) — global pricing systems in life sciences & healthcare, Windchill-to-Databricks migrations, ADF orchestration, and Power BI dashboards. Earlier career QA background.
  - Key Technical Projects: Automated Trace Analysis automotive platform (Rust, Parquet, GitHub Actions, Vector CANoe) and multi-project Medallion architecture monorepo pipelines.
- **Certifications**: Databricks Certified Data Engineer Associate (2025) and Microsoft Certified: Azure Data Engineer Associate / DP-203 (renewed 2025).
- **Technical Blog**: Long-form MDX engineering articles covering Databricks, Medallion architectures, PySpark optimization, and developer workflows.

---

## 2. Technology Stack

- **Framework**: Next.js (App Router, React Server Components by default)
- **Language**: TypeScript (strict mode enabled)
- **Styling**: Tailwind CSS
- **Content**: MDX for technical blog posts (`next-mdx-remote` or `@next/mdx` with frontmatter parsing via `gray-matter`)
- **Deployment**: Vercel

---

## 3. Agent Skills Protocol

You have access to the following installed skills. **Always read the relevant `SKILL.md` file before planning or implementing any task in that domain:**

| Skill | File to Read First | When to Use |
| :--- | :--- | :--- |
| `vercel-react-best-practices` | `SKILL.md` in `vercel-react-best-practices` | Writing/refactoring React components, Server/Client boundaries, data fetching, caching, bundle optimization, and Next.js App Router performance. |
| `frontend-design` | `SKILL.md` in `frontend-design` | Designing layouts, typography, color palettes, spacing, hero sections, project cards, interactive elements, and visual polish. |
| `web-design-guidelines` | `SKILL.md` in `web-design-guidelines` | Auditing accessibility (WCAG contrast, keyboard navigation, ARIA), usability, responsive behavior, semantic HTML, and UI reviews. |
| `unslop` | `SKILL.md` in `unslop` | Polishing, cleaning up, or redesigning AI-looking UI into a distinctive, intentional interface (spacing, color, icons, copy, typography, layout, details, visuals, and motion). |

*(Note: Fix typo references if encountered locally—always resolve to `web-design-guidelines`.)*

---

## 4. Architecture & Directory Structure

Keep the repository clean, predictable, and modular:

```text
├── app/
│   ├── layout.tsx              # Root layout, fonts (next/font), metadata, theme provider
│   ├── page.tsx                # Home: Hero, Featured Projects, Experience snapshot, Latest Posts
│   ├── globals.css             # Tailwind directives & CSS custom properties
│   ├── about/page.tsx          # Bio, career timeline, certifications, tech stack
│   ├── projects/page.tsx       # Detailed case studies & architecture breakdowns
│   └── blog/
│       ├── page.tsx            # Blog index with tag/topic filtering
│       └── [slug]/page.tsx     # Static MDX post renderer (generateStaticParams)
├── components/
│   ├── ui/                     # Reusable primitives (Button, Badge, Card, Callout)
│   ├── layout/                 # Header, Footer, ThemeToggle, Container
│   ├── sections/               # Home/About sections (Hero, ExperienceTimeline, TechStack)
│   └── mdx/                    # Custom MDX components (CodeBlock, ArchitectureNote, Image)
├── content/
│   └── blog/                   # .mdx files with typed frontmatter
├── data/
│   └── portfolio.ts            # Structured single source of truth (experience, projects, certs)
├── lib/
│   └── mdx.ts                  # Filesystem MDX loader, sorting, reading time, frontmatter types
└── public/
    └── images/                 # Optimized static assets (use next/image)
```

---

## 5. Engineering & Performance Standards

1. **Server Components by Default**: Only add `'use client'` at the lowest possible leaf node (e.g., mobile menu toggle, theme switcher, blog tag filter).
2. **Static Generation**: Use `generateStaticParams` for all `/blog/[slug]` routes so posts compile to static HTML on Vercel.
3. **Zero Layout Shift**: Load fonts via `next/font/google` (e.g., `Inter` + `JetBrains Mono`) and specify explicit dimensions or aspect ratios for all `next/image` assets.
4. **Strict TypeScript**: Define explicit interfaces for blog frontmatter (`title`, `date`, `summary`, `tags`, `draft`, `readingTime`), projects, and experience entries. No `any`.
5. **MDX Authoring**: Exclude posts with `draft: true` in production builds. Include clean syntax highlighting (e.g., `rehype-pretty-code` or `shiki`) suitable for Python, PySpark, SQL, YAML, and Bash.
6. **SEO & Metadata**: Implement `generateMetadata` on every route, plus Open Graph tags, `sitemap.ts`, and `robots.ts`.

---

## 6. Design & Accessibility Guidelines

- **Aesthetic**: Clean, high-contrast, developer-editorial style. Generous whitespace, sharp typography, restrained color palette (neutral slate/zinc base with one cohesive accent color), and subtle dark/light mode support.
- **Data Engineering Flavor**: Use clean monospace accents for metrics, tags, timestamps, and code snippets. Avoid cluttered skill progress bars or gimmicky animations.
- **Accessibility**:
  - Maintain semantic HTML (`<header>`, `<nav>`, `<main>`, `<article>`, `<footer>`).
  - Ensure logical heading hierarchy (single `<h1>` per page).
  - Verify color contrast meets WCAG AA in both light and dark modes.
  - Ensure full keyboard navigability with visible focus rings.
  - Respect `prefers-reduced-motion`.

---

## 7. Development Workflow & Verification

Before concluding any task:
1. Confirm the relevant `SKILL.md` was consulted.
2. Run type-checking and linting:
   ```bash
   npx tsc --noEmit && npm run lint
   ```
3. Verify the production build succeeds without warnings or broken static routes:
   ```bash
   npm run build
   ```
4. Summarize changes clearly, noting any new dependencies or environment variables required for Vercel deployment.

---

## 8. Boundaries & Do-Nots

- Do **not** install heavy UI libraries or animation frameworks unless explicitly requested.
- Do **not** hardcode secrets, API keys, or personal email addresses inside client-side bundles.
- Do **not** fabricate metrics, employers, or project outcomes—use the verified facts in `data/portfolio.ts` or ask before adding placeholder figures.
- Do **not** break existing MDX frontmatter schemas without updating `lib/mdx.ts` and all existing posts.