import Image from "next/image";
import Link from "next/link";
import { sideNav, site, toolkit } from "@/lib/data";

/**
 * Nocturne sticky left sidebar (home page shell).
 * Below 981px it stacks above the content, like the original site.
 */
export function Sidebar() {
  return (
    <aside className="flex flex-col border-b border-line px-6 pt-[30px] pb-1.5 min-[981px]:sticky min-[981px]:top-0 min-[981px]:h-screen min-[981px]:overflow-auto min-[981px]:border-r min-[981px]:border-b-0 min-[981px]:px-7 min-[981px]:pt-11 min-[981px]:pb-8">
      <Link
        href="/"
        aria-label="Christopher Gil Icaza, home"
        className="flex items-center gap-[13px] text-[21px] font-semibold tracking-[-0.02em]"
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
        <span>
          {site.name}
          <small className="mt-[3px] block text-[17px] font-normal tracking-normal text-muted">
            Systems &amp; AI
          </small>
        </span>
      </Link>

      <p className="mt-6 flex items-center gap-2.5 rounded-full border border-line bg-surface px-[13px] py-[9px] text-[17px] text-muted">
        <span
          aria-hidden="true"
          className="h-[7px] w-[7px] shrink-0 rounded-full bg-gold shadow-[0_0_8px_#d9a94e66]"
        />
        Intern at {site.currentEmployer} · {site.location}
      </p>

      <nav
        aria-label="Main navigation"
        className="mt-[22px] flex gap-[22px] min-[981px]:mt-[38px] min-[981px]:grid min-[981px]:gap-0.5"
      >
        {sideNav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center gap-3 py-1.5 text-[20px] font-medium text-muted hover:text-accent"
          >
            <span aria-hidden="true" className="text-[15px] tracking-[0.1em] opacity-65">
              {item.no}
            </span>
            {item.label}
          </Link>
        ))}
      </nav>

      <dl
        aria-label="Technical skills"
        className="mt-auto hidden border-t border-line pt-8 min-[981px]:grid min-[981px]:gap-[18px]"
      >
        {toolkit.map((group) => (
          <div key={group.title}>
            <dt className="mb-[5px] text-[15px] font-semibold tracking-[0.13em] text-accent uppercase">
              {group.title}
            </dt>
            <dd className="text-[17.5px] leading-[1.7] text-muted">{group.items}</dd>
          </div>
        ))}
      </dl>

      <div className="grid gap-2 pt-4 text-[17.5px] min-[981px]:pt-6">
        <a href={`mailto:${site.email}`} className="text-muted hover:text-accent">
          {site.email}
        </a>
        <a
          href={site.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted hover:text-accent"
        >
          {site.linkedinLabel} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </aside>
  );
}