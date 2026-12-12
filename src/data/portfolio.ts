export type ProjectAccentKey = "re" | "df" | "hs";

export interface ProjectMetric {
  label: string;
  value: string;
  subtext?: string;
  codeUrl?: string;
}

export interface FlowStep {
  label: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  badge: string;
  title: string;
  roleLine: string;
  hook: string;
  liveUrl: string;
  liveLabel: string;
  repoUrl?: string;
  accentKey: ProjectAccentKey;
  metrics: ProjectMetric[];
  inlineFlow: FlowStep[];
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
  availability:
    "Available immediately · Full-time AI / Full-Stack roles (Bengaluru / Remote)",
  education: "B.Tech CSE (AI & ML) · SRM University-AP (2022–2026)",
  email: "kirankumarkotapuri100@gmail.com",
  github: "https://github.com/kirankotapuri",
  linkedin: "https://linkedin.com/in/kiran-kumar-kotapuri-431967322",
  website: "https://kirankotapuri.vercel.app",
  avatarUrl: "/kiran-profile.jpg",
  resumeUrl: "/resume.pdf",
  demoVideoUrl: "https://youtu.be/UoDCfrdsIRk",
  demoEmbedUrl: "https://www.youtube-nocookie.com/embed/UoDCfrdsIRk?autoplay=1&rel=0",
};

export const HERO_FACTS = [
  { value: "3", label: "Live Systems" },
  { value: "90.31%", label: "Val Accuracy" },
  { value: "RLS", label: "Tenant Isolation" },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "real-estate-ai",
    number: "01",
    badge: "B2B SaaS · Flagship",
    title: "Osmida Real Estate AI (B2B SaaS)",
    roleLine: "Role: Solo Build (Architecture, ML, Frontend, Deployment)",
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
        codeUrl:
          "https://github.com/kirankotapuri/osmida-real-estate-ai/blob/main/supabase/migrations/osmida_conversation_lock.sql",
      },
      {
        label: "Tenant isolation",
        value: "Supabase RLS",
      },
    ],
    inlineFlow: [
      {
        label: "WhatsApp Webhook",
        detail:
          "Meta Cloud API POSTs incoming text & voice payloads to /api/whatsapp/webhook, mapping phone_number_id to the tenant in osmida_clients.",
      },
      {
        label: "n8n Router",
        detail:
          "3_whatsapp_router.json & 1_message_processor.json enforce quiet hours, check ai_bot_active, and route audio notes to Whisper STT.",
      },
      {
        label: "n8n LangChain + PGVector",
        detail:
          "LangChain agent nodes query PGVector property/RERA embeddings and Postgres Chat Memory for context-aware buyer responses.",
      },
      {
        label: "PG Lock (90s)",
        detail:
          "Table osmida_conversation_lock acquires a 90-second lock while osmida_message_buffer batches rapid messages over a 4s window to prevent duplicate AI replies.",
      },
      {
        label: "Next.js + Recharts",
        detail:
          "RBAC-protected agency portal displays Recharts 3.9 analytics, lead transcripts, site visits, and AI Lead Coach closing tips.",
      },
    ],
    deepDive: [
      "Eliminated duplicate/racing LLM replies under burst WhatsApp traffic using a 4s debounce buffer (osmida_message_buffer) and 90s lock (osmida_conversation_lock).",
      "Guaranteed zero cross-tenant data leakage across osmida_clients, re_buyer_leads, and re_site_visits via PostgreSQL RLS policies and @supabase/ssr RBAC middleware.",
      "Automated multi-lingual lead qualification through n8n LangChain agent nodes backed by PGVector RAG, Postgres Chat Memory, and Whisper voice-note transcription.",
      "Shipped an AI Lead Coach API (/api/ai/lead-coach) with deterministic Smart Playbook fallback, Recharts 3.9 analytics, and automated visit-reminder crons.",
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
    roleLine: "Role: Solo Build (Architecture, ML, Frontend, Deployment)",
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
      {
        label: "12 Browser Keyframes",
        detail:
          "HTML5 <video> + <canvas> extracts up to 12 evenly spaced JPEG keyframes in the browser, shrinking 250 MB videos to a ~500 KB payload.",
      },
      {
        label: "Cloudflare Tunnel",
        detail:
          "Routes HTTPS inference requests from the Vercel Next.js UI to the containerized FastAPI server on free-tier infrastructure.",
      },
      {
        label: "Haar Face Crop",
        detail:
          "OpenCV frontal-face Haar cascade crops the largest face with a 20% margin, falling back to an upper-center square crop if missed.",
      },
      {
        label: "ResNet + CLIP + 2D FFT",
        detail:
          "Stacks frames into a single [N, 3, 224, 224] batch across ResNet50 (2048-d), CLIP ViT-B/32 (512-d), and RadialFrequencyExtractor (32-bin 2D FFT).",
      },
      {
        label: "GradCAM + Verdict",
        detail:
          "DiffusionAwareFusionClassifier outputs calibrated probabilities alongside selective ResNet50 layer4[-1] GradCAM and 128×128 inferno FFT maps.",
      },
    ],
    deepDive: [
      "Closed the diffusion gap: 0.1579 AUC to 90.31% validation accuracy by adding a 2D FFT branch (RadialFrequencyExtractor + DiffusionAwareFusionClassifier).",
      "Boosted cross-dataset F1 by +8.7% over attention fusion via L2-normalized scalar fusion across frozen CLIP ViT-B/32 and ResNet50 embeddings.",
      "Cut video upload payloads from 250 MB to ~500 KB using browser-side HTML5 keyframe extraction (12 frames) with 3–5× faster batched CPU inference.",
      "Served selective ResNet50 GradCAM (layer4[-1]) and 128×128 inferno 2D FFT spectra via Hugging Face Hub caching, Docker, and Cloudflare Tunnel.",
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
    roleLine: "Role: Solo Build (Architecture, ML, Frontend, Deployment)",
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
      {
        label: "Customer Booking",
        detail:
          "Next.js App Router flow (/book) lets Nellore customers select services (₹199/hr), locality, slot, and cash or online payment.",
      },
      {
        label: "Razorpay + MSG91",
        detail:
          "Creates Razorpay orders/payment links with signature verification and sends OTP + booking confirmations via MSG91 and WhatsApp Cloud API.",
      },
      {
        label: "Locality-to-Hub Match",
        detail:
          "lib/partnerMatching.ts ranks approved, online partners deterministically by direct locality match, hub proximity, rating, and completed jobs.",
      },
      {
        label: "Partner PWA (scrypt)",
        detail:
          "Secured with 4-digit scrypt PINs, timing-safe checks, 12h HttpOnly SameSite=Strict cookies, DB lockouts, and API-level OTP redaction.",
      },
      {
        label: "Admin Ops + AI Triage",
        detail:
          "Operations dashboard manages bookings, workers, finance, and Anthropic-assisted complaint triage with deterministic fallbacks.",
      },
    ],
    deepDive: [
      "Automated end-to-end service dispatch across 3 Next.js 16 portals (Customer, Partner PWA, Admin Ops) and 30 API routes using locality-to-hub partner matching.",
      "Eliminated partner impersonation and OTP leaks using scrypt PIN hashing, timing-safe checks, 12h HttpOnly SameSite=Strict cookies, and DB-backed lockouts.",
      "Enabled online & cash settlements via Razorpay orders, payment links, and signature verification alongside MSG91, WhatsApp Cloud API, Resend, and FCM alerts.",
      "Accelerated ops triage using Anthropic AI intent parsing and complaint triage with deterministic rule-based fallbacks.",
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
