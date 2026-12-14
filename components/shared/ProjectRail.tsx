"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { projectToc, site } from "@/lib/data";

/**
 * Sticky left rail for project case studies, mirroring the home sidebar
 * shell. Shows the brand, an "On this page" table of contents with
 * scroll-spy highlighting, and quick links. TOC entries come from
 * `projectToc` in lib/data keyed by route slug, so new project pages
 * only need a map entry. Below 981px the rail stacks above the content
 * and the TOC renders as a horizontal chip row.
 */
export function ProjectRail() {
  const pathname = usePathname();
  const slug = pathname.split("/").filter(Boolean).pop() ?? "";
  const toc = projectToc[slug] ?? [];
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    // Only track sections that appear in the TOC, so intro content above the
    // first entry never highlights a tab.
    const tocIds = new Set(toc.map((item) => item.href.slice(1)));
    const sections = [...document.querySelectorAll<HTMLElement>("main section[id]")].filter(
      (section) => tocIds.has(section.id)
    );
    if (!sections.length) return;
    let ticking = false;
    const update = () => {
      ticking = false;
      const limit = window.innerHeight * 0.35;
      let current: string | null = null;
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= limit) current = section.id;
        else break;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [slug]);

  /** One TOC entry, reused by the collapsible mobile menu and the desktop grid. */
  const tocLink = (item: { href: string; label: string }) => {
    const id = item.href.slice(1);
    const isActive = active === id;
    return (
      <a
        key={item.href}
        href={item.href}
        aria-current={isActive ? "true" : undefined}
        className={`rounded-[3px] border px-3 py-1.5 text-[13px] font-medium min-[981px]:rounded-none min-[981px]:border-y-0 min-[981px]:border-r-0 min-[981px]:border-l-2 min-[981px]:px-0 min-[981px]:pl-3 ${
          isActive ? "border-accent text-accent" : "border-line text-muted hover:border-accent hover:text-accent"
        }`}
      >
        {item.label}
      </a>
    );
  };

  return (
    <aside className="flex flex-col border-b border-line px-6 pt-6 pb-5 min-[981px]:sticky min-[981px]:top-0 min-[981px]:h-screen min-[981px]:overflow-auto min-[981px]:border-r min-[981px]:border-b-0 min-[981px]:px-7 min-[981px]:pt-10 min-[981px]:pb-7">
      <Link
        href="/"
        aria-label="Christopher Gil Icaza, home"
        className="flex items-center gap-3 text-[15px] font-semibold tracking-[-0.02em]"
      >
        <span
          aria-hidden="true"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-[3px] bg-wine"
        >
          <Image
            src="/brand/sona-logo.webp"
            alt=""
            width={1783}
            height={2017}
            priority
            className="h-[52px] w-[52px] object-contain"
          />
        </span>
        <span>
          {site.name}
          <small className="mt-0.5 block text-[12px] font-normal tracking-normal text-muted">
            Systems &amp; AI
          </small>
        </span>
      </Link>

      {toc.length > 0 && (
        <>
          {/* Phones: the TOC collapses into one line so the case study starts higher. */}
          <details className="group mt-6 min-[981px]:hidden">
            <summary className="flex w-fit cursor-pointer list-none items-center gap-2 text-[11px] font-semibold tracking-[0.13em] text-muted uppercase [&::-webkit-details-marker]:hidden">
              On this page
              <span aria-hidden="true" className="text-[9px] transition-transform group-open:rotate-180">
                ▼
              </span>
            </summary>
            <nav aria-label="On this page" className="mt-3 flex flex-wrap gap-2">
              {toc.map((item) => tocLink(item))}
            </nav>
          </details>
          <nav
            aria-label="On this page"
            className="hidden min-[981px]:mt-10 min-[981px]:grid min-[981px]:gap-1"
          >
            <p className="mb-3 text-[11px] font-semibold tracking-[0.13em] text-muted uppercase">
              On this page
            </p>
            {toc.map((item) => tocLink(item))}
          </nav>
        </>
      )}

      <nav
        aria-label="Site navigation"
        className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[13px] min-[981px]:hidden"
      >
        <Link href="/#projects" className="text-muted hover:text-accent">
          Projects
        </Link>
        <Link href="/#experience" className="text-muted hover:text-accent">
          Experience
        </Link>
        <Link href="/#education" className="text-muted hover:text-accent">
          Education
        </Link>
        <Link href="/#contact" className="text-muted hover:text-accent">
          Contact <span aria-hidden="true">↗</span>
        </Link>
      </nav>

      <div className="mt-auto hidden min-[981px]:grid gap-2 border-t border-line pt-5 text-[13px]">
        <Link href="/" className="text-muted hover:text-accent">
          ← All work
        </Link>
        <a href={`mailto:${site.email}`} className="text-muted hover:text-accent">
          {site.email}
        </a>
        <a href="#main" className="text-muted hover:text-accent">
          Back to top ↑
        </a>
      </div>
    </aside>
  );
}