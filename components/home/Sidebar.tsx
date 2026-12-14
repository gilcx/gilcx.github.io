import Image from "next/image";
import Link from "next/link";
import { sideNav, site, toolkit } from "@/lib/data";

/**
 * Nocturne sticky left sidebar (home page shell).
 * Below 1280px it stacks above the content as a compact header: the avatar
 * and the navigation share one row, so the introduction and the first
 * project titles stay close to the top of the page. From 1280px up the
 * two-column layout appears and the rail keeps the name, location,
 * navigation and a short toolkit.
 */
export function Sidebar() {
  return (
    <aside className="flex flex-col border-b border-line px-6 pt-[30px] pb-1.5 min-[1280px]:sticky min-[1280px]:top-0 min-[1280px]:h-screen min-[1280px]:overflow-auto min-[1280px]:border-r min-[1280px]:border-b-0 min-[1280px]:px-7 min-[1280px]:pt-11 min-[1280px]:pb-8">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 min-[1280px]:flex-col min-[1280px]:items-start min-[1280px]:gap-0">
        <Link
          href="/"
          aria-label="Christopher Gil Icaza, home"
          className="flex items-center gap-[13px] text-[18px] font-semibold tracking-[-0.02em]"
        >
          <span
            aria-hidden="true"
            className="grid h-[60px] w-[60px] shrink-0 place-items-center rounded-[3px] bg-wine"
          >
            <Image
              src="/brand/sona-logo.webp"
              alt=""
              width={1783}
              height={2017}
              priority
              className="h-[70px] w-[70px] object-contain"
            />
          </span>
          <span className="hidden min-[1280px]:block">
            {site.name}
            <small className="mt-[3px] block text-[15px] font-normal tracking-normal text-muted">
              Systems &amp; AI
            </small>
          </span>
        </Link>

        <p className="mt-6 hidden items-center gap-2.5 rounded-full border border-line bg-surface px-[13px] py-[9px] text-[15px] text-muted min-[1280px]:flex">
          <span
            aria-hidden="true"
            className="h-[7px] w-[7px] shrink-0 rounded-full bg-gold shadow-[0_0_8px_#d9a94e66]"
          />
          Intern at {site.currentEmployer} · {site.location}
        </p>

        <nav
          aria-label="Main navigation"
          className="flex gap-4 text-[15px] font-medium min-[1280px]:mt-[38px] min-[1280px]:grid min-[1280px]:gap-0.5 min-[1280px]:text-[18px]"
        >
          {sideNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 py-1.5 text-muted hover:text-accent"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      <dl
        aria-label="Technical skills"
        className="mt-auto hidden border-t border-line pt-8 min-[1280px]:grid min-[1280px]:gap-[18px]"
      >
        {toolkit.map((group) => (
          <div key={group.title}>
            <dt className="mb-[5px] text-[11px] font-semibold tracking-[0.13em] text-accent uppercase">
              {group.title}
            </dt>
            <dd className="text-[13px] leading-[1.7] text-muted">{group.items}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}