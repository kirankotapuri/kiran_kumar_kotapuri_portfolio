export type ProjectAccentKey = "re" | "df" | "hs";

export interface ProjectMetric {
  label: string;
  value: string;
  subtext?: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  badge: string;
  title: string;
  hook: string;
  liveUrl: string;
  liveLabel: string;
  repoUrl?: string;
  accentKey: ProjectAccentKey;
  metrics: ProjectMetric[];
  inlineFlow: string[];
  deepDive: string[];
  techStack: string[];
  mermaidDiagram: string;
  architectureCaption: string;
}

export const PROJECT_DOT_CLASS: Record<ProjectAccentKey, string> = {
  re: "bg-re",
  df: "bg-df",
  hs: "bg-hs",
};

export const PROFILE = {
  name: "Kiran Kumar Kotapuri",
  shortName: "K. Kiran Kumar",
  role: "AI Systems & Full-Stack SaaS Engineer",
  location: "Bangalore, India",
  availability: "Available immediately · Full-time AI / Full-Stack roles (Bengaluru / Remote)",
  education: "B.Tech CSE (AI & ML) · SRM University-AP (2022–2026)",
  email: "kirankumarkotapuri100@gmail.com",
  github: "https://github.com/kirankotapuri",
  linkedin: "https://linkedin.com/in/kiran-kumar-kotapuri-431967322",
  website: "https://kirankotapuri.vercel.app",
  avatarUrl: "/kiran-profile.jpg",
  resumeUrl: "/resume.pdf",
  demoVideoUrl: "", // Paste your 2-min Loom / YouTube share URL once recorded
};

export const HERO_FACTS = [
  { value: "3", label: "Live systems" },
  { value: "90s Lock", label: "Zero duplicate replies", subtext: "(osmida_conversation_lock)" },
  { value: "Free-tier", label: "ML hosting" },
  { value: "SRM-AP '26", label: "B.Tech CSE (AI & ML)" },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "real-estate-ai",
    number: "01",
    badge: "B2B SaaS · Flagship",
    title: "Osmida Real Estate AI (B2B SaaS)",
    hook: "A multi-tenant WhatsApp AI SaaS with PostgreSQL RLS isolation, n8n LangChain + pgvector RAG, and an AI Lead Coach with deterministic playbook fallback.",
    liveUrl: "https://realestate.osmida.com",
    liveLabel: "realestate.osmida.com",
    accentKey: "re",
    metrics: [
      {
        label: "Debounce buffer",
        value: "4.0s",
        subtext: "(osmida_message_buffer)",
      },
      {
        label: "Postgres lock",
        value: "90s Lock",
        subtext: "(osmida_conversation_lock)",
      },
      {
        label: "Tenant isolation",
        value: "Supabase RLS",
      },
    ],
    inlineFlow: [
      "WhatsApp Webhook",
      "n8n Router",
      "n8n LangChain + PGVector",
      "PG Lock (90s)",
      "Next.js + Recharts",
    ],
    deepDive: [
      "Enforced multi-tenant isolation across osmida_clients, re_buyer_leads, and re_site_visits via PostgreSQL RLS policies and @supabase/ssr RBAC middleware.",
      "Orchestrated WhatsApp Cloud API webhooks through n8n's LangChain agent nodes backed by PGVector RAG, Postgres Chat Memory, and a 4s buffer (osmida_message_buffer) / 90s lock (osmida_conversation_lock).",
      "Built an AI Lead Coach API (/api/ai/lead-coach) returning buyer_intent, key_gap, and closing_tips with a deterministic Smart Playbook fallback, plus Recharts analytics and visit-reminder crons.",
    ],
    techStack: [
      "Next.js 16",
      "Supabase (RLS)",
      "PGVector RAG",
      "n8n (LangChain)",
      "OpenAI",
      "Recharts 3.9",
      "PM2 + Nginx",
    ],
    architectureCaption:
      "Multi-tenant WhatsApp webhook routing into n8n LangChain + PGVector RAG, synced to RBAC-protected Next.js portals.",
    mermaidDiagram: `flowchart LR
  WA["WhatsApp Cloud API"] -->|POST /api/whatsapp/webhook| N8N["n8n Router & Error Handler"]
  N8N --> AGENT["LangChain AI Agent"]
  AGENT <-->|Semantic Search| VEC["PGVector Property RAG"]
  AGENT <-->|Memory + SQL| PG["Supabase PostgreSQL (RLS)"]
  PG -->|90s Lock + 4s Buffer| AGENT
  AGENT -->|Reply / Escalation| WA
  PG <-->|RBAC Middleware| DASH["Next.js 16 + Recharts Portal"]
  DASH <-->|OpenAI / Playbook| COACH["/api/ai/lead-coach"]`,
  },
  {
    id: "deepfake-forensic",
    number: "02",
    badge: "ML Engineering · Computer Vision",
    title: "DeepfakeForensic AI",
    hook: "An end-to-end deepfake detection system solving cross-dataset generalization and the Diffusion Gap with a 3-branch 2D FFT Radial Frequency Adapter.",
    liveUrl:
      "https://deepfake-detection-project-6bg2u3au8-kirankotapuris-projects.vercel.app",
    liveLabel: "Live ML System",
    accentKey: "df",
    metrics: [
      { label: "Val acc (v2 3-branch)", value: "90.31%" },
      { label: "Scalar fusion F1 gain", value: "+8.7% F1" },
      { label: "CLIP baseline AUC (diffusion)", value: "0.1579 AUC" },
    ],
    inlineFlow: [
      "12 Browser Keyframes",
      "Cloudflare Tunnel",
      "Haar Face Crop",
      "ResNet + CLIP + 2D FFT",
      "GradCAM + Verdict",
    ],
    deepDive: [
      "Built browser-side HTML5 keyframe extraction (up to 12 frames from 250 MB videos, ~500 KB payload) feeding a batched [N, 3, 224, 224] FastAPI + PyTorch pipeline (3–5× faster CPU inference).",
      "Solved the Diffusion Gap (where GAN-trained CLIP collapsed to 0.1579 AUC) via RadialFrequencyExtractor (32-bin azimuthal 2D FFT) and DiffusionAwareFusionClassifier, reaching 90.31% val accuracy (+8.7% F1 scalar fusion gain).",
      "Served selective ResNet50 GradCAM (layer4[-1]) and 128×128 inferno 2D FFT spectra via Hugging Face Hub caching, Docker, and Cloudflare Tunnel with free-tier ML hosting.",
    ],
    techStack: [
      "PyTorch",
      "FastAPI",
      "CLIP ViT-B/32",
      "ResNet50 + GradCAM",
      "2D FFT",
      "Docker + CI",
      "Cloudflare Tunnel",
    ],
    architectureCaption:
      "Browser keyframe extraction into batched FastAPI inference (ResNet50 + CLIP + 32-bin 2D FFT) with selective GradCAM.",
    mermaidDiagram: `flowchart LR
  UI["Next.js 16 UI (12 Keyframes)"] -->|~500 KB JPEG Batch| CF["Cloudflare Tunnel (Free-tier)"]
  CF --> API["FastAPI POST /analyze"]
  API -->|Haar Crop + Batch| BACK["ResNet50 + CLIP ViT-B/32"]
  API -->|Azimuthal Power| FFT["RadialFrequencyExtractor (2D FFT)"]
  BACK --> FUSION["DiffusionAwareFusionClassifier"]
  FFT --> FUSION
  FUSION -->|GradCAM + Inferno FFT| UI
  HF["Hugging Face Hub"] -.->|Cached Checkpoints| API`,
  },
  {
    id: "home-services",
    number: "03",
    badge: "Platform Architecture · 3-Portal SaaS",
    title: "Osmida Home Services (Multi-Portal Platform)",
    hook: "A 3-portal Nellore home-services platform with deterministic locality-to-hub dispatch, scrypt-hardened Partner PWA, Razorpay, and AI ops tools.",
    liveUrl: "https://home.osmida.com",
    liveLabel: "home.osmida.com",
    repoUrl: "https://github.com/kirankotapuri/osmida_home_services",
    accentKey: "hs",
    metrics: [
      { label: "Architecture", value: "3 Portals · 30 APIs" },
      { label: "Partner Auth", value: "scrypt + HttpOnly" },
      { label: "Payments & Comms", value: "Razorpay + MSG91" },
    ],
    inlineFlow: [
      "Customer Booking",
      "Razorpay + MSG91",
      "Locality-to-Hub Match",
      "Partner PWA (scrypt)",
      "Admin Ops + AI Triage",
    ],
    deepDive: [
      "Architected 3 Next.js 16 portals (Customer, Partner PWA, Admin Ops) across 30 API routes with deterministic locality-to-hub partner matching (lib/partnerMatching.ts).",
      "Hardened Partner auth with scrypt PIN hashing, timing-safe comparison, signed 12h HttpOnly SameSite=Strict cookies, DB-backed lockouts, and OTP redaction.",
      "Integrated Razorpay orders, payment links, and signature verification, MSG91 SMS, WhatsApp Cloud API, Resend, FCM Web Push, and Anthropic AI ops tools (intent parsing, complaint triage) with deterministic fallbacks.",
    ],
    techStack: [
      "Next.js 16",
      "TypeScript 5",
      "Supabase",
      "Razorpay",
      "MSG91 + WhatsApp",
      "Anthropic AI",
      "PWA",
    ],
    architectureCaption:
      "Customer, scrypt-secured Partner PWA, and Admin Ops portals connected via locality-to-hub dispatch and multi-channel notifications.",
    mermaidDiagram: `flowchart TD
  CUST["Customer Portal (/book)"] -->|Order + Booking| API["Next.js 30 API Routes"]
  PART["Partner PWA (/partner · scrypt + HttpOnly)"] -->|Status + Job Actions| API
  ADMIN["Admin Ops (/admin)"] -->|Overrides + Settings| API
  API --> MATCH["Deterministic Locality-to-Hub Match"]
  MATCH --> DB["Supabase PostgreSQL"]
  API -->|Payments| RZP["Razorpay Orders + Verify"]
  API -->|Alerts| COMMS["MSG91 / WhatsApp / Resend / FCM"]
  API -->|Triage| AI["Anthropic + Rule Fallback"]`,
  },
];

export interface TechStackItem {
  name: string;
  projectTag: string;
  projectId: string;
  accentKey: ProjectAccentKey;
}

export interface TechCategory {
  title: string;
  items: TechStackItem[];
}

export const TECH_STACK: TechCategory[] = [
  {
    title: "AI & ML",
    items: [
      { name: "n8n (LangChain + PGVector)", projectTag: "Osmida AI", projectId: "real-estate-ai", accentKey: "re" },
      { name: "OpenAI & Anthropic", projectTag: "Osmida / Home", projectId: "real-estate-ai", accentKey: "re" },
      { name: "PyTorch + 2D FFT", projectTag: "Deepfake AI", projectId: "deepfake-forensic", accentKey: "df" },
      { name: "CLIP, ResNet50 & GradCAM", projectTag: "Deepfake AI", projectId: "deepfake-forensic", accentKey: "df" },
    ],
  },
  {
    title: "Frontend",
    items: [
      { name: "Next.js 16 App Router", projectTag: "All 3 Systems", projectId: "real-estate-ai", accentKey: "re" },
      { name: "React 19 & TypeScript", projectTag: "All 3 Systems", projectId: "home-services", accentKey: "hs" },
      { name: "Tailwind CSS 4 & PWA", projectTag: "Home Services", projectId: "home-services", accentKey: "hs" },
      { name: "Recharts & Framer Motion", projectTag: "Osmida AI", projectId: "real-estate-ai", accentKey: "re" },
    ],
  },
  {
    title: "Backend & Data",
    items: [
      { name: "Supabase (RLS + SSR)", projectTag: "Osmida AI", projectId: "real-estate-ai", accentKey: "re" },
      { name: "Python & FastAPI", projectTag: "Deepfake AI", projectId: "deepfake-forensic", accentKey: "df" },
      { name: "n8n Workflows", projectTag: "Osmida AI", projectId: "real-estate-ai", accentKey: "re" },
      { name: "Razorpay, MSG91 & WA", projectTag: "Home Services", projectId: "home-services", accentKey: "hs" },
    ],
  },
  {
    title: "DevOps & Edge",
    items: [
      { name: "Vercel + GitHub Actions", projectTag: "Deepfake AI", projectId: "deepfake-forensic", accentKey: "df" },
      { name: "Docker & PM2 / Nginx", projectTag: "Osmida / Deepfake", projectId: "real-estate-ai", accentKey: "re" },
      { name: "Cloudflare Tunnel", projectTag: "Deepfake AI", projectId: "deepfake-forensic", accentKey: "df" },
      { name: "Hugging Face Hub", projectTag: "Deepfake AI", projectId: "deepfake-forensic", accentKey: "df" },
    ],
  },
];
