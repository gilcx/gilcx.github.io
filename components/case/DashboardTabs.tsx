"use client";

import { useState } from "react";
import { ZoomImage } from "@/components/shared/ZoomImage";

export type DashboardTab = {
  id: string;
  label: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  blurb: string;
};

/** Tab switcher over dashboard captures: active tab gets the gold-to-violet gradient. */
export function DashboardTabs({ tabs }: { tabs: DashboardTab[] }) {
  const [active, setActive] = useState(0);
  const tab = tabs[active];
  return (
    <div className="mt-7">
      <div aria-label="Dashboard tabs" className="flex flex-wrap gap-2">
        {tabs.map((t, i) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={
              i === active
                ? "rounded-[3px] bg-gradient-to-r from-gold to-accent px-4 py-2 text-sm font-semibold text-[#201733] shadow-[0_0_20px_rgba(217,169,78,0.35)]"
                : "rounded-[3px] border border-line px-4 py-2 text-sm font-semibold text-muted hover:border-gold/60 hover:text-ink"
            }
          >
            {t.label}
          </button>
        ))}
      </div>
      <figure className="mt-5 min-w-0">
        <ZoomImage
          src={tab.src}
          alt={tab.alt}
          width={tab.width}
          height={tab.height}
          imgClassName="h-auto w-full"
          ariaLabel={`Zoom in: KVWatch ${tab.label} tab screenshot`}
        />
        <figcaption className="mt-3 text-sm leading-[1.65] text-muted">{tab.caption}</figcaption>
      </figure>
      <dl className="mt-6 grid max-w-[850px] gap-4">
        {tabs.map((t) => (
          <div key={t.id}>
            <dt className="text-base font-medium text-ink">{t.label}</dt>
            <dd className="text-[15px] leading-[1.75] text-muted">{t.blurb}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}