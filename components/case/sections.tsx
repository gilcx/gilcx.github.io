/** Shared case-study section primitives (ported from portfolio.css). */

type CaseSectionProps = {
  id?: string;
  eyebrow?: string;
  title?: string;
  titleId?: string;
  className?: string;
  children: React.ReactNode;
};

/** Bordered case-study section with the eyebrow + heading row. */
export function CaseSection({ id, eyebrow, title, titleId, className = "", children }: CaseSectionProps) {
  const hasHeading = Boolean(eyebrow || title);
  return (
    <section
      id={id}
      {...(hasHeading && titleId ? { "aria-labelledby": titleId } : {})}
      className={`scroll-mt-6 border-b border-line py-8 min-[761px]:py-[42px] ${className}`}
    >
      {hasHeading && (
        <div className="mb-6 flex flex-col gap-2.5 min-[761px]:flex-row min-[761px]:items-baseline min-[761px]:gap-[25px]">
          {eyebrow && (
            <p className="shrink-0 text-lg font-semibold tracking-[0.13em] text-accent uppercase">
              {eyebrow}
            </p>
          )}
          {title && (
            <h2 id={titleId} className="text-[27px] tracking-[-0.045em] min-[761px]:text-[29px]">
              {title}
            </h2>
          )}
        </div>
      )}
      {children}
    </section>
  );
}

/** Uppercase tracked label used above headings throughout the site. */
export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`flex items-center gap-2.5 text-xs font-semibold tracking-[0.13em] uppercase ${className}`}>
      {children}
    </p>
  );
}

/** Inline text link with a trailing arrow glyph. */
export function TextLink({
  href,
  children,
  className = "",
  ...rest
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  return (
    <a href={href} className={`py-3 text-sm font-semibold hover:text-accent [&>span]:ml-3 ${className}`} {...rest}>
      {children}
    </a>
  );
}

/** Expandable engineering-detail disclosure (native <details>, no JS). */
export function TechnicalNotes({ summary, children }: { summary: string; children: React.ReactNode }) {
  return (
    <details className="mt-[19px] text-base">
      <summary className="w-fit cursor-pointer py-2.5 font-medium text-accent">{summary}</summary>
      <div className="max-w-[850px] pt-3.5 pb-[3px] leading-[1.8] text-muted [&_p+p]:mt-3 [&_strong]:font-medium [&_strong]:text-ink">
        {children}
      </div>
    </details>
  );
}

/** Three-column problem/contribution/result grid. */
export function CaseColumns({
  columns,
  className = "",
}: {
  columns: { title: string; body: React.ReactNode }[];
  className?: string;
}) {
  return (
    <div className={`grid grid-cols-1 gap-6 min-[1051px]:gap-8 min-[761px]:grid-cols-3 ${className}`}>
      {columns.map((col) => (
        <article key={col.title}>
          <h3 className="mb-2.5 text-lg tracking-[-0.025em]">{col.title}</h3>
          <p className="text-base leading-[1.8] text-muted">{col.body}</p>
        </article>
      ))}
    </div>
  );
}