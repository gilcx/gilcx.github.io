/**
 * Central content model for the portfolio.
 * All copy shown on the site lives here or in each page's own content
 * module, components stay presentational.
 */

export const site = {
  name: "Christopher Gil Icaza",
  role: "GPU infrastructure & systems engineer",
  tagline: "I build the systems behind useful AI.",
  summary:
    "GPU infrastructure engineer with over a year of professional experience deploying, benchmarking and optimizing multi-GPU LLM inference on NVIDIA A100 and H100 servers, from bare-metal PCIe bring-up down to request-level observability.",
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
    items: "vLLM, SGLang, LiteLLM, CUDA, NCCL, A100 / H100, RTX 3060 / 3090, PCIe, NVLink",
  },
  {
    title: "Agents & retrieval",
    items: "LangGraph, RAG, MCP, Qdrant",
  },
  {
    title: "Systems & infra",
    items: "Linux, Docker, Caddy, Git, NVML/DCGM, Prometheus, Grafana, NVIDIA driver management",
  },
  {
    title: "Networking",
    items: "TCP/IP, VPNs, reverse proxies, REST APIs, load balancing",
  },
  {
    title: "Languages",
    items: "Python, Bash, C/C++, JavaScript, SQL, Go",
  },
] as const;

/** On-this-page tables of contents for project case studies, keyed by route slug.
 *  Add an entry here to give a project page a sidebar rail; pages without an
 *  entry simply render the rail without a TOC. */
export const projectToc: Record<string, { href: string; label: string }[]> = {
  "kari-ai": [
    { href: "#overview", label: "Overview" },
    { href: "#hardware", label: "Hardware & cost" },
    { href: "#gpu-choice", label: "Why four 3060s" },
    { href: "#pcie", label: "PCIe & BIOS" },
    { href: "#p2p", label: "P2P research" },
    { href: "#gpu-unlock", label: "GPU Unlock" },
    { href: "#qwen4", label: "Qwen4 serving" },
    { href: "#benchmarks", label: "Benchmarks" },
    { href: "#assembly", label: "The build" },
    { href: "#printing", label: "Printed mounts" },
    { href: "#takeaways", label: "Takeaways" },
  ],
  "gil-nas": [
    { href: "#overview", label: "Overview" },
    { href: "#assembly", label: "Inside the build" },
    { href: "#storage", label: "Storage decisions" },
    { href: "#monitoring", label: "Observability" },
    { href: "#gateway", label: "Private gateway" },
    { href: "#integration", label: "Integration & results" },
    { href: "#credits", label: "Build credits" },
  ],
  kvwatch: [
    { href: "#overview", label: "The repeated prompt" },
    { href: "#views", label: "Prompts into responses" },
    { href: "#vram", label: "Where did my VRAM go?" },
    { href: "#queue", label: "Ten requests" },
    { href: "#speculative", label: "Speculative decoding" },
    { href: "#how-it-works", label: "How I built it" },
    { href: "#v2", label: "The V2 rewrite" },
    { href: "#decisions", label: "Trade-offs" },
    { href: "#try", label: "Try KVWatch" },
  ],
  handfluence: [
    { href: "#overview", label: "The short version" },
    { href: "#how-it-works", label: "Under the hood" },
    { href: "#recognition", label: "Recognition & handoff" },
  ],
  "arrow-dynamix": [
    { href: "#overview", label: "The short version" },
    { href: "#mechanics", label: "Gameplay systems" },
    { href: "#showcase", label: "From build to players" },
    { href: "#team", label: "The team" },
  ],
  "game-design-club": [
    { href: "#overview", label: "The short version" },
    { href: "#publishing", label: "Content architecture" },
    { href: "#quality", label: "Experience & quality" },
  ],
};

export const currentWork = {
  eyebrow: "Currently at Cerio",
  title: ["Software & Systems", "Engineering Intern"],
  dates: "AI Infrastructure · Sept 2025–present",
  focus: [
    { no: "01", title: "LLM inference", detail: "vLLM / SGLang / LiteLLM · A100 + H100" },
    { no: "02", title: "Agents & retrieval", detail: "LangGraph / RAG / MCP / Qdrant" },
    { no: "03", title: "Systems observability", detail: "KVWatch / GPU telemetry / request-level KV cache" },
    { no: "04", title: "Bare-metal & interconnects", detail: "PCIe bifurcation / NCCL SHM / GPU Unlock" },
  ],
} as const;

/** The kari-ai deep-dive, condensed for the home page. */
export const bareMetal = {
  eyebrow: "02 / Bare-metal depth",
  title: "Down to the PCIe registers.",
  intro:
    "My most recent project, kari-ai, pushes a decade-old X99-A consumer motherboard past its intended limits, using unofficial PCIe bifurcation, splitters, risers, and NVIDIA drivers to unlock GPU performance and experimental P2P communication, so that I can run four RTX 3060s as a single inference platform.",
  stats: [
    {
      value: "+70–74%",
      label: "Tensor Core throughput gained from GPU Unlock (TF32 / FP16 / BF16)",
    },
    {
      value: "481 tok/s",
      label: "Qwen4-35B-A3B output at 8 concurrent users, warm cache",
    },
    {
      value: "448K",
      label: "max context tokens (458,752) under FP8 KV cache",
    },
    {
      value: "0.95 GB/s",
      label: "root-port peer-read anomaly, isolated to PCIe port 00:01.0",
      tone: "crimson" as const,
    },
  ],
  points: [
    "NCCL transport bake-off: SHM outperformed P2P for TP4 all-reduce (1.80 vs 1.23 GB/s average), so production runs SHM, measured, not assumed.",
    "Enabled CUDA peer access on four stock-driver RTX 3060s with a patched kernel module: peer writes at 5.2–6.6 GB/s, GPU-side transfer latency under 1 µs.",
    "Traced a 72%-slow peer-read path through GPU swaps, bifurcation configs and six-pair sweeps to one CPU root port, a platform limit, not a bad card.",
    "Production stack: TP4 + expert parallelism, MTP-3 speculative decoding, FP8 KV cache, GPU Unlock + ReBAR on stock drivers.",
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
      "Four used RTX 3060s on a 40-lane X99 platform: 48GB of VRAM, UEFI PCIe bifurcation, and Qwen4-35B-A3B at TP4 + expert parallelism over NCCL SHM, up to 448K context.",
    tags: ["Debian", "vLLM", "Qwen4", "NCCL", "PCIe"],
    cta: "Explore the build",
  },
  {
    slug: "kvwatch",
    title: "KVWatch",
    category: "LLM Infrastructure / Open Source",
    context: "Cerio",
    description:
      "Your GPUs look full. Can you fit another request? See where vLLM puts GPU memory, how fast it reads prompts, and how much work the cache saves.",
    tags: ["Go", "React", "TypeScript", "Python", "vLLM"],
    cta: "Explore the dashboard",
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
    description: "React · Next.js · Tailwind · Sanity CMS",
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
    src: "/assets/kvwatch-v2-overview.png",
    alt: "KVWatch overview dashboard on four RTX 3060 GPUs",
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
      "Led deployment and internal rollout of a private vLLM platform serving internal users on NVIDIA A100 GPUs; evaluated SGLang and improved inference throughput 45% through parallelism, speculative decoding, quantization and long-context optimization.",
      "Benchmarked multi-GPU configurations and dynamic GPU pooling over composable optical infrastructure; investigated PCIe/NVLink communication, memory constraints, cold starts, time to first token, throughput and scaling bottlenecks.",
      "Built KVWatch, a Python GPU-health and observability platform across four AI servers, with a custom vLLM scheduler plugin and live dashboards for GPU memory, queue pressure, throughput, topology and per-request KV-cache utilization.",
      "Integrated LiteLLM as a unified inference gateway across multiple vLLM deployments: request routing, load balancing, session affinity and timeout-based failover.",
      "Hardened Linux/Docker inference and agent services with restricted privileges, read-only filesystems, authenticated reverse proxying and LAN/VPN access controls; documented deployment and troubleshooting for internal users.",
    ],
  },
  {
    org: "Queen's University",
    dates: "Sept 2024–Dec 2026",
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