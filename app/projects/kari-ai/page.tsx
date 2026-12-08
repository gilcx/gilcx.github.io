import type { Metadata } from "next";
import { ZoomImage } from "@/components/shared/ZoomImage";
import { Breadcrumb, CaseHero, ProjectEnd } from "@/components/case/CaseHero";
import { CaseColumns, CaseSection, Eyebrow, TechnicalNotes } from "@/components/case/sections";

export const metadata: Metadata = {
  title: "kari-ai",
  description:
    "kari-ai: a self-hosted four-GPU LLM inference platform on a budget. 48GB of RTX 3060 VRAM, hidden-UEFI PCIe bifurcation, GPU firmware experiments, PCIe P2P research, and Qwen4-35B-A3B serving 458K-token context with vLLM, NCCL shared memory, and custom KVWatch observability.",
};

/* ---------------------------------- data ---------------------------------- */

const STATS = [
  { value: "48GB", label: "Aggregate GPU VRAM · four 12GB RTX 3060s", gold: false },
  { value: "458,752", label: "Maximum context tokens per request", gold: false },
  { value: "181.60 tok/s", label: "Historical peak single-user output · MTP=3, warm cache", gold: true },
  { value: "480.85 tok/s", label: "Historical peak aggregate output · C8, warm cache", gold: true },
  { value: "+72.9%", label: "Controlled BF16 compute gain from GPU Unlock", gold: true },
  { value: "12 / 12", label: "Directional PCIe P2P links enabled (experimental)", gold: false },
];

const TOC = [
  { href: "#overview", label: "Overview" },
  { href: "#hardware", label: "Hardware & cost" },
  { href: "#gpu-choice", label: "Why four 3060s" },
  { href: "#pcie", label: "PCIe & BIOS" },
  { href: "#p2p", label: "P2P research" },
  { href: "#gpu-unlock", label: "GPU Unlock" },
  { href: "#qwen4", label: "Qwen4 serving" },
  { href: "#benchmarks", label: "Benchmarks" },
  { href: "#build", label: "The build" },
  { href: "#printing", label: "Printed mounts" },
  { href: "#takeaways", label: "Takeaways" },
];

const LEDGER = [
  { label: "4 x RTX 3060 12GB (used)", value: "$1,210" },
  { label: "X99 motherboard + i7-5960X", value: "$182" },
  { label: "Thermaltake Toughpower Grand RGB 1200W", value: "$140" },
  { label: "1TB NVMe SSD", value: "$120" },
  { label: "Open-air frame", value: "$87" },
  { label: "64GB DDR4", value: "$80" },
  { label: "Total component value", value: "$1,819", total: true },
];

const UNLOCK_ROWS = [
  ["GPU0 · x16", "25.67", "43.05", "+67.7%", "60°C"],
  ["GPU1 · x8", "28.40", "49.53", "+74.4%", "55°C"],
  ["GPU2 · x8", "26.29", "47.90", "+82.2%", "64°C"],
  ["GPU3 · x8", "26.12", "43.59", "+66.9%", "50°C"],
  ["Total BF16 TFLOPS", "106.48", "184.07", "+72.9%", "—"],
];

const PRECISION_ROWS = [
  ["FP32", "36.27", "36.32", "+0.1%"],
  ["TF32", "52.55", "91.27", "+73.7%"],
  ["FP16", "105.35", "179.29", "+70.2%"],
  ["BF16", "106.48", "184.07", "+72.9%"],
];

const MTP_ROWS = [
  ["C1 cold", "84.27", "105.35", "+25.0%"],
  ["C1 warm", "129.64", "181.60", "+40.1%"],
  ["C4 cold", "147.49", "162.25", "+10.0%"],
  ["C4 warm", "357.36", "347.17", "−2.9%"],
  ["C8 cold", "204.74", "165.57", "−19.1%"],
  ["C8 warm", "394.02", "480.85", "+22.0%"],
];

const WARM_ROWS = [
  ["Aggregate output", "181.60 t/s", "347.17 t/s", "480.85 t/s"],
  ["Estimated decode / user", "184.50 t/s", "101.63 t/s", "78.93 t/s"],
  ["Time to first token", "362 ms", "714 ms", "1,101 ms"],
  ["TPOT", "5.42 ms", "9.84 ms", "12.67 ms"],
  ["MTP acceptance", "83.46%", "65.96%", "74.89%"],
  ["Tokens per draft iteration", "3.50", "2.98", "3.25"],
];

const MEM_ROWS = [
  ["Model allocation", "6.78 GiB", "56.5%", "27.12 GiB"],
  ["Reserved FP8 KV pool", "3.17 GiB", "26.4%", "12.68 GiB"],
  ["Runtime & other", "1.71 GiB", "14.3%", "6.84 GiB"],
  ["Physical VRAM free", "0.34 GiB", "2.8%", "1.36 GiB"],
];

const AGENT_STATS = [
  { value: "6", label: "Concurrent agent requests served" },
  { value: "363.6K", label: "Combined active context tokens" },
  { value: "~206 tok/s", label: "Live throughput (interim observation)" },
  { value: "3.4M", label: "Cumulative token usage, incl. repeated inputs" },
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

type Bar = { name: string; note: string; width: string; value: string; mine?: boolean; color?: string };

const BF16_BARS: Bar[] = [
  { name: "Stock driver", note: "4-GPU sum · BF16 TFLOPS", width: "54.7%", value: "106.48", color: "#49b1a8" },
  { name: "GPU Unlock (controlled)", note: "retained in the daily stack", width: "94.6%", value: "184.07", mine: true },
  { name: "Unlock + P2P modules", note: "experimental · power-limit caveat", width: "100%", value: "194.59", color: "#c4b0ff" },
];

const NCCL_BARS: Bar[] = [
  { name: "Shared memory (SHM)", note: "chosen for TP4", width: "100%", value: "4.02", mine: true },
  { name: "P2P default", note: "NCCL_P2P_LEVEL=PHB", width: "62.2%", value: "2.50" },
  { name: "P2P write-preferred", note: "NCCL_P2P_READ_ENABLE=0", width: "62.4%", value: "2.51" },
];

const TP3_BARS: Bar[] = [
  { name: "Shared memory (SHM)", note: "healthy trio, GPUs 0+1+2 · 128 MiB", width: "100%", value: "4.36", mine: true },
  { name: "P2P default", note: "same trio, no GPU3 in the group", width: "59.2%", value: "2.58" },
];

/** Final six-pair pull-read sweep: rows are source GPU memory, columns are the reader. */
const PULL_READ_MATRIX = [
  { label: "GPU0", cells: ["—", "3.410", "3.492", "3.423"], danger: false },
  { label: "GPU1", cells: ["3.550", "—", "3.260", "3.249"], danger: false },
  { label: "GPU2", cells: ["3.622", "3.283", "—", "3.300"], danger: false },
  { label: "GPU3", cells: ["0.953", "0.955", "0.953", "—"], danger: true },
];

const CONCURRENT_ROWS = [
  ["Single 0→1", "3.482", "5.235"],
  ["Bidi 0↔1", "6.665", "10.416"],
  ["Dual pairs", "3.721", "10.108"],
  ["4-GPU ring", "3.176", "10.066"],
  ["All-to-all", "3.507", "9.273"],
];

const C1_BARS: Bar[] = [
  { name: "1x RTX 3090", note: "community-reported", width: "100%", value: "127.1" },
  { name: "4x RTX 3060 Ti 8GB", note: "community-reported", width: "89.4%", value: "113.68" },
  { name: "kari-ai · 4x RTX 3060 (100W)", note: "measured on my build", width: "80.3%", value: "102.03", mine: true },
];

const C8_BARS: Bar[] = [
  { name: "1x RTX 3090", note: "community-reported", width: "100%", value: "274.1" },
  { name: "kari-ai · 4x RTX 3060 (100W)", note: "measured on my build", width: "80.2%", value: "219.83", mine: true },
  { name: "4x RTX 3060 Ti 8GB", note: "community-reported · 1/8 requests failed", width: "50.4%", value: "138.2" },
];

/* ----------------------------- local components ---------------------------- */

type ShotProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  action?: string;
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
  action,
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
        barLabel={action}
        ariaLabel={ariaLabel}
      />
      {caption && <figcaption className={`mt-3 text-[15px] leading-[1.65] text-muted ${captionClassName ?? ""}`}>{caption}</figcaption>}
    </figure>
  );
}

const GALLERY_IMG = "h-[440px] w-auto max-w-full object-contain mx-auto max-[760px]:h-[360px]";
const GALLERY_BUTTON = "mx-auto block cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent";

function SpecTable({ caption, rows }: { caption: string; rows: [string, React.ReactNode][] }) {
  return (
    <table className="w-full border-collapse text-[15px]">
      <caption className="pb-3.5 text-left font-title text-[17px] tracking-[-0.02em]">{caption}</caption>
      <tbody>
        {rows.map(([term, detail]) => (
          <tr key={term} className="border-t border-line first:border-t-0">
            <th
              scope="row"
              className="py-[11px] pr-3 text-left align-top text-sm font-medium whitespace-nowrap text-muted"
            >
              {term}
            </th>
            <td className="py-[11px] text-left font-medium leading-[1.6]">{detail}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Numeric matrix table: first column labels, remaining columns centered. */
function Matrix({
  caption,
  heads,
  rows,
  highlightLast = false,
}: {
  caption: string;
  heads: string[];
  rows: string[][];
  highlightLast?: boolean;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[520px] border-collapse text-[15px] max-[760px]:min-w-[460px]">
        <caption className="pb-3.5 text-left font-title text-[17px] tracking-[-0.02em]">{caption}</caption>
        <thead>
          <tr>
            {heads.map((head, i) => (
              <th
                key={head}
                className={`px-2.5 pb-[9px] text-xs font-semibold tracking-[0.1em] text-muted uppercase ${
                  i > 0 ? "text-center" : "text-left"
                }`}
              >
                {head}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className={highlightLast && row === rows[rows.length - 1] ? "font-semibold" : undefined}>
              {row.map((cell, i) => (
                <td
                  key={i}
                  className={`border-t border-line px-2.5 py-2.5 ${
                    i > 0 ? "text-center font-title tracking-[-0.02em] text-ink" : "text-muted"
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

function BarChart({ title, sub, bars }: { title: string; sub: string; bars: Bar[] }) {
  return (
    <div className="rounded-[4px] border border-line bg-surface px-[22px] pt-5 pb-4">
      <h3 className="text-[17px] tracking-[-0.02em]">{title}</h3>
      <p className="mt-[3px] mb-2.5 text-sm text-muted">{sub}</p>
      {bars.map((bar) => (
        <div
          key={bar.name}
          className="grid grid-cols-[1fr_56px] items-center gap-y-1.5 border-t border-line py-[9px] first:border-t-0 min-[761px]:grid-cols-[195px_1fr_64px] min-[761px]:gap-4"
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
    </div>
  );
}

/** Compact metric strip for inline evidence blocks. */
function MiniStats({ items }: { items: { value: string; label: string }[] }) {
  return (
    <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[5px] border border-line bg-line min-[381px]:grid-cols-2 min-[761px]:grid-cols-4">
      {items.map((item) => (
        <div key={item.value + item.label} className="bg-surface px-5 py-4">
          <strong className="block font-title text-[22px] font-semibold leading-[1.1] tracking-[-0.04em] text-gold">
            {item.value}
          </strong>
          <span className="mt-1 block text-sm leading-[1.5] text-muted">{item.label}</span>
        </div>
      ))}
    </div>
  );
}

const CAPTION = "mt-5 max-w-[880px] text-[18px] leading-[1.8] text-muted";

/* ---------------------------------- page ---------------------------------- */

export default function KariAiPage() {
  return (
    <>
      <Breadcrumb />
      <CaseHero
        eyebrow="Home lab / Multi-GPU inference"
        title="kari-ai"
        subtitle={
          <>
            48GB of VRAM.
            <br />
            C$1,800 in parts.
          </>
        }
        intro="A self-hosted four-GPU LLM inference platform built from consumer RTX 3060s: hidden-UEFI PCIe bifurcation, GPU firmware experiments, peer-to-peer research, and a quantized 35B mixture-of-experts model serving 458K-token context to concurrent coding agents, with custom vLLM scheduling and KV-cache observability on top."
        actions={
          <>
            <a
              href="#build"
              className="inline-flex min-h-[46px] items-center justify-center gap-[30px] rounded-[3px] bg-wine px-[19px] py-3 text-sm font-semibold text-on-wine hover:bg-accent-hover"
            >
              Explore the build <span aria-hidden="true">↓</span>
            </a>
            <a href="#benchmarks" className="py-3 text-sm font-semibold hover:text-accent">
              See the benchmarks <span className="ml-3" aria-hidden="true">↘</span>
            </a>
          </>
        }
        meta={{
          pairs: [
            {
              label: "My contribution",
              value: (
                <>
                  Design, firmware &amp; driver research,
                  <br />
                  benchmarking &amp; platform
                </>
              ),
            },
            { label: "Budget", value: "~C$1,800 component value" },
            { label: "GPUs", value: "4 x RTX 3060 12GB · 48GB" },
            { label: "Serving now", value: "Qwen4-35B-A3B · TP4 + EP" },
          ],
          tags: ["Debian 13", "Docker Compose", "vLLM", "Qwen4 MoE", "GPTQ INT4", "FP8 KV", "NCCL", "PCIe P2P", "GPU Unlock", "KVWatch"],
          sourceNote: (
            <>
              Photographs are from the real build; benchmark figures are my own measurements, with community results
              labeled as such. Throughput records predate the current 458K-context deployment: fresh controlled
              benchmarks are pending.
            </>
          ),
        }}
      />

      {/* Key metrics */}
      <div
        aria-label="Key metrics"
        className="grid grid-cols-1 gap-px overflow-hidden rounded-[5px] border border-line bg-line min-[381px]:grid-cols-2 min-[761px]:grid-cols-3"
      >
        {STATS.map((stat) => (
          <div key={stat.value + stat.label} className="bg-surface px-6 py-5">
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

      {/* On-this-page chips */}
      <nav aria-label="Sections on this page" className="flex flex-wrap items-center gap-x-3 gap-y-2.5 pt-[26px]">
        <span className="mr-1 text-xs font-semibold tracking-[0.12em] text-muted uppercase">On this page</span>
        <ol className="flex flex-wrap gap-2">
          {TOC.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="inline-block rounded-[3px] border border-line bg-surface px-[13px] py-1.5 text-sm font-medium text-muted hover:border-accent hover:text-accent"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {/* The machine */}
      <section
        id="build"
        aria-labelledby="build-title"
        className="mt-7 grid scroll-mt-6 grid-cols-1 overflow-hidden rounded-[5px] border border-line bg-charcoal min-[761px]:grid-cols-[1fr_1.2fr]"
      >
        <Shot
          eager
          figureClassName="min-w-0"
          src="/assets/ai-server-finished-front.webp"
          alt="Two of the four RTX 3060 GPUs mounted vertically in the open frame, held by yellow 3D-printed support brackets"
          width={745}
          height={1024}
          caption="Four GPUs, printed supports, one open frame."
          ariaLabel="Zoom in: finished-build photo"
        />
        <div className="flex flex-col justify-center p-[26px] min-[1051px]:p-8">
          <Eyebrow className="text-sm text-accent">The machine</Eyebrow>
          <h2 id="build-title" className="my-[18px] text-[30px] leading-[1.2] tracking-[-0.04em]">
            Four GPUs that fit.
            <br />
            Barely, by design.
          </h2>
          <p className="text-base leading-[1.75]">
            Four full-size coolers don&apos;t share a normal ATX board, so the whole build lives in a ~C$87 open-air
            frame. Two cards mount directly in slots; the other two ride on PCIe risers held by 3D-printed clamps I
            designed to keep the connectors from carrying their weight.
          </p>
          <ul className="grid list-disc gap-2.5 pt-5 pl-4 text-[15px] leading-[1.7] marker:text-accent">
            <li>4 x used RTX 3060 12GB, 48GB aggregate VRAM</li>
            <li>x16→x8/x8 bifurcation plus Gen4 risers on a 40-lane X99 platform</li>
            <li>Custom 3D-printed GPU supports, iterated in CAD</li>
            <li>1200W PSU with per-GPU power caps</li>
          </ul>
        </div>
      </section>

      <CaseSection id="overview" eyebrow="01 / Overview" title="Four GPUs, one inference service." titleId="summary-title">
        <CaseColumns
          columns={[
            {
              title: "The goal",
              body: "Run a genuinely useful long-context coding model on my own hardware, without a commercial GPU server. The target was 48GB of VRAM at a hobbyist price, exposed as a private OpenAI-compatible API that autonomous coding agents could actually use.",
            },
            {
              title: "What I built",
              body: "A used X99 platform with four RTX 3060s, hidden-UEFI bifurcation, 3D-printed mounts, and a Linux + Docker stack. On top of that: GPU firmware experiments, a PCIe P2P investigation with custom CUDA and NCCL benchmarks, and a custom vLLM scheduler for KV-cache observability.",
            },
            {
              title: "Where it runs now",
              body: "Qwen4-35B-A3B (GPTQ-INT4 experts, FP8 KV cache, native MTP, TP4 + expert parallelism) at up to 458,752 tokens of context per request. Six concurrent agent requests have run against it with 363.6K combined active context, including the migration that built this very site.",
            },
          ]}
        />
      </CaseSection>

      <CaseSection id="hardware" eyebrow="02 / Hardware & cost" title="A budget platform, on purpose." titleId="hardware-title">
        <p className={CAPTION}>
          The i7-5960X is an older chip, and it was chosen for one reason: 40 PCIe 3.0 lanes at second-hand prices, a
          fraction of what a modern workstation platform costs. Compute was adequate; lanes were the point.
        </p>
        <div className="mt-[22px] grid grid-cols-1 items-start gap-7 min-[761px]:mt-[26px] min-[761px]:grid-cols-[1.45fr_1fr] min-[761px]:gap-10">
          <div>
            <SpecTable
              caption="Final configuration"
              rows={[
                ["Platform", "ASUS X99-A/USB 3.1 (BIOS 3801) · Intel Core i7-5960X, 8 cores / 16 threads"],
                ["GPUs", "4 x NVIDIA RTX 3060 12GB (used, mixed OEM), 48GB aggregate · GA106"],
                ["System RAM", "64GB DDR4 (8 x 8GB)"],
                ["Storage", "1TB NVMe (chipset-attached) + ~1TB SATA"],
                ["Power", "Thermaltake Toughpower Grand RGB 1200W Platinum · 600W configured GPU budget"],
                ["Chassis", "Open-air frame · PCIe risers · x16/x8/x8/x8 bifurcation · ReBAR"],
                ["Operating system", "Debian 13 (Trixie) · experimental kernel 6.12.115+deb13.1-amd64"],
                ["Driver stack", "NVIDIA 620.70.06 open kernel module · Docker · GPU Unlock (DKMS)"],
              ]}
            />
          </div>
          <div>
            <table className="w-full border-collapse text-[15px]">
              <caption className="pb-3.5 text-left font-title text-[17px] tracking-[-0.02em]">
                Recorded cost ledger (CAD)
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
              One GPU was already owned; its $250 is an imputed used-market value, so actual new outlay was slightly
              less. Riser cables, the bifurcation adapter, and 3D-printing materials are small extras outside this
              ledger.
            </p>
          </div>
        </div>
      </CaseSection>

      <CaseSection id="gpu-choice" eyebrow="03 / The GPU choice" title="Why four 3060s?" titleId="gpu-choice-title">
        <p className={CAPTION}>
          The 3060&apos;s 12GB was the whole argument: a 3060 Ti would have been faster, but its 8GB would have capped
          the pool at 32GB, a dealbreaker for long context. Buying the cards one at a time also let me test the
          platform before the build was final.
        </p>
        <p className={CAPTION}>
          The obvious alternative was a single RTX 3090: right now a used 3090 costs about C$1,800, essentially the
          whole budget of this rig. One card, one slot, no BIOS surgery. So why four 3060s?
        </p>
        <div className="mt-[26px]">
          <Shot
            src="/assets/used-3090-listings.png"
            alt="Three used RTX 3090 listings priced at C$1,993.30, C$2,127.05, and C$2,299.00"
            width={803}
            height={708}
            caption="Current used-market 3090 listings: C$1,993 to C$2,299 before HST. Even the cheapest card on its own costs more than this entire rig."
            ariaLabel="Zoom in: 3090 listings screenshot"
            figureClassName="min-w-0 max-w-[65%]"
          />
        </div>
        <div className="mt-7">
          <CaseColumns
            columns={[
              {
                title: "The math",
                body: "A 3090 buys 24GB for the price of this entire build; this build buys 48GB, double the memory per dollar, at about 80% of the single card's throughput (102.03 tok/s greedy C1, versus 127.1 community-reported for a lone 3090). Four cards in parallel aggregate to ~1.44TB/s of memory bandwidth, the single card's weakness is exactly what the 4x configuration buys back.",
              },
              {
                title: "VRAM is the ceiling",
                body: "Memory is the first thing that runs out. With 48GB I serve a 35B mixture-of-experts model with FP8 KV cache that simply won't fit in 24GB, and the KVWatch dashboard shows exactly where those 48GB go. On a 3090, 24GB is a hard ceiling no amount of clever quantization moves, and it's the ceiling that decides what I can run at all.",
              },
              {
                title: "A platform, not a one-off",
                body: "The X99 + 5960X platform (40 lanes, four slots) cost $182, less than the cheapest GPU here. The GPUs are the only consumable, so when a faster card makes sense I swap cards, not the platform. And the build itself is the part a single-card purchase never teaches: bifurcation, risers, power management, benchmarking.",
              },
            ]}
          />
        </div>
        <p className="mt-3 max-w-[760px] text-[15px] leading-[1.7] text-muted">
          One honest trade-off: for anything that fits in 24GB, the 3090 is the faster machine: a single 350W card,
          less setup, no hidden BIOS variable. I made the call deliberately: memory over single-stream speed.
        </p>
      </CaseSection>

      <CaseSection id="pcie" eyebrow="04 / PCIe topology & BIOS" title="Bifurcating 40 lanes." titleId="pcie-title">
        <p className={CAPTION}>
          The i7-5960X exposes 40 PCIe 3.0 lanes, and on this board they split 16 / 16 / 8. GPU 0 takes the primary x16
          slot, and GPU 3 takes the other dedicated slot, PCIEX16_4, a x16-width slot wired electrically at x8. The
          remaining two GPUs hang from the last x16 root port (PCIEX16_3), split x8/x8 through a passive bifurcation
          adapter and Gen4 risers.
        </p>
        <p className={CAPTION}>
          Read the diagram against the photo and the whole PCIe story is one glance: the tinted rectangles are the four
          full-length sockets, marked with what actually plugs into them, and each colored ribbon is one socket&apos;s
          lanes leaving the board, labeled with its link width, generation, and one-way bandwidth. The middle wire is
          the interesting one: it carries a full x16 into the passive splitter card and leaves as two independent x8
          links, which is why GPU 1 and GPU 2 ride risers out in the frame. Forty lanes out, forty lanes accounted for:
          sixteen, eight, eight, eight.
        </p>
        <div className="mt-[34px]">
          <p className="text-sm font-semibold uppercase tracking-[0.13em] text-accent">Kari-ai · PCIe topology</p>
          <h3 className="mt-2 text-[23px] tracking-[-0.03em]">Where the lanes plug in.</h3>
          <p className="mt-2 max-w-[880px] text-[18px] leading-[1.8] text-muted">
            ASUS X99-A · Intel i7-5960X · four RTX 3060 12GB, annotated on the real board.
          </p>
        </div>
        <figure className="mt-[14px]">
          <img
            src="/assets/ai-server-pcie-topology.svg"
            alt="Annotated topology diagram on a photo of the ASUS X99-A board: the top slot (PCIEX16_1) feeds GPU 0 at x16; the third slot (PCIEX16_3) enters a passive x16-to-x8/x8 splitter that feeds GPU 1 and GPU 2 on x8 riser links; the bottom slot (PCIEX16_4), wired at x8, feeds GPU 3; the second slot is empty. A lane budget bar shows all 40 CPU lanes in use."
            width={1590}
            height={988}
            className="h-auto w-full"
          />
          <figcaption className="mt-3 text-[15px] leading-[1.65] text-muted">
            The kari-ai PCIe topology, annotated on the board itself: tinted sockets, lane ribbons, the passive splitter
            on the bifurcated root port, and the hidden UEFI variable behind it.
          </figcaption>
        </figure>
        <p className="mt-3 max-w-[760px] text-[15px] leading-[1.7] text-muted">
          PCIEX16_2 stays unused on purpose: it hangs off the chipset at Gen2 x4 rather than the CPU&apos;s lanes, far
          too slow for a GPU.
        </p>
        <p className={CAPTION}>
          The catch: a splitter only enumerates as two devices if the UEFI tells that root port to bifurcate, and this
          board hides that option outside the normal BIOS menus.
        </p>
        <div className="mt-[26px]">
          <Shot
            src="/assets/ai-server-efi-bifurcation.webp"
            alt="Photo of a monitor showing the UEFI setup_var.efi tool reading and writing the IntelSetup variable at offset 0x533"
            width={2048}
            height={980}
            caption="Bootable USB EFI shell, writing the hidden bifurcation variable for the PCIEX16_3 root port before a cold boot."
            ariaLabel="Zoom in: EFI shell photo"
          />
        </div>
        <p className="mt-5 text-base leading-[1.8]">
          Research into the X99 firmware&apos;s variable store identified a hidden <code>IntelSetup</code> option
          (offset <code>0x533</code>) encoding the lane split: x16, x8/x8, x8/x4/x4, and so on. I read it, wrote the
          x8/x8 value, kept the original for rollback, and cold-booted:
        </p>
        <pre className="mt-[18px] overflow-x-auto rounded-[4px] border border-line bg-surface-deep px-[18px] py-4 font-mono text-sm leading-[1.8] text-muted">
          <span className="text-accent">FS0:\&gt;</span> setup_var.efi IntelSetup:0x533{"\n"}
          IntelSetup:0x533=0xFF{"\n"}
          <span className="text-accent">FS0:\&gt;</span> <span className="text-ink">setup_var.efi IntelSetup:0x533=0x03</span>{"\n"}
          IntelSetup:0x533=0x03
        </pre>
        <p className={`${CAPTION} mt-5`}>
          <strong className="font-medium text-crimson">Not a tutorial.</strong> That offset and its values are specific
          to this board and BIOS version (3801). Copying a UEFI variable write to another machine without verifying
          the variable store, a backup, and a recovery plan can brick the firmware.
        </p>
        <div className="mt-[22px] grid grid-cols-1 items-start gap-7 min-[761px]:grid-cols-[1.45fr_1fr] min-[761px]:gap-10">
          <div>
            <SpecTable
              caption="Observed working topology"
              rows={[
                ["GPU 0", "x16 · Gen3 · PCIEX16_1 slot, direct"],
                ["GPU 1", "x8 · Gen3 · PCIEX16_3 bifurcated, via Gen4 riser"],
                ["GPU 2", "x8 · Gen3 · PCIEX16_3 bifurcated, via Gen4 riser"],
                ["GPU 3", "x8 · Gen3 · PCIEX16_4 slot, direct (16-lane slot wired x8)"],
                ["NVMe", "x4 · Gen2 · chipset-attached, outside the 40-lane CPU budget"],
                ["Topology", "All four GPUs CPU-connected (PHB) · shared NUMA node 0"],
              ]}
            />
          </div>
          <div>
            <Shot
              src="/assets/ai-server-bios-first-boot.jpg"
              alt="Photo of the ASUS UEFI BIOS utility on first boot of the X99 platform, showing the i7-5960X and memory status"
              width={461}
              height={1024}
              caption="First successful boot of the platform: BIOS 3801, i7-5960X, 64GB RAM."
              ariaLabel="Zoom in: BIOS first-boot photo"
            />
          </div>
        </div>
        <p className={CAPTION}>
          x16 + x8 + x8 + x8 consumes exactly the CPU&apos;s 40 lanes. Under stock drivers, one Gen3 x8 link is
          roughly 7.88 GB/s of theoretical one-way payload, and peer access between the cards is reported unsupported
          , so inter-GPU traffic stages through host memory. That limitation is what the next two sections are about.
        </p>
      </CaseSection>

      <CaseSection id="p2p" eyebrow="05 / PCIe P2P research" title="The hidden path between GPUs." titleId="p2p-title">
        <p className={CAPTION}>
          Consumer Ampere cards ship without GPU peer-to-peer: the stock driver answers peer reads and writes with
          <code> GNS (GPU Not Supported)</code>, and every collective bounces through host memory. Two unlocks were
          needed to get a direct path.
        </p>
        <p className={CAPTION}>
          <strong className="font-medium text-ink">First, address space.</strong> Above 4G decoding plus the kernel
          parameter <code>nvidia.NVreg_EnableResizableBar=1</code> grew BAR1 from 256 MiB to 16 GiB per GPU, a 64x
          enlargement. ReBAR was retained, but it alone was not enough: the stock driver still reported GNS.
        </p>
        <p className={CAPTION}>
          <strong className="font-medium text-ink">Second, a patched driver.</strong> I locally compiled a patched
          NVIDIA open-kernel-module build (<code>nvidia.ko</code>, <code>nvidia-uvm.ko</code>,{" "}
          <code>nvidia-modeset.ko</code>, <code>nvidia-drm.ko</code>) and loaded it temporarily after unloading the
          stock modules; rebooting always restored the stock stack. With it, the CUDA connectivity matrix was
          entirely ones:
        </p>
        <div className="mt-[26px]">
          <MiniStats
            items={[
              { value: "12 / 12", label: "Directional peer links enabled (all four pairs)" },
              { value: "~0.93 µs", label: "Raw GPU-side write latency, down from ~13 µs" },
              { value: "10.4 GB/s", label: "Best bidirectional copy-engine bandwidth per pair" },
              { value: "5.24–6.62", label: "GB/s unidirectional P2P writes vs 3.09–4.12 host-staged" },
            ]}
          />
        </div>
        <p className={CAPTION}>
          Raw bandwidth was not the whole story, so I wrote custom CUDA microbenchmarks distinguishing{" "}
          <code>COPY_ENGINE</code> copies, <code>PULL_READ</code> (SM-initiated remote reads) and{" "}
          <code>PUSH_WRITE</code>: across all 12 directed edges, 4/20/64 MiB transfers, and 28/56/112 block counts,
          with every case data-validated (231 reported cases passed). They exposed two problems the connectivity
          matrix hid.
        </p>

        <h3 className="mt-9 text-[23px] tracking-[-0.03em]">Limitation 1: a root-port-boundary read path.</h3>
        <p className={CAPTION}>
          The final six-pair sweep isolated a highly reproducible asymmetry, and it is not direction-dependent at
          all. <strong className="font-medium text-ink">Every</strong> GPU reading from GPU3&apos;s memory lands at
          ~0.95 GB/s, while GPU3 itself reads the other cards at normal speed:
        </p>
        <div className="mt-[22px] overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-[15px] max-[760px]:min-w-[460px]">
            <caption className="pb-3.5 text-left font-title text-[17px] tracking-[-0.02em]">
              Final unidirectional pull-read sweep · GB/s · 20 MiB, 28 blocks · rows: source GPU memory · columns:
              reader
            </caption>
            <thead>
              <tr>
                {["Source → reader", "GPU0", "GPU1", "GPU2", "GPU3"].map((head, i) => (
                  <th
                    key={head}
                    className={`px-2.5 pb-[9px] text-xs font-semibold tracking-[0.1em] text-muted uppercase ${
                      i > 0 ? "text-center" : "text-left"
                    }`}
                  >
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PULL_READ_MATRIX.map((row) => (
                <tr key={row.label}>
                  <th scope="row" className="border-t border-line px-2.5 py-2.5 text-left text-muted">
                    {row.label}
                  </th>
                  {row.cells.map((cell, i) => (
                    <td
                      key={i}
                      className={`border-t border-line px-2.5 py-2.5 text-center font-title tracking-[-0.02em] ${
                        row.danger ? "font-semibold text-crimson" : "text-ink"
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
        <p className={CAPTION}>
          Healthy peer reads among GPUs 0–2 average ~3.44 GB/s; reads sourced from GPU3 sit at{" "}
          <strong className="font-semibold text-crimson">0.953–0.955 GB/s, about 72% slower</strong>, on the path
          behind root port <code>00:01.0</code>. Different physical GPUs installed on that same path show the same
          0.89–0.95 GB/s ceiling, which strongly disfavors a defective card and points at a{" "}
          <strong className="font-medium text-ink">platform-specific, root-port-associated limitation</strong>. The
          precise mechanism is unconfirmed: leading suspects are Haswell-E read-completion handling, outstanding
          transactions, or shared root-complex resources. Historical NVIDIA documentation describes peer reads as low
          as ~800 MB/s on Sandy Bridge Xeons with faster writes elsewhere, consistent with the symptoms here, but{" "}
          <strong className="font-semibold text-crimson">no published erratum conclusively explains this board</strong>
          , and I say so rather than guessing in public.
        </p>
        <p className={CAPTION}>
          <strong className="font-medium text-crimson">The false fix.</strong> An earlier benchmark appeared to show
          the reverse read recovering from 0.954 to 3.552 GB/s (+272%) after enabling GPU Unlock. The recovery was
          real, the attribution was not. Physical rearrangement and PCIe re-enumeration had moved the benchmarked
          pair off the problematic root port: the affected GPU went from index 1 to index 3 on{" "}
          <code>00:01.0</code>. The bottleneck never disappeared; its logical index changed. Re-running with the
          physical arrangement documented is what caught it.
        </p>

        <h3 className="mt-9 text-[23px] tracking-[-0.03em]">Limitation 2: concurrent P2P scales poorly.</h3>
        <p className={CAPTION}>
          Even with the problematic card excluded, concurrent direct P2P communication degrades sharply: posted
          writes hold their bandwidth, peer reads do not:
        </p>
        <div className="mt-[22px]">
          <Matrix
            caption="Concurrent P2P bandwidth (GB/s)"
            heads={["Pattern", "Pull read", "Push write"]}
            rows={CONCURRENT_ROWS}
          />
        </div>
        <p className="mt-3 max-w-[880px] text-[15px] leading-[1.7] text-muted">
          Increasing CUDA block counts did not resolve the contention, and sometimes reduced throughput. Excellent
          isolated P2P bandwidth did not imply excellent concurrent communication.
        </p>

        <h3 className="mt-9 text-[23px] tracking-[-0.03em]">The decisive test: NCCL.</h3>
        <p className={CAPTION}>
          Twelve <code>nccl-tests</code> runs (3 transports x 4 GPU arrangements, 8 B to 128 MiB, correctness-checked,
          zero errors) showed that despite the spectacular raw P2P numbers, shared-memory transport won the four-GPU
          case, and setting <code>NCCL_P2P_READ_ENABLE=0</code>, which NCCL recognized, produced no meaningful
          improvement:
        </p>
        <div className="mt-[26px] grid gap-5">
          <BarChart
            title="TP4 NCCL all-reduce bus bandwidth"
            sub="Average bus GB/s across message sizes · 128 MiB shown: SHM 4.02 vs P2P 2.50 · gold = selected transport"
            bars={NCCL_BARS}
          />
          <BarChart
            title="Control: healthy trio without GPU3"
            sub="TP3 on GPUs 0+1+2 · 128 MiB · removing the anomalous card does not restore P2P scaling"
            bars={TP3_BARS}
          />
        </div>
        <p className={CAPTION}>
          SHM held ~60% more bandwidth at large messages and lower latency at every size tested (TP4 averages: SHM
          1.797 vs P2P 1.228 GB/s bus bandwidth). The TP3 control is the clincher: even the fully healthy 0+1+2
          group gets only 2.58 GB/s over P2P against 4.36 GB/s on SHM, so{" "}
          <strong className="font-medium text-ink">fixing the anomalous root port alone would not have rescued the
          P2P architecture</strong>. P2P did win on selected two-GPU pairs (up to{" "}
          <strong className="font-semibold text-gold">+26.1%</strong> at TP2 0+1) and may help small-message latency,
          but for the deployed TP4 service the evidence said shared memory.
        </p>
        <div className="mt-7 grid grid-cols-1 gap-6 min-[761px]:grid-cols-2">
          <article className="rounded-[4px] border border-line bg-surface p-[23px] min-[761px]:p-[26px]">
            <Eyebrow className="mb-4 text-sm text-gold">The decision</Eyebrow>
            <h3 className="mb-3.5 text-[23px] tracking-[-0.03em]">Ship the boring transport.</h3>
            <p className="text-[15px] leading-[1.8] text-muted">
              The preferred production configuration is GPU Unlock + ReBAR + the stock 620.70.06 open driver with NCCL
              shared memory: the experimental P2P patch is disabled for production:
            </p>
            <pre className="mt-4 overflow-x-auto rounded-[4px] border border-line bg-surface-deep px-[16px] py-3 font-mono text-sm leading-[1.8] text-muted">
              NCCL_P2P_DISABLE=1{"\n"}
              NCCL_SHM_DISABLE=0
            </pre>
            <p className="mt-4 text-[15px] leading-[1.8] text-muted">
              GPU Unlock and the P2P patch are independent modifications, so the compute gains stay without carrying
              the patched driver&apos;s kernel-level complexity. No motherboard or CPU replacement is needed for the
              selected architecture.
            </p>
          </article>
          <article className="rounded-[4px] border border-line bg-surface p-[23px] min-[761px]:p-[26px]">
            <Eyebrow className="mb-4 text-sm text-crimson">Where the investigation stands</Eyebrow>
            <h3 className="mb-3.5 text-[23px] tracking-[-0.03em]">Suspects ranked, not guessed.</h3>
            <p className="text-[15px] leading-[1.8] text-muted">
              The troubleshooting matrix closed off the easy answers: a defective GPU is strongly disfavored by
              physical swaps; the splitter, bifurcation setting, lane width, downclocking, power throttling, ACS
              redirection, and block counts were each ruled out or shown not to be the sole cause. What remains: a{" "}
              <strong className="font-semibold text-crimson">CPU root-port limitation on Haswell-E</strong> as the
              leading suspect, with motherboard/BIOS initialization or driver interaction also possible. Future work:
              CPU C-states off, ReBAR off, Gen2 vs Gen3, newer NVIDIA drivers, and eventually an EPYC SP3 platform,
              whose improved P2P would still need experimental validation before adoption.
            </p>
          </article>
        </div>
        <TechnicalNotes summary="Methodology: how these numbers were earned">
          <p>
            <strong>One variable at a time:</strong> experiments kept power caps and GPU identities recorded, changed
            a single intended variable per comparison, validated numerical outputs, and inspected the transport NCCL
            actually selected (<code>isAllDirectP2p</code>, <code>via P2P/direct</code> vs{" "}
            <code>via SHM/direct</code>) instead of assuming it.
          </p>
          <p>
            <strong>Reproducible harness:</strong> a persistent CUDA benchmark container holds cuda-samples,
            nccl-tests, the contention suite, and custom PyTorch tensor benchmarks, with results kept in separate
            directories per experiment (stock, unlock-single, unlock-all, unlock-p2p). Benchmark categories span GPU
            compute, peer communication, collective communication, end-to-end inference, and real agentic workloads,
            and synthetic peaks are never presented as end-to-end speedups.
          </p>
          <p>
            <strong>Correcting the record:</strong> when an earlier test appeared to confirm a fix, re-running it with
            the physical arrangement documented showed the variable that had actually changed was slot position, not
            the software toggle. The six-pair sweep, the TP3 control, and the retracted attribution are all part of
            the published result.
          </p>
        </TechnicalNotes>
      </CaseSection>

      <CaseSection id="gpu-unlock" eyebrow="06 / GPU Unlock" title="More compute from the same silicon." titleId="gpu-unlock-title">
        <p className={CAPTION}>
          While the P2P work was in flight, I evaluated{" "}
          <a
            href="https://github.com/Zagitta/gpu-unlock"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent underline underline-offset-3"
          >
            GPU Unlock
          </a>{" "}
          v2.0.0: an open-source, out-of-tree kernel module (DKMS + initramfs) that performs firmware-level
          initialization before the NVIDIA driver binds, using pinned 610.43.03 firmware. It does not replace the
          compute driver. Activated per-GPU first, then across all four with <code>gpu_unlock.targets=all</code>.
        </p>
        <p className={CAPTION}>
          Measured with a custom PyTorch harness: 8192x8192 GEMMs, CUDA events, five repetitions of twenty timed GEMMs
          after ten warm-ups, median/min/max reporting, finite-value checks, and DMON telemetry; each GPU measured
          individually, with the others as controls.
        </p>
        <div className="mt-[26px] grid gap-5">
          <BarChart
            title="Aggregate BF16 tensor throughput"
            sub="TFLOPS, sum of individually measured GPUs · gold = controlled result retained in daily use"
            bars={BF16_BARS}
          />
        </div>
        <div className="mt-[26px] grid grid-cols-1 items-start gap-7 min-[761px]:grid-cols-[1.45fr_1fr] min-[761px]:gap-10">
          <Matrix
            caption="Four-GPU controlled BF16 result"
            heads={["GPU", "Stock", "Unlocked", "Gain", "Peak temp"]}
            rows={UNLOCK_ROWS}
            highlightLast
          />
          <Matrix
            caption="Tensor-specific: FP32 untouched"
            heads={["Precision", "Stock", "Unlocked", "Change"]}
            rows={PRECISION_ROWS}
          />
        </div>
        <p className={CAPTION}>
          FP32 stayed flat while TF32/FP16/BF16 gained 70–74%, a tensor-core-specific unlock, not a clock hack. All
          four GPUs completed firmware init, function-level reset, and driver handoff inside their original power
          caps (peaks 50–64°C, frequently power- not thermally-limited). Numerical validation: ~9,400 FP16 GEMMs and
          94 checks in ~220 seconds with no reported failure.
        </p>
        <p className={CAPTION}>
          The combined run with the P2P modules reached{" "}
          <strong className="font-semibold text-gold">194.59 TFLOPS</strong> BF16, but power limits may have reset
          during the module reload, so that figure stays labeled experimental. The controlled, repeatable number is{" "}
          <strong className="font-semibold text-gold">184.07 TFLOPS (+72.9%)</strong>, and that is what the daily
          stack runs on. Full extended validation across all GPUs and precisions is still open work.
        </p>
        <p className={CAPTION}>
          One structural point made the choice easy: GPU Unlock and the experimental P2P driver are{" "}
          <strong className="font-medium text-ink">independent modifications</strong>. The 70–74% Tensor Core gains
          come from firmware-level initialization alone, so the compute win stays in production without carrying the
          patched driver&apos;s complexity.
        </p>
      </CaseSection>

      <CaseSection id="qwen4" eyebrow="07 / Current deployment" title="Qwen4-35B-A3B, at 458K context." titleId="qwen4-title">
        <p className={CAPTION}>
          The serving stack now runs <strong className="font-medium text-ink">Qwen4-35B-A3B</strong> on vLLM 0.34.0:
          a hybrid mixture-of-experts model (35B total parameters, ~3B active per token) with Gated DeltaNet, sparse
          attention, and Engram memory. GPTQ-INT4 expert weights keep the model inside 48GB; BF16 activations and an{" "}
          <strong className="font-medium text-ink">FP8 KV cache</strong> cut the memory cost of long context; tensor
          parallelism (TP4) and expert parallelism share the work; native MTP=3 drafts three tokens per iteration;
          prefix caching and chunked prefill balance long prompts against concurrent generation; Engram is offloaded
          to CPU/disk to preserve GPU capacity. Vision, reasoning, and tool calling are enabled.
        </p>
        <div className="mt-[26px] grid grid-cols-1 items-start gap-7 min-[761px]:grid-cols-[1.45fr_1fr] min-[761px]:gap-10">
          <div>
            <SpecTable
              caption="Serving configuration (current)"
              rows={[
                ["Model", "Qwen4-35B-A3B · palmfuture/Qwen4-35B-A3B-GPTQ-Int4"],
                ["Engine", "vLLM 0.34.0 · OpenAI-compatible API"],
                ["Quantization", "GPTQ INT4 experts · BF16 activations · FP8 KV cache"],
                ["Parallelism", "TP4 + expert parallelism · PP1 · DP1"],
                ["Speculation", "Native MTP = 3 tokens per iteration"],
                ["Scheduling", "Prefix caching · chunked prefill · max 1024 batched tokens · 8 sequences"],
                ["Context", "458,752 tokens per request · 509,494 tokens reported KV capacity"],
                ["Scheduler hook", "kvwatch.KVWatchScheduler: custom KV-cache observability"],
                ["Offload", "Engram to CPU/disk · GPU memory utilization 0.94"],
                ["Production transport", "NCCL SHM · stock 620.70.06 open driver · GPU Unlock on · P2P patch off"],
              ]}
            />
          </div>
          <div>
            <Matrix
              caption="Per-GPU VRAM allocation (approx.)"
              heads={["Allocation", "Per GPU", "Share", "4x total"]}
              rows={MEM_ROWS}
            />
            <p className="mt-3 max-w-[760px] text-[15px] leading-[1.7] text-muted">
              Reported KV capacity is shared, not eight simultaneous 448K-token requests; usable capacity depends on
              prefix sharing and runtime overhead. Breakdown from startup logs and NVML.
            </p>
          </div>
        </div>

        <h3 className="mt-9 text-[23px] tracking-[-0.03em]">Speculation, measured, not assumed.</h3>
        <p className={CAPTION}>
          MTP=1 versus MTP=3 was a controlled A/B at 32,768 input / 4,096 output tokens, cold and warm cache, before
          the context expansion. MTP=3 wins the warm single-user and C8 cases; MTP=1 wins some cold/concurrent ones.
          Speculation benefit is workload-dependent, and the page shows both columns:
        </p>
        <div className="mt-[22px] grid grid-cols-1 items-start gap-7 min-[761px]:grid-cols-2">
          <Matrix
            caption="Qwen4 controlled throughput (tok/s)"
            heads={["Workload", "MTP=1", "MTP=3", "Change"]}
            rows={MTP_ROWS}
          />
          <Matrix
            caption="MTP=3 warm-cache detail"
            heads={["Metric", "C1", "C4", "C8"]}
            rows={WARM_ROWS}
          />
        </div>
        <p className="mt-3 max-w-[880px] text-[15px] leading-[1.7] text-muted">
          Historical peaks from that campaign: <strong className="font-semibold text-gold">181.60 tok/s</strong>{" "}
          single-user and <strong className="font-semibold text-gold">480.85 tok/s</strong> aggregate, with 362 ms
          warm single-user TTFT, achieved without NVLink, P2P, or DFlash2.
        </p>

        <h3 className="mt-9 text-[23px] tracking-[-0.03em]">What it runs: autonomous agents.</h3>
        <p className={CAPTION}>
          The real workload test is the project itself: the Next.js migration this portfolio now runs on was executed
          by five subagents plus an orchestrating request, all served privately by this endpoint. No inference was
          outsourced; the repository was analyzed, decomposed, and edited on-box.
        </p>
        <div className="mt-[26px]">
          <MiniStats items={AGENT_STATS} />
        </div>
        <p className="mt-3 max-w-[880px] text-[15px] leading-[1.7] text-muted">
          Cumulative usage includes repeated input tokens, not exclusively generated output; live throughput is an
          interim observation, not a whole-task average.
        </p>

        <h3 className="mt-9 text-[23px] tracking-[-0.03em]">Reproducible deployment.</h3>
        <p className={CAPTION}>
          The whole stack is one Docker Compose project: service definition, sanitized environment template, and the
          KVWatch scheduler/dashboard shipped together:
        </p>
        <pre className="mt-[18px] overflow-x-auto rounded-[4px] border border-line bg-surface-deep px-[18px] py-4 font-mono text-sm leading-[1.8] text-muted">
          ~/qwen4_docker/{"\n"}
          ├── compose.yaml{"\n"}
          ├── .env · .env.example{"\n"}
          └── kvwatch/ (kvwatch.py · dashboard.py · dashboard.DOCKERFILE){"\n"}
          {"\n"}
          docker compose --profile kvwatch up -d{"\n"}
          docker compose logs -f vllm
        </pre>
        <p className={CAPTION}>
          API credentials are configured privately and never published; internal hostnames and management endpoints
          are sanitized from anything public. KVWatch watches this deployment from the inside: see the{" "}
          <a href="/projects/kvwatch" className="text-accent underline underline-offset-3">
            KVWatch case study
          </a>{" "}
          for how request-level KV ownership, cache pressure, and fleet health are exposed.
        </p>
      </CaseSection>

      <CaseSection id="benchmarks" eyebrow="08 / Benchmarks" title="Measured on this hardware." titleId="benchmarks-title">
        <p className={CAPTION}>
          The historical serving stack, HyperQwen with vLLM on Qwen3.8-27B (W4A16 AutoRound, TP4, DFlash2), was
          benchmarked with HyperQwen&apos;s C1/C2/C4/C8 cohorts (aggregate end-to-end output tokens per second) at a
          100W per-GPU power cap. Throughput runs, not a controlled energy study: no joules were metered.
        </p>
        <div className="mt-[26px] overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-[15px] max-[760px]:min-w-[460px]">
            <caption className="pb-3.5 text-left font-title text-[17px] tracking-[-0.02em]">
              kari-ai · Qwen3.8-27B W4A16 · TP4 · DFlash2 · 100W per-GPU cap
            </caption>
            <thead>
              <tr>
                {["Sampling", "C1", "C2", "C4", "C8"].map((head, i) => (
                  <th
                    key={head}
                    className={`px-2.5 pb-[9px] text-xs font-semibold tracking-[0.1em] text-muted uppercase ${
                      i > 0 ? "text-center" : "text-left"
                    }`}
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
                      className={`border-t border-line px-2.5 py-2.5 ${
                        i > 0 ? "text-center font-title tracking-[-0.02em] text-ink" : "text-muted"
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
        <p className="mt-3 max-w-[760px] text-[15px] leading-[1.7] text-muted">
          At C1 greedy, time to first token was 179ms and decode ran at 103.8 tok/s. Concurrency scales to C8 without
          request failures; C8 TTFT rises to ~1.05s as the batch forms.
        </p>
        <p className={CAPTION}>
          How does a 48GB four-card build compare with other HyperQwen configurations in community reports? The 3090
          leads on raw speed, and the 3060 Ti setup beat mine at C1, but that published build was capped at two
          concurrent sequences on 32GB and collapsed at C8. My 48GB build trades peak speed for memory headroom and
          holds up under concurrency.
        </p>
        <div className="mt-[26px] grid gap-5">
          <BarChart title="C1: single-request greedy" sub="Output tok/s · fastest on top" bars={C1_BARS} />
          <BarChart title="C8: eight concurrent requests, greedy" sub="Aggregate output tok/s" bars={C8_BARS} />
        </div>
        <p className="mt-3.5 flex gap-[22px] text-sm text-muted">
          <span className="inline-flex items-center gap-[7px]">
            <i className="h-2.5 w-2.5 rounded-[2px] bg-[#d9a94e]" />
            Measured on kari-ai
          </span>
          <span className="inline-flex items-center gap-[7px]">
            <i className="h-2.5 w-2.5 rounded-[2px] bg-[#49b1a8]" />
            Community-reported configurations
          </span>
        </p>
        <p className={CAPTION}>
          These are not controlled head-to-head tests. Quantization, context profile, sampling, and software versions
          differ between reports, so treat them as an order-of-magnitude picture, not a speed ranking. Sources:{" "}
          <a
            href="https://github.com/syv-ai/HyperQwen"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent underline underline-offset-3"
          >
            HyperQwen
          </a>
          , its{" "}
          <a
            href="https://github.com/syv-ai/HyperQwen/tree/main/docs/reproductions"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent underline underline-offset-3"
          >
            community reproductions
          </a>
          , and the{" "}
          <a
            href="https://github.com/syv-ai/HyperQwen/issues/210"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent underline underline-offset-3"
          >
            four-3060 Ti discussion
          </a>
          .
        </p>

        <h3 className="mt-9 text-[23px] tracking-[-0.03em]">A 135K-token proof run.</h3>
        <p className={CAPTION}>
          A separate vLLM benchmark pushed the real limit of the earlier deployment: two requests per run, ~135K input
          tokens each, 8K output, concurrency 1, repeated with different seeds. Both requests completed in both runs,
          an empirically tested operating point, not a configured maximum.
        </p>
        <div className="mt-[22px]">
          <Matrix caption="Per-run results" heads={["Metric", "Seed 1234", "Seed 4321"]} rows={LONGCTX_ROWS} />
        </div>
        <div className="mt-7">
          <CaseColumns
            columns={[
              {
                title: "Prefill dominates",
                body: "At ~135K input, first token took about three minutes, an order of magnitude beyond the sub-second TTFT of the short-context cohorts. Long prompts are a different workload, not a bigger version of the same one.",
              },
              {
                title: "Speculation is prompt-dependent",
                body: "The acceptance-rate gap (45.3% vs 26.2%) moved total runtime by ~25%: more draft work, fewer accepted tokens. Whether a draft model helps depends on what the model is generating, not on a setting.",
              },
              {
                title: "Configured ≠ verified",
                body: "A maximum-length setting is a capacity, not a quality guarantee. ~143K end-to-end sequence length is what I've actually verified; reasoning quality at extreme context still needs task-level evaluation.",
              },
            ]}
          />
        </div>
      </CaseSection>

      <CaseSection id="assembly" eyebrow="09 / Inside the build" title="From bare board to finished frame." titleId="assembly-title">
        <div className="grid grid-cols-1 gap-6 min-[761px]:grid-cols-2">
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
            src="/assets/ai-server-mobo-three-gpus.png"
            alt="Overhead view of the frame with three of four GPUs installed, riser cables routed, one card still to go"
            width={461}
            height={811}
            caption="Three of four in. The last card went on once the riser routing settled."
            ariaLabel="Zoom in: photo of the board with three GPUs installed"
            imgClassName={GALLERY_IMG}
            buttonClassName={GALLERY_BUTTON}
            captionClassName="text-center"
          />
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
            figureClassName="min-w-0 min-[761px]:col-span-2"
            src="/assets/ai-server-finished-above.webp"
            alt="Overhead view of the finished open-frame server: PSU, X99 motherboard with RAM and drives, and four GPUs in slots and on risers"
            width={762}
            height={1024}
            caption="The finished frame from above: PSU, board, storage, and the four-GPU layout it all exists to support."
            ariaLabel="Zoom in: overhead photo of the finished frame"
            imgClassName="h-[520px] w-auto max-w-full object-contain mx-auto max-[760px]:h-[320px]"
            buttonClassName={GALLERY_BUTTON}
            captionClassName="text-center"
          />
        </div>
      </CaseSection>

      <CaseSection id="printing" eyebrow="10 / 3D-printed mounts" title="Printed to hold the weight." titleId="printing-title">
        <div className="grid grid-cols-1 gap-6 min-[761px]:grid-cols-2">
          <article className="rounded-[4px] border border-line bg-surface p-[23px] min-[761px]:p-[26px]">
            <Eyebrow className="mb-4 text-sm text-accent">The problem</Eyebrow>
            <h3 className="mb-3.5 text-[23px] tracking-[-0.03em]">Risers don&apos;t carry weight.</h3>
            <p className="text-[15px] leading-[1.8] text-muted">
              A GPU hanging from a cable and a riser connector stresses the adapter, the card&apos;s edge connector,
              and the cable itself. Off-the-shelf bracket spacing didn&apos;t match the frame&apos;s rails, so the
              mounts had to be custom.
            </p>
          </article>
          <article className="rounded-[4px] border border-line bg-surface p-[23px] min-[761px]:p-[26px]">
            <Eyebrow className="mb-4 text-sm text-accent">The solution</Eyebrow>
            <h3 className="mb-3.5 text-[23px] tracking-[-0.03em]">Clamps, gussets, captured nuts.</h3>
            <p className="text-[15px] leading-[1.8] text-muted">
              I designed a claw/clamp in CAD around the frame&apos;s ~30 x 15 x 2mm L-profile rails: a two-piece
              clamp on M3 hardware, structural gussets, a stop to limit front-to-back movement, and a recessed groove
              to capture the nut. Printed on a Prusa i3 MK3S in yellow PLA (0.3mm layers, 15–25% cubic infill, 2–4
              perimeters), with iterations taking print time from ~1h43m to ~1h34m.
            </p>
            <p className="mt-5 border-t border-line pt-4 text-[15px] text-muted">
              PLA is a support material here, not a load-rated engineering part: sized for strength, with clearances
              kept around fans and PCBs.
            </p>
          </article>
        </div>
        <div className="mt-[30px] grid grid-cols-1 gap-6 min-[761px]:grid-cols-2">
          <Shot
            src="/assets/ai-server-3dprint-brackets.webp"
            alt="The yellow GPU support clamp partway through printing on a Prusa i3 MK3S"
            width={461}
            height={1024}
            caption="A support clamp on the bed, printed in yellow PLA."
            ariaLabel="Zoom in: photo of the bracket on the 3D printer"
            imgClassName="h-[460px] w-auto max-w-full object-contain mx-auto max-[760px]:h-[340px]"
            buttonClassName={GALLERY_BUTTON}
            captionClassName="text-center"
          />
          <Shot
            src="/assets/ai-server-supports-closeup.webp"
            alt="Close-up of the printed supports holding two GPUs in the finished frame"
            width={660}
            height={1024}
            caption="The finished supports, holding riser-mounted GPUs in the frame."
            ariaLabel="Zoom in: close-up of the finished printed supports"
            imgClassName="h-[460px] w-auto max-w-full object-contain mx-auto max-[760px]:h-[340px]"
            buttonClassName={GALLERY_BUTTON}
            captionClassName="text-center"
          />
        </div>
      </CaseSection>

      <CaseSection id="takeaways" eyebrow="11 / Takeaways" title="What the build demonstrates." titleId="takeaways-title">
        <CaseColumns
          columns={[
            {
              title: "Evidence beats hype",
              body: "Direct GPU P2P worked: 12/12 links, sub-microsecond raw writes, and I still chose shared memory for TP4, because NCCL said so at the sizes inference actually uses, and a healthy-trio control said fixing the anomaly wouldn't change that. Implementing an experimental technology, characterizing its limits, retracting a misattributed 'fix', and then declining it on measured grounds is the part of this project I'd show an employer first.",
            },
            {
              title: "Constraints are the design",
              body: "An old X99, mixed-brand used GPUs, and a C$87 frame were enabling choices, each bringing its own engineering problem: hidden-UEFI lane allocation, mechanical fit, power distribution. Budget work is where the interesting decisions live.",
            },
            {
              title: "Measurement drives the project",
              body: "Power caps, draft acceptance, asymmetric peer reads, transport selection, idle-Gen1 vs under-load-Gen3 links: the real problems only surfaced once the system was instrumented: 231 validated microbenchmark cases, fixed seeds, and transport logs instead of assumptions.",
            },
          ]}
        />
        <TechnicalNotes summary="Honest limitations">
          <p>
            The shared PCIe auxiliary cable arrangement is not electrically certified; dedicated per-GPU cable runs
            remain the recommended fix. No wall-plug power was metered; stated power caps are budgets, not joules.
            Quantization quality (GPTQ/W4A16 vs BF16, FP8 KV) is pending task-level evaluation on real coding work.
            The peer-read bottleneck is isolated to the <code>00:01.0</code> root-port path but its exact mechanism
            is unconfirmed, a Haswell-E root-port limitation is the leading suspect, not an established fact; the
            194.59 TFLOPS figure carries a power-limit caveat; extended GPU Unlock validation is incomplete; and the
            181.60/480.85 tok/s records predate the current 458K-context deployment, so fresh controlled benchmarks
            are the next milestone.
          </p>
        </TechnicalNotes>
        <p className={CAPTION}>
          kari-ai started as a memory problem and became an exercise in the full stack (UEFI and PCIe diagnostics,
          kernel-module and firmware experimentation, mechanical design and 3D printing, Linux administration,
          containerized AI serving, collective-communication analysis, performance engineering), ending in a private,
          long-context inference endpoint that autonomous coding agents can use every day.
        </p>
        <p className="mt-6 max-w-[880px] border-l-2 border-gold pl-5 text-[18px] leading-[1.8] text-ink">
          The P2P experiment was a successful engineering investigation even though P2P itself was not selected for
          production. GPU Unlock delivered the compute win independently, and the production stack, GPU Unlock,
          ReBAR, stock driver, NCCL SHM, TP4 + EP, Qwen4 INT4 with FP8 KV and MTP-3, serves real multi-agent
          workloads on a decade-old consumer platform. Not bad for four 3060s and an X99 board.
        </p>
      </CaseSection>

      <ProjectEnd
        next={{ href: "/projects/gil-nas", label: "Explore next / Systems & hardware", title: "GIL-NAS" }}
      />
    </>
  );
}