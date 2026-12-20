// Bundled projects complement the live Sanity catalog.

export interface AIProject {
  _id: string;
  title: string;
  description: string;
  technologies: string[];
  image?: {
    asset: {
      url: string;
    };
  };
  link?: string;
  code?: string;
  duration?: string;
  role?: string;
  achievements?: string[];
  isAI: boolean;
  playgroundUrl?: string;
  architectureDiagram?: {
    asset: {
      url: string;
    };
  };
  metrics?: Array<{
    label: string;
    value: string;
  }>;
  // Local-only fields
  _isHardcoded?: boolean;
  blogSlug?: string;
  // Set true to keep an entry in this file (data intact) but exclude it from
  // every page that renders `aiProjects` — e.g. NDA-sensitive work.
  hidden?: boolean;
}

export const aiProjects: AIProject[] = [
  {
    _id: "ai-project-docvision",
    title: "DocVision AI — Invoice review",
    description: "A private demo that links extracted invoice values to the original page. When an amount appears twice, the reviewer decides which occurrence to use.",
    technologies: ["Python", "FastAPI", "PyMuPDF", "Pydantic", "Gemini"],
    link: "/blogs/doc-extraction-agent-visual-grounding",
    achievements: ["Tested three synthetic invoices offline. Both duplicate amounts triggered review, including a repeat on a different page."],
    isAI: true,
    image: { asset: { url: "/images/docvision.png" } },
    _isHardcoded: true,
    blogSlug: "doc-extraction-agent-visual-grounding",
  },
  {
    _id: "ai-project-npa-intel",
    title: "NPA Intel Pipeline — Automated Notice Extraction & Monitoring",
    description:
      "A production-grade agentic pipeline that scrapes NPA (Non-Performing Asset) web notices daily, extracts structured financial data using Vertex AI, validates it with Pydantic schemas, and stores results for downstream analytics. Runs as an automated cron job at 9 AM IST with zero manual intervention.",
    technologies: [
      "Python",
      "Scrapling",
      "Vertex AI",
      "Pydantic",
      "Google Cloud Scheduler",
      "BigQuery",
      "Cloud Functions",
      "PostgreSQL",
    ],
    duration: "2 months",
    role: "AI Engineer & Architect",
    achievements: [
      "Automated monitoring of 200+ NPA notice sources with daily 9AM cron execution",
      "Built resilient scraping layer using Scrapling with automatic retry and proxy rotation",
      "Structured extraction pipeline with Pydantic validation catches 99.2% of data anomalies",
      "Reduced compliance team manual review effort by 70% through automated categorization",
      "Zero downtime over 6 months of continuous production operation",
    ],
    isAI: true,
    image: {
      asset: {
        url: "/images/npa-pipeline.png",
      },
    },
    metrics: [
      { label: "Sources", value: "200+" },
      { label: "Validation", value: "99.2%" },
      { label: "Uptime", value: "100%" },
      { label: "Effort Saved", value: "70%" },
    ],
    _isHardcoded: true,
    blogSlug: "npa-extraction-pipeline-scrapling-vertex-ai",
    // NDA risk — keep the data here but don't render it anywhere for now.
    hidden: true,
  },
  {
    _id: "ai-project-templateforge",
    title: "TemplateForge AI — Document generation",
    description: "A private demo that maps nested order data to a dispatch template. Reviewers approve a version before exporting HTML, DOCX or PDF.",
    technologies: ["Python", "FastAPI", "Jinja2", "SQLite", "Gemini"],
    link: "/blogs/intelligent-template-generation-from-backend-data",
    achievements: ["An offline test checked 100 synthetic rows across all three formats, including an eight-page PDF."],
    isAI: true,
    image: { asset: { url: "/images/templateforge.png" } },
    _isHardcoded: true,
    blogSlug: "intelligent-template-generation-from-backend-data",
  },
  {
    _id: "ai-project-lens",
    title: "Lens — LLM evaluation",
    description: "Trace model calls in SQLite and compare evaluation runs. The offline demo introduces a wrong answer and shows how CI catches the regression.",
    technologies: ["Python", "SQLite", "LLM evaluation", "GitHub Actions"],
    link: "https://github.com/amangit1314/lens",
    isAI: true,
    _isHardcoded: true,
  },
  {
    _id: "project-kramloom",
    title: "Kramloom — Java practice",
    description: "Run Java in a browser worker, submit an attempt and compare solutions. Seven exercises have automatic checks and 441 support self-review.",
    technologies: ["Java", "WebAssembly", "Next.js", "React"],
    link: "https://amangit1314.github.io/kramloom/",
    code: "https://github.com/amangit1314/kramloom",
    isAI: false,
    _isHardcoded: true,
  },
];
