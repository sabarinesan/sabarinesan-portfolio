export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export type ProjectCategory = "Data Engineering" | "AI" | "Others";

export const PROJECT_FILTERS = [
  "All",
  "Data Engineering",
  "AI",
  "Others",
] as const;

export type ProjectFilter = (typeof PROJECT_FILTERS)[number];

export interface ProjectItem {
  slug: string;
  title: string;
  category: ProjectCategory;
  domain: string;
  summary: string;
  outcome: string;
  tags: readonly string[];
  href: string;
}

export interface SkillGroup {
  category: string;
  items: readonly string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  focus: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  year: string;
  credentialCode: string;
  /** Drop your certificate photo in public/images/certs/ and set e.g. "/images/certs/databricks.png" */
  image?: string;
  verifyUrl?: string;
}

export interface ArticlePreview {
  slug: string;
  title: string;
  date: string;
  readingTime: string;
  summary: string;
  tag: string;
  href: string;
}

export interface SocialLink {
  label: "GitHub" | "LinkedIn" ;
  href: string;
}

export const SITE_CONFIG = {
  name: "Sabarinesan Subramaniam",
  shortName: "Sabarinesan Subramaniam",
  role: "Senior Data Engineer",
  location: "Coimbatore, Tamil Nadu, India",
  headline: "Hi, I’m Sabarinesan Subramaniam.",
  subheadline:
    "I build data engineering solutions that drive business impact.",
  bio: "Senior Data Engineer with 8+ years of experience owning data platforms end to end—from stakeholder discovery and medallion lakehouse architecture to production CI/CD and analytics delivery. I care about reliable pipelines, clean developer workflows, and making complex enterprise data dependable.",
  resumeHref: "#about",
  contactHref: "#contact",
  // Update with your preferred contact email or form route before deploying
  emailHref: "mailto:sabarinesanss@gmail.com",
  emailLabel: "Send email",
  /** Drop your headshot in portfolio/public/images/ and set e.g. "/images/profile.jpg" */
  profileImage: "/images/Sabari photo.jpg" as string,
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Articles", href: "#writing" },
  /** Drop your PDF at portfolio/public/resume.pdf */
  { label: "Resume", href: "/resume.pdf", external: true },
];

export const FEATURED_PROJECTS: readonly ProjectItem[] = [
  {
    slug: "automated-trace-analysis",
    title: "Automated Trace Analysis Platform",
    category: "Others",
    domain: "Automotive Telemetry",
    summary:
      "Replaced manual Vector CANoe trace inspection with a repeatable ingestion and analysis pipeline built around Rust and Parquet.",
    outcome:
      "Automated validation workflows in GitHub Actions so engineering teams inspect structured trace datasets instead of raw logs.",
    tags: ["Rust", "Parquet", "GitHub Actions", "Vector CANoe"],
    href: "#contact",
  },
  {
    slug: "medallion-monorepo-pipelines",
    title: "Multi-Project Medallion Lakehouse Monorepo",
    category: "Data Engineering",
    domain: "Databricks Platform",
    summary:
      "Standardized Bronze, Silver, and Gold pipelines across multiple projects inside a governed Unity Catalog monorepo.",
    outcome:
      "Paired Databricks Asset Bundles and alerting with GitHub Stacked PRs for predictable, reviewable deployments.",
    tags: ["Databricks", "Unity Catalog", "Delta Lake", "Asset Bundles"],
    href: "#contact",
  },
  {
    slug: "windchill-databricks-pricing",
    title: "Global Pricing & Windchill Migration",
    category: "Data Engineering",
    domain: "Life Sciences & Healthcare",
    summary:
      "Migrated legacy Windchill data flows into Databricks and Azure Data Factory to power global healthcare pricing systems.",
    outcome:
      "Delivered curated analytical tables and Power BI reporting with end-to-end orchestration and quality checks.",
    tags: ["PySpark", "Azure Data Factory", "Databricks", "Power BI"],
    href: "#contact",
  },
];

export const ABOUT_NARRATIVE: readonly string[] = [
  "Over the past 8+ years, I have worked across the full lifecycle of data engineering—partnering with stakeholders to clarify ambiguous requirements, designing lakehouse architectures, writing production PySpark and SQL, and maintaining the pipelines long after launch.",
  "My background started in quality assurance, which still shapes how I build data systems today: explicit contracts, reproducible CI/CD, disciplined code reviews with stacked PRs, and observable pipelines that surface issues before downstream consumers notice.",
];

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    category: "Languages",
    items: ["Python", "PySpark", "SQL", "Rust"],
  },
  {
    category: "Data & Lakehouse",
    items: [
      "Databricks",
      "Unity Catalog",
      "Delta Lake",
      "Medallion Architecture",
      "Parquet",
      "Power BI",
    ],
  },
  {
    category: "Cloud & Workflows",
    items: [
      "Azure Data Factory",
      "Databricks Asset Bundles",
      "GitHub Actions",
      "Stacked PRs",
      "Alerting & Monitoring",
    ],
  },
];

export const EXPERIENCE_TIMELINE: readonly ExperienceItem[] = [
  {
    role: "Senior Data Engineer",
    company: "Cognizant",
    period: "Jul 2025 – Present",
    focus:
      "Lateral data engineering role building governed Databricks lakehouse pipelines and production workflows.",
  },
  {
    role: "Data Engineer",
    company: "Tata Consultancy Services",
    period: "Until Jul 2025",
    focus:
      "Global pricing systems in life sciences & healthcare, Windchill-to-Databricks migrations, ADF orchestration, and Power BI dashboards. Earlier career foundation in QA.",
  },
];

export const CERTIFICATIONS: readonly CertificationItem[] = [
  {
    id: "databricks-de-professional",
    name: "Databricks Certified Data Engineer Professional",
    issuer: "Databricks",
    year: "2025",
    credentialCode: "Lakehouse · Production Pipelines · Governance",
    image: "/images/certs/databricks certified data engineering professional.jpg",
  },
  {
    id: "databricks-de-associate",
    name: "Databricks Certified Data Engineer Associate",
    issuer: "Databricks",
    year: "2025",
    credentialCode: "Lakehouse · Delta Lake · PySpark",
  },
  {
    id: "azure-dp-203",
    name: "Microsoft Certified: Azure Data Engineer Associate (DP-203)",
    issuer: "Microsoft",
    year: "2025",
    credentialCode: "DP-203 · Renewed 2025",
  },
];

export const WRITING_PREVIEWS: readonly ArticlePreview[] = [
  {
    slug: "medallion-monorepo-asset-bundles",
    title: "Structuring Multi-Project Medallion Pipelines with Databricks Asset Bundles",
    date: "2026-02",
    readingTime: "7 min read",
    summary:
      "Patterns for organizing shared transformations, Unity Catalog governance, and environment promotion inside one repository.",
    tag: "Databricks",
    href: "#contact",
  },
  {
    slug: "stacked-prs-data-engineering",
    title: "Keeping Data Pipeline Reviews Small with GitHub Stacked PRs",
    date: "2026-01",
    readingTime: "5 min read",
    summary:
      "How breaking schema changes, transformations, and workflow wiring into stacked branches speeds up reviews and reduces merge friction.",
    tag: "Workflows",
    href: "#contact",
  },
  {
    slug: "rust-parquet-automotive-traces",
    title: "Parsing Automotive Trace Logs into Parquet with Rust and GitHub Actions",
    date: "2025-11",
    readingTime: "6 min read",
    summary:
      "Notes on turning raw Vector CANoe traces into typed, query-ready Parquet files as part of an automated CI pipeline.",
    tag: "Rust & Parquet",
    href: "#contact",
  },
];

export const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/sabarinesan",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sabarinesan-subramaniam",
  }
];
