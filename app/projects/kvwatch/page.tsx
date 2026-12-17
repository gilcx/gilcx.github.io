import type { Metadata } from "next";
import { ZoomImage } from "@/components/shared/ZoomImage";
import { Breadcrumb, CaseHero, ProjectEnd } from "@/components/case/CaseHero";
import { CaseSection, TechnicalNotes } from "@/components/case/sections";
import { DashboardTabs } from "@/components/case/DashboardTabs";

export const metadata: Metadata = {
  title: "KVWatch",
  description:
    "KVWatch: open-source vLLM observability. Christopher Gil Icaza's scheduler hooks, Go collector, and React dashboard for per-request KV-cache accounting, prefix-cache visibility, and GPU memory breakdowns.",
};

const GITHUB_URL = "https://github.com/gilcx/KVWatch";
const QUICKSTART_URL = "https://github.com/gilcx/KVWatch#quick-start";

const DASHBOARD_TABS = [
  {
    id: "overview",
    label: "Overview",
    src: "/assets/kvwatch-v2-overview.png",
    alt: "KVWatch Overview showing five live requests, per-request history, cache occupancy, draft acceptance and memory allocation on four GPUs",
    width: 1950,
    height: 1625,
    caption:
      "Five live requests, per-request history, cache occupancy, draft acceptance and per-GPU memory. Two of the running requests share 44 physical KV blocks.",
    blurb:
      "What is running right now, and what just finished: live and past request lists, KV-cache consumption graph, draft acceptance and per-GPU memory. The header at the top left names the running model and parallelism configuration (TP 4 · PP 1 · DP 1 in this capture).",
  },
  {
    id: "diagnostics",
    label: "Diagnostics",
    src: "/assets/kvwatch-v2-diagnostics.webp",
    alt: "KVWatch Diagnostics showing GPU memory bars per card, scheduler pressure, and performance history charts for decode, input, first-token latency and prefix hits",
    width: 1839,
    height: 2280,
    caption:
      "GPU memory bars per card, scheduler pressure, and performance history: decode and input rates, first-token latency percentiles, and prefix-cache hits.",
    blurb:
      "How the engine is spending time, memory and computing: decode output throughput, prefill and computed-input processing rates, and per-GPU memory with temps, power draw & SM clock. Below that, scheduler pressure whenever requests queue or defer. The graphs plot metrics over time: timings like TTFT, TPOT and end-to-end P95, rates like decode, computed input, total input and prefix hit rate, and draft acceptance for speculative decoding.",
  },
  {
    id: "deep-dive",
    label: "Deep Dive",
    src: "/assets/kvwatch-v2-deep-dive.webp",
    alt: "KVWatch Deep Dive showing physical KV allocation, cache groups by attention type, and the vLLM cache configuration",
    width: 2349,
    height: 1785,
    caption:
      "Physical KV allocation (3.53 GiB reserved, 550 pool blocks), cache groups by attention type, and the vLLM cache configuration the engine booted with.",
    blurb:
      "Why the numbers look that way: physical block allocation, cache groups by attention type, and the cache configuration vLLM booted with.",
  },
];

const KEY_METRICS = [
  { value: "1.13M", label: "Input tokens across the five-minute workload", gold: false },
  { value: "37", label: "Requests in the run", gold: false },
  { value: "602 tok/s", label: "Peak combined generation throughput", gold: true },
  { value: "50,410", label: "Output tokens generated", gold: false },
];

/** Small data table matching the kari-ai benchmark tables. */
function DataTable({
  caption,
  heads,
  rows,
  highlightLast,
  accent,
}: {
  caption?: string;
  heads: string[];
  rows: string[][];
  highlightLast?: boolean;
  /** Ties the table to the orange computed-input chart with a left rule and caption. */
  accent?: boolean;
}) {
  return (
    <div className={`mt-6 overflow-x-auto ${accent ? "border-l-2 border-l-[#f59e0b]/70 pl-4" : ""}`}>
      <table className="w-full min-w-[520px] border-collapse text-[15px] max-[760px]:min-w-[460px]">
        {caption && (
          <caption className={`pb-3.5 text-left font-title text-[17px] tracking-[-0.02em] ${accent ? "text-[#f59e0b]" : ""}`}>
            {caption}
          </caption>
        )}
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

const PARAGRAPH = "mt-5 max-w-[850px] text-[17px] leading-[1.8] text-muted";
const NOTE = "mt-4 max-w-[850px] text-[14px] leading-[1.7] text-muted";

/** Static flow diagram: engine hooks and metrics feed one Go collector, which feeds the dashboard. */
function ArchitectureDiagram() {
  const boxes: { x: number; y: number; w: number; title: string; sub: string }[] = [
    { x: 180, y: 8, w: 400, title: "vLLM inference engine", sub: "request scheduling · model execution · KV-cache management" },
    { x: 40, y: 108, w: 210, title: "Scheduler hooks (Python)", sub: "request state · completed chunks · KV blocks" },
    { x: 275, y: 108, w: 210, title: "Worker hooks (Python)", sub: "model & GPU memory inventory" },
    { x: 510, y: 108, w: 210, title: "Existing metrics (Prometheus / driver)", sub: "latency · throughput · utilization · health" },
    { x: 180, y: 208, w: 400, title: "Go telemetry collector", sub: "sampling · metric processing · request history · API" },
    { x: 180, y: 308, w: 400, title: "React + TypeScript dashboard", sub: "overview · live requests · past requests · diagnostics" },
  ];
  const arrows: [number, number, number, number][] = [
    [380, 62, 145, 104],
    [380, 62, 380, 104],
    [380, 62, 615, 104],
    [145, 162, 300, 204],
    [380, 162, 380, 204],
    [615, 162, 460, 204],
    [380, 262, 380, 304],
  ];
  return (
    <div className="mt-7 overflow-x-auto rounded-[4px] border border-line bg-surface p-[22px]">
      <svg
        viewBox="0 0 760 372"
        role="img"
        aria-label="Flow diagram. The vLLM engine feeds three sources: Python scheduler hooks, Python worker hooks, and existing Prometheus and driver metrics. All three feed one Go telemetry collector, which serves the React and TypeScript dashboard."
        className="h-auto w-full min-w-[560px]"
      >
        <defs>
          <marker id="kv-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="#8f88b0" />
          </marker>
        </defs>
        {arrows.map(([x1, y1, x2, y2], i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#8f88b0" strokeWidth="1.5" markerEnd="url(#kv-arrow)" />
        ))}
        {boxes.map((b) => (
          <g key={b.title}>
            <rect x={b.x} y={b.y} width={b.w} height={54} rx="4" fill="#221d44" stroke="#2e2a4e" />
            <text x={b.x + b.w / 2} y={b.y + 22} textAnchor="middle" fontSize="13" fontWeight="600" fill="#e5e1f5">
              {b.title}
            </text>
            <text x={b.x + b.w / 2} y={b.y + 40} textAnchor="middle" fontSize="11" fill="#a29bc0">
              {b.sub}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

/** Two step charts: the misleading whole-prompt spike vs the corrected chunk-counted steps. */
function PrefillSpikeChart() {
  const ticks = [0, 2, 4, 6, 8, 10];
  return (
    <figure className="mt-7 min-w-0">
      <div className="overflow-x-auto rounded-[4px] border border-line bg-surface p-[22px]">
        <svg
          viewBox="0 0 760 300"
          role="img"
          aria-label="Two step charts comparing counters on the same 15,591-token cold prompt. Left: the whole-prompt counter shows one spike of 7,796 tokens per second in a single two-second interval when the first output arrives. Right: the completed-chunk counter shows about 1,950 tokens per second across the four two-second intervals where prefill ran."
          className="h-auto w-full min-w-[560px]"
        >
          <text x={40} y={24} fontSize="13" fontWeight="600" fill="#e5e1f5">
            First graph: whole-prompt counter
          </text>
          <line x1={40} y1={240} x2={360} y2={240} stroke="#2e2a4e" strokeWidth="1.5" />
          <polyline points="40,240 296,240 296,45 360,45" fill="none" stroke="#f59e0b" strokeWidth="2.5" />
          <text x={252} y={38} fontSize="11" fill="#a29bc0">
            7,796 tok/s in one interval
          </text>
          <text x={420} y={24} fontSize="13" fontWeight="600" fill="#e5e1f5">
            Corrected graph: completed chunks
          </text>
          <line x1={420} y1={240} x2={740} y2={240} stroke="#2e2a4e" strokeWidth="1.5" />
          <polyline points="420,191 676,191 676,240 740,240" fill="none" stroke="#f59e0b" strokeWidth="2.5" />
          <text x={452} y={183} fontSize="11" fill="#a29bc0">
            ≈1,950 tok/s while prefill ran
          </text>
          {ticks.map((s) => (
            <g key={s}>
              <text x={40 + s * 32} y={258} fontSize="10" fill="#8f88b0" textAnchor="middle">
                {s}
              </text>
              <text x={420 + s * 32} y={258} fontSize="10" fill="#8f88b0" textAnchor="middle">
                {s}
              </text>
            </g>
          ))}
          <text x={200} y={280} fontSize="11" fill="#8f88b0" textAnchor="middle">
            seconds since request
          </text>
          <text x={580} y={280} fontSize="11" fill="#8f88b0" textAnchor="middle">
            seconds since request
          </text>
        </svg>
      </div>
      <figcaption className="mt-3 text-sm leading-[1.65] text-muted">
        Reconstructed illustration of both counters on the 15,591-token cold prompt: the whole-prompt counter reports
        everything when the first output arrives, and the completed-chunk counter spreads the same work across the
        ~8 seconds of prefill. The table below checks the corrected graph&apos;s area against vLLM&apos;s counter.
      </figcaption>
    </figure>
  );
}

export default function KvWatchPage() {
  return (
    <>
      <Breadcrumb />
      <CaseHero
        eyebrow="LLM infrastructure / Observability"
        title="KVWatch"
        subtitle="See how vLLM spends time and GPU memory, one request at a time."
        intro="At Cerio, I was in charge of how our local AI inference servers ran. Throughput and utilization looked fine the whole time, but the basic vLLM metrics didn't show how much room I had left to optimize. I built KVWatch to make that visible."
        actions={
          <div className="flex flex-wrap items-center gap-x-2 gap-y-2">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[3px] bg-wine px-4 py-3 text-sm font-semibold text-on-wine hover:bg-accent-hover"
            >
              View on GitHub <span aria-hidden="true">↗</span>
            </a>
            <a href="#dashboard" className="py-3 text-sm font-semibold hover:text-accent">
              Explore the dashboard <span aria-hidden="true">↓</span>
            </a>
          </div>
        }
        meta={{
          pairs: [],
          tags: [],
        }}
      />

      {/* 00 · Project overview */}
      <CaseSection id="overview" eyebrow="00 / Overview" title="KVWatch: Observability for LLM inference infrastructure" titleId="overview-title">
        <p className={PARAGRAPH}>
          KVWatch is an open-source observability platform for vLLM inference infrastructure. It shows, per request,
          where GPU memory went, what the KV cache is holding, how much of each prompt the engine actually computed,
          and why requests wait.
        </p>
        <p className={PARAGRAPH}>
          KVWatch started as an internal tool at Cerio. V2 rewrites the collector in Go & the dashboard in React and
          TypeScript, and keeps Python hooks inside vLLM for request state and GPU memory. After approval to release
          it, I shipped V2 publicly on{" "}
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent underline underline-offset-3"
          >
            GitHub
          </a>{" "}
          under the MIT license. The repo includes a Docker Compose example and a quick-start in the README.
        </p>
        <p className="mt-2 text-[13px] font-medium tracking-[0.02em] text-[#b3a9d6]">
          <span className="text-muted">Made with:</span> Python · Go · React · TypeScript · Docker Compose · vLLM
        </p>
        <p className={PARAGRAPH}>Click a tab below to see how KVWatch looks in each view.</p>
      </CaseSection>

      {/* Tab-switcher captures of the dashboard. */}
      <div id="dashboard" className="mb-7 scroll-mt-6">
        <DashboardTabs tabs={DASHBOARD_TABS} />
        <p className={NOTE}>
          These captures come from a run with generated test prompts and real vLLM inference on four RTX 3060s.
        </p>
      </div>

      {/* 01 · Motivation */}
      <CaseSection id="motivation" eyebrow="01 / Motivation" title="What was actually going on inside my vLLM servers?" titleId="motivation-title">
        <p className={PARAGRAPH}>
          Deploying a model at Cerio meant turning knobs for weeks. Quantizations, expert parallel, continuous
          batching at 2048 and 8192, prefix caching strategies, speculative decoding, drafters like MTP, transport
          between PCIe P2P and shared memory.
        </p>
        <p className={PARAGRAPH}>
          The vLLM bench answered with four numbers: TTFT, TPOT, ITL and output tok/s. Useful, but they say what
          happened, not why. Two identical prompts, wildly different TTFT, and the bench didn&apos;t say why the
          second was faster.
        </p>
        <p className={PARAGRAPH}>
          None of those numbers named a request or a knob. So I listed the questions I wanted answered:
        </p>
        <ul className="mt-5 grid max-w-[850px] list-disc gap-2 pl-[18px] text-base leading-[1.75] text-muted marker:text-accent">
          <li>Which requests are running, and what is each one consuming?</li>
          <li>How much GPU memory is actually free for another request?</li>
          <li>How much of a prompt is recomputed versus served from the prefix cache?</li>
          <li>Is a slow run bottlenecked on prefill, decode, scheduling, or memory capacity?</li>
          <li>Why are incoming requests waiting?</li>
          <li>Is speculative decoding paying for its extra VRAM?</li>
        </ul>
        <p className={PARAGRAPH}>
          KVWatch brings those measurements into one interface, so inference decisions follow observable engine
          behavior instead of aggregate GPU utilization alone.
        </p>
        <p className={PARAGRAPH}>
          One distinction drives a lot of the dashboard: reserved memory is not occupied memory. vLLM reserves a KV
          pool at startup and the driver counts that reservation as allocated, even while requests occupy only part of
          it. nvidia-smi shows the reservation. KVWatch shows the occupation.
        </p>
      </CaseSection>

      {/* 02 · Design and architecture */}
      <CaseSection id="architecture" eyebrow="02 / Architecture" title="Looking inside vLLM" titleId="architecture-title">
        <p className={PARAGRAPH}>
          Before writing any code I read vLLM&apos;s scheduler, its KV-cache block allocator, the chunked-prefill path
          and the worker processes. I mapped every measurement I wanted against two buckets: what the Prometheus
          endpoint already exposes, and what only the scheduler or worker internals can see.
        </p>
        <p className={PARAGRAPH}>
          That distinction decided the architecture. Anything the metrics endpoint carries stays a scrape. Anything it
          doesn&apos;t gets a hook: the scheduler exposes request state, completed chunks and physical KV blocks; the
          worker inventories model storage and CUDA graph memory in the process that owns the allocations.
        </p>
        <ArchitectureDiagram />
        <DataTable
          caption="Component responsibilities"
          heads={["Component", "Technology", "Purpose"]}
          rows={[
            ["Scheduler integration", "Python", "Extract request-level engine state"],
            ["Worker instrumentation", "Python", "Account for GPU memory allocations"],
            ["Telemetry collector", "Go", "Centralized sampling and processing"],
            ["Dashboard", "React, TypeScript", "Interactive data visualization"],
            ["Deployment", "Docker Compose", "Simplified installation and configuration"],
          ]}
        />
        <p className={PARAGRAPH}>
          Python stays where the engine lives: scheduler and worker hooks run inside vLLM&apos;s process, where the
          request state and the allocations are. Go takes the collector because one sampler serving every browser tab
          beats each tab polling the engine. React and TypeScript keep the API contract typed, so a renamed field
          fails at build time instead of showing up as a blank chart.
        </p>
        <TechnicalNotes summary="Hooks, flags & compatibility">
          <p>
            The integration uses <code className="[overflow-wrap:anywhere]">--worker-cls kvwatch_v2.worker.KVWatchWorker</code> and{" "}
            <code className="[overflow-wrap:anywhere]">--scheduler-cls kvwatch_v2.scheduler.KVWatchScheduler</code>. The
            Compose entrypoint toggles these with <code>KVWATCH_ENABLED</code>. No vLLM fork or client proxy is
            required.
          </p>
          <p>
            KVWatch reads Prometheus-format metrics directly, so you can try it without a separate Prometheus server.
          </p>
          <p>
            Docker Compose lets me reproduce the setup and make the engine hooks optional through startup flags. The
            example pins vLLM 0.34.0, and snapshot ports use 6768 plus the data-parallel rank.
          </p>
        </TechnicalNotes>
      </CaseSection>

      {/* 03 · From prototype to V2 */}
      <CaseSection id="v2" eyebrow="03 / The rewrite" title="From a Python prototype to KVWatch V2" titleId="v2-title">
        <p className={PARAGRAPH}>
          I started KVWatch around vLLM 0.26. Over time the scheduler hooks, metric collection, and dashboard grew
          into a few Python files with thousands of lines of code. A small change to one feature meant navigating
          several unrelated parts of the project.
        </p>
        <p className={PARAGRAPH}>
          vLLM had also added official metrics for things I was measuring myself. I used the rewrite to revisit which
          parts of KVWatch still needed access to the engine.
        </p>
        <p className={PARAGRAPH}>
          I moved collection and history into Go, rebuilt the interface in React & TypeScript, and kept Python close
          to vLLM for request state and GPU memory measurements. It gave me a practical way to learn Go while solving
          a problem I kept running into on my own hardware.
        </p>
        <p className={PARAGRAPH}>
          I open-sourced KVWatch because I figured other people would&apos;ve had the same blind spots running their
          own vLLM and trying to figure out what to optimize! There&apos;s a Docker Compose example that reproduces
          the setup I run.
        </p>
        <DataTable
          heads={["", "V1", "V2"]}
          rows={[
            ["Collection", "Python", "Go"],
            ["Interface", "Embedded dashboard code", "React + TypeScript"],
            ["Engine integration", "Custom scheduler", "Scheduler and worker hooks"],
            ["Metrics", "Extensive custom measurements", "Official metrics plus targeted instrumentation"],
            ["Structure", "Closely coupled files", "Engine, collector and UI with separate responsibilities"],
          ]}
        />
        <p className={NOTE}>
          The hooks provide detail that a scrape alone cannot expose, but they create a dependency on changing vLLM
          internals.
        </p>
      </CaseSection>

      {/* 04 · Observability in practice */}
      <CaseSection id="observability" eyebrow="04 / In practice" title="Diagnosing inference behavior" titleId="observability-title">
        <p className={PARAGRAPH}>
          The subsections below collect the examples where KVWatch proved useful for diagnosing inference behavior:
          from the TTFT and cache-hit-rate relationship to the VRAM and KV-cache headroom.
        </p>
        <h3 className="mt-8 scroll-mt-6 text-[23px] tracking-[-0.03em]">
          Figuring out why some requests take longer than others
        </h3>
        <p className="mt-5 w-fit max-w-[850px] rounded-[3px] border border-[#f59e0b]/60 bg-[#f59e0b]/[0.06] px-4 py-2.5 text-[19px] font-semibold leading-[1.6] text-[#f59e0b]">
          How does prefix-cache hit rate affect TTFT, and why does that make one request faster than another?
        </p>
        <p className={PARAGRAPH}>
          While running benchmarks and standing up local LLM systems, I noticed subsequent prompts finishing faster
          than the first. KVWatch is what let me see how much work the engine had reused, and how prefix caching was
          cutting TTFT and the other latencies with it. The rest of this section walks the remaining questions from
          section 01 on four NVIDIA RTX 3060s running Qwen4-35B-A3B with four-way tensor parallelism and speculative
          decoding.
        </p>
        <p className={PARAGRAPH}>
          The example: I sent a 16k-token request with the cache empty. TTFT came back around 6,000 ms, cache hits
          0%. Then I sent a similar request of the same length with very similar contents. This time TTFT was 132 ms.
        </p>
        <p className={PARAGRAPH}>
          Why? vLLM&apos;s bench serve command spat out TTFT, ITL, run duration, token totals and output throughput,
          and none of those values explained the drop. KVWatch showed the relationship: a 97.7% cache hit rate meant
          the engine skipped most of the prompt&apos;s computation. It processed ~359 tokens at ~2,700 tokens/s,
          about 133 ms, which is the 132 ms TTFT. The cold run&apos;s 15,591 tokens at that rate is about 5.8
          seconds, the 6,000 ms.
        </p>
        <DataTable
          heads={["", "First request", "Repeated request"]}
          rows={[
            ["Input tokens", "15,591", "15,591"],
            ["Computed locally", "15,591", "359"],
            ["Served from cache", "0", "15,232"],
            ["Cache reuse", "0%", "97.7%"],
          ]}
          highlightLast
        />
        <p className={PARAGRAPH}>
          Four rates live in the Diagnostics chart and they answer different questions. Total input counts every
          prompt token, cached ones included. Computed input counts only the tokens the engine processed locally.
          Output counts generated tokens. And cold versus warm requests differ only in how much of the prompt the
          prefix cache already held.
        </p>
        <figure className="mt-7 min-w-0">
          <ZoomImage
            src="/assets/kvwatch-v2-throughput.png"
            alt="Diagnostics with green output throughput, purple total input, orange computed input and blue time to first token"
            width={1878}
            height={609}
            imgClassName="h-auto w-full"
            ariaLabel="Zoom in: throughput chart screenshot"
          />
          <figcaption className="mt-3 text-sm leading-[1.65] text-muted">
            Green shows generated tokens per second. Purple includes all input, even cached tokens. Orange shows
            completed local input work. Blue shows how long requests waited for their first token.
          </figcaption>
        </figure>

        <h3 id="requests" className="mt-10 scroll-mt-6 text-[23px] tracking-[-0.03em]">
          Request lifecycle and scheduling
        </h3>
        <p className="mt-5 w-fit max-w-[850px] rounded-[3px] border border-[#f59e0b]/60 bg-[#f59e0b]/[0.06] px-4 py-2.5 text-[19px] font-semibold leading-[1.6] text-[#f59e0b]">
          What is each request doing, and why might it be waiting?
        </p>
        <figure className="mt-7 min-w-0">
          <ZoomImage
            src="/assets/kvwatch-v2-queue.png"
            alt="Live requests showing eight running sequences, two waiting requests and two active requests sharing 44 physical blocks"
            width={1028}
            height={608}
            imgClassName="h-auto w-full"
            ariaLabel="Zoom in: queue screenshot"
          />
          <figcaption className="mt-3 text-sm leading-[1.65] text-muted">
            Eight running requests, two waiting, and two active requests sharing 44 physical blocks.
          </figcaption>
        </figure>
        <p className={PARAGRAPH}>
          I configured vLLM to serve eight active sequences and sent ten requests of different lengths. Eight ran and
          two waited. The KV cache was still only 80.5% full, so the limit was the configured concurrency, not memory.
          All ten requests finished without a preemption.
        </p>
        <p className={PARAGRAPH}>
          Two of the running requests shared 44 physical KV blocks. A shared block is referenced by more than one
          request, so adding their individual footprints would count those blocks twice.
        </p>
        <dl className="mt-7 grid max-w-[850px] gap-5">
          {[
            {
              term: "While it runs",
              detail:
                "Select the request ID in Overview. See state, age, prompt length, generated tokens, context size, output limit, preemptions, unique and shared physical blocks, per-group references, and estimated KV footprint per GPU.",
            },
            {
              term: "When it finishes",
              detail:
                "Find the ID in Past requests. Compare total and locally computed input, time to first token (TTFT), prefill and decode tok/s, duration, finish reason, and the highest observed KV footprint in GiB and as a percentage of the pool.",
            },
            {
              term: "When something slows down",
              detail:
                "Compare queue time and preemptions with the throughput and latency charts. First-token and end-to-end P95 values are histogram estimates. P95 is the threshold below which roughly 95% of observed requests fell.",
            },
          ].map((item) => (
            <div key={item.term}>
              <dt className="mb-1 text-base font-medium text-ink">{item.term}</dt>
              <dd className="text-[15px] leading-[1.75] text-muted">{item.detail}</dd>
            </div>
          ))}
        </dl>
        <p className={NOTE}>
          Short requests can finish between live snapshots, so not every request appears in the live list.
        </p>

        <h3 id="memory" className="mt-10 scroll-mt-6 text-[23px] tracking-[-0.03em]">
          GPU memory and KV-cache utilization
        </h3>
        <p className="mt-5 w-fit max-w-[850px] rounded-[3px] border border-[#f59e0b]/60 bg-[#f59e0b]/[0.06] px-4 py-2.5 text-[19px] font-semibold leading-[1.6] text-[#f59e0b]">
          How much capacity do I actually have available?
        </p>
        <p className={PARAGRAPH}>
          I asked myself that one a lot, especially when scaling across more than one GPU or running several
          concurrent sub-agents on a single project. Each agent ran independently, so keeping track of what the KV
          cache was doing was guesswork. KVWatch ended the guesswork: a live KV occupancy graph, the cache&apos;s
          capacity in tokens, and how much VRAM the KV pool reserves per GPU: 3.53 GiB.
        </p>
        <p className={PARAGRAPH}>
          The GPU memory bars then showed something more interesting: each card had roughly 1 GiB free. Four cards,
          about 4 GiB of VRAM sitting there, gone unnoticed.
        </p>
        <figure className="mt-7 min-w-0 max-w-[540px]">
          <ZoomImage
            src="/assets/kvwatch-v2-overview-kv-cache.png"
            alt="KVWatch Overview KV cache card showing 45.9 percent occupied, 1.62 of 3.53 GiB per GPU, 542,027 token capacity and a five-minute occupancy trace peaking at 81.8 percent, above four GPU memory bars showing 11 of 12 GiB used per card"
            width={617}
            height={832}
            imgClassName="h-auto w-full"
            ariaLabel="Zoom in: KV cache and GPU memory capture"
          />
          <figcaption className="mt-3 text-sm leading-[1.65] text-muted">
            The KV cache card above the four GPU memory bars: 11 of 12 GiB counted used on every card, ~1 GiB free
            per card, and 542,027 tokens of capacity at 45.9% occupied.
          </figcaption>
        </figure>
        <p className={PARAGRAPH}>
          So then: I have roughly 4 GiB available for more KV. But just how much KV does that net me? Trial and error was
          the slow path: raise vLLM&apos;s gpu-memory-utilization setting, note the new capacity, repeat. KVWatch&apos;s
          Deep Dive offered a faster one.
        </p>
        <p className={PARAGRAPH}>
          The Deep Dive tab in KVWatch contained all the data I needed to calculate an answer to my question:
          Physical KV allocation, with GiB reserved per GPU (3.53), pool blocks (550) and physical block size
          (6.6 MiB). The tab also shows cache groups with their types, layers and block tokens, plus the full vLLM
          cache config; those are more niche and didn&apos;t apply to maximizing KV here.
        </p>
        <figure className="mt-7 min-w-0 max-w-[540px]">
          <ZoomImage
            src="/assets/kvwatch-v2-deep-dive-kv-allocation.png"
            alt="KVWatch Deep Dive Physical KV allocation card: reserved per GPU 3.53 GiB, pool blocks 550, physical block size 6.6 MiB"
            width={594}
            height={330}
            imgClassName="h-auto w-full"
            ariaLabel="Zoom in: physical KV allocation capture"
          />
          <figcaption className="mt-3 text-sm leading-[1.65] text-muted">
            Physical KV allocation: 3.53 GiB reserved per GPU, 550 pool blocks, 6.6 MiB a block. Requests can
            reference the same physical block through shared prefixes.
          </figcaption>
        </figure>
        <p className={PARAGRAPH}>
          To play it safe, I didn&apos;t try to squeeze out all 4 GiB and settled for 3.2 GiB (3,277 MiB), leaving
          ~0.2 GiB free per card in case I want to connect a display or for other programs that need the headroom.
        </p>
        <p className={PARAGRAPH}>
          Deep Dive had everything the arithmetic needed: the pool&apos;s block size, its block count, and the token
          capacity the Overview card already prints.
        </p>
        <div className="mt-5 w-fit max-w-full overflow-x-auto rounded-[3px] border border-[#f59e0b]/60 bg-[#f59e0b]/[0.06] px-5 py-3.5">
          <code className="block text-[15px] font-medium text-[#e5e1f5]">
            extra KV tokens <span className="text-[#8f88b0]">=</span> extra blocks{" "}
            <span className="text-[#8f88b0]">×</span> tokens per block
          </code>
          <div className="mt-1.5 border-l border-[#f59e0b]/40 pl-4">
            <code className="block text-[14px] text-[#e5e1f5]">
              extra blocks <span className="text-[#8f88b0]">=</span>{" "}
              <span className="text-[#f59e0b]">3,277 MiB</span> <span className="text-[#8f88b0]">÷</span>{" "}
              <span className="text-[#38bdf8]">6.6 MiB</span> <span className="text-[#8f88b0]">=</span>{" "}
              <span className="text-[#f59e0b]">496</span> across four cards,{" "}
              <span className="text-[#f59e0b]">124</span> per card
            </code>
            <code className="block text-[14px] text-[#e5e1f5]">
              tokens per block <span className="text-[#8f88b0]">=</span>{" "}
              <span className="text-[#38bdf8]">542,027</span> <span className="text-[#8f88b0]">÷</span>{" "}
              <span className="text-[#38bdf8]">550</span> <span className="text-[#8f88b0]">=</span>{" "}
              <span className="text-[#f59e0b]">985</span>
            </code>
          </div>
          <code className="mt-1.5 block text-[15px] font-medium text-[#e5e1f5]">
            extra KV tokens <span className="text-[#8f88b0]">=</span>{" "}
            <span className="text-[#f59e0b]">985</span> <span className="text-[#8f88b0]">×</span>{" "}
            <span className="text-[#f59e0b]">124</span>
          </code>
          <code className="block text-[15px] font-medium text-[#e5e1f5]">
            extra KV tokens <span className="text-[#8f88b0]">=</span>{" "}
            <span className="text-[#f59e0b]">122,140</span>
          </code>
        </div>
        <p className="mt-2 text-[13px] text-muted">
          Blue: values the dashboard prints. Gold: values the arithmetic derives.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4 rounded-[4px] border border-gold/50 bg-gold/[0.06] px-5 py-4">
          <div>
            <span className="block font-title text-[28px] font-semibold leading-none text-gold">122,140</span>
            <span className="mt-1.5 block text-[13px] leading-snug text-muted">extra KV tokens on the pool</span>
          </div>
          <div className="h-10 w-px bg-line" aria-hidden="true" />
          <div>
            <span className="block font-title text-[28px] font-semibold leading-none text-gold">+22.5%</span>
            <span className="mt-1.5 block text-[13px] leading-snug text-muted">over the 542,027-token pool</span>
          </div>
          <p className="max-w-[400px] text-[15px] leading-[1.7] text-muted">
            Just like that: a resource gain that was always available, unnoticed until KVWatch exposed the
            numbers that showed the room to optimize.
          </p>
        </div>

        <h3 id="drafting" className="mt-10 scroll-mt-6 text-[23px] tracking-[-0.03em]">
          Speculative decoding and resource efficiency
        </h3>
        <p className="mt-5 w-fit max-w-[850px] rounded-[3px] border border-[#f59e0b]/60 bg-[#f59e0b]/[0.06] px-4 py-2.5 text-[19px] font-semibold leading-[1.6] text-[#f59e0b]">
          Is my speculative decoding configuration actually beneficial?
        </p>
        <p className={PARAGRAPH}>
          A drafter proposes several tokens ahead of the main model. The main model checks those predictions. KVWatch
          reports how often each extra position actually contributed a token, against the drafter&apos;s 0.13 GiB of
          VRAM.
        </p>
        <DataTable
          caption="Draft acceptance in the Overview capture"
          heads={["Draft position", "Share of drafts accepted"]}
          rows={[
            ["First", "91.7%"],
            ["Second", "22.1%"],
            ["Third", "1.6%"],
          ]}
        />
        <p className={NOTE}>
          These numbers are accepted-at-position counts divided by drafts over the selected window. They differ from
          aggregate accepted tokens divided by proposed tokens.
        </p>
        <p className={PARAGRAPH}>
          The first position was useful on most drafts. The third contributed far less often. That gives me a
          concrete experiment to try: shorten the draft and compare output speed and memory use under the same
          workload. KVWatch doesn&apos;t run the experiment for me; it tells me whether the drafter earns its memory.
        </p>
        <p className={PARAGRAPH}>
          At least in this case the trade is lopsided: the drafter costs 0.13 GiB of VRAM and I saw noticeable decode
          speedups with it, so I&apos;ll keep it. For a larger drafter, like DFLASH2, the same metrics carry more
          weight: VRAM consumption against acceptance rate and the speedup it buys.
        </p>
      </CaseSection>

      {/* 05 · Engineering challenges and validation */}
      <CaseSection id="validation" eyebrow="05 / Validation" title="How I validated the measurements" titleId="validation-title">
        <p className={PARAGRAPH}>
          The first graph I shipped was wrong in a way the dashboard made obvious. On my vLLM build, the prompt
          counter could report the entire input when the first output arrived. Eight seconds of work showed up as one
          spike in a two-second sampling interval.
        </p>
        <p className={PARAGRAPH}>
          I tried tracking each request&apos;s running average. That helped me see progress, but I still couldn&apos;t
          add up the chart to recover how many tokens the engine had processed.
        </p>
        <p className={PARAGRAPH}>
          The fix was to count newly completed prefill chunks instead. The scheduler integration subtracts cached
          tokens and work still in flight, then checks the final count against vLLM&apos;s per-request prefill
          statistics. The scheduler adds increments to one shared engine counter; the Go collector reads the change in
          that counter, adds up progress across simultaneous requests, and divides by the time between samples.
        </p>
        <PrefillSpikeChart />
        <div className="mt-5 w-fit rounded-[3px] border border-[#f59e0b]/60 bg-[#f59e0b]/[0.06] px-5 py-3.5">
          <code className="text-[15px] font-medium text-[#f59e0b]">
            computed tokens = Σ(interval tok/s × elapsed seconds)
          </code>
        </div>
        <p className={PARAGRAPH}>
          That gave me a way to test the graph. Each orange step has a height in tokens per second and a width in
          seconds. Multiply them and you get tokens. Add the steps and you should recover the total amount of input
          the engine computed.
        </p>
        <DataTable
          accent
          caption="Did the graph add up?"
          heads={["Workload", "Orange chart area", "vLLM local-compute counter", "Difference"]}
          rows={[
            ["Cold prompt", "15,591", "15,591", "0"],
            ["Cached repeat", "359", "359", "0"],
            ["Two concurrent requests", "10,400", "10,400", "0"],
          ]}
        />
        <p className={NOTE}>
          The independent reference is <code className="break-all">vllm:prompt_tokens_by_source_total{`{source="local_compute"}`}</code>.
          The concurrent test used 6,100 + 4,300 input tokens.
        </p>
        <p className={PARAGRAPH}>
          The rest of the challenges were accounting problems. Shared KV blocks must not count twice when two
          requests reference them. Reserved KV memory must not appear twice when I report both pool occupancy and
          free VRAM. vLLM internals change between releases, so the hooks pin to 0.34.0. One Go collector samples for
          every browser tab instead of each tab polling the engine. And none of it touches prompt or response text:
          IDs, timings, counts and block references only.
        </p>
        <TechnicalNotes summary="How KVWatch measures">
          <p>
            <strong>Read-only observation:</strong> KVWatch keeps prompt and response text out of telemetry. The
            engine records IDs, timings, token counts, and block references. Worker startup inventories use temporary
            JSON files, so the tool does touch disk at startup.
          </p>
          <p>
            <strong>Timing:</strong> live request snapshots default to one second. The Go collector samples every two
            seconds. Chart windows are 1, 5, 15, and 60 minutes. Missing readings and counter resets produce gaps,
            and short bursts share their interval with any idle time.
          </p>
          <p>
            <strong>Rates:</strong> per-request computed input divides locally computed prompt tokens by elapsed time
            from first scheduling to first output. TTFT starts at arrival and includes the queue. Output rate counts
            tokens after the first output batch over the remaining decode time. These are effective wall-clock
            measurements. A single output batch can lack a rate; unavailable data appears as a dash.
          </p>
        </TechnicalNotes>
        <TechnicalNotes summary="Bounds, tests & compatibility">
          <p>
            <strong>Memory bounds:</strong> the Go collector keeps one hour of history in memory, and the browser
            polls its API. Each engine retains 100 recently finished request IDs. The list survives dashboard
            restarts and clears on an engine restart. Live rows expire after six seconds without a fresh snapshot.
          </p>
          <p>
            <strong>Tests:</strong> Python unit tests exercise accounting without a GPU or vLLM installation. The
            Docker build runs Go and frontend tests. A separate live check uses a bounded completion to verify
            physical blocks, token counters, and the return to idle.
          </p>
          <p>
            <strong>Compatibility:</strong> the Compose example pins vLLM 0.34.0. The screenshots and live
            observations came from a custom Qwen4 build on four NVIDIA RTX 3060s with tensor parallelism, prefix
            caching, and MTP speculative decoding. Each engine keeps separate rank accounting and my runs used a
            single engine, so multi-engine compatibility is unproven.
          </p>
        </TechnicalNotes>
      </CaseSection>

      {/* 06 · Results and takeaways */}
      <CaseSection id="results" eyebrow="06 / Results" title="Results and takeaways" titleId="results-title">
        <p className={PARAGRAPH}>
          I ran the stack under a workload I could check by hand: five minutes, 37 requests, 1,131,512 input tokens.
          The chart counted 372,088 locally computed tokens, exactly matching the sum of the completed request
          records in Past requests, which share instrumentation with the chart. Output totaled 50,410 tokens;
          combined generation peaked at 602 tok/s.
        </p>
        <div
          aria-label="Key metrics"
          className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-[5px] border border-line bg-line min-[381px]:grid-cols-2 min-[761px]:grid-cols-4"
        >
          {KEY_METRICS.map((metric) => (
            <div
              key={metric.value + metric.label}
              className="bg-surface px-4 py-3 min-[761px]:px-6 min-[761px]:py-5"
            >
              <strong
                className={`block font-title text-[22px] font-semibold leading-[1.1] tracking-[-0.045em] min-[761px]:text-[27px] ${
                  metric.gold ? "text-gold" : "text-accent"
                }`}
              >
                {metric.value}
              </strong>
              <span className="mt-1 block text-[13px] leading-[1.45] text-muted min-[761px]:mt-1.5 min-[761px]:text-[15px] min-[761px]:leading-[1.5]">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
        <p className={NOTE}>
          Four RTX 3060s, Qwen4-35B-A3B, TP4 and speculative decoding. These numbers characterize the monitored
          workload, not gains attributable to KVWatch.
        </p>
        <p className={PARAGRAPH}>
          KVWatch started as a way to see what my own servers were doing between requests. It grew into a platform
          that ties engine-level behavior to GPU memory and per-request performance.
        </p>
        <p className={PARAGRAPH}>
          Building it taught me the engine internals, the memory accounting, the scheduler and the telemetry side by
          side, which is harder than it sounds when every measurement has to reconcile against a reference counter.
        </p>
      </CaseSection>

      {/* 07 · Try KVWatch */}
      <CaseSection id="try" eyebrow="07 / Try it" title="Try KVWatch" titleId="try-title">
        <p className={PARAGRAPH}>
          Running vLLM already? Send a long prompt, repeat it, then open Past requests. How many tokens did your GPUs
          actually have to process the second time?
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-[25px]">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center justify-center gap-3 rounded-[3px] bg-wine px-[19px] py-3 text-sm font-semibold text-on-wine hover:bg-accent-hover"
          >
            View on GitHub <span aria-hidden="true">↗</span>
          </a>
          <a
            href={QUICKSTART_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="py-3 text-sm font-semibold hover:text-accent"
          >
            Installation guide <span className="ml-3" aria-hidden="true">↗</span>
          </a>
        </div>
        <p className={NOTE}>
          MIT licensed, with a Docker Compose setup. The dashboard listens on port 6769 by default; the README
          covers the rest.
        </p>
      </CaseSection>

      <ProjectEnd next={{ href: "/projects/handfluence", label: "Explore next / Applied ML", title: "Handfluence" }} />
    </>
  );
}