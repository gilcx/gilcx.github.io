/**
 * Compact KVWatch V2 dashboard snapshot for the home-page project card.
 * Static illustration based on the real Overview and Diagnostics captures:
 * an active-request preview, output and computed-input sparklines, and a
 * per-GPU physical memory bar. Decorative only; the case study carries the
 * full data and the project link lives in ProjectCard.
 */

// All five running requests from the V2 Overview capture.
const REQUEST_ROWS = [
  { id: "cmpl…4e2a", context: "39,606", kv: "0.35 GiB", featured: true },
  { id: "cmpl…d1c3", context: "48,851", kv: "0.40 GiB", featured: false },
  { id: "cmpl…3f0c", context: "40,890", kv: "0.35 GiB", featured: false },
  { id: "cmpl…4276", context: "48,483", kv: "0.40 GiB", featured: false },
  { id: "cmpl…d32f", context: "49,883", kv: "0.40 GiB", featured: false },
];

// Per-GPU allocation from the Overview memory bar (about 11.99 of 12 GiB).
// Widths are the amounts over 12 GiB; the reserved KV pool is split into
// occupied (1.62 GiB) and available (1.91 GiB) without double counting.
const MEMORY_SEGMENTS = [
  { width: "48.6%", color: "#8574e8", label: "Model" }, // 5.83 GiB weights + buffers
  { width: "1.1%", color: "#f59e0b", label: "Draft" }, // 0.13 GiB MTP drafter
  { width: "5.1%", color: "#49b1a8", label: "CUDA" }, // 0.61 GiB CUDA graph pool
  { width: "7.4%", color: "#64748b", label: "Other" }, // 0.89 GiB, incl. n-gram staging
  { width: "13.5%", color: "#85b8f5", label: "KV used" }, // 1.62 GiB of reserved pool
  { width: "15.9%", color: "#3565a0", label: "KV avail" }, // 1.91 GiB of reserved pool
  { width: "8.3%", color: "#48505f", label: "Free" }, // ~1.00 GiB physical free
];

const PANEL = "min-w-0 rounded-[4px] border border-panel-line bg-panel px-[9px] py-[7px]";

/** Output sparkline: green line, brief prefill burst then rising decode. */
const OUTPUT_LINE = "0,34 20,33 34,22 44,27 60,14 80,16 100,11 120,12 140,9 160,10 180,7";
/** Locally computed input, drawn as orange steps like the Diagnostics chart. */
const COMPUTED_STEPS =
  "0,37 16,37 16,20 32,20 32,37 48,37 48,10 64,10 64,37 80,37 80,18 98,18 98,37 114,37 114,7 132,7 132,37 148,37 148,16 166,16 166,37 180,37";
/** Total input on the computed scale, for cache-hit contrast. */
const TOTAL_LINE =
  "0,37 12,37 12,22 20,37 38,37 38,9 50,37 68,37 68,20 82,37 100,37 100,5 114,37 132,37 132,18 148,37 166,37 166,8 180,37";

export function KvThumb() {
  return (
    <div aria-hidden="true" className="flex h-[245px] flex-col gap-1.5 text-ink max-[760px]:h-[245px] max-[420px]:h-[240px]">
      <div className="grid min-h-0 flex-1 grid-cols-[1.55fr_0.8fr] gap-1.5 max-[420px]:grid-cols-[1.5fr_0.75fr]">
        {/* Active requests table */}
        <div className={PANEL}>
          <div className="mb-[3px] flex items-baseline justify-between gap-2 text-[10px]">
            <strong className="text-[11px] font-semibold whitespace-nowrap">Active requests</strong>
            <span className="whitespace-nowrap text-[#8f88b0] max-[420px]:hidden">5 running</span>
          </div>
          <div className="grid grid-cols-[1.15fr_0.9fr_0.8fr] gap-[5px] border-b border-panel-line py-[3px] text-[9px] text-[#8f88b0] uppercase max-[420px]:grid-cols-[1.05fr_0.85fr_0.8fr] max-[420px]:gap-[3px]">
            <span>Request</span>
            <span>Context</span>
            <strong className="text-[10px] font-semibold text-ink">KV / GPU</strong>
          </div>
          {REQUEST_ROWS.map((row) => (
            <div
              key={row.id}
              className="grid grid-cols-[1.15fr_0.9fr_0.8fr] gap-[5px] border-b border-panel-line py-[3px] text-[9px] max-[420px]:grid-cols-[1.05fr_0.85fr_0.8fr] max-[420px]:gap-[3px]"
            >
              <span>{row.id}</span>
              <span>{row.context}</span>
              <strong
                className={`text-[10px] font-semibold whitespace-nowrap ${row.featured ? "text-gold" : "text-ink"}`}
              >
                {row.kv}
              </strong>
            </div>
          ))}
        </div>

        {/* Two stacked sparklines: output and computed input */}
        <div className="flex min-w-0 flex-col gap-1.5">
          <div className={`${PANEL} flex min-h-0 flex-1 flex-col gap-[2px]`}>
            <span className="text-[9px] uppercase text-[#8f88b0]">Output</span>
            <strong className="font-title text-[15px] font-semibold leading-[1.1] tracking-[-0.02em]">
              232.5 <span className="text-[9px] font-normal text-[#8f88b0]">tok/s</span>
            </strong>
            <svg
              viewBox="0 0 180 40"
              preserveAspectRatio="none"
              className="mt-auto block h-[32px] w-full overflow-visible"
            >
              <polyline
                points={OUTPUT_LINE}
                fill="none"
                stroke="#77d391"
                strokeWidth="2.5"
                style={{ vectorEffect: "non-scaling-stroke" }}
              />
            </svg>
          </div>
          <div className={`${PANEL} flex min-h-0 flex-1 flex-col gap-[2px]`}>
            <span className="text-[9px] uppercase text-[#8f88b0]">Computed input</span>
            <strong className="font-title text-[15px] font-semibold leading-[1.1] tracking-[-0.02em]">
              1,380 <span className="text-[9px] font-normal text-[#8f88b0]">tok/s</span>
            </strong>
            <svg
              viewBox="0 0 180 40"
              preserveAspectRatio="none"
              className="mt-auto block h-[24px] w-full overflow-visible"
            >
              <polyline
                points={TOTAL_LINE}
                fill="none"
                stroke="#a78bfa"
                strokeWidth="1.5"
                opacity="0.85"
                className="max-[1199px]:hidden"
                style={{ vectorEffect: "non-scaling-stroke" }}
              />
              <polyline
                points={COMPUTED_STEPS}
                fill="none"
                stroke="#f59e0b"
                strokeWidth="2"
                style={{ vectorEffect: "non-scaling-stroke" }}
              />
            </svg>
            <div className="flex flex-wrap gap-x-2 text-[8px] uppercase leading-[1.3] text-[#8f88b0] max-[1199px]:hidden">
              <span className="inline-flex items-center gap-1 whitespace-nowrap">
                <i className="h-[6px] w-[6px] shrink-0" style={{ background: "#f59e0b" }} />
                Computed
              </span>
              <span className="inline-flex items-center gap-1 whitespace-nowrap max-[420px]:hidden">
                <i className="h-[6px] w-[6px] shrink-0" style={{ background: "#a78bfa" }} />
                Total input
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Physical GPU memory */}
      <div className={`${PANEL} shrink-0 py-1.5`}>
        <div className="mb-[3px] flex items-baseline justify-between gap-2 text-[10px]">
          <strong className="text-[11px] font-semibold whitespace-nowrap">Physical GPU memory</strong>
          <span className="whitespace-nowrap text-[#8f88b0]">11 / 12 GiB · per GPU</span>
        </div>
        <div className="flex h-2.5 overflow-hidden bg-[#221d44]">
          {MEMORY_SEGMENTS.map((seg) => (
            <i key={seg.label} style={{ width: seg.width, background: seg.color }} />
          ))}
        </div>
        <div className="mt-[5px] flex flex-wrap gap-x-[9px] gap-y-px text-[9px] leading-[1.35] text-[#8f88b0] max-[420px]:gap-x-1.5">
          {MEMORY_SEGMENTS.map((seg) => (
            <span key={seg.label} className="inline-flex items-center gap-1 whitespace-nowrap">
              <i className="h-[7px] w-[7px] shrink-0" style={{ background: seg.color }} />
              {seg.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}