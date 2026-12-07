/**
 * Compact KVWatch dashboard snapshot for the home-page project card.
 * Recreates the original .kv-thumb mock-up (request table, throughput
 * sparkline, GPU memory bar) with the same data-viz colors.
 */

const REQUEST_ROWS = [
  { id: "cmpl…42a1", context: "23,464", kv: "4.44 GiB", featured: true },
  { id: "cmpl…6eb9", context: "23,674", kv: "3.17 GiB", featured: false },
  { id: "cmpl…1e6e", context: "23,285", kv: "3.33 GiB", featured: false },
];

const MEMORY_SEGMENTS = [
  { width: "27%", color: "#8574e8", label: "Model" },
  { width: "4%", color: "#77d391", label: "Draft" },
  { width: "3%", color: "#6d9fe8", label: "vLLM" },
  { width: "4%", color: "#e5a35e", label: "CUDA" },
  { width: "53%", color: "#49b1a8", label: "Reserved KV" },
  { width: "5%", color: "#c96991", label: "Runtime" },
  { width: "4%", color: "#48505f", label: "Free" },
];

const PANEL = "min-w-0 rounded-[4px] border border-panel-line bg-panel px-[9px] py-[7px]";

export function KvThumb() {
  return (
    <div aria-hidden="true" className="flex h-[245px] flex-col gap-1.5 text-ink max-[760px]:h-[245px] max-[420px]:h-[240px]">
      <div className="grid min-h-0 flex-1 grid-cols-[1.55fr_0.8fr] gap-1.5 max-[420px]:grid-cols-[1.5fr_0.75fr]">
        {/* Active requests table */}
        <div className={PANEL}>
          <div className="mb-[3px] flex items-baseline justify-between gap-2 text-[10px]">
            <strong className="text-[11px] font-semibold whitespace-nowrap">Active requests</strong>
            <span className="whitespace-nowrap text-[#8f88b0] max-[420px]:hidden">3 running · 0 waiting</span>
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

        {/* Output throughput */}
        <div className={`${PANEL} flex flex-col gap-[3px]`}>
          <span className="text-[9px] text-[#8f88b0] uppercase">Output throughput</span>
          <strong className="font-title text-[20px] leading-[1.1] tracking-[-0.035em] max-[420px]:text-[17px]">
            418 tok/s
          </strong>
          <svg
            viewBox="0 0 180 70"
            preserveAspectRatio="none"
            className="mt-auto block h-[38px] w-full overflow-visible"
          >
            <polyline
              points="0,61 21,59 39,60 58,54 76,55 95,18 114,22 132,11 151,14 180,7"
              fill="none"
              stroke="#a78bfa"
              strokeWidth="3"
              style={{ vectorEffect: "non-scaling-stroke" }}
            />
          </svg>
          <span className="text-[9px] text-[#8f88b0] uppercase">TTFT p95 · 3.78 s</span>
        </div>
      </div>

      {/* Physical GPU memory */}
      <div className={`${PANEL} shrink-0 py-1.5`}>
        <div className="mb-[3px] flex items-baseline justify-between gap-2 text-[10px]">
          <strong className="text-[11px] font-semibold whitespace-nowrap">Physical GPU memory</strong>
          <span className="whitespace-nowrap text-[#8f88b0]">78.3 / 80.0 GiB · 1.74 GiB free</span>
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