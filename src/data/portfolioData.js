export const CORE_STACK = [
  {
    domain: "Backend Systems",
    color: "#4ade80",
    tools: [
      { name: "Node.js", depth: "primary", note: "Production APIs, clustering, async orchestration" },
      { name: "Express.js", depth: "primary", note: "REST, middleware design, auth pipelines" },
      { name: "PostgreSQL", depth: "strong", note: "Schema design, transactions, indexing strategies" },
      { name: "MongoDB", depth: "strong", note: "Document modeling, aggregation pipelines" },
      { name: "Redis", depth: "working", note: "Caching layers, session management" },
      { name: "GraphQL", depth: "working", note: "Schema-first API design" },
    ],
  },
  {
    domain: "Applied AI / ML",
    color: "#a78bfa",
    tools: [
      { name: "Python", depth: "primary", note: "ML pipelines, data processing, scripting" },
      { name: "LangChain", depth: "strong", note: "RAG pipelines, agent orchestration" },
      { name: "FastAPI", depth: "strong", note: "High-performance ML inference APIs" },
      { name: "FAISS", depth: "working", note: "Vector similarity search, embedding storage" },
      { name: "OpenAI API", depth: "strong", note: "Prompt engineering, function calling" },
      { name: "Hugging Face", depth: "working", note: "Model fine-tuning, inference pipelines" },
    ],
  },
  {
    domain: "Infra & DevOps",
    color: "#60a5fa",
    tools: [
      { name: "Docker", depth: "strong", note: "Containerization, multi-service compose" },
      { name: "GitHub Actions", depth: "strong", note: "CI/CD pipelines, automated testing" },
      { name: "Nginx", depth: "working", note: "Reverse proxy, load balancing basics" },
      { name: "Vercel / Neon", depth: "working", note: "Deployment, managed Postgres" },
    ],
  },
  {
    domain: "Frontend (supporting)",
    color: "#fb923c",
    tools: [
      { name: "React / Next.js", depth: "strong", note: "Full-stack apps, SSR, client state" },
      { name: "TypeScript", depth: "strong", note: "Type-safe APIs and frontend code" },
      { name: "Tailwind CSS", depth: "primary", note: "Utility-first, rapid UI" },
    ],
  },
];

export const DEPTH_META = {
  primary:  { label: "primary",  bar: 4, color: "#4ade80" },
  strong:   { label: "strong",   bar: 3, color: "#60a5fa" },
  working:  { label: "working",  bar: 2, color: "#555"    },
};

export const PROJECTS = [
  {
    id: "directive-48",
    name: "Directive 48",
    tagline: "AI-Driven Semantic Search for Postgraduate Opportunities",
    domain: "Applied AI · Search Infrastructure",
    accentColor: "#a78bfa",
    description: "Semantic search platform that matches researchers to global postgraduate programs using vector embeddings and LLM-ranked results. Built to handle ambiguous, natural-language queries where keyword search completely fails.",
    engineeringNote: {
      decision: "FAISS over Pinecone",
      why: "Dataset fits in memory (~50k embeddings), latency target was <80ms, and I didn't want a managed service dependency for a self-hosted MVP. FAISS flat index with cosine similarity hit 40ms p95. Would revisit at 500k+ records.",
    },
    stack: ["FastAPI", "LangChain", "FAISS", "OpenAI API", "PostgreSQL", "Next.js"],
    github: "https://github.com/IshtiakSaad/directive-48-mvp-frontend",
    backend: "https://github.com/IshtiakSaad/directive-48-mvp-backend",
  },
  {
    id: "indie-circuit",
    name: "Indie Circuit",
    tagline: "Vertically Scalable Platform with Distributed Auth",
    domain: "Backend Systems · Platform Architecture",
    accentColor: "#4ade80",
    description: "Service-oriented platform built around clean data boundaries and role-based access control. Designed for the assumption that the auth system will be abused and the data model will need to evolve without breaking running services.",
    engineeringNote: {
      decision: "JWT + refresh token rotation over session store",
      why: "Stateless auth scales horizontally without a shared Redis session store. Refresh token rotation means a stolen token has a short blast radius. Trade-off: can't instantly invalidate all sessions on compromise — acceptable for this threat model.",
    },
    stack: ["Node.js", "Express", "MongoDB", "Docker", "JWT", "React"],
    github: "https://github.com/IshtiakSaad/indie-circuit-frontend-v2",
  },
  {
    id: "isaved",
    name: "iSaved",
    tagline: "Personal Knowledge Curation with Fast Retrieval",
    domain: "Full Stack · Productivity",
    accentColor: "#60a5fa",
    description: "Resource capture and retrieval tool focused on sub-100ms search across tagged personal knowledge bases. The constraint that shaped every decision: retrieval has to feel instant or users stop trusting it.",
    engineeringNote: {
      decision: "Client-side fuzzy search over server search endpoint",
      why: "With a dataset that fits in a single user's browser (~2–5k items), a server round-trip adds 80–200ms of latency for zero benefit. Loaded the index once, searched locally with a trie. Server endpoint reserved for cross-device sync.",
    },
    stack: ["React", "Firebase", "Tailwind CSS", "TypeScript"],
    github: "https://github.com/IshtiakSaad/iSaved",
  },
  {
    id: "cad-contest",
    name: "CAD Contest Platform",
    tagline: "Competition Management with Real-Time Leaderboards",
    domain: "Full Stack · Event Systems",
    accentColor: "#fb923c",
    description: "End-to-end competition management system for engineering events. Handles concurrent judge submissions, prevents double-scoring race conditions, and surfaces live results to ~200 concurrent participants.",
    engineeringNote: {
      decision: "Optimistic locking on score submissions",
      why: "Multiple judges scoring simultaneously caused inconsistent totals in early testing. Added a version field to each submission document — if two writes conflict, one fails and retries. Simple, no distributed lock overhead for this scale.",
    },
    stack: ["React", "Node.js", "MongoDB", "Express", "Socket.io"],
    github: "https://github.com/IshtiakSaad/CAD-Contest-Client-v1",
  },
];
