/**
 * Central content model for the portfolio.
 * All copy shown on the site lives here or in each page's own content
 * module, components stay presentational.
 */

export const site = {
  name: "Christopher Gil Icaza",
  role: "GPU infrastructure & systems engineer",
  intro:
    "At Cerio, I deploy and benchmark language models on NVIDIA A100 and H100 servers. At home, I run Qwen on four used RTX 3060s plugged into a decade-old X99 motherboard.",
  email: "gilchristopher404@gmail.com",
  phone: "647-524-7296",
  phoneHref: "tel:+16475247296",
  linkedin: "https://linkedin.com/in/gilc",
  linkedinLabel: "linkedin.com/in/gilc",
  location: "Ottawa",
  currentEmployer: "Cerio",
} as const;

export const sideNav = [
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Education", href: "/#education" },
  { label: "Contact", href: "/#contact" },
] as const;

/** Desktop intro panel: what Christopher is doing right now. */
export const currentWork = {
  eyebrow: "Currently at Cerio",
  title: "Software & Systems Engineering Intern",
  dates: "AI Infrastructure · Sept 2025–present",
  detail:
    "I benchmark how language models scale across GPUs connected through Cerio's optical interconnect.",
  link: "More about my work at Cerio",
} as const;

/** Desktop highlights strip between the intro and Projects. */
export const highlights = [
  { strong: "Queen's University", note: "B.Comp. (Honours), expected April 2027" },
  { strong: "1st place · Handfluence", note: "Kingston's 2025 Mayor's Innovation Challenge" },
  { strong: "Teaching award", note: "Queen's Excellence in Teaching Assistance Award, 2025" },
] as const;

/** Compact toolkit at the bottom of the desktop rail: a summary of the tools
 *  used across the projects and experience, not an exhaustive skills matrix. */
export const toolkit = [
  {
    title: "AI Agents & GPUs",
    items: "vLLM, SGLang, LiteLLM, NCCL, CUDA, RAG, MCP",
  },
  {
    title: "Systems & Infra",
    items: "Linux, Docker, Caddy, Git, NVML/DCGM, Prometheus, Grafana",
  },
  {
    title: "Networking",
    items: "TCP/IP, VPNs, Nginx, Reverse Proxy, REST APIs",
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
    { href: "#overview", label: "What it runs" },
    { href: "#hardware", label: "Why four cards" },
    { href: "#build", label: "Making it fit" },
    { href: "#p2p", label: "The GPU experiment" },
    { href: "#gpu-unlock", label: "GPU Unlock" },
    { href: "#qwen4", label: "Serving setup" },
    { href: "#benchmarks", label: "Benchmarks" },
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
  description: string;
  context?: string;
};

/** Featured entries render as home-page cards with a call-to-action link. */
export type FeaturedProject = Project & { cta: string };

/** Featured trio on the home page: two cards plus one wide card. */
export const featuredProjects: FeaturedProject[] = [
  {
    slug: "kari-ai",
    title: "kari-ai",
    context: "Home lab",
    description:
      "I designed mounts for four RTX 3060s on an open frame. Their combined 48 GB of VRAM lets me run Qwen locally with vLLM.",
    cta: "See the build and benchmarks",
  },
  {
    slug: "kvwatch",
    title: "KVWatch",
    context: "Cerio · open source",
    description:
      "Your GPUs look full. Can you fit another request? KVWatch shows how much cache each vLLM request occupies and how many input tokens get reused when prompts share a prefix.",
    cta: "See KVWatch in action",
  },
  {
    slug: "gil-nas",
    title: "GIL-NAS",
    context: "Home lab",
    description:
      "My Raspberry Pi 5 runs a four-bay NAS. It mirrors my documents, monitors my home lab, and lets me connect from outside the house over WireGuard.",
    cta: "See the NAS hardware",
  },
];

/** Secondary list on the home page. */
export const moreWork: Project[] = [
  {
    slug: "handfluence",
    title: "Handfluence",
    description:
      "Our team built a prototype that recognizes ASL signs from a live camera feed. It took first place at Kingston's 2025 Mayor's Innovation Challenge.",
  },
  {
    slug: "arrow-dynamix",
    title: "Arrow Dynamix",
    description:
      "A puzzle platformer where arrows move objects and trigger switches. I worked on gameplay and object interactions on a team of four.",
  },
  {
    slug: "game-design-club",
    title: "Queen's Game Development Club website",
    description:
      "Club executives can publish members' projects through a CMS, without editing the website's code.",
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
    src: "/assets/gil-nas-enclosure-build.webp",
    alt: "Four drive bays in the black NAS enclosure beside an exposed red drive cage",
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
      "Led deployment and internal rollout of a private vLLM platform serving internal users on NVIDIA A100 GPUs; evaluated SGLang, and improved inference throughput by 45% through parallelism, speculative decoding, quantization and long-context optimization.",
      "Benchmarked multi-GPU configurations and dynamic GPU pooling over composable optical infrastructure; investigated PCIe/NVLink communication, memory constraints, cold starts, time to first token (TTFT), throughput and scaling bottlenecks.",
      "Built KVWatch, an open-source vLLM observability platform spanning four AI servers, because aggregate counters hid which requests filled the cache; its Python scheduler plugin, Go collector and React dashboard report per-request KV-cache occupancy, prefix-cache token reuse and time to first token.",
      "Integrated LiteLLM as a unified inference gateway across multiple vLLM deployments; evaluated request routing, load balancing, session affinity and timeout-based failover strategies.",
      "Hardened Linux/Docker inference and agent services using restricted privileges, read-only filesystems, authenticated reverse proxying and LAN/VPN access controls; documented deployment and troubleshooting procedures for internal users.",
    ],
  },
  {
    org: "Queen's University",
    dates: "Sept 2024–Dec 2026",
    role: "Teaching Assistant",
    body: "I helped students debug C programs and work through discrete math problems in tutorials and one-on-one. In Game Design I gave feedback on progress reports and C# Unity prototypes, bug-tested builds and reported what I found back to students. In Cognitive Science I read logic papers and reviewed students' CNN and neural-network work, from implementations to optimizations.",
    terms: [
      { course: "CISC102", name: "Discrete Math", dates: "Sept 2024–Jan 2025" },
      { course: "CISC226", name: "Game Design", dates: "Jan 2025–Jun 2025" },
      { course: "APSC141", name: "Programming for Engineers", dates: "Sept 2025–Jan 2026" },
      { course: "COGS100", name: "Cognitive Science", dates: "Apr 2026–Jun 2026" },
      { course: "APSC141", name: "Programming for Engineers", dates: "Sept 2026–Nov 2026" },
      { course: "CISC102", name: "Discrete Math", dates: "Sept 2026–Dec 2026" },
    ],
    note: "Queen's Excellence in Teaching Assistance Award · 2025",
    awardImage: {
      src: "/assets/ta-award-certificate.jpg",
      alt: "Framed 2025 Queen's School of Computing Teaching Assistant Award certificate presented to Christopher Gil Icaza",
      width: 1600,
      height: 1272,
    },
  },
] as const;

export const education = {
  school: "Queen's University",
  dates: "Expected April 2027",
  degree: "Bachelor of Computing (Honours), Computer Science",
  recognition: "Dean's Honour List, 2023–2026",
} as const;