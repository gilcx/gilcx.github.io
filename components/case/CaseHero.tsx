import Link from "next/link";

type MetaPair = { label: string; value: React.ReactNode };

type CaseHeroProps = {
  eyebrow: string;
  title: React.ReactNode;
  /** Rendered after the title, e.g. the violet period. */
  titleAccent?: string;
  subtitle: React.ReactNode;
  intro: React.ReactNode;
  actions?: React.ReactNode;
  meta: {
    pairs: MetaPair[];
    tags: string[];
    sourceNote?: React.ReactNode;
  };
};

/** Case-study hero: title block + at-a-glance meta panel. */
export function CaseHero({ eyebrow, title, titleAccent = ".", subtitle, intro, actions, meta }: CaseHeroProps) {
  return (
    <header className="grid grid-cols-1 items-end gap-7 py-[25px] min-[761px]:grid-cols-[1.35fr_1fr] min-[761px]:gap-10 min-[761px]:py-[37px] min-[761px]:pb-[34px]">
      <div>
        <p className="flex items-center gap-2.5 text-sm font-semibold tracking-[0.13em] text-accent uppercase">
          {eyebrow}
        </p>
        <h1 className="mt-3.5 mb-[15px] font-title text-[clamp(45px,10vw,65px)] font-semibold tracking-[-0.065em] min-[761px]:text-[clamp(48px,6vw,76px)]">
          {title}
          <span className="text-crimson">{titleAccent}</span>
        </h1>
        <p className="max-w-[500px] text-[22px] leading-[1.4] tracking-[-0.035em] min-[761px]:text-2xl">
          {subtitle}
        </p>
        <p className="mt-3.5 max-w-[510px] text-base leading-[1.8] text-muted min-[761px]:text-[17px]">
          {intro}
        </p>
        {actions && <div className="mt-6 flex flex-wrap items-center gap-[25px]">{actions}</div>}
      </div>

      {(meta.pairs.length > 0 || meta.tags.length > 0 || meta.sourceNote) && (
        <aside aria-label="Project at a glance" className="border-t border-line pt-[19px]">
        <dl className="grid grid-cols-2 gap-x-3.5 gap-y-5">
          {meta.pairs.map((pair) => (
            <div key={pair.label}>
              <dt className="mb-1.5 text-[13px] tracking-[0.1em] text-muted uppercase">{pair.label}</dt>
              <dd className="text-base font-medium leading-[1.55]">{pair.value}</dd>
            </div>
          ))}
        </dl>
        {meta.tags.length > 0 && (
          <ul aria-label="Technologies" className="mt-[23px] flex flex-wrap gap-1.5 border-t border-line pt-[18px]">
            {meta.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-[3px] bg-[#221d44] px-[9px] py-1 text-sm font-medium leading-[1.5] text-[#b3a9d6]"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
        {meta.sourceNote && (
          <p className="mt-[17px] text-[15px] leading-[1.65] text-muted [&_strong]:font-medium [&_strong]:text-ink">
            {meta.sourceNote}
          </p>
        )}
        </aside>
      )}
    </header>
  );
}

/** "← All projects" breadcrumb shown above the case hero. */
export function Breadcrumb({ href = "/#projects", children }: { href?: string; children?: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="mt-[22px] inline-flex items-center gap-3 py-2 text-sm text-muted hover:text-accent min-[761px]:mt-[30px]"
    >
      <span aria-hidden="true">←</span> {children ?? "All projects"}
    </Link>
  );
}

type AwardStripProps = {
  strong: string;
  sub: string;
  linkHref?: string;
  linkText?: string;
};

/** Thin highlighted strip announcing an award. */
export function AwardStrip({ strong, sub, linkHref, linkText }: AwardStripProps) {
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-[3px] border border-panel-line bg-surface-raised px-3.5 py-3.5 text-[15px] min-[761px]:gap-[17px] min-[761px]:px-[21px] min-[761px]:py-3.5">
      <span aria-hidden="true" className="text-[25px] text-gold">
        ✳
      </span>
      <div>
        <strong className="font-semibold">{strong}</strong>
        <p className="mt-0.5 text-sm text-[#a89fc0]">{sub}</p>
      </div>
      {linkHref && linkText && (
        <Link
          href={linkHref}
          className="text-sm whitespace-nowrap text-[#c9c0e8] underline underline-offset-4 max-[760px]:ml-0 min-[761px]:ml-auto"
        >
          {linkText}
        </Link>
      )}
    </div>
  );
}

type ProjectEndProps = {
  backHref?: string;
  backLabel?: string;
  next: { href: string; label: string; title: string };
};

/** Bottom navigation: back to all projects + next case study. */
export function ProjectEnd({ backHref = "/#projects", backLabel = "← Back to all projects", next }: ProjectEndProps) {
  return (
    <nav
      aria-label="Project navigation"
      className="flex items-center justify-between gap-5 py-[34px] pb-11"
    >
      <Link href={backHref} className="text-[13px] font-medium hover:text-accent min-[761px]:text-[15px]">
        {backLabel}
      </Link>
      <Link href={next.href} className="flex flex-col gap-1.5 text-right hover:text-accent">
        <span className="text-xs tracking-[0.1em] text-muted uppercase min-[761px]:text-[13px]">
          {next.label}
        </span>
        <strong className="font-title text-[22px] font-medium tracking-[-0.04em] min-[761px]:text-[25px]">
          {next.title} ↗
        </strong>
      </Link>
    </nav>
  );
}