import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumb, CaseHero, ProjectEnd } from "@/components/case/CaseHero";
import { CaseColumns, CaseSection, Eyebrow, TechnicalNotes } from "@/components/case/sections";

export const metadata: Metadata = {
  title: "KVWatch",
  description:
    "KVWatch: LLM observability built at Cerio. Christopher Gil Icaza's work on vLLM scheduler telemetry, per-request KV-cache accounting, time-series diagnostics, and GPU memory observability.",
};

const KEY_METRICS = [
  { value: "3 nodes", label: "GPU fleet observed end to end", gold: true },
  { value: "3 levels", label: "of visibility: Overview / Diagnostics / Deep Dive", gold: true },
  { value: "Per request", label: "KV-cache accounting, blocks to payloads", gold: false },
  { value: "Parallel", label: "fleet collection with one cached snapshot", gold: false },
];

const PIPELINE = [
  {
    no: "01 / Observe",
    title: "Inside the scheduler",
    body: "A read-only plugin captures physical cache pools, request context, and token counters.",
    tech: "vLLM V1 AsyncScheduler",
  },
  {
    no: "02 / Enrich",
    title: "Connect the metrics",
    body: "Combine scheduler snapshots with GPU telemetry, serving metrics, and startup logs.",
    tech: "NVML + Prometheus",
  },
  {
    no: "03 / Collect",
    title: "Bring nodes together",
    body: "Poll nodes in parallel and maintain a cached fleet snapshot for shared access.",
    tech: "Python + HTTP endpoints",
  },
  {
    no: "04 / Diagnose",
    title: "Meet engineers where they work",
    body: "Expose health, capacity, and throughput in the dashboard, CLI, and wiki.",
    tech: "Web + terminal + Confluence",
  },
];

/** Screenshot link bar (the violet "open full" strip). */
function ShotAction({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex items-center justify-between gap-4 border-t border-line bg-surface px-4 py-3 text-sm font-medium text-accent">
      {children} <span aria-hidden="true">↗</span>
    </span>
  );
}

export default function KvWatchPage() {
  return (
    <>
      <Breadcrumb />
      <CaseHero
        eyebrow="LLM infrastructure / Observability"
        title="KVWatch"
        subtitle={
          <>
            Which request
            <br />
            holds your KV cache?
          </>
        }
        intro="KVWatch is an internal observability layer I built at Cerio for vLLM. GPU utilization hides which requests actually own KV-cache capacity, so the tool closes that gap: a read-only scheduler plugin, a per-node dashboard, a Python fleet CLI, and a Confluence status view across a three-node GPU fleet."
        actions={
          <>
            <a
              href="#dashboard"
              className="inline-flex min-h-[46px] items-center justify-center gap-[30px] rounded-[3px] bg-wine px-[19px] py-3 text-sm font-semibold text-on-wine hover:bg-accent-hover"
            >
              Explore the dashboard <span aria-hidden="true">↓</span>
            </a>
            <a href="#how-it-works" className="py-3 text-sm font-semibold hover:text-accent">
              How it works <span className="ml-3" aria-hidden="true">↘</span>
            </a>
          </>
        }
        meta={{
          pairs: [
            {
              label: "My contribution",
              value: (
                <>
                  Scheduler plugin, dashboards
                  <br />
                  &amp; fleet tooling
                </>
              ),
            },
            { label: "Built at", value: "Cerio · AI Infrastructure" },
            { label: "Scope", value: "Three-node GPU fleet" },
            {
              label: "Status",
              value: <span className="text-crimson">In active development</span>,
            },
          ],
          tags: ["Python", "vLLM", "KV cache", "Prometheus", "NVML", "Docker Compose"],
          sourceNote: (
            <>
              <strong className="text-crimson!">Internal project at Cerio.</strong> Selected screenshots and
              architecture are shown here.
            </>
          ),
        }}
      />

      {/* Key metrics */}
      <div
        aria-label="Key metrics"
        className="mb-7 grid grid-cols-1 gap-px overflow-hidden rounded-[5px] border border-line bg-line min-[381px]:grid-cols-2 min-[761px]:grid-cols-4"
      >
        {KEY_METRICS.map((metric) => (
          <div key={metric.value + metric.label} className="bg-surface px-6 py-5">
            <strong
              className={`block font-title text-[27px] font-semibold leading-[1.1] tracking-[-0.045em] ${
                metric.gold ? "text-gold" : "text-accent"
              }`}
            >
              {metric.value}
            </strong>
            <span className="mt-1.5 block text-[15px] leading-[1.5] text-muted">{metric.label}</span>
          </div>
        ))}
      </div>

      {/* Dashboard showcase */}
      <section
        id="dashboard"
        aria-labelledby="dashboard-title"
        className="grid scroll-mt-6 grid-cols-1 overflow-hidden rounded-[5px] border border-line bg-charcoal min-[761px]:grid-cols-[1.65fr_1fr]"
      >
        <figure className="min-w-0 bg-surface-deep p-6 max-[760px]:p-[17px]">
          <a
            href="/assets/kvwatch-overview.png"
            target="_blank"
            rel="noopener"
            aria-label="Open the full KVWatch dashboard screenshot in a new tab"
            className="block overflow-hidden rounded-[3px] border border-line bg-surface-deep hover:border-accent focus-visible:-outline-offset-4"
          >
            <Image
              src="/assets/kvwatch-overview.png"
              alt="KVWatch Overview with current throughput, windowed latency, draft acceptance, KV-cache pressure, and GPU VRAM allocation"
              width={3840}
              height={3326}
              className="h-[390px] w-full object-contain max-[760px]:h-[340px] max-[380px]:h-[230px]"
            />
            <ShotAction>Open full dashboard</ShotAction>
          </a>
          <figcaption className="mt-3 text-sm leading-[1.65] text-muted">
            Overview · Live serving metrics, time windows, and memory pressure. Open for full resolution.
          </figcaption>
        </figure>
        <div className="flex flex-col justify-center p-8 max-[1050px]:p-6 max-[760px]:p-[26px]">
          <Eyebrow className="text-sm text-accent">Three levels of visibility</Eyebrow>
          <h2 id="dashboard-title" className="my-[18px] text-[30px] leading-[1.2] tracking-[-0.04em]">
            Start with the signal.
            <br />
            Follow it to the request.
          </h2>
          <p className="text-base leading-[1.75]">
            Overview surfaces the essentials. Diagnostics connects performance history to active requests. Deep Dive
            exposes the cache layout and serving configuration behind the numbers.
          </p>
          <ul className="grid list-disc gap-2.5 pt-5 pl-4 text-[15px] leading-[1.7] marker:text-accent">
            <li>TTFT, token throughput, and speculative acceptance</li>
            <li>Physical VRAM and reserved KV capacity, kept distinct</li>
            <li>Request-level memory and model-specific cache groups</li>
          </ul>
        </div>
      </section>

      <CaseSection eyebrow="01 / In summary" title="What utilization hides." titleId="overview-title">
        <CaseColumns
          columns={[
            {
              title: "The visibility gap",
              body: (
                <>
                  GPU utilization and request counts say the fleet is busy — not which requests own{" "}
                  <span className="text-accent">KV-cache capacity</span>. Engineers couldn&apos;t compare memory
                  pressure, queues, and health across nodes, or tie a symptom to a single request.
                </>
              ),
            },
            {
              title: "My contribution",
              body: (
                <>
                  I built a <span className="text-accent">vLLM</span> scheduler plugin, a per-node dashboard, a Python
                  fleet CLI, and a Confluence status view. Together, they connect internal serving state with live GPU
                  and inference metrics.
                </>
              ),
            },
            {
              title: "The result",
              body: "Every symptom now has context: current load, recent trends, memory allocation, and the individual requests holding the cache. The fleet tools extend the same visibility to the terminal and the wiki.",
            },
          ]}
        />
      </CaseSection>

      <CaseSection
        id="how-it-works"
        eyebrow="02 / Under the hood"
        title="From scheduler to fleet, in four moves."
        titleId="architecture-title"
      >
        <ol className="grid grid-cols-1 gap-y-[25px] min-[761px]:grid-cols-4 min-[761px]:gap-y-7">
          {PIPELINE.map((step, i) => (
            <li
              key={step.no}
              className={
                i === 3
                  ? // 4th step: no left divider until the 4-column desktop layout
                    "border-t border-line pt-[23px] max-[380px]:pt-[19px] min-[761px]:ml-[19px] min-[761px]:border-l min-[761px]:border-line min-[761px]:pl-[19px] min-[761px]:border-t-0 min-[761px]:pt-0"
                  : i === 0
                    ? ""
                    : // steps 2–3: left divider on tablet + desktop, top divider on phones
                      "ml-[19px] border-l border-line pl-[19px] border-t border-line pt-[23px] max-[380px]:ml-0 max-[380px]:border-l-0 max-[380px]:pl-0 max-[380px]:pt-[19px] min-[761px]:border-t-0 min-[761px]:pt-0"
              }
            >
              <span className="block text-xs font-semibold tracking-[0.13em] text-gold uppercase">{step.no}</span>
              <h3 className="mt-3 mb-2 text-[19px] tracking-[-0.035em]">{step.title}</h3>
              <p className="text-[15px] leading-[1.7] text-muted">{step.body}</p>
              <p className="mt-2.5 text-[13px] font-medium text-[#b3a9d6]">{step.tech}</p>
            </li>
          ))}
        </ol>
        <TechnicalNotes summary="Scheduler integration & deployment details">
          <p>
            <strong>No vLLM fork:</strong> KVWatchScheduler subclasses the V1 AsyncScheduler through its plugin
            interface and delegates scheduling to vLLM. Immutable snapshots expose physical pools, hybrid cache
            groups, request-level block references, and parallelism through a read-only HTTP endpoint.
          </p>
          <p>
            <strong>Example serving configuration:</strong> The screenshots show vLLM 0.28.0 serving Qwen3.8-27B
            SmoothQuant W8A8 INT8 with DFlash2 speculative decoding and a 262,144-token context limit. The dashboard
            reports the actual topology on each node.
          </p>
          <p>
            <strong>Fleet collection:</strong> A zero-dependency Python CLI queries nodes in parallel. For the wiki
            view, a background collector maintains one cached snapshot; viewers read that cache instead of triggering
            additional requests to every inference node.
          </p>
        </TechnicalNotes>
      </CaseSection>

      <CaseSection eyebrow="03 / In depth" title="From fleet pulse to single request." titleId="views-title">
        <CaseColumns
          columns={[
            {
              title: "Overview / Check the pulse",
              body: "See readiness, active and waiting requests, current token throughput, TTFT, and memory pressure. Select a time window for latency percentiles, prefix-cache hits, and speculative-decoding acceptance.",
            },
            {
              title: "Diagnostics / Follow the trend",
              body: "Compare request activity, latency, throughput, cache occupancy, and GPU utilization over time. Inspect the VRAM breakdown and open an active request to see its token counts and cache footprint.",
            },
            {
              title: "Deep Dive / Inspect the engine",
              body: "Explore cache groups, physical blocks, page sizes, and runtime parallelism. Inspect acceptance by draft position and export status or history for further investigation.",
            },
          ]}
        />
        <div className="mt-[26px] grid grid-cols-1 gap-6 min-[761px]:grid-cols-2">
          {[
            {
              src: "/assets/kvwatch-diagnostics.png",
              alt: "Diagnostics showing five active requests and paired time-series charts for throughput, latency, cache occupancy, and GPU utilization",
              width: 3840,
              height: 5010,
              action: "Explore Diagnostics",
              ariaLabel: "Open the full Diagnostics screenshot in a new tab",
              captionStrong: "Performance in context.",
              caption: " Time-series charts and a measured, estimated, and derived VRAM allocation breakdown.",
            },
            {
              src: "/assets/kvwatch-deep-dive.png",
              alt: "Deep Dive showing Mamba, full-attention, and sliding-window cache groups, runtime topology, and draft acceptance by position",
              width: 3840,
              height: 5018,
              action: "Explore Deep Dive",
              ariaLabel: "Open the full Deep Dive screenshot in a new tab",
              captionStrong: "Model-specific internals.",
              caption: " Cache accounting, worker topology, and per-position speculative acceptance.",
            },
          ].map((shot) => (
            <figure key={shot.src} className="min-w-0">
              <a
                href={shot.src}
                target="_blank"
                rel="noopener"
                aria-label={shot.ariaLabel}
                className="block overflow-hidden rounded-[3px] border border-line bg-surface-deep hover:border-accent focus-visible:-outline-offset-4"
              >
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  loading="lazy"
                  className="h-[430px] w-full object-cover object-top max-[760px]:h-[380px]"
                />
                <ShotAction>{shot.action}</ShotAction>
              </a>
              <figcaption className="mt-3 text-[13px] leading-[1.65] text-muted">
                <strong className="font-medium text-ink">{shot.captionStrong}</strong>
                {shot.caption}
              </figcaption>
            </figure>
          ))}
        </div>
        <figure className="grid gap-3 overflow-hidden rounded-[3px] border border-panel-line bg-surface-deep p-3">
          <a
            href="/assets/kvwatch-request-detail.png"
            target="_blank"
            rel="noopener"
            aria-label="Open the full request detail screenshot in a new tab"
            className="block overflow-hidden rounded-[3px] border border-line bg-surface-deep hover:border-accent focus-visible:-outline-offset-4"
          >
            <Image
              src="/assets/kvwatch-request-detail.png"
              alt="An expanded request drawer showing state, elapsed time, prompt and generated tokens, context usage, unique physical blocks, KV footprint, and cache managers"
              width={1914}
              height={871}
              loading="lazy"
              className="h-[270px] w-full object-contain max-[760px]:h-[240px]"
            />
            <ShotAction>Inspect a request</ShotAction>
          </a>
          <figcaption className="text-[13px] leading-[1.65] text-muted">
            From an active request to its memory footprint · Context usage, unique physical blocks, shared references,
            and cache-group payloads.
          </figcaption>
        </figure>
      </CaseSection>

      <CaseSection
        eyebrow="04 / Engineering decisions"
        title="Built for changing conditions."
        titleId="engineering-title"
      >
        <CaseColumns
          columns={[
            {
              title: "Read-only observation",
              body: "The plugin observes serving state and leaves scheduling decisions to vLLM. Telemetry is designed to stay separate from the work of running inference.",
            },
            {
              title: "Resilient collection",
              body: "Nodes report online, partial, or offline health. Collection failures preserve the last known snapshot and surface the error, keeping gaps in the data visible instead of hiding them.",
            },
            {
              title: "Metrics with context",
              body: "Current token rates are separate from window averages. Memory breakdowns distinguish measured, estimated, and derived values; per-position draft acceptance makes its denominator explicit.",
            },
          ]}
        />
        <TechnicalNotes summary="Validation, benchmarks & parallelism edge cases">
          <p>
            <strong>Hardware-free integration tests:</strong> Mock HTTP servers reproduce KVWatch and Prometheus
            payloads, including changing counters. Coverage includes health states, stale-data reconciliation,
            load-score boundaries, throughput calculations, and ANSI-safe CLI alignment.
          </p>
          <p>
            <strong>Serving benchmarks:</strong> A companion vLLM benchmark harness controls prompt length, output
            length, concurrency, and request count. It saves run settings and results, with opt-in GPU and NVLink
            telemetry for performance experiments.
          </p>
          <p>
            <strong>Data-parallel port reservation:</strong> Each rank needs its own telemetry endpoint. Reserving
            ports before server binding avoids collisions between concurrently starting rank processes.
          </p>
        </TechnicalNotes>
      </CaseSection>

      <ProjectEnd next={{ href: "/projects/handfluence", label: "Explore next / Applied ML", title: "Handfluence" }} />
    </>
  );
}