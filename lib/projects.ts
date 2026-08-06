export type Project = {
  slug: string;
  name: string;
  label: string;
  intro: string;
  thesis: string;
  accent: string;
  status: string;
  links: { label: string; href: string }[];
  metrics: { value: string; label: string }[];
  problem: string;
  build: string[];
  decisions: { title: string; body: string }[];
  stack: string[];
};

export const projects: Project[] = [
  {
    slug: "lander",
    name: "Lander",
    label: "Labor-market data system",
    intro: "A live job-intelligence platform that pulls directly from employer systems, models the market, and gives the advantage back to the person applying.",
    thesis: "Ten ingestion systems. One nightly publication boundary. A job search that behaves like data infrastructure.",
    accent: "#f6c454",
    status: "Live in production",
    links: [
      { label: "Open product", href: "https://landerjob.com" },
      { label: "Backend source", href: "https://github.com/lukejones3/job-market-analytics" }
    ],
    metrics: [
      { value: "70k+", label: "roles classified in the current warehouse" },
      { value: "10", label: "ATS ecosystems and direct sources" },
      { value: "12,000", label: "taxonomy regression cases" },
      { value: "55×", label: "critical feed-query speedup" }
    ],
    problem: "The job seeker sees a flattened listing. Underneath it are incompatible ATS schemas, stale posts, reposts, missing salaries, inconsistent titles, weak search, and platforms whose paying customer is the employer. I wanted the underlying market—not another list of links.",
    build: [
      "Async Python harvesters ingest Workday, Greenhouse, Ashby, Lever, SmartRecruiters, Eightfold, Amazon, Workable, iCIMS and Taleo into a source-preserving PostgreSQL model.",
      "Airflow coordinates ingestion, classification, semantic indexing, backups, fail-closed quality gates, dbt models and publication.",
      "A deterministic enrichment layer extracts compensation, skills, role family, seniority, workplace type, job quality and repost behavior without putting an LLM in the nightly critical path.",
      "Sentence-transformers, pgvector HNSW and FastAPI turn a resume into ranked opportunities with inspectable experience and skill signals."
    ],
    decisions: [
      { title: "Preserve source truth", body: "A canonical opportunity can group mirrors, but never destroys the source posting. That keeps provenance and expiration behavior auditable." },
      { title: "Publish through a gate", body: "A successful crawler is not enough. Completeness, classification, salary, location and source-health checks must pass before the new market state becomes public." },
      { title: "Model the ambiguity", body: "Seniority is inferred from title, explicit years and responsibility language with confidence and reasons—not a single brittle keyword." }
    ],
    stack: ["Python", "PostgreSQL", "Airflow", "dbt", "FastAPI", "pgvector", "Next.js", "Stripe", "Cloudflare"]
  },
  {
    slug: "wyloc",
    name: "Wyloc",
    label: "AI security gateway",
    intro: "A local-first gateway that protects sensitive context before it crosses an AI boundary, then restores approved values after the response returns.",
    thesis: "Useful AI without surrendering the raw material that makes the work valuable.",
    accent: "#84e4c1",
    status: "Active hardening",
    links: [
      { label: "Product site", href: "https://wyloc.dev" },
      { label: "Source", href: "https://github.com/lukejones3/wyloc" }
    ],
    metrics: [
      { value: "8", label: "coordinated TypeScript packages" },
      { value: "4", label: "provider protocol families" },
      { value: "10", label: "code and query languages" },
      { value: "0", label: "prompt values in control-plane telemetry" }
    ],
    problem: "AI agents become dramatically more useful when they can inspect code, files, queries and tools. Those are exactly the surfaces where credentials, customer data and proprietary identity escape. A warning banner cannot govern that boundary.",
    build: [
      "Versioned adapters inspect Anthropic Messages, OpenAI Chat and Responses, Gemini and Vertex request envelopes and streaming responses.",
      "Secret, PII, SQL and code-identity maskers replace sensitive values before egress and keep real-to-mock mappings local and in memory.",
      "Execution, network, filesystem and SQL brokers classify proposed actions, but authorization remains an explicit policy decision.",
      "A signed-policy control plane tracks fleet coverage, exposures, action events, budgets and health using bounded metadata-only schemas."
    ],
    decisions: [
      { title: "Fail closed at uncertainty", body: "Unknown provider fields, opaque payloads and over-budget structures are rejected instead of forwarded around inspection." },
      { title: "Separate detection from authority", body: "A regex can help classify intent. It can never grant permission to execute a shell command or query a database." },
      { title: "Make claims testable", body: "Threat models, compatibility matrices, adversarial corpora and release evidence state exactly which boundary is enforced and which remains conditional." }
    ],
    stack: ["TypeScript", "Node.js", "React", "SSE", "DLP", "Ed25519", "tree-sitter", "GitHub Actions"]
  },
  {
    slug: "human-repo",
    name: "Human Repo",
    label: "Longitudinal retrieval system",
    intro: "A private, local-first data system that turns ten years of fragmented digital history into retrievable evidence, daily state, and testable longitudinal structure.",
    thesis: "Memory became infrastructure: source evidence, interpretation time and mathematical models remain connected without publishing the life underneath them.",
    accent: "#b8a0ff",
    status: "Private system · public methods",
    links: [{ label: "Public research methods", href: "https://life-topology-lab.vercel.app" }],
    metrics: [
      { value: "1.17m", label: "normalized source events" },
      { value: "10", label: "source channels" },
      { value: "827k+", label: "atomic semantic units" },
      { value: "170k+", label: "hierarchical embeddings" }
    ],
    problem: "A decade of messages, searches, media activity, photos and AI conversations existed, but each platform exposed only its own timeline. Search could find words; it could not distinguish an event from a reflection years later or retrieve the evidence beneath a conclusion.",
    build: [
      "A Python pipeline deduplicates, resolves identities, normalizes timezones and writes typed events into a PostgreSQL system with FTS and pgvector indexes.",
      "Hierarchical retrieval moves from source messages to conversation episodes, daily facets, historical windows and interpretation links instead of flattening everything into one embedding pool.",
      "Daily state vectors and a separate public Life Topology Lab support blind operation labeling, transition analysis, persistent topology and walk-forward forecasting.",
      "A one-way publication boundary exports methods and synthetic artifacts while the raw corpus, names, dates and subject-level outputs stay private."
    ],
    decisions: [
      { title: "Event time ≠ understanding time", body: "A 2026 reflection about 2020 belongs to both dates. The model preserves that edge instead of rewriting history into the day it was finally understood." },
      { title: "Volume ≠ importance", body: "High-message chatter and pasted code can dominate raw counts. Impact models use propagation, later reference, state movement and source-controlled novelty." },
      { title: "Negative results survive", body: "Failed invariants and topology hypotheses remain beside positive findings so the research record cannot quietly turn curiosity into confirmation." }
    ],
    stack: ["Python", "PostgreSQL", "pgvector", "Parquet", "BGE-M3", "FastAPI", "React", "topological data analysis"]
  },
  {
    slug: "enterprise-systems",
    name: "Enterprise systems",
    label: "Data engineering in production",
    intro: "Two examples of the same operating pattern inside existing companies: locate the hidden failure, reconstruct the process, and replace ambiguity with an observable system.",
    thesis: "The strongest work began where the assigned procedure stopped explaining reality.",
    accent: "#7eb5ff",
    status: "AMC + KeyBank",
    links: [{ label: "View resume", href: "/resume" }],
    metrics: [
      { value: "1.2 days", label: "to complete a project scoped for a week" },
      { value: "2022", label: "outage pattern isolated behind a recurring defect" },
      { value: "E2E", label: "pipeline ownership from SQL to delivery" },
      { value: "Daily", label: "reconciliation tool remained in team use" }
    ],
    problem: "Enterprise failures rarely arrive with a clean bug report. They appear as a recurring exception, a manual reconciliation ritual, a suspicious date, or a report everyone has learned to work around.",
    build: [
      "At AMC, rebuilt a production exception workflow with Azure SQL staging, MERGE logic, weekly history, analyst-facing views and scheduled Python delivery for Tableau.",
      "Created shared observability through a SQL audit table and Python logger for status, counts, timestamps, runtime and traceback-level failures.",
      "Traced invalid loyalty-expiration dates to a multi-year outage signature using SQL window functions and created recurring monitoring adopted by leadership.",
      "At KeyBank, independently built a reconciliation tool that replaced loan-by-loan outage review with immediate amount- and processor-level mismatch detection."
    ],
    decisions: [
      { title: "Investigate across systems", body: "The visible report was not treated as ground truth. Source timing, histories and downstream representations were compared until the defect’s shape appeared." },
      { title: "Leave an instrument behind", body: "The output was not a one-time explanation. Monitoring, audit history and reusable reconciliation logic made the next failure cheaper to see." },
      { title: "Protect employer boundaries", body: "Public evidence explains the engineering decision and outcome without exposing schemas, SQL, customer data or internal screenshots." }
    ],
    stack: ["Python", "SQL", "Azure SQL", "pandas", "Tableau", "Azure Blob Storage", "Excel"]
  }
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
