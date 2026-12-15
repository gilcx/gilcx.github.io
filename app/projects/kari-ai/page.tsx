import type { Metadata } from "next";
import { ZoomImage } from "@/components/shared/ZoomImage";
import { Breadcrumb, ProjectEnd } from "@/components/case/CaseHero";
import { CaseSection, TechnicalNotes } from "@/components/case/sections";

export const metadata: Metadata = {
  title: "kari-ai",
  description:
    "I built a local AI server with four used RTX 3060s, designed mounts for an old X99 board and tested how the GPUs should share work.",
};

/* ---------------------------------- data ---------------------------------- */

const RESULTS = [
  { value: "48 GB", label: "Total VRAM across four 12 GB cards", gold: false },
  { value: "C$1,819", label: "Original parts ledger, including one card I owned", gold: false },
  { value: "6", label: "Simultaneous requests during the site migration", gold: false },
  { value: "363.6K", label: "Combined active context during the migration", gold: true },
];

const LEDGER = [
  { label: "4 x RTX 3060 12GB (used)", value: "C$1,210" },
  { label: "X99 motherboard + i7-5960X", value: "C$182" },
  { label: "Thermaltake Toughpower Grand RGB 1200W", value: "C$140" },
  { label: "1TB NVMe SSD", value: "C$120" },
  { label: "Open-air frame", value: "C$87" },
  { label: "64GB DDR4", value: "C$80" },
  { label: "Total component value", value: "C$1,819", total: true },
];

const OBSERVED_LINKS: [string, string][] = [
  ["GPU 0", "x16 · Gen3 · PCIEX16_1 slot, direct"],
  ["GPU 1", "x8 · Gen3 · PCIEX16_3 bifurcated, via Gen4 riser"],
  ["GPU 2", "x8 · Gen3 · PCIEX16_3 bifurcated, via Gen4 riser"],
  ["GPU 3", "x8 · Gen3 · PCIEX16_4 slot, direct (16-lane slot wired x8)"],
  ["NVMe", "x4 · Gen2 · chipset-attached, outside the 40-lane CPU budget"],
];

/** Pull-read matrices: rows are source GPU memory, columns are the reader. GB/s, 20 MiB. */
const PULL_READ_HASWELL = [
  { label: "GPU0", cells: ["—", "3.482", "3.487", "3.482"], danger: false },
  { label: "GPU1", cells: ["3.615", "—", "3.256", "3.307"], danger: false },
  { label: "GPU2", cells: ["3.575", "3.255", "—", "3.274"], danger: false },
  { label: "GPU3", cells: ["0.952", "0.952", "0.952", "—"], danger: true },
];

const PULL_READ_BROADWELL = [
  { label: "GPU0", cells: ["—", "3.485", "3.480", "3.481"], danger: false },
  { label: "GPU1", cells: ["3.551", "—", "3.308", "3.310"], danger: false },
  { label: "GPU2", cells: ["3.614", "3.354", "—", "3.357"], danger: false },
  { label: "GPU3", cells: ["0.953", "0.953", "0.953", "—"], danger: true },
];

/** Phase 4 saturation curves: GPU 2 reading peer memory, plus the reverse direction. */
const SATURATION_CHAINS = [1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024];
const SAT_REFERENCE = [1.01701, 2.02664, 3.98977, 7.95428, 15.85613, 31.468, 52.26073, 52.4132, 52.408, 52.45053, 52.3678];
const SAT_AFFECTED = [1.01739, 2.01952, 4.04687, 7.96652, 14.86506, 14.93277, 14.94023, 14.93909, 14.93545, 14.93242, 14.92385];
const SAT_REVERSE = [1.01422, 2.02614, 3.97944, 8.02068, 16.00173, 31.41104,52.70226, 52.58065, 52.54213, 52.35241, 52.74001];

const SAT_TABLE = [
  ["1", "1.02", "1.02"],
  ["8", "7.95", "7.97"],
  ["16", "15.86", "14.87"],
  ["32", "31.47", "14.93"],
  ["64", "52.26", "14.94"],
  ["128", "52.41", "14.94"],
];

const BAR1_ROWS = [
  ["BAR1 read requests per second", "51.07 million", "14.54 million"],
  ["Useful bytes per counted request", "~64", "~64"],
  ["Useful throughput in this capture", "3.27 GB/s", "0.93 GB/s"],
];

const UNLOCK_ROWS = [
  ["GPU0 · x16", "25.67", "43.05", "+67.7%", "60°C"],
  ["GPU1 · x8", "28.40", "49.53", "+74.4%", "55°C"],
  ["GPU2 · x8", "26.29", "47.90", "+82.2%", "64°C"],
  ["GPU3 · x8", "26.12", "43.59", "+66.9%", "50°C"],
  ["Total BF16 TFLOPS", "106.48", "184.07", "+72.9%", "—"],
];

const QWEN4_GROUPS = [
  {
    group: "C1 · one request",
    bars: [
      { name: "First pass", width: "21.6%", value: "108.70", color: "#49b1a8" },
      { name: "Repeated input", width: "40.7%", value: "205.37", color: "#d9a94e" },
    ],
  },
  {
    group: "C4 · four requests",
    bars: [
      { name: "First pass", width: "35.5%", value: "178.97", color: "#49b1a8" },
      { name: "Repeated input", width: "75.7%", value: "382.00", color: "#d9a94e" },
    ],
  },
  {
    group: "C8 · eight requests",
    bars: [
      { name: "First pass", width: "41.2%", value: "207.84", color: "#49b1a8" },
      { name: "Repeated input", width: "100%", value: "504.35", color: "#d9a94e" },
    ],
  },
];

const MTP_ROWS = [
  ["C1 cold", "84.27", "105.35", "+25.0%"],
  ["C1 warm", "129.64", "181.60", "+40.1%"],
  ["C4 cold", "147.49", "162.25", "+10.0%"],
  ["C4 warm", "357.36", "347.17", "−2.9%"],
  ["C8 cold", "204.74", "165.57", "−19.1%"],
  ["C8 warm", "394.02", "480.85", "+22.0%"],
];

const BENCH_ROWS = [
  ["Greedy", "102.03", "137.98", "196.17", "219.83"],
  ["Default", "95.38", "137.92", "166.59", "206.31"],
];

const LONGCTX_ROWS = [
  ["Total runtime", "764.66s", "953.42s"],
  ["Output throughput", "21.43 tok/s", "17.18 tok/s"],
  ["Time to first token", "186.36s", "186.47s"],
  ["Speculative acceptance rate", "45.29%", "26.22%"],
  ["Accepted tokens per draft", "4.17", "2.84"],
  ["Draft attempts", "3,929", "5,779"],
];

type Bar = { name: string; note?: string; width: string; value: string; mine?: boolean; color?: string };

const TRANSPORT_BARS: Bar[] = [
  { name: "Shared memory", note: "through system RAM, the route I kept", width: "100%", value: "4.17 GB/s", mine: true },
  { name: "Direct peer access", note: "card to card over PCIe", width: "60%", value: "2.50 GB/s", color: "#49b1a8" },
];

const TP3_BARS: Bar[] = [
  { name: "Shared memory", note: "GPUs 0+1+2, suspect slot removed", width: "100%", value: "4.36 GB/s", mine: true },
  { name: "Direct peer access", note: "same trio", width: "59.2%", value: "2.58 GB/s", color: "#49b1a8" },
];

const BF16_BARS: Bar[] = [
  { name: "Stock driver", note: "sum of four individually measured GPUs", width: "57.8%", value: "106.48", color: "#49b1a8" },
  { name: "GPU Unlock", note: "same test, same power caps", width: "100%", value: "184.07", mine: true },
];

const C1_BARS: Bar[] = [
  { name: "1x RTX 3090", note: "community-reported", width: "100%", value: "127.1" },
  { name: "4x RTX 3060 Ti 8GB", note: "community-reported", width: "89.4%", value: "113.68" },
  { name: "kari-ai · 4x RTX 3060 (100W)", note: "measured on my build", width: "80.3%", value: "102.03", mine: true },
];

const C8_BARS: Bar[] = [
  { name: "1x RTX 3090", note: "community-reported", width: "100%", value: "274.1" },
  { name: "kari-ai · 4x RTX 3060 (100W)", note: "measured on my build", width: "80.2%", value: "219.83", mine: true },
  { name: "4x RTX 3060 Ti 8GB", note: "community-reported · 1 of 8 requests failed", width: "50.4%", value: "138.2" },
];

/* ----------------------------- local components ---------------------------- */

type ShotProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  imgClassName?: string;
  figureClassName?: string;
  buttonClassName?: string;
  captionClassName?: string;
  ariaLabel: string;
  eager?: boolean;
};

/** Photo wrapped in the zoom lightbox trigger. */
function Shot({
  src,
  alt,
  width,
  height,
  caption,
  imgClassName = "h-auto w-full",
  figureClassName = "min-w-0",
  buttonClassName,
  captionClassName,
  ariaLabel,
  eager,
}: ShotProps) {
  return (
    <figure className={figureClassName}>
      <ZoomImage
        src={src}
        alt={alt}
        width={width}
        height={height}
        eager={eager}
        imgClassName={imgClassName}
        buttonClassName={buttonClassName}
        ariaLabel={ariaLabel}
      />
      {caption && <figcaption className={`mt-3 text-[15px] leading-[1.65] text-muted ${captionClassName ?? ""}`}>{caption}</figcaption>}
    </figure>
  );
}

const GALLERY_IMG = "h-[440px] w-auto max-w-full object-contain mx-auto max-[760px]:h-[360px]";
const GALLERY_BUTTON = "mx-auto block cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent";

const PARAGRAPH = "mt-5 max-w-[880px] text-[17px] leading-[1.8] text-muted [&_strong]:font-medium [&_strong]:text-ink [&_code]:text-ink";
const NOTE = "mt-4 max-w-[880px] text-[15px] leading-[1.7] text-muted [&_strong]:font-medium [&_strong]:text-ink";

function SpecTable({ caption, rows }: { caption: string; rows: [string, React.ReactNode][] }) {
  return (
    <table className="w-full border-collapse text-[15px]">
      <caption className="pb-3.5 text-left font-title text-[17px] tracking-[-0.02em]">{caption}</caption>
      <tbody>
        {rows.map(([term, detail]) => (
          <tr key={term} className="border-t border-line first:border-t-0">
            <th scope="row" className="py-[11px] pr-3 text-left align-top text-sm font-medium whitespace-nowrap text-muted">
              {term}
            </th>
            <td className="py-[11px] text-left font-medium leading-[1.6]">{detail}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Numeric matrix table with a highlighted danger row. */
function PullMatrix({ caption, sub, rows }: { caption: string; sub: string; rows: { label: string; cells: string[]; danger: boolean }[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[420px] border-collapse text-[15px]">
        <caption className="pb-1 text-left font-title text-[16px] tracking-[-0.02em]">{caption}</caption>
        <caption className="pb-3.5 text-left text-[13px] text-muted">{sub}</caption>
        <thead>
          <tr>
            {["Source → reader", "GPU0", "GPU1", "GPU2", "GPU3"].map((head, i) => (
              <th
                key={head}
                className={`px-2.5 pb-[9px] text-xs font-semibold tracking-[0.1em] text-muted uppercase ${i > 0 ? "text-center" : "text-left"}`}
              >
                {head}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className={row.danger ? "bg-[#c4b0ff]/[0.07]" : undefined}>
              <th scope="row" className="border-t border-line px-2.5 py-2.5 text-left text-muted">
                {row.label}
              </th>
              {row.cells.map((cell, i) => (
                <td
                  key={i}
                  className={`border-t border-line px-2.5 py-2.5 text-center font-title tracking-[-0.02em] ${
                    row.danger && cell !== "—" ? "font-semibold text-[#c4b0ff]" : "text-ink"
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function BarChart({ title, sub, bars, foot }: { title: string; sub: string; bars: Bar[]; foot?: string }) {
  return (
    <div className="rounded-[4px] border border-line bg-surface px-[22px] pt-5 pb-4">
      <h3 className="text-[17px] tracking-[-0.02em]">{title}</h3>
      <p className="mt-[3px] mb-2.5 text-sm text-muted">{sub}</p>
      {bars.map((bar) => (
        <div
          key={bar.name}
          className="grid grid-cols-[1fr_76px] items-center gap-y-1.5 border-t border-line py-[9px] first:border-t-0 min-[761px]:grid-cols-[195px_1fr_86px] min-[761px]:gap-4"
        >
          <span className="min-w-0 text-[15px] leading-[1.45] text-muted max-[760px]:col-span-2">
            <strong className="block font-medium text-ink">{bar.name}</strong>
            {bar.note}
          </span>
          <span className="h-5 overflow-hidden rounded-[2px] bg-panel">
            <span
              className="block h-full rounded-[2px]"
              style={{ width: bar.width, background: bar.color ?? (bar.mine ? "#d9a94e" : "#49b1a8") }}
            />
          </span>
          <span className="text-right font-title text-[15px] tracking-[-0.02em] text-ink">{bar.value}</span>
        </div>
      ))}
      {foot && <p className="mt-2 text-[13px] text-muted">{foot}</p>}
    </div>
  );
}

/** Saturation curves from the phase 4 read experiment. Pure SVG, scales with the page. */
function SaturationChart() {
  const left = 56;
  const right = 704;
  const top = 18;
  const bottom = 286;
  const x = (i: number) => left + (i / (SATURATION_CHAINS.length - 1)) * (right - left);
  const y = (v: number) => bottom - (v / 60) * (bottom - top);
  const points = (series: number[]) => series.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const ticks = [
    { i: 0, label: "1", hideOnMobile: false },
    { i: 2, label: "4", hideOnMobile: true },
    { i: 4, label: "16", hideOnMobile: false },
    { i: 6, label: "64", hideOnMobile: false },
    { i: 8, label: "256", hideOnMobile: true },
    { i: 10, label: "1024", hideOnMobile: false },
  ];

  return (
    <div className="rounded-[4px] border border-line bg-surface p-[22px]">
      <svg
        viewBox="0 0 720 350"
        role="img"
        aria-label="Line chart. Y axis in millions of 4-byte loads per second, X axis in independent read chains. GPU 2 reads peer memory through two paths. With one independent chain both paths deliver about one million loads per second. As chains multiply, the reference path keeps climbing to about 52 million, while the affected path levels off near 15 million after 16 chains."
        className="h-auto w-full"
      >
        {[0, 20, 40, 60].map((v) => (
          <g key={v}>
            <line x1={left} y1={y(v)} x2={right} y2={y(v)} stroke="#2e2a4e" strokeWidth="1" />
            <text x={left - 10} y={y(v) + 4} textAnchor="end" fontSize="12" fill="#a29bc0">
              {v}
            </text>
          </g>
        ))}
        {ticks.map((tick) => (
          <g key={tick.i} className={tick.hideOnMobile ? "max-[760px]:hidden" : undefined}>
            <text x={x(tick.i)} y={bottom + 22} textAnchor="middle" fontSize="12" fill="#a29bc0">
              {tick.label}
            </text>
          </g>
        ))}
        <text x={(left + right) / 2} y={bottom + 48} textAnchor="middle" fontSize="13" fill="#a29bc0">
          Number of independent read chains (each step doubles)
        </text>
        <text
          x={16}
          y={(top + bottom) / 2}
          transform={`rotate(-90 16 ${(top + bottom) / 2})`}
          textAnchor="middle"
          fontSize="12"
          fill="#a29bc0"
        >
          Millions of 4-byte loads per second
        </text>
        {/* Reference and affected first; the reverse direction is drawn last so its
            dashes stay visible where it overlaps the reference path. */}
        <polyline points={points(SAT_REFERENCE)} fill="none" stroke="#49b1a8" strokeWidth="2.5" />
        <polyline points={points(SAT_AFFECTED)} fill="none" stroke="#c4b0ff" strokeWidth="2.5" />
        <polyline points={points(SAT_REVERSE)} fill="none" stroke="#d9a94e" strokeWidth="2.5" strokeDasharray="7 5" />
        {SAT_REFERENCE.map((v, i) => (
          <circle key={`r${i}`} cx={x(i)} cy={y(v)} r="3" fill="#49b1a8" />
        ))}
        {SAT_AFFECTED.map((v, i) => (
          <circle key={`a${i}`} cx={x(i)} cy={y(v)} r="3" fill="#c4b0ff" />
        ))}
      </svg>
      <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-muted" aria-label="Chart legend">
        <li className="flex items-center gap-2">
          <span aria-hidden="true" className="inline-block h-0 w-6 border-t-2 border-[#49b1a8]" />
          GPU 2 reads GPU 1 memory (reference path)
        </li>
        <li className="flex items-center gap-2">
          <span aria-hidden="true" className="inline-block h-0 w-6 border-t-2 border-[#c4b0ff]" />
          GPU 2 reads GPU 3 memory (affected path)
        </li>
        <li className="flex items-center gap-2">
          <span aria-hidden="true" className="inline-block h-0 w-6 border-t-2 border-dashed border-[#d9a94e]" />
          GPU 3 reads GPU 2 memory (reverse direction)
        </li>
      </ul>
    </div>
  );
}

/* ---------------------------------- page ---------------------------------- */

export default function KariAiPage() {
  return (
    <>
      <Breadcrumb />

      {/* Hero: heading and intro first, photo on the first screen, then results. */}
      <header className="grid grid-cols-1 items-center gap-8 py-[25px] min-[761px]:grid-cols-[1.25fr_0.85fr] min-[761px]:gap-10 min-[761px]:py-[37px]">
        <div>
          <p className="flex items-center gap-2.5 text-sm font-semibold tracking-[0.13em] text-accent uppercase">
            Home lab / Local AI
          </p>
          <h1 className="mt-3.5 mb-[15px] font-title text-[clamp(45px,10vw,65px)] font-semibold tracking-[-0.065em] max-[760px]:mb-2.5 min-[761px]:text-[clamp(48px,6vw,76px)]">
            kari-ai
            <span className="text-crimson">.</span>
          </h1>
          <p className="max-w-[520px] text-[22px] leading-[1.4] tracking-[-0.035em]">
            Four used RTX 3060s helped build this website.
          </p>
          <p className="mt-3.5 max-w-[510px] text-base leading-[1.8] text-muted max-[760px]:mt-2.5 min-[761px]:text-[17px]">
            I wanted a coding assistant I could run at home. I put four used graphics cards on a decade-old motherboard,
            printed the brackets to hold them up, and ran a 35-billion-parameter model across all four. When I moved
            this portfolio to Next.js, the coding agents ran on that machine.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-[25px] max-[760px]:mt-4 max-[760px]:gap-y-1">
            <a
              href="#build"
              className="inline-flex min-h-[46px] items-center justify-center gap-[30px] rounded-[3px] bg-wine px-[19px] py-3 text-sm font-semibold text-on-wine hover:bg-accent-hover"
            >
              See how it fits <span aria-hidden="true">↓</span>
            </a>
            <a href="#benchmarks" className="py-3 text-sm font-semibold hover:text-accent">
              See the benchmarks <span className="ml-3" aria-hidden="true">↘</span>
            </a>
          </div>
        </div>
        <Shot
          eager
          figureClassName="min-w-0"
          src="/assets/ai-server-finished-front.webp"
          alt="The kari-ai open frame from the front: four RTX 3060 graphics cards, two of them held upright by bright yellow 3D-printed brackets"
          width={745}
          height={1024}
          caption="The yellow brackets hold the two cards that sit off the motherboard."
          imgClassName="h-[300px] w-full object-cover min-[761px]:h-auto min-[761px]:w-full"
          ariaLabel="Zoom in: finished-build photo"
        />
      </header>

      {/* Results strip */}
      <div
        aria-label="Key results"
        className="grid grid-cols-1 gap-px overflow-hidden rounded-[5px] border border-line bg-line min-[381px]:grid-cols-2 min-[761px]:grid-cols-4"
      >
        {RESULTS.map((stat) => (
          <div key={stat.value} className="bg-surface px-6 py-5">
            <strong
              className={`block font-title text-[27px] font-semibold leading-[1.1] tracking-[-0.045em] ${
                stat.gold ? "text-gold" : "text-accent"
              }`}
            >
              {stat.value}
            </strong>
            <span className="mt-1.5 block text-[15px] leading-[1.5] text-muted">{stat.label}</span>
          </div>
        ))}
      </div>
      <p className="mt-3 max-w-[880px] text-[15px] leading-[1.7]">
        <a href="#p2p" className="text-accent underline underline-offset-3 hover:text-accent-hover">
          Why I turned direct GPU communication back off
        </a>{" "}
        <span className="text-muted">is the part of this story I would tell first.</span>
      </p>

      {/* 01 · What it runs */}
      <CaseSection id="overview" eyebrow="01 / What it runs" title="The first job worth showing you is this site." titleId="overview-title">
        <p className={PARAGRAPH}>
          During the migration to Next.js, one request coordinated five coding agents. All six used the same private API
          on my server. At one point their combined context reached about 363,600 tokens. That&apos;s the code,
          instructions and conversation the model had to keep track of across those requests.
        </p>
        <p className={PARAGRAPH}>
          This is why I cared about memory. I wanted several agents to work on the same project without taking turns
          every time one of them opened a large file.
        </p>
        <p className={PARAGRAPH}>
          The server runs Qwen4-35B-A3B through vLLM, which exposes an OpenAI-compatible API, so any tool that speaks
          that protocol can use it. The migration is the example I can point to; the site itself runs from a static
          export on GitHub Pages.
        </p>
        <p className={NOTE}>
          Want the memory side of the story?{" "}
          <a href="/projects/kvwatch/" className="text-accent underline underline-offset-3">
            See how I track memory for each request
          </a>{" "}
          in the KVWatch case study.
        </p>
      </CaseSection>

      {/* 02 · Why four cards */}
      <CaseSection id="hardware" eyebrow="02 / Why four cards?" title="What does C$1,819 buy on the used market?" titleId="hardware-title">
        <div id="gpu-choice" className="scroll-mt-6">
          <p className={PARAGRAPH}>
            I bought the cards one at a time. Each RTX 3060 gave me 12 GB of memory, so I could test the board with two
            cards while I looked for the next pair. Four 8 GB cards would have left me with 32 GB. The four I chose gave
            me 48 GB to divide the model and its working memory across.
          </p>
          <p className={PARAGRAPH}>
            A single 24 GB RTX 3090 would have made the build much simpler. I chose the extra capacity, which left me
            with two new problems. Where would the cards fit, and how would they talk to each other?
          </p>
        </div>
        <div className="mt-[26px] grid grid-cols-1 items-start gap-7 min-[761px]:grid-cols-[1fr_1fr] min-[761px]:gap-10">
          <div>
            <table className="w-full border-collapse text-[15px]">
              <caption className="pb-3.5 text-left font-title text-[17px] tracking-[-0.02em]">
                Original parts ledger (CAD)
              </caption>
              <tbody>
                {LEDGER.map((row) => (
                  <tr key={row.label}>
                    <td className={`border-t border-line py-2.5 ${row.total ? "font-semibold text-ink" : "text-muted"}`}>
                      {row.label}
                    </td>
                    <td
                      className={`border-t border-line py-2.5 text-right font-title tracking-[-0.02em] ${
                        row.total ? "text-base text-gold" : "text-ink"
                      }`}
                    >
                      {row.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-3 max-w-[760px] text-[15px] leading-[1.7] text-muted">
              The GPUs are about two thirds of the total. The motherboard and the original i7 together cost C$182. One
              GPU was already owned, and its C$250 is an estimated used-market value, so the ledger is not cash spent.
              Riser cables, the bifurcation adapter and printing materials sit outside it. A C$25 Xeon arrived later as
              a separate experiment.
            </p>
          </div>
          <div>
            <h3 className="text-[23px] tracking-[-0.03em]">What if I just bought a 3090?</h3>
            <div className="mt-4 max-w-[460px]">
              <Shot
                src="/assets/used-3090-listings.png"
                alt="Screenshot of three used RTX 3090 listings on eBay priced at C$1,993.30, C$2,127.05 and C$2,299.00 in Canadian dollars"
                width={803}
                height={708}
                caption="Used RTX 3090 listings on eBay when I checked. Prices in CAD, before shipping and taxes. Click to enlarge."
                captionClassName="text-[13px] leading-[1.6]"
                ariaLabel="Zoom in: RTX 3090 listings screenshot"
                imgClassName="h-auto w-full"
              />
            </div>
          </div>
        </div>
        <p className={PARAGRAPH}>
          The cheapest of those three listings was C$174 more than my entire parts ledger. And that was just the
          graphics card.
        </p>
        <p className={PARAGRAPH}>
          A single RTX 3090 would have made the build considerably simpler and was faster in the community benchmarks I
          compared. Four 3060s gave me twice the memory capacity, along with a much more interesting engineering
          problem.
        </p>
        <p className={PARAGRAPH}>
          Each GPU still has its own 12 GB of memory. Getting all four to work together was where things got
          interesting.
        </p>
      </CaseSection>

      {/* 03 · Making it fit */}
      <CaseSection id="build" eyebrow="03 / Making it fit" title="Four GPUs that fit. Barely, by design." titleId="build-title">
        <div className="grid grid-cols-1 gap-8 min-[761px]:grid-cols-[1fr_1.1fr] min-[761px]:gap-10">
          <div>
            <p className={PARAGRAPH}>
              Two cards plug into the board. The other two sit on riser cables. That solved the spacing problem and gave
              me a mechanical one. The cards are heavy, and a connector shouldn&apos;t carry that weight, so I designed
              the yellow clamps you can see in the photo.
            </p>
            <div id="printing" className="scroll-mt-6">
              <p className={PARAGRAPH}>
                I drew the clamps in Autodesk Fusion around the frame&apos;s rails, printed them in yellow PLA on the
                Kingston Public Library&apos;s 3D printer and iterated until the fit was right. The full design notes
                are in the disclosure below, along with the printer photo.
              </p>
            </div>
            <div id="pcie" className="scroll-mt-6">
              <p className={PARAGRAPH}>
                The board had enough PCIe lanes for all four GPUs, but it grouped them as 16, 16 and 8. PCIe is the bus
                the cards use to talk to the CPU. I needed the middle group to behave like two separate connections, and
                the setting for that split was buried in the motherboard firmware.
              </p>
            </div>
            <div className="mt-5 w-fit rounded-[3px] border border-[#f59e0b]/60 bg-[#f59e0b]/[0.06] px-5 py-3.5">
              <code className="font-title text-[17px] font-medium tracking-[-0.01em] text-[#f59e0b]">
                16 + 8 + 8 + 8 = 40 lanes
              </code>
            </div>
            <p className={NOTE}>
              That uses every lane the CPU offers. <strong>Bifurcation</strong> means splitting one physical slot into
              two independent links. A passive splitter card routes the lanes; the firmware has to agree to the split.
              The risers are rated for Gen4, but every link actually runs at Gen3, which is what this board and these
              cards support. The NVMe drive hangs off separate chipset lanes, outside the 40-lane budget.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-5 max-[760px]:grid-cols-2">
            <Shot
              src="/assets/ai-server-3dprint-brackets.webp"
              alt="The yellow GPU support clamp partway through printing on a Prusa i3 MK3S"
              width={461}
              height={1024}
              caption="The clamp on the printer..."
              ariaLabel="Zoom in: photo of the bracket on the 3D printer"
              imgClassName="h-[300px] w-full object-cover max-[760px]:h-[220px]"
              captionClassName="text-[13px]"
            />
            <Shot
              src="/assets/ai-server-supports-closeup.webp"
              alt="Close-up of the printed yellow supports holding two GPUs in the finished frame"
              width={660}
              height={1024}
              caption="...and the same design carrying a card."
              ariaLabel="Zoom in: close-up of the finished printed supports"
              imgClassName="h-[300px] w-full object-cover max-[760px]:h-[220px]"
              captionClassName="text-[13px]"
            />
          </div>
        </div>

        <div className="mt-9">
          <figure className="min-w-0">
            {/* Static SVG diagram: next/image adds no value for vector assets. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/ai-server-pcie-topology.svg"
              alt="Annotated topology diagram on a photo of the ASUS X99-A board: the top slot feeds GPU 0 at x16; the third slot enters a passive x16-to-x8/x8 splitter that feeds GPU 1 and GPU 2 on x8 riser links; the bottom slot, wired at x8, feeds GPU 3; the second slot is empty. A lane budget bar shows all 40 CPU lanes in use."
              width={1590}
              height={988}
              className="h-auto w-full"
            />
            <figcaption className="mt-3 text-[15px] leading-[1.65] text-muted">
              The original wiring diagram, annotated on the real board. It still labels the i7; the Xeon swap came
              later. The second slot feeds a PCIe-to-M.2 adapter for the NVMe drive.
            </figcaption>
          </figure>
        </div>

        <div id="assembly" className="mt-9 scroll-mt-6">
          <Shot
            src="/assets/ai-server-finished-above.webp"
          alt="Overhead view of the finished open-frame server: PSU, X99 motherboard with RAM and drives, and four GPUs in slots and on risers"
          width={762}
          height={1024}
          caption="The finished frame from above: PSU, board, storage, and the four-GPU layout it all exists to support."
          ariaLabel="Zoom in: overhead photo of the finished frame"
          imgClassName="h-[480px] w-auto max-w-full object-contain mx-auto max-[760px]:h-[340px]"
          buttonClassName={GALLERY_BUTTON}
          captionClassName="text-center"
          />
        </div>

        <TechnicalNotes summary="How I verified the wiring">
          <p>
            After the firmware write and a cold boot, I checked what the system actually saw, slot by slot:
          </p>
          <SpecTable caption="Observed working topology" rows={OBSERVED_LINKS} />
          <div className="mt-5 grid grid-cols-1 gap-6 min-[761px]:grid-cols-2">
            <Shot
              src="/assets/ai-server-bios-first-boot.jpg"
              alt="Photo of the ASUS UEFI BIOS utility on first boot of the X99 platform, showing the i7-5960X and memory status"
              width={461}
              height={1024}
              caption="First successful boot of the platform: BIOS 3801, i7-5960X, 64GB RAM."
              ariaLabel="Zoom in: BIOS first-boot photo"
              imgClassName="h-[360px] w-auto max-w-full object-contain mx-auto"
              buttonClassName={GALLERY_BUTTON}
              captionClassName="text-center text-[13px]"
            />
            <Shot
              src="/assets/ai-server-efi-bifurcation.webp"
              alt="Photo of a monitor showing the UEFI setup_var.efi tool reading and writing the IntelSetup variable at offset 0x533"
              width={2048}
              height={980}
              caption="A bootable USB EFI shell writing the hidden bifurcation variable for the PCIEX16_3 root port before a cold boot."
              ariaLabel="Zoom in: EFI shell photo"
              imgClassName="h-[360px] w-auto max-w-full object-contain mx-auto"
              buttonClassName={GALLERY_BUTTON}
              captionClassName="text-center text-[13px]"
            />
          </div>
          <p>
            <strong>This is NOT a tutorial.</strong> That offset and its values are specific to this board and BIOS
            version (3801). Copying a UEFI variable write to another machine without verifying the variable store, a
            backup and a recovery plan can brick the firmware.
          </p>
        </TechnicalNotes>

        <TechnicalNotes summary="How I made the supports">
          <p>
            A GPU hanging from a cable and a riser connector stresses the adapter, the card&apos;s edge connector and
            the cable itself. Off-the-shelf bracket spacing didn&apos;t match the frame&apos;s rails, so the mounts had
            to be custom. I designed a two-piece claw clamp around the frame&apos;s ~30 x 15 x 2mm L-profile rails, on
            M3 hardware, with structural gussets, a stop to limit front-to-back movement, and a recessed groove to
            capture the nut.
          </p>
          <p>
            Printed on the library&apos;s Prusa i3 MK3S in yellow PLA: 0.3mm layers, 15–25% cubic infill, 2–4
            perimeters. Iterations took print time from about 1h43m to about 1h34m. PLA is a support material here,
            not a load-rated engineering part: sized for strength, with clearances kept around fans and PCBs.
          </p>
        </TechnicalNotes>

        <TechnicalNotes summary="See the build photos">
          <div className="grid grid-cols-1 gap-6 min-[761px]:grid-cols-2">
            <Shot
              src="/assets/ai-server-finished-side.webp"
              alt="Side view of the finished frame showing riser-mounted GPUs held by the yellow 3D-printed supports"
              width={461}
              height={1024}
              caption="Riser-mounted cards clear of the board, held by the printed supports."
              ariaLabel="Zoom in: side view of the finished build"
              imgClassName={GALLERY_IMG}
              buttonClassName={GALLERY_BUTTON}
              captionClassName="text-center"
            />
            <Shot
              src="/assets/ai-server-nvidia-smi.png"
              alt="Terminal output of nvidia-smi listing four NVIDIA GeForce RTX 3060 GPUs detected after the build was assembled, with a vLLM worker process on each card"
              width={749}
              height={574}
              caption="First light after assembly: nvidia-smi enumerates all four RTX 3060s, each hosting a vLLM tensor-parallel worker."
              ariaLabel="Zoom in: screenshot of nvidia-smi output showing four detected RTX 3060 GPUs"
              imgClassName={GALLERY_IMG}
              buttonClassName={GALLERY_BUTTON}
              captionClassName="text-center"
            />
            <Shot
              src="/assets/ai-server-motherboard-ram.webp"
              alt="The ASUS X99 motherboard with CPU cooler and RAM installed, on the workbench before mounting"
              width={461}
              height={1024}
              caption="The X99 platform on the bench, cooler and 64GB of RAM installed."
              ariaLabel="Zoom in: photo of the bare motherboard on the workbench"
              imgClassName={GALLERY_IMG}
              buttonClassName={GALLERY_BUTTON}
              captionClassName="text-center"
            />
            <Shot
              src="/assets/ai-server-mobo-two-gpus.webp"
              alt="The board in the open frame with the first two GPUs mounted and the CPU cooler installed"
              width={600}
              height={1024}
              caption="First two GPUs in the frame, mid-assembly."
              ariaLabel="Zoom in: photo of the board with the first two GPUs"
              imgClassName={GALLERY_IMG}
              buttonClassName={GALLERY_BUTTON}
              captionClassName="text-center"
            />
            <Shot
              figureClassName="min-w-0 min-[761px]:col-span-2"
              src="/assets/ai-server-mobo-three-gpus.png"
              alt="Overhead view of the frame with three of four GPUs installed, riser cables routed, one card still to go"
              width={461}
              height={811}
              caption="Three of four in. The last card went on once the riser routing settled."
              ariaLabel="Zoom in: photo of the board with three GPUs installed"
              imgClassName="h-[440px] w-auto max-w-full object-contain mx-auto max-[760px]:h-[320px]"
              buttonClassName={GALLERY_BUTTON}
              captionClassName="text-center"
            />
          </div>
        </TechnicalNotes>
      </CaseSection>

      {/* 04 · The experiment */}
      <CaseSection id="p2p" eyebrow="04 / The experiment" title="I got all four GPUs talking directly. Then I turned it off." titleId="p2p-title">
        <p className={PARAGRAPH}>
          I expected the cards to work faster if they could exchange data directly. Consumer RTX 3060s don&apos;t allow
          that out of the box: the stock driver refuses peer access, and every transfer bounces through system memory.
          So I tested a patched driver and got every card talking to the other three. All 12 directions worked. Then I
          measured the operation my inference server actually needed.
        </p>
        <p className={PARAGRAPH}>
          When the four GPUs combine partial results, they have to wait for each other. That operation is called an{" "}
          <strong>all-reduce</strong>, and NCCL is the library the inference engine uses to run it. In my four-card
          test, moving data through shared system memory won. I kept that route for inference.
        </p>

        <div className="mt-7 max-w-[880px]">
          <BarChart
            title="How quickly could the four cards combine results?"
            sub="NCCL all-reduce, 128 MiB messages, out-of-place, on the Xeon"
            bars={TRANSPORT_BARS}
            foot="gold = the route I kept"
          />
          <p className={NOTE}>
            Shared memory delivered about 67% (hehe) more bus bandwidth in that test.
          </p>
        </div>

        <h3 id="false-fix" className="mt-10 scroll-mt-6 text-[23px] tracking-[-0.03em]">
          Why wasn&apos;t P2P outperforming shared memory?
        </h3>
        <p className={PARAGRAPH}>
          That result didn&apos;t sit right with me. Direct transfers should win somewhere on a board this size, so I
          benchmarked more: pull reads and push writes across all twelve directions. One direction was broken. Reads
          from GPU 3&apos;s memory crawled at 0.95 GB/s no matter which GPU asked, while GPU 3 read its peers at full
          speed.
        </p>
        <p className={PARAGRAPH}>
          My first theory was the card. I rearranged the slots and reran the matrix. The GPU I had condemned read
          clean, and the slow number moved to whichever card now sat behind the bad route. For a moment the fix
          looked real. It wasn&apos;t: the slowness followed the slot, not the card.
        </p>
        <p className={PARAGRAPH}>
          Digging deeper put the blame on the slot. GPU 3&apos;s endpoint, 0000:04:00.0, hangs behind CPU root port
          0000:00:01.0, and that physical route stayed slow under every card I moved onto it. I burned time on NCCL
          algorithm and protocol changes, then on IOMMU settings, on, off and passthrough. Nothing moved 0.95 GB/s.
        </p>
        <p className={PARAGRAPH}>
          With the card and the link ruled out by the swaps, the CPU root complex was the last obvious suspect.
          Haswell-E had never looked happy with this topology, so I bought a used Xeon E5-2680 v4 off Facebook
          Marketplace for C$25 and reran the slow read on it. 0.952 GB/s became 0.953 GB/s. Basically identical.
          That was a useful C$25 answer.
        </p>

        <div className="mt-7 grid max-w-[880px] grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-[4px] border border-line bg-surface p-6 text-center sm:gap-5">
          <div>
            <strong className="block font-title text-[26px] font-semibold tracking-[-0.03em] text-[#c4b0ff]">0.952 GB/s</strong>
            <span className="mt-1 block text-[13px] leading-[1.5] text-muted">Core i7-5960X · Haswell-E</span>
          </div>
          <span aria-hidden="true" className="text-xl text-muted">→</span>
          <div>
            <strong className="block font-title text-[26px] font-semibold tracking-[-0.03em] text-[#c4b0ff]">0.953 GB/s</strong>
            <span className="mt-1 block text-[13px] leading-[1.5] text-muted">Xeon E5-2680 v4 · Broadwell-EP</span>
          </div>
          <p className="col-span-3 text-[13px] text-muted">Same physical path, different CPU. The slow read survived the swap.</p>
        </div>

        <p className={PARAGRAPH}>
          Four cards make six pairs and twelve directions. The two matrices below are pull reads:{" "}
          <strong>rows show whose memory is being read, columns show which GPU is doing the reading.</strong> Both runs
          used the same 20 MiB test and passed validation.
        </p>
        <div className="mt-6 grid grid-cols-1 gap-7 min-[1051px]:grid-cols-2">
          <PullMatrix
            caption="Original CPU: Core i7-5960X"
            sub="GB/s · 20 MiB · rows: source memory · columns: reader"
            rows={PULL_READ_HASWELL}
          />
          <PullMatrix
            caption="Replacement CPU: Xeon E5-2680 v4"
            sub="GB/s · 20 MiB · rows: source memory · columns: reader"
            rows={PULL_READ_BROADWELL}
          />
        </div>
        <p className={NOTE}>
          GPU numbers refer to each run&apos;s own enumeration, so I tracked the physical topology through every
          renumbering. The slow direction followed one physical route across both processors, not a card and not a
          CPU.
        </p>

        <h3 className="mt-10 text-[23px] tracking-[-0.03em]">
          How can two reads take the same time and one path still be slower?
        </h3>
        <p className={PARAGRAPH}>
          I started with a single chain of reads. Each read had to finish before the next could begin. Both paths took
          about 0.98 microseconds per load. I could have stopped there and called them equal.
        </p>
        <p className={PARAGRAPH}>
          Then I gave the same GPU several independent chains of work. One path kept getting faster up to about 64
          chains. The other levelled off around 16. Now I had a way to reproduce the slowdown without running a language
          model at all.
        </p>
        <div className="mt-7 max-w-[960px]">
          <SaturationChart />
        </div>
        <div className="mt-5 max-w-[560px] overflow-x-auto">
          <table className="w-full border-collapse text-[15px]">
            <caption className="pb-3.5 text-left font-title text-[16px] tracking-[-0.02em]">
              Key points from the same run
            </caption>
            <thead>
              <tr>
                {["Independent chains", "GPU 1 as source", "GPU 3 as source"].map((head, i) => (
                  <th
                    key={head}
                    className={`px-2.5 pb-[9px] text-xs font-semibold tracking-[0.1em] text-muted uppercase ${i > 0 ? "text-center" : "text-left"}`}
                  >
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SAT_TABLE.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, i) => (
                    <td
                      key={i}
                      className={`border-t border-line px-2.5 py-2 ${i > 0 ? "text-center font-title tracking-[-0.02em] text-ink" : "text-muted"}`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-2 text-[13px] leading-[1.6] text-muted">
            Millions of randomized 4-byte loads per second. GPU 2 is the reader in both columns. The chain count is
            independent work, not a measurement of hardware queue depth.
          </p>
        </div>

        <TechnicalNotes summary="Was each read smaller, or were fewer getting through?">
          <p>
            I checked the counters on the GPU supplying the data. Each counted read delivered about 64 useful bytes on
            both paths. The difference was how many reads got through in a second.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[480px] border-collapse text-[15px]">
              <caption className="pb-3.5 text-left font-title text-[16px] tracking-[-0.02em]">
                Nsight counter comparison · separate profiling run
              </caption>
              <thead>
                <tr>
                  {["", "Reference path", "Affected path"].map((head, i) => (
                    <th
                      key={head || "metric"}
                      className={`px-2.5 pb-[9px] text-xs font-semibold tracking-[0.1em] text-muted uppercase ${i > 0 ? "text-center" : "text-left"}`}
                    >
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {BAR1_ROWS.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, i) => (
                      <td
                        key={i}
                        className={`border-t border-line px-2.5 py-2 ${i > 0 ? "text-center font-title tracking-[-0.02em] text-ink" : "text-muted"}`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            BAR1 is the window through which a peer GPU accesses another card&apos;s memory. These counters narrow the
            symptom to request rate. The issue followed a physical route across two different processors, and
            I&apos;m leaving the exact mechanism open.
          </p>
        </TechnicalNotes>

        <h3 className="mt-10 text-[23px] tracking-[-0.03em]">Closing the loop</h3>
        <p className={PARAGRAPH}>
          I took the suspect connection out of the test. Even with just the other three cards, shared memory still won,
          4.36 GB/s against 2.58 GB/s. I could keep investigating the odd slot without holding up the server.
        </p>
        <div className="mt-6 max-w-[880px]">
          <BarChart
            title="Control: the healthy trio"
            sub="Earlier three-GPU campaign on the i7 · 128 MiB · GPUs 0+1+2"
            bars={TP3_BARS}
            foot="gold = the route I kept"
          />
          <p className={NOTE}>
            Some two-card cases favoured direct transfers, up to +26.1% on one pair. The workload picks the winner.
            Mine is inference, and for inference the shared-memory route won, so that is what the server runs.
          </p>
        </div>

        <TechnicalNotes summary="How the peer tests ran">
          <p>
            <strong>Microbenchmarks:</strong> 72 selected single-direction transfers passed data validation, using 20
            MiB buffers, 28 blocks for SM kernels, with copy-engine rows recorded separately. The three operations are
            copy-engine copies, pull reads (the destination GPU executes the read) and push writes (the source executes
            the write).
          </p>
          <p>
            <strong>Collectives:</strong> twelve nccl-tests runs covered three transports across four GPU arrangements,
            from 4 KiB to 128 MiB, correctness-checked with zero errors. The on i7, shared memory beat direct peer
            access 4.02 to 2.50 GB/s at 128 MiB; the Xeon rerun gave 4.17 to 2.50. Requesting the read-disabled setting
            produced no meaningful improvement.
          </p>
          <p>
            <strong>Method:</strong> one intended variable per comparison, power caps and GPU identities recorded, and
            the transport NCCL actually selected inspected in the logs instead of assumed.
          </p>
        </TechnicalNotes>
        <TechnicalNotes summary="Controls and perturbations">
          <p>
            <strong>Host-memory controls:</strong> each card was also tested against system RAM separately. The affected
            card moved host data at 6.1–6.6 GB/s, the same as its healthy neighbours, so the card and its slot were not
            slow overall. Only peer reads on that path were.
          </p>
          <p>
            <strong>Clocks:</strong> a controlled clock table moved the affected pull from 0.930 to 0.953 GB/s across
            two measured core clocks. That variation is far too small to explain the gap.
          </p>
          <p>
            <strong>Memory clock:</strong> an 810 MHz test also dropped the link to Gen2 x8 and a deeper power state.
            Multiple variables changed at once, so I can&apos;t attribute the result to memory speed alone.
          </p>
          <p>
            <strong>Competing traffic:</strong> phase 7 ran 60 validated flow rows with peer writes and host traffic
            competing on the same links. I group results by source, mode and flow before taking medians instead of
            summing competing streams into one read rate.
          </p>
        </TechnicalNotes>
        <TechnicalNotes summary="What stays open">
          <p>
            The path appears to reach a limit on how many reads it can serve per second. A smaller effective window or
            a limit in completion handling remains plausible. No exact hardware cause has been established, and no
            published erratum conclusively explains this board. The suspect list is ranked, not guessed: a defective
            card is strongly disfavavored by the swaps, and the splitter, bifurcation setting, lane width, downclocking,
            power throttling and block counts were each ruled out or shown not to be the sole cause.
          </p>
        </TechnicalNotes>
      </CaseSection>

      {/* 05 · GPU Unlock */}
      <CaseSection id="gpu-unlock" eyebrow="05 / GPU Unlock" title="A big performance boost!" titleId="gpu-unlock-title">
        <p className={PARAGRAPH}>
          The P2P experiment ended with me turning the direct route off. But there was another community-made patch
          that could bring in some bonus performance! So I tried out{" "}
          <a
            href="https://github.com/Zagitta/gpu-unlock"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent underline underline-offset-3"
          >
            GPU Unlock 2.0.0
          </a>
          , which re-inits the cards&apos; firmware before NVIDIA binds to them, and it didn&apos;t touch the P2P patch
          at all.
        </p>
        <p className={PARAGRAPH}>
          Measured one GPU at a time with 8192 x 8192 GEMMs, the four summed to 106.48 TFLOPS before and 184.07 after,
          +72.9% in BF16. BF16 is one of the number formats AI calculations use. The same harness at FP32 moved 36.27
          to 36.32 TFLOPS, +0.1%, which pointed at the tensor cores rather than the clocks.
        </p>
        <p className={PARAGRAPH}>
          Prefill is matrix math, and the 135K-prompt trials below show why it matters: first token waited 186
          seconds. That arithmetic headroom is the part of serving I expect to feel first. Decode isn&apos;t: it runs
          against memory bandwidth, so the tok/s numbers move on other factors.
        </p>
        <div className="mt-7 max-w-[880px]">
          <BarChart
            title="Summed BF16 matrix throughput"
            sub="TFLOPS, sum of individually measured GPUs · same power caps"
            bars={BF16_BARS}
            foot="gold = GPU Unlock"
          />
        </div>
        <div className="mt-6 max-w-[880px]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] border-collapse text-[15px]">
              <caption className="pb-3.5 text-left font-title text-[17px] tracking-[-0.02em]">
                Per-GPU controlled result
              </caption>
              <thead>
                <tr>
                  {["GPU", "Stock", "Unlocked", "Gain", "Peak temp"].map((head, i) => (
                    <th
                      key={head}
                      className={`px-2.5 pb-[9px] text-xs font-semibold tracking-[0.1em] text-muted uppercase ${i > 0 ? "text-center" : "text-left"}`}
                    >
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {UNLOCK_ROWS.map((row, ri) => (
                  <tr key={row[0]} className={ri === UNLOCK_ROWS.length - 1 ? "font-semibold" : undefined}>
                    {row.map((cell, i) => (
                      <td
                        key={i}
                        className={`border-t border-line px-2.5 py-2.5 ${i > 0 ? "text-center font-title tracking-[-0.02em] text-ink" : "text-muted"}`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p className={NOTE}>
          Credit where it&apos;s due: GPU Unlock is a community project, and the gain comes from its firmware-level
          init &amp; not from anything I wrote. It&apos;s independent of the P2P driver patch, so I kept the compute
          win without carrying the patched driver&apos;s complexity.
        </p>
        <TechnicalNotes summary="Measurement and validation">
          <p>
            A custom PyTorch harness ran 8192 x 8192 GEMMs with CUDA events: ten warm-ups, then five repetitions of
            twenty timed GEMMs, with median/min/max reporting, finite-value checks and DMON telemetry. Each GPU was
            measured individually while the others sat idle as controls; the sums are not simultaneous system
            throughput. Extended validation covered roughly 9,400 FP16 GEMMs and 94 checks in about 220 seconds with
            no reported failure. All four GPUs completed firmware init, function-level reset and driver handoff inside
            their original power caps; peaks ran 50–64°C.
          </p>
          <p>
            A combined run with the P2P modules also loaded reached 194.59 TFLOPS BF16. That figure stays in the
            methodology and off the headline: the power limits appear to have reset during the module reload, and P2P
            doesn&apos;t add compute anyway. The controlled, repeatable number is 184.07 TFLOPS, and that is what the
            daily stack runs on.
          </p>
        </TechnicalNotes>
      </CaseSection>

      {/* 06 · Serving */}
      <CaseSection id="qwen4" eyebrow="06 / Serving" title="How fast is it when everyone asks at once?" titleId="qwen4-title">
        <p className={PARAGRAPH}>
          One person waiting for a reply cares about how fast the first words appear. When six coding agents are working,
          I also care about how much text the server produces across all of them. Those questions need different
          measurements.
        </p>
        <p className={PARAGRAPH}>
          The server runs Qwen4-35B-A3B, a 35-billion-parameter mixture-of-experts model with about 3 billion parameters
          active per token, served by vLLM behind an OpenAI-compatible API. Eight requests can run at once. They all
          draw from the same cache budget.
        </p>
        <TechnicalNotes summary="Serving setup · December 2026">
          <p>
            I&apos;ve run this server with a few different configurations. My earlier setup allowed 458,752 tokens per
            request. When I checked the newer build, the API reported 262,144. That&apos;s the budget for the prompt and
            the reply together, per sequence. The server reported room for roughly 542,000 tokens of cached context
            across requests, so several conversations draw from the same pool.
          </p>
          <p>
            The inspected build uses FP8 KV cache, four-way tensor parallelism, eight sequence slots, KVWatch V2 hooks
            and adaptive drafting configured for up to three tokens. Neither context number is a verified maximum.
            This is a dated snapshot of the deployment I checked.
          </p>
          <p>
            For how each request&apos;s memory is accounted for, see the{" "}
            <a href="/projects/kvwatch/" className="text-accent underline underline-offset-3">
              KVWatch case study
            </a>
            .
          </p>
        </TechnicalNotes>
      </CaseSection>

      {/* 07 · Benchmarks */}
      <CaseSection id="benchmarks" eyebrow="07 / Benchmarks" title="One request, four, eight." titleId="benchmarks-title">
        <p className={PARAGRAPH}>
          These rows come from one test run: 32,768 input tokens and 4,096 output tokens per request, greedy sampling,
          on the Xeon. C1, C4 and C8 mean one, four and eight simultaneous requests. The bars are aggregate output
          tokens per second across the batch.
        </p>
        <div className="mt-7 max-w-[880px] rounded-[4px] border border-line bg-surface px-[22px] pt-5 pb-4">
          <h3 className="text-[17px] tracking-[-0.02em]">Aggregate output throughput, tok/s</h3>
          <p className="mt-[3px] mb-2.5 text-sm text-muted">Qwen4-35B-A3B · greedy · 32,768 in / 4,096 out per request</p>
          {QWEN4_GROUPS.map((group) => (
            <div key={group.group}>
              <p className="pt-2.5 pb-1 text-[13px] font-semibold tracking-[0.08em] text-muted uppercase">
                {group.group}
              </p>
              {group.bars.map((bar) => (
                <div
                  key={group.group + bar.name}
                  className="grid grid-cols-[1fr_56px] items-center gap-y-1.5 border-t border-line py-[9px] min-[761px]:grid-cols-[130px_1fr_70px] min-[761px]:gap-4"
                >
                  <span className="min-w-0 text-[15px] leading-[1.45] text-muted max-[760px]:col-span-2">
                    <strong className="block font-medium text-ink">{bar.name}</strong>
                  </span>
                  <span className="h-5 overflow-hidden rounded-[2px] bg-panel">
                    <span className="block h-full rounded-[2px]" style={{ width: bar.width, background: bar.color }} />
                  </span>
                  <span className="text-right font-title text-[15px] tracking-[-0.02em] text-ink">{bar.value}</span>
                </div>
              ))}
            </div>
          ))}
          <p className="mt-3 flex flex-wrap gap-x-6 gap-y-1.5 text-[13px] text-muted">
            <span className="inline-flex items-center gap-[7px]">
              <i aria-hidden="true" className="h-2.5 w-2.5 rounded-[2px] bg-[#49b1a8]" />
              First pass
            </span>
            <span className="inline-flex items-center gap-[7px]">
              <i aria-hidden="true" className="h-2.5 w-2.5 rounded-[2px] bg-[#d9a94e]" />
              Repeated input
            </span>
          </p>
        </div>
        <p className={PARAGRAPH}>
          With eight requests running together, the server produced about 504 tokens per second across the batch on the
          repeated pass. On the first pass it managed about 208. Reusing the prompt changed how much time the server had
          to spend reading before it could answer.
        </p>
        <p className={NOTE}>
          With one request at a time, the first token took an average of 13.27 seconds on the first pass and 0.42
          seconds on the repeat.
        </p>

        <h3 className="mt-10 text-[23px] tracking-[-0.03em]">Should the model guess three tokens ahead?</h3>
        <p className={PARAGRAPH}>
          Speculative decoding lets a small drafter propose several tokens ahead; the main model checks them and keeps
          the ones it agrees with. In an earlier Qwen4 comparison, increasing the draft from one to three tokens helped
          at eight concurrent requests with warm cache, 394.02 to 480.85 aggregate tok/s, and hurt on the cold pass,
          204.74 to 165.57. Both results are real, and they point in opposite directions.
        </p>
        <TechnicalNotes summary="See all draft lengths and workloads">
          <p>
            The same A/B at one, four and eight concurrent requests, cold and warm, on the earlier Qwen4 INT4 campaign:
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[480px] border-collapse text-[15px]">
              <thead>
                <tr>
                  {["Workload", "Draft = 1", "Draft = 3", "Change"].map((head, i) => (
                    <th
                      key={head}
                      className={`px-2.5 pb-[9px] text-xs font-semibold tracking-[0.1em] text-muted uppercase ${i > 0 ? "text-center" : "text-left"}`}
                    >
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {MTP_ROWS.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, i) => (
                      <td
                        key={i}
                        className={`border-t border-line px-2.5 py-2 ${i > 0 ? "text-center font-title tracking-[-0.02em] text-ink" : "text-muted"}`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Speculation benefit is workload-dependent, and this earlier campaign used a different CPU and serving setup
            than the chart above. The two should not be mixed into one ranking.
          </p>
        </TechnicalNotes>

        <TechnicalNotes summary="Earlier work: the HyperQwen era">
          <p>
            Before Qwen4, this server ran Qwen3.8-27B (W4A16 AutoRound) through HyperQwen with vLLM, TP4 and DFlash2,
            at a 100 W per-card power cap. Those were throughput runs, not a controlled energy study; no joules were
            metered.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[520px] border-collapse text-[15px]">
              <caption className="pb-3.5 text-left font-title text-[16px] tracking-[-0.02em]">
                Qwen3.8-27B · aggregate output tok/s · 100W per-GPU cap
              </caption>
              <thead>
                <tr>
                  {["Sampling", "C1", "C2", "C4", "C8"].map((head, i) => (
                    <th
                      key={head}
                      className={`px-2.5 pb-[9px] text-xs font-semibold tracking-[0.1em] text-muted uppercase ${i > 0 ? "text-center" : "text-left"}`}
                    >
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {BENCH_ROWS.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, i) => (
                      <td
                        key={i}
                        className={`border-t border-line px-2.5 py-2.5 ${i > 0 ? "text-center font-title tracking-[-0.02em] text-ink" : "text-muted"}`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            At C1 greedy, time to first token was 179 ms and decode ran at 103.8 tok/s. Concurrency scaled to C8 without
            request failures; C8 TTFT rose to about 1.05 s as the batch formed.
          </p>
          <p>
            Community comparisons, kept as an order-of-magnitude picture rather than a ranking, because quantization,
            context profile and software versions differ:
          </p>
          <div className="mt-4 grid gap-5">
            <BarChart title="C1: single-request greedy" sub="Output tok/s · community rows labeled as such" bars={C1_BARS} foot="gold = my build" />
            <BarChart title="C8: eight concurrent requests, greedy" sub="Aggregate output tok/s" bars={C8_BARS} foot="gold = my build" />
          </div>
          <p>
            The published four-3060 Ti build failed 1 of 8 requests at C8; that result is from the community{" "}
            <a
              href="https://github.com/syv-ai/HyperQwen/issues/210"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline underline-offset-3"
            >
              discussion
            </a>
            , not my test. Sources:{" "}
            <a
              href="https://github.com/syv-ai/HyperQwen"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline underline-offset-3"
            >
              HyperQwen
            </a>{" "}
            and its{" "}
            <a
              href="https://github.com/syv-ai/HyperQwen/tree/main/docs/reproductions"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline underline-offset-3"
            >
              community reproductions
            </a>
            .
          </p>
          <p>
            A separate vLLM benchmark pushed the earlier deployment toward its limit: two requests per run, about 135K
            input tokens each, 8K output, repeated with different seeds. Both requests completed in both runs. The
            three-minute wait for the first token is the number I remember:
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[480px] border-collapse text-[15px]">
              <caption className="pb-3.5 text-left font-title text-[16px] tracking-[-0.02em]">~135K-prompt trials</caption>
              <thead>
                <tr>
                  {["Metric", "Seed 1234", "Seed 4321"].map((head, i) => (
                    <th
                      key={head}
                      className={`px-2.5 pb-[9px] text-xs font-semibold tracking-[0.1em] text-muted uppercase ${i > 0 ? "text-center" : "text-left"}`}
                    >
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {LONGCTX_ROWS.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, i) => (
                      <td
                        key={i}
                        className={`border-t border-line px-2.5 py-2 ${i > 0 ? "text-center font-title tracking-[-0.02em] text-ink" : "text-muted"}`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Running a long sequence and evaluating answer quality at that length are different tests. I verified the
            runs completed; reasoning quality at extreme context still needs task-level evaluation. A configured
            maximum-length setting is a capacity, not a guarantee.
          </p>
        </TechnicalNotes>
        <TechnicalNotes summary="Honest limitations">
          <p>
            The shared PCIe auxiliary cable arrangement is not electrically certified; dedicated per-GPU cable runs
            remain the recommended fix. No wall-plug power was metered; stated power caps are budgets, not joules.
            Quantization quality (GPTQ INT4 experts, FP8 KV) is pending task-level evaluation on real coding work. The
            peer-read bottleneck is isolated to one physical route, but its exact mechanism is unconfirmed.
          </p>
        </TechnicalNotes>
      </CaseSection>

      {/* 08 · Takeaways */}
      <CaseSection id="takeaways" eyebrow="08 / Takeaways" title="What I'd do again" titleId="takeaways-title">
        <p className={PARAGRAPH}>
          I&apos;d buy the cards one at a time again. I&apos;d print the brackets sooner. And before I ran a single GPU
          benchmark, I&apos;d write down which physical slot each card was in.
        </p>
        <p className={PARAGRAPH}>
          The question I still want to answer is why that one path handles so few reads at once. In the meantime, the
          server is doing the job I built it for. It runs my coding agents at home.
        </p>
        <p className="mt-6 max-w-[880px] border-l-2 border-gold pl-5 text-[18px] leading-[1.8] text-ink">
          Not bad for four 3060s and an X99 board.
        </p>
        <p className="mt-7">
          <a href="/projects/kvwatch/" className="text-sm font-semibold text-accent underline underline-offset-4 hover:text-accent-hover">
            See the server through KVWatch →
          </a>
        </p>
      </CaseSection>

      <ProjectEnd next={{ href: "/projects/gil-nas", label: "Explore next / Systems & hardware", title: "GIL-NAS" }} />
    </>
  );
}