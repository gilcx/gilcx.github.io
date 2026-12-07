/**
 * Central content model for the portfolio.
 * All copy shown on the site lives here or in each page's own content
 * module — components stay presentational.
 */

export const site = {
  name: "Christopher Gil Icaza",
  monogram: "cg.",
  role: "AI & systems engineer",
  tagline: "I build the systems behind useful AI.",
  summary:
    "From multi-GPU inference to real-time computer vision, I turn complex workloads into practical, observable tools.",
  email: "gilchristopher404@gmail.com",
  phone: "647-524-7296",
  phoneHref: "tel:+16475247296",
  linkedin: "https://linkedin.com/in/gilc",
  linkedinLabel: "linkedin.com/in/gilc",
  location: "Ottawa",
  currentEmployer: "Cerio",
  footerNote: "Thoughtful software. Useful systems.",
} as const;

export const sideNav = [
  { no: "01", label: "Work", href: "/#projects" },
  { no: "02", label: "Experience", href: "/#experience" },
  { no: "03", label: "Contact", href: "/#contact" },
] as const;

export const toolkit = [
  {
    title: "AI & GPU",
    items: "vLLM, SGLang, PyTorch, TensorFlow, A100, NVLink",
  },
  {
    title: "Agents & retrieval",
    items: "LangGraph, RAG, MCP, Qdrant",
  },
  {
    title: "Systems & infra",
    items: "Linux, Docker, Caddy, NVML/DCGM, Prometheus, Grafana",
  },
  {
    title: "Languages & web",
    items: "Python, C/C++, Java, JavaScript, SQL",
  },
] as const;

export const currentWork = {
  eyebrow: "Currently at Cerio",
  title: ["Software & Systems", "Engineering Intern"],
  dates: "AI Infrastructure · Sept 2025–present",
  focus: [
    { no: "01", title: "LLM inference", detail: "vLLM / SGLang / NVIDIA A100" },
    { no: "02", title: "Agents & retrieval", detail: "LangGraph / RAG / MCP / Qdrant" },
    { no: "03", title: "Systems observability", detail: "KV cache / GPU telemetry / Python" },
  ],
} as const;

export const highlights = [
  {
    label: "Education",
    strong: "Queen's University",
    note: "B.Comp. (Honours) · Expected Apr 2027",
  },
  {
    label: "Award-winning work",
    strong: "1st place · Handfluence",
    note: "Mayor's Innovation Challenge 2025",
  },
  {
    label: "Beyond building",
    strong: "Teaching excellence",
    note: "Queen's Teaching Assistance Award 2025",
  },
] as const;

export type ProjectSlug =
  | "kari-ai"
  | "kvwatch"
  | "handfluence"
  | "gil-nas"
  | "arrow-dynamix"
  | "game-design-club";

export type Project = {
  slug: ProjectSlug;
  title: string;
  category: string;
  context: string;
  description: string;
  tags: string[];
  cta: string;
};

/** Featured pair on the home page. */
export const featuredProjects: Project[] = [
  {
    slug: "kari-ai",
    title: "kari-ai",
    category: "Multi-GPU / LLM infrastructure",
    context: "Personal",
    description:
      "Four used RTX 3060s on a 40-lane X99 platform: 48GB of VRAM, UEFI bifurcation, 3D-printed mounts, and long-context Qwen3.8-27B serving with vLLM.",
    tags: ["Debian", "vLLM", "HyperQwen", "PCIe", "3D printing"],
    cta: "Explore the build",
  },
  {
    slug: "kvwatch",
    title: "KVWatch",
    category: "Observability / Internal tool",
    context: "Cerio",
    description:
      "From live inference metrics to individual requests. Three focused views connect latency, throughput, GPU memory, and request-level KV-cache usage.",
    tags: ["Python", "vLLM", "NVML", "Prometheus"],
    cta: "Explore the system",
  },
];

/** Secondary grid on the home page. */
export const moreWork: Project[] = [
  {
    slug: "handfluence",
    title: "Handfluence",
    category: "Applied ML",
    context: "",
    description: "TensorFlow · MediaPipe · ASL",
    tags: [],
    cta: "",
  },
  {
    slug: "gil-nas",
    title: "GIL-NAS",
    category: "Systems & hardware",
    context: "",
    description: "Raspberry Pi 5 · Docker · Grafana",
    tags: [],
    cta: "",
  },
  {
    slug: "arrow-dynamix",
    title: "Arrow Dynamix",
    category: "Game development",
    context: "",
    description: "Unity · C# · Game design",
    tags: [],
    cta: "",
  },
  {
    slug: "game-design-club",
    title: "Queen's Game Dev Club",
    category: "Full-stack development",
    context: "",
    description: "React · Tailwind · Sanity CMS",
    tags: [],
    cta: "",
  },
];

/** Thumbnail + alt text for the more-work grid. */
export const moreWorkThumbs: Record<ProjectSlug, { src: string; alt: string }> = {
  "kari-ai": {
    src: "/assets/ai-server-finished-front.webp",
    alt: "The kari-ai open frame with RTX 3060 GPUs held by yellow 3D-printed supports",
  },
  kvwatch: {
    src: "/assets/kvwatch-overview.png",
    alt: "KVWatch overview dashboard",
  },
  handfluence: {
    src: "/assets/handfluence-name-prediction.png",
    alt: "Handfluence recognizing a signed word from live hand landmarks",
  },
  "gil-nas": {
    src: "/assets/project-gil-nas.png",
    alt: "Custom four-bay GIL-NAS enclosure",
  },
  "arrow-dynamix": {
    src: "/assets/arrow-gameplay-4.png",
    alt: "Arrow Dynamix dungeon gameplay",
  },
  "game-design-club": {
    src: "/assets/qgdc-landing-page.png",
    alt: "Queen's Game Development Club website",
  },
};

export const experience = [
  {
    org: "Cerio",
    dates: "Sept 2025–present",
    role: "Software & Systems Engineering Intern · AI Infrastructure",
    bullets: [
      "Benchmark and optimize LLM inference on NVIDIA A100 GPUs: multi-GPU parallelism, quantization, speculative decoding, and long-context workloads.",
      "Build private RAG and agent workflows with LangGraph, Qdrant, and MCP, backed by vLLM and SGLang.",
      "Engineer KVWatch to diagnose GPU memory, queue pressure, and request-level KV-cache usage across servers.",
    ],
  },
  {
    org: "Queen's University",
    dates: "Sept 2024–Apr 2025",
    role: "Teaching Assistant · C Programming & Discrete Mathematics",
    body: "Supported students in programming, algorithms, logic, and debugging through tutorials and one-on-one technical guidance.",
    note: "Queen's Excellence in Teaching Assistance Award · 2025",
  },
] as const;

export const education = {
  school: "Queen's University",
  degree: "Bachelor of Computing",
  degreeAccent: "(Honours)",
  major: "Computer Science",
  facts: [
    { label: "Expected graduation", value: "April 2027" },
    { label: "Academic recognition", value: "Dean's Honour List", accent: "2023–2026" },
  ],
} as const;