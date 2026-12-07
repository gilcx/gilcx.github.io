import Link from "next/link";
import { site } from "@/lib/data";
import { WRAP } from "@/lib/ui";

/** Top bar used on project case-study pages (home uses the sidebar shell). */
export function ProjectHeader() {
  return (
    <header
      className={`${WRAP} flex min-h-[82px] items-center justify-between gap-6 border-b border-line min-[761px]:min-h-[104px]`}
    >
      <Link
        href="/"
        aria-label="Christopher Gil Icaza, home"
        className="flex items-center gap-[13px] text-sm font-semibold tracking-[-0.02em]"
      >
        <span
          aria-hidden="true"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-[3px] bg-wine pr-0.5 font-title text-[23px] font-semibold tracking-[-2px] text-on-wine"
        >
          {site.monogram}
        </span>
        <span className="max-[760px]:hidden">{site.name}</span>
      </Link>
      <nav aria-label="Main navigation" className="flex gap-[23px] text-xs font-medium min-[761px]:gap-[34px] min-[761px]:text-sm">
        <Link href="/#projects" className="py-3 hover:text-accent">
          Work
        </Link>
        <Link href="/#experience" className="py-3 hover:text-accent">
          Experience
        </Link>
        <Link href="/#contact" className="py-3 hover:text-accent">
          Contact <span className="ml-2" aria-hidden="true">↗</span>
        </Link>
      </nav>
    </header>
  );
}