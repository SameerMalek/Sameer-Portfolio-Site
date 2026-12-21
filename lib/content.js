// Single source of truth for all portfolio copy.
// Hard rule: no em dashes anywhere in this file. Use commas, periods, or "because".
// No client login URLs, no private repo links, client names anonymized.

export const profile = {
  name: "Sameer Malek",
  role: "Forward-Deployed AI Engineer",
  location: "Calgary, AB",
  resume: "/Resume-SAMEER-FDE-2026.pdf",
  email: "maleksameer715@gmail.com",
  linkedin: "https://www.linkedin.com/in/mohammad-sameer-malek/",
  github: "https://github.com/SameerMalek",
  formspree: "mgvwewva",
};

export const hero = {
  h1: "I build production-grade, secure AI systems.",
  typed: "Then I stay long enough to watch real businesses run on them.",
  sub: "I'm a Forward-Deployed AI Engineer and co-founder of Orchestrator, a Calgary AI and automation studio. I work inside client businesses and take a messy idea to a deployed system.",
  primaryCta: { label: "See the work", href: "#work" },
  secondaryCta: { label: "Get in touch", href: "#contact" },
};

// Anchor navigation for the single page.
export const navLinks = [
  { name: "Work", path: "#work" },
  { name: "Method", path: "#method" },
  { name: "Shipped", path: "#shipped" },
  { name: "Capabilities", path: "#capabilities" },
  { name: "About", path: "#about" },
  { name: "Contact", path: "#contact" },
];

// Every claim carries its reason. Client names anonymized by default.
export const caseStudies = [
  {
    id: "meridian",
    index: "01",
    title: "Meridian, a deep-research engine that checks its own claims",
    tagline: "Multi-provider research fan-out into an evidence-linked claim graph, verified before it ships.",
    problem:
      "LLM research reports read confidently and cite things that do not exist. For a business decision, an untraceable claim is worse than no claim.",
    decision:
      "A standalone research engine (Python, FastAPI) that fans a request out across providers in parallel, normalizes everything into an evidence-linked claim graph, and only then synthesizes, grounded strictly in cited claims with modeled financial values kept distinct from sourced facts. The synthesized claims are then checked for entailment against their sources by a self-hosted DeBERTa NLI model, unsupported ones go through a repair pass, and a deterministic publish gate blocks only on structural failures, because a noisy model-judged score should route a report to review, not silently withhold it. Retrieval is hybrid (BM25 and dense vectors fused by reciprocal rank, then cross-encoder reranked). Sensitive terms are swapped for reversible surrogates before any external model sees them and restored on the way back, and confidential runs hard-exclude external providers, because a client's IP should never leave the process. A capabilities endpoint reports which features are real, mocked, or absent in the running configuration, because a system should not be able to overstate itself.",
    outcome:
      "In production as the research engine behind BIOP, a broker-intelligence application generating branded intelligence deliverables for commercial insurance renewals, backed by 694 automated tests. It is also the base of Apex, a separate diligence engine with its own authoritative-data connectors.",
    stack: ["Python", "FastAPI", "SQLAlchemy async", "asyncio DAG", "Multi-provider LLM fan-out", "Hybrid retrieval", "DeBERTa NLI", "Reversible redaction"],
    component: "meridian",
  },
  {
    id: "invoice",
    index: "02",
    title: "Invoice automation that survives vendor drift, in n8n",
    tagline: "A seven-phase pipeline reading 700 to 1,000 invoices a month into QuickBooks.",
    problem:
      "700 to 1,000 invoices a month were being read and retyped by hand into QuickBooks. Vendor formats drift constantly, and a pipeline that cannot adapt becomes shelfware within a quarter.",
    decision:
      "A seven-phase n8n pipeline: Gmail intake, LlamaParse OCR, schema-driven LLM extraction, fuzzy vendor matching against a Supabase vendor master, Google Sheets staging review, QuickBooks Online posting, and statement reconciliation. SHA256 de-duplication because the same invoice arrives three ways. Vendor-specific handling, including multi-invoice PDFs carrying 5 to 20 invoices per document, normalized through per-vendor schemas so onboarding a new vendor is configuration, not code.",
    outcome:
      "Runs monthly at production volume, scalable past 100 vendors, and eliminated the data-entry function it replaced.",
    stack: ["n8n", "LlamaParse OCR", "OpenAI extraction", "Supabase", "QuickBooks Online API", "Google Workspace"],
    component: "orchestration",
  },
  {
    id: "folio",
    index: "03",
    title: "Folio, the same pipeline rebuilt as an application",
    tagline: "Invoice processing with a reviewer in the loop and a learning layer behind it.",
    problem:
      "The n8n pipeline proved the automation, but a workflow canvas is a poor place for a reviewer to correct an invoice, for an auditor to trace a decision, or for one correction to improve the next extraction.",
    decision:
      "A Next.js 16 application on tRPC and Drizzle over Postgres, with Claude on Vertex AI doing the reading. Each pipeline step (tiered OCR with re-OCR escalation, vendor extraction, rule-then-fuzzy vendor matching, field extraction, AI review) runs as its own Cloud Tasks job, because a long chain inside one request fails on the slowest invoice. Every status change goes through one lifecycle state machine and is written to an event log, so any invoice can be traced end to end. Reviewer corrections feed a learning module that adds context to the extraction prompts, because a correction that only fixes one invoice is a wasted correction. Internal task endpoints accept only Google-signed OIDC tokens, and every page sits behind a deny-by-default proxy with a nonce-based content security policy.",
    outcome:
      "First built for a construction client (Microsoft 365 mailbox intake, project-manager approval, posting into their construction management system), then ported back to the design and manufacturing group to take over from the n8n pipeline at cutover. 423 automated tests, because an invoice that posts wrong costs more than the time it saved.",
    stack: ["Next.js 16", "tRPC", "Drizzle", "PostgreSQL", "Claude on Vertex AI", "Cloud Tasks", "Cloud Run", "Vitest"],
    component: "folio",
  },
  {
    id: "fabriclab",
    index: "04",
    title: "FabricLab, from platform to forward-deployed instances",
    tagline: "Multi-tenant quoting SaaS, then dedicated instances rolled out client by client.",
    problem:
      "Drapery quoting ran on tribal knowledge. Every style prices differently, deductions depend on mount, hardware, and flooring, and errors surfaced only after fabric was cut.",
    decision:
      "A multi-tenant SaaS quoting and work-order platform with four calculation engines (ripple fold, pinch pleat, deco panel, roman shade), a deductions system, and BOM generation, because the math should live in one tested place instead of many heads. Then the forward-deployed part: dedicated instances rolled out client by client, with hands-on onboarding, workroom-specific pricing configuration, and on-site iteration until the client's estimators quoted through it daily, because a platform only counts once a client runs their business on it.",
    outcome:
      "Live at fabriclab.ai, serving over 34 users across 4 organizations, with Stripe billing, four-tier RBAC, and Datadog RUM in production.",
    stack: ["Next.js", "Prisma", "PostgreSQL", "NextAuth", "Stripe", "Gemini visualization", "Datadog"],
    link: "https://fabriclab.ai",
    image: "/assets/fabriclab.jpg",
  },
  {
    id: "automation",
    index: "05",
    title: "An automation layer instead of a hiring plan",
    tagline: "58 production workflows treated like evaluated agents, not scripts.",
    problem:
      "A growing back office was scaling by headcount: purchase orders, CRM sync, lead intake, weekly reporting, all manual.",
    decision:
      "58 production n8n workflows treated like evaluated agents, not scripts: centralized failure categorization, execution-linked logs and alerting, parser changes validated against more than 40 documented real-message test cases before shipping, and regressions root-caused from execution transcripts, including a runaway loop that silently reprocessed a single purchase order until the wiring fault was isolated, because guess-and-check debugging does not scale.",
    outcome:
      "More than 78,000 executions a month at a success rate above 98 percent, eliminating over 320 hours of monthly manual work. The largest workflow, a 179-node purchase-order pipeline, automated roughly 90 percent of one department's intake.",
    stack: ["n8n", "OpenAI extraction", "Gemini extraction", "Supabase", "QuickBooks Online", "Maximizer CRM", "Google Workspace"],
    component: "automation",
  },
  {
    id: "estimagent",
    index: "06",
    title: "Teaching models to read floorplans",
    tagline: "A multi-stage vision pipeline for construction takeoffs.",
    problem:
      "Construction takeoffs were the slowest, most error-prone step in estimating: a human counting fixtures and measuring rooms off PDF drawings.",
    decision:
      "A multi-stage extraction pipeline where each stage does what it is best at: vector PDF geometry where drawings are digital, OCR (PaddleOCR, Tesseract) where they are not, flood-fill room segmentation, and scikit-learn page classification to route drawing types. On top, YOLOv11, RF-DETR, and DINOv3 detection and segmentation models trained on over 4,200 annotated floorplan images, because generic vision models do not know what a hose bib looks like.",
    outcome:
      "An AI construction cost estimator with a React front end and a Python ML service, plus adjacent vision delivery: a drone surveillance console for an energy-sector client and self-hosted image-to-3D generation on GCP GPU VMs benchmarked across L4 and A100 instances, because compute cost is a design constraint, not an afterthought.",
    stack: ["YOLOv11", "RF-DETR", "DINOv3", "Roboflow", "PaddleOCR", "scikit-learn", "React", "FastAPI", "GCP GPU VMs"],
    video: "/assets/estimagent/demo.mp4",
    poster: "/assets/estimagent/poster.jpg",
    diagram: "estimagent",
  },
];

export const method = {
  intro:
    "The same six moves, engagement after engagement, across construction, manufacturing, insurance, and design. This section exists because the method is the product; the apps are what it leaves behind.",
  moves: [
    {
      n: "1",
      title: "Discovery before code",
      body: "Sit with the people who own the problem and read every document they have before writing anything. On a construction estimating engagement, discovery surfaced errors in the client's own PRD (the takeoff tool actually in use, the real number of cost divisions) and produced a 68-item prioritized backlog before the first commit, because scope errors are far cheaper to catch before build than after.",
    },
    {
      n: "2",
      title: "Audit before build",
      body: "Entering an existing codebase or process starts read-only: map what exists with file-level citations and an honest done, partial, or not-started status for every feature, because you cannot safely change what you have not mapped.",
    },
    {
      n: "3",
      title: "Ship the trust layer first",
      body: "SSO, RBAC, audit logging, PII and PHI redaction, per-tenant encryption with customer-managed keys. Boring in a demo, decisive in production, because adoption dies at the first extra password and enterprise clients buy trust before features.",
    },
    {
      n: "4",
      title: "Treat workflows like evaluated agents",
      body: "Parser changes validated against more than 40 documented real-message test cases before shipping, centralized failure categorization, execution-linked logs, and regressions root-caused from transcripts rather than guesswork, because a workflow without evaluation is just a demo that has not failed yet.",
    },
    {
      n: "5",
      title: "Stay until it runs the business",
      body: "Onboarding, training, on-site iteration, and department-by-department rollout. At a design and manufacturing group, that meant automating accounts payable, sales and CRM sync, lead intake, commissions, and weekly reporting: 58 production workflows executing more than 78,000 times a month, the largest automating roughly 90 percent of one department's intake and taking it from two full-time staff to one. And the systems run around the clock, because software does not clock out at five.",
    },
    {
      n: "6",
      title: "Build on what's already there, and keep it running",
      body: "The automation layer sits on top of the systems clients already live in (their CRM, their project management tools, their existing platforms), so nobody has to rip out what works or learn a new tool to get the benefit. And the engagement does not end at launch: I maintain what I ship long after deployment, because a system nobody keeps running quietly dies.",
    },
  ],
  coda: "The same method, different shape, for a modular-home builder: an interactive 3D house viewer, a measured performance program that cut largest contentful paint from 10.5 seconds to under 2.5, a self-learning site chatbot, and social publishing automation, because working inside a business means owning whatever it needs next, not just the original scope.",
};

export const shipped = [
  { name: "FabricLab", url: "https://fabriclab.ai", what: "Multi-tenant SaaS quoting and work-order platform, 4 calculation engines, BOM generation, Stripe billing.", why: "Drapery quoting ran on tribal knowledge and hand-applied formulas.", stack: ["Next.js", "Prisma", "PostgreSQL", "NextAuth", "Stripe", "Gemini", "Datadog"] },
  { name: "ProQuote", url: "https://pro-quote.ai", what: "Quote-to-e-signature web application (React, Node, Express, PostgreSQL, Drizzle) normalizing supplier quotes from 7 vendor formats through a single parser registry, with a Gemini and Vertex AI measure-sheet OCR extractor, Maximizer CRM and CompanyCam integrations, and an audit-trailed approval-token signature flow.", why: "Sales retyped supplier quotes line by line, and per-vendor parsers broke every time a template changed.", stack: ["React", "Node", "Express", "Drizzle", "PostgreSQL", "Gemini", "Vertex AI", "Maximizer CRM"] },
  { name: "Keystone", url: null, what: "Construction estimating platform (React, Node, Prisma, PostgreSQL, Microsoft 365 SSO) delivered forward-deployed to a construction client and running in production.", why: "Estimating lived in spreadsheets that could not scale or be audited.", stack: ["React", "Node", "Prisma", "PostgreSQL", "Microsoft 365 SSO"] },
  { name: "Apex", url: null, what: "Due-diligence research engine for private-equity buyers, forked from Meridian into its own codebase. Connectors to SEC EDGAR, CourtListener, FMCSA, OSHA, and Department of Labor wage-enforcement records feed dated primary facts that outrank web prose, and a self-hosted DeBERTa NLI verifier on a private L4 GPU, reachable only inside the VPC, checks every claim against its source. 877 automated tests.", why: "A diligence finding that cannot be traced to a public record is worthless to an investment committee.", stack: ["Python", "FastAPI", "SEC EDGAR", "CourtListener", "DeBERTa NLI", "L4 GPU", "Cloud Run", "VPC egress"] },
  { name: "Keyring", url: null, what: "Credential broker that lets Claude and teammates request shared credentials without the secret ever entering the conversation: an MCP server with its own OAuth 2.1 authorization server (PKCE, client ID metadata documents), one-time share links each sealed under a fresh key, and a self-hosted Vaultwarden vault.", why: "A password pasted into a chat lives in a transcript forever.", stack: ["TypeScript", "MCP", "OAuth 2.1", "Vaultwarden", "Firestore", "GCP"] },
  { name: "Datum", url: null, what: "Rendering engine that recolours architectural elevation drawings without ever letting a model author geometry. The planar arrangement of 11,340 CAD line segments yields 298 exact regions in 0.2 seconds, region IDs are content-derived hashes so inserting one never renumbers the rest, and customer names are removed by excluding their CAD layer, with the run failing closed if that cannot be proven.", why: "Every error in the manual process was a localization error, so geometry has to come from the drawing, not from a model.", stack: ["Python", "PyMuPDF", "Shapely", "Next.js", "WebGL2"] },
  { name: "Cadence", url: "https://heycadence.ai", what: "Meeting transcription on self-hosted Whisper inside a VPC, with diarized Gemini summaries.", why: "Meeting audio should never transit a third party.", stack: ["Whisper", "Gemini", "VPC"] },
  { name: "Maximizer MCP Server", url: null, what: "50 CRM tools over Model Context Protocol (TypeScript, Zod-typed schemas, stdio and streamable HTTP transports), covering search, upsert, batch writes and pipeline stage changes, plus a webhook receiver agents can poll.", why: "A chatbot that cannot act is a toy.", stack: ["TypeScript", "MCP", "Zod"] },
  { name: "Enterprise RAG deployment", url: null, what: "VPC-isolated retrieval-augmented generation for an enterprise client, with RBAC, PII and PHI redaction, and full audit logging on every retrieval.", why: "The data could not leave the client perimeter, and compliance needed to see every retrieval.", stack: ["RAG", "VPC isolation", "RBAC", "PII/PHI redaction", "Audit logging"] },
  { name: "Mozart", url: null, what: "Org-wide RAG assistant over Google Drive (FAISS, Firestore, Cloud Functions), plus LLM-generated follow-up automations for three manufacturing brands.", why: "Institutional knowledge sat buried in shared folders, and inbound leads waited overnight for a first reply.", stack: ["FAISS", "Firestore", "Cloud Functions", "Google Drive"] },
  { name: "Vistalyze", url: null, what: "Internal KPI and operations dashboard on Cloud Run with live Maximizer CRM integration.", why: "Leadership was flying blind between month-end reports.", stack: ["Cloud Run", "Maximizer CRM"] },
  { name: "Sonata Design", url: "https://sonatadesign.ca", what: "Marketing site with a built-in RAG assistant, Pinecone and OpenAI retrieval grounded in product galleries and guides, streamed with the Vercel AI SDK, sessions in Postgres, leads routed into n8n.", why: "Buyers ask the same product questions after hours, and the site should answer them and capture the lead.", stack: ["Pinecone", "OpenAI", "Vercel AI SDK", "PostgreSQL", "n8n"] },
  { name: "Empower Projects", url: "https://empowerprojects.ca", what: "Marketing site for a hurricane-resistant modular-home builder, with an interactive photorealistic 3D house (React Three Fiber, GLB models), scroll-driven motion (GSAP, Lenis), and GCS-backed model galleries.", why: "Modular homes are hard to picture from a floor plan, so let buyers walk the model in 3D.", stack: ["React Three Fiber", "GSAP", "Lenis", "GCS"] },
  { name: "Orchestrator", url: "https://orchestrator.ca", what: "The consultancy's own site (Next.js, React Three Fiber, Gemini API).", why: "The shop window should be built like the client work.", stack: ["Next.js", "React Three Fiber", "Gemini API"] },
  { name: "AutoPilot", url: null, what: "Browser automation on Claude Vision and Playwright, human-in-the-loop below 40 percent confidence.", why: "Unattended agents need trust boundaries and a human path when unsure.", stack: ["Claude Vision", "Playwright", "Cloud Run"] },
];

export const shippedCoda =
  "Plus 58 production n8n workflows executing more than 78,000 times a month across AP, CRM, lead capture, and reporting, because the alternative was hiring people to do data entry.";

export const skills = [
  {
    group: "AI / LLM Agents",
    items: ["Claude API", "OpenAI API", "Gemini", "Vertex AI", "MCP", "RAG", "LangChain", "Prompt engineering", "Agent evaluations", "NLI grounding verification", "Structured outputs", "Human-in-the-loop design"],
  },
  {
    group: "Computer Vision & ML",
    items: ["YOLOv11", "RF-DETR", "DINOv3", "Object detection", "Instance segmentation", "Roboflow", "PaddleOCR", "Tesseract", "LlamaParse", "OpenCV", "scikit-learn", "Whisper", "AssemblyAI", "FAISS", "Pinecone"],
  },
  {
    group: "Languages & Frameworks",
    items: ["Python", "TypeScript", "JavaScript", "React", "Next.js", "Node.js", "Express", "FastAPI", "tRPC", "Prisma", "Drizzle", "SQLAlchemy", "Zod"],
  },
  {
    group: "Cloud, Infra & Data",
    items: ["GCP", "Cloud Run", "Cloud Functions", "Cloud SQL", "Docker", "Kubernetes", "Nginx", "Vercel", "Firebase", "Supabase", "Azure", "GitHub Actions", "Datadog", "PostgreSQL", "MongoDB", "Redis"],
  },
  {
    group: "Integrations & Practice",
    items: ["QuickBooks Online", "Maximizer CRM", "Microsoft 365 SSO", "Google Workspace", "Stripe", "n8n", "OAuth2", "Multi-tenant SaaS", "RBAC design", "SOC 2 Type II", "OWASP audits"],
  },
];

export const capabilities = [
  { title: "Agentic and LLM systems", def: "Multi-agent research pipelines, MCP tool design, RAG, verification-gated synthesis.", proof: "Meridian and the BIOP application it powers, Apex with its authoritative-data connectors, Keyring (an OAuth 2.1 credential broker for AI agents), Mozart (org-wide RAG assistant over Google Drive), a production MCP server exposing 50 CRM tools, AutoPilot browser automation with human-in-the-loop escalation below 40 percent confidence." },
  { title: "Document intelligence", def: "OCR to LLM extraction with tiered fallbacks and self-learning correction.", proof: "The n8n invoice pipeline and Folio, its application rebuild with correction learning, ProQuote's parser registry normalizing 7 vendor quote formats, the Measure Sheet Extractor." },
  { title: "Computer vision and 3D", def: "Model training, detection, segmentation, and 3D generation in production.", proof: "EstimAgent's trained YOLOv11, RF-DETR, and DINOv3 models, Datum's geometry-locked rendering from CAD vector paths, the drone surveillance console, TRELLIS image-to-3D on cost-benchmarked GPU VMs, react-three-fiber 3D on the web." },
  { title: "Production automation", def: "Workflows treated like evaluated agents.", proof: "58 workflows, more than 78,000 monthly executions, test-case-validated parser changes, transcript-based root-causing." },
  { title: "Security and trust", def: "SOC 2 Type II program ownership, OWASP audits, multi-tenant architecture with VPC-isolated retrieval and PII and PHI redaction, per-tenant encrypted credentials, and cost-aware model routing.", proof: "Clever demos are cheap. Systems people trust with their operations are not." },
];

export const about =
  "Sameer Malek. Co-Founder and CIO of Orchestrator AI Systems in Calgary, and a software engineer at Sonata Design, a multi-brand design and manufacturing group. I work forward-deployed because the hard part of AI is never the model. It is the workflow, the data, the permissions, and the people, and you only see those from the inside.";

export const experience = [
  {
    role: "Chief Information Officer and Co-Founder",
    org: "Orchestrator AI Systems",
    period: "May 2025 to Present",
    blurb:
      "Lead AI Architect from May 2025, then Chief Information Officer from June 2026. A Calgary AI consultancy built on a forward-deployed model: work inside the client's business, own the problem from discovery through deployment, ship production systems. Estimating platforms, the Apex due-diligence research engine, Keyring (a credential broker for AI agents), the Datum geometry-locked rendering engine, enterprise RAG with VPC isolation and PII and PHI redaction, computer vision and 3D delivery, browser automation, a 50-tool MCP server, and the SOC 2 Type II readiness program.",
  },
  {
    role: "Software Engineer",
    org: "Sonata Design",
    period: "May 2025 to Present",
    blurb:
      "In practice the forward-deployed engineer for a multi-brand design and manufacturing group, owning its AI, automation, and product stack. FabricLab, ProQuote, the Meridian research engine, invoice automation at 700 to 1,000 invoices a month and Folio, its application rebuild, and 58 production n8n workflows.",
  },
  {
    role: "Full-Stack Developer",
    org: "Freelance, Calgary",
    period: "Apr 2024 to Dec 2024",
    blurb:
      "Led a team of five developers, mentored by a SAIT professor, to replace a wholesale tire and rim distributor's outdated systems with a B2B e-commerce platform (React, Node.js, Express, MongoDB, Stripe), because the client could not track inventory or take orders in real time.",
  },
];

export const education = {
  school: "Southern Alberta Institute of Technology (SAIT)",
  program: "Technical Diploma in Software Development",
  detail: "CGPA 3.72 / 4.00",
  period: "2023 to 2024",
};

export const certifications = [
  "Microsoft Azure Fundamentals (AZ-900)",
  "Introduction to Google Cloud Platform",
  "n8n: No Code AI Agent Builder",
];

export const contact = {
  heading: "If you're wrestling with your own demo-to-production gap, that is a conversation I'll always make time for.",
};
