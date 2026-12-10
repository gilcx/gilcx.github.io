import Image from "next/image";
import Link from "next/link";
import { Sidebar } from "@/components/home/Sidebar";
import { ProjectCard, AiVisual, KvVisual } from "@/components/home/ProjectCard";
import { SiteFooter } from "@/components/shared/SiteFooter";
import { SkipLink } from "@/components/shared/SkipLink";
import {
  bareMetal,
  currentWork,
  education,
  experience,
  featuredProjects,
  highlights,
  moreWork,
  moreWorkThumbs,
  site,
} from "@/lib/data";

function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`flex items-center gap-2.5 text-xs font-semibold tracking-[0.13em] uppercase ${className}`}>
      {children}
    </p>
  );
}

export default function HomePage() {
  return (
    <>
      <SkipLink />
      <div className="grid grid-cols-1 min-[981px]:grid-cols-[300px_1fr]">
        <Sidebar />
        <div className="min-w-0">
          <div className="mx-auto w-[calc(100%-96px)] max-w-[1200px] max-[1050px]:w-[calc(100%-64px)] max-[760px]:w-[calc(100%-40px)] max-[380px]:w-[calc(100%-32px)]">
            <main id="main" className="min-w-0">
              {/* ---------- Hero ---------- */}
              <section aria-labelledby="intro-title" className="grid grid-cols-1 items-center gap-9 py-10 pb-6 min-[761px]:grid-cols-[1.45fr_1fr] min-[761px]:gap-[48px] min-[761px]:pt-[58px] min-[761px]:pb-6">
                <div>
                  <Eyebrow className="text-[13px]">
                    <span aria-hidden="true" className="h-2 w-2 shrink-0 rotate-45 bg-crimson" />
                    {site.role}
                  </Eyebrow>
                  <h1
                    id="intro-title"
                    className="mt-[23px] mb-6 font-title text-[clamp(40px,4.2vw,56px)] font-semibold leading-[1.02] tracking-[-0.065em]"
                  >
                    Christopher
                    <br />
                    Gil Icaza<span className="text-crimson">.</span>
                  </h1>
                  <p className="mb-[9px] text-[20px] font-medium tracking-[-0.04em] max-[760px]:text-[20px]">
                    {site.tagline}
                  </p>
                  <p className="text-base leading-[1.8] text-muted">{site.summary}</p>
                  <div className="mt-7 flex flex-wrap items-center gap-[25px] max-[380px]:gap-4">
                    <a
                      href="#projects"
                      className="inline-flex min-h-[46px] items-center justify-center gap-[30px] rounded-[3px] bg-wine px-[19px] py-3 text-[13px] font-semibold text-on-wine hover:bg-accent-hover"
                    >
                      Explore my work <span aria-hidden="true">↘</span>
                    </a>
                    <a href={`mailto:${site.email}`} className="py-3 text-[13px] font-semibold hover:text-accent">
                      Get in touch <span className="ml-3" aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>

                {/* Current work panel */}
                <aside
                  aria-label="Current work at a glance"
                  className="rounded-[5px] border-t-[3px] border-wine bg-charcoal px-6 pt-4 pb-4"
                >
                  <Eyebrow className="text-[14px] text-accent">
                    <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {currentWork.eyebrow}
                  </Eyebrow>
                  <h2 className="mt-2.5 mb-2 text-[21px] font-semibold leading-[1.3] tracking-[-0.04em]">
                    {currentWork.title[0]}{" "}
                    {currentWork.title[1]}
                  </h2>
                  <p className="pb-3 text-[14px] text-muted">{currentWork.dates}</p>
                  <div className="mt-1 grid grid-cols-1 gap-0 min-[761px]:grid-cols-2 min-[761px]:gap-x-5">
                    {currentWork.focus.map((row) => (
                      <div key={row.no} className="border-t border-line py-2">
                        <div className="flex items-baseline gap-2">
                          <span className="font-title text-[12px] text-accent">{row.no}</span>
                          <h3 className="text-[14px] font-semibold leading-tight">{row.title}</h3>
                        </div>
                        <p className="mt-0.5 text-[12px] leading-tight text-muted">{row.detail}</p>
                      </div>
                    ))}
                  </div>
                  <Link
                    href="#experience"
                    className="flex items-center justify-between border-t border-line pt-3 text-[13px] text-gold hover:text-white min-[761px]:text-[14px]"
                  >
                    More about my experience <span aria-hidden="true">↗</span>
                  </Link>
                </aside>
              </section>

              {/* ---------- Highlights ---------- */}
              <div aria-label="Career highlights" className="grid grid-cols-1 gap-0 border-y border-line py-6 max-[760px]:grid-cols-1 max-[760px]:py-0 min-[761px]:grid-cols-3">
                {highlights.map((item, i) => (
                  <div
                    key={item.label}
                    className={`flex flex-col gap-1 px-0 py-[17px] min-[761px]:py-0 ${
                      i > 0 ? "border-t border-line max-[760px]:border-t min-[761px]:border-t-0 min-[761px]:border-l min-[761px]:px-[22px]" : ""
                    }`}
                  >
                    <span className="text-[12px] tracking-[0.12em] text-muted uppercase">{item.label}</span>
                    <strong className="font-title text-[17px] font-medium tracking-[-0.035em]">{item.strong}</strong>
                    <span className="text-[14px] text-muted">{item.note}</span>
                  </div>
                ))}
              </div>

              {/* ---------- Projects ---------- */}
              <section id="projects" aria-labelledby="projects-title" className="scroll-mt-4 pt-6">
                <div className="mb-[23px] flex flex-col items-start gap-[15px] min-[761px]:mb-7 min-[761px]:flex-row min-[761px]:items-end min-[761px]:justify-between min-[761px]:gap-[30px]">
                  <div>
                    <Eyebrow className="mb-[11px] text-[25.72px] text-accent">01 / Selected work</Eyebrow>
                    <h2 id="projects-title" className="text-[28px] tracking-[-0.05em] min-[761px]:text-[31px]">
                      Built to solve real problems.
                    </h2>
                  </div>
                  <p className="text-xs text-muted">
                    AI infrastructure, applied ML,
                    <br className="max-[760px]:hidden" /> and a few things built from scratch.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-6 min-[761px]:grid-cols-2 min-[761px]:gap-[26px]">
                  <ProjectCard project={featuredProjects[0]} visual={<AiVisual />} />
                  <ProjectCard project={featuredProjects[1]} visual={<KvVisual />} />
                </div>

                <div className="mt-[34px] mb-[15px] flex flex-col items-start gap-[7px] min-[981px]:flex-row min-[981px]:items-baseline min-[981px]:justify-between min-[981px]:gap-[15px]">
                  <h3 className="text-[17px] tracking-[-0.02em]">More things I&apos;ve built</h3>
                  <span className="text-sm text-muted">Hardware to interactive experiences</span>
                </div>
                <div className="grid grid-cols-1 border-y border-line min-[981px]:grid-cols-2">
                  {moreWork.map((project, i) => {
                    const thumb = moreWorkThumbs[project.slug];
                    // Desktop (≥981px): 2×2 grid, vertical divider between columns.
                    // Below 981px: single column stacked with horizontal row separators.
                    const desktopCell =
                      i % 2 === 0
                        ? "min-[981px]:pl-0 min-[981px]:border-l-0"
                        : i === 3
                          ? "min-[981px]:border-l min-[981px]:border-line min-[981px]:pr-0"
                          : "min-[981px]:border-l min-[981px]:border-line";
                    return (
                      <Link
                        key={project.slug}
                        href={`/projects/${project.slug}`}
                        className={`group grid grid-cols-[64px_1fr_12px] items-center gap-3 py-5 max-[760px]:px-[14px] min-[761px]:grid-cols-[78px_1fr_16px] min-[761px]:gap-[18px] min-[761px]:px-0 min-[981px]:grid-cols-[82px_1fr_16px] min-[981px]:gap-4 min-[981px]:px-[22px] min-[981px]:py-7 min-[981px]:border-t-0 ${
                          i > 0 ? "border-t border-line" : ""
                        } ${desktopCell}`}
                      >
                        <Image
                          src={thumb.src}
                          alt={thumb.alt}
                          width={120}
                          height={100}
                          loading="lazy"
                          className="h-[68px] w-[64px] rounded-[3px] bg-sand object-cover min-[761px]:h-[74px] min-[761px]:w-[78px] min-[981px]:h-[78px] min-[981px]:w-[82px]"
                        />
                        <div className="min-w-0">
                          <span className="text-[11px] tracking-[0.04em] text-muted uppercase">
                            {project.category}
                          </span>
                          <h4 className="my-1.5 text-[18px] tracking-[-0.04em] group-hover:text-accent">
                            {project.title}
                          </h4>
                          <p className="text-[13px] leading-[1.55] text-muted">{project.description}</p>
                        </div>
                        <span aria-hidden="true" className="text-lg text-accent">↗</span>
                      </Link>
                    );
                  })}
                </div>
              </section>

              {/* ---------- Bare-metal depth ---------- */}
              <section
                id="depth"
                aria-labelledby="depth-title"
                className="scroll-mt-4 pt-[42px] min-[761px]:pt-16"
              >
                <div className="mb-[26px]">
                  <Eyebrow className="mb-[11px] text-[25.72px] text-accent">{bareMetal.eyebrow}</Eyebrow>
                  <h2
                    id="depth-title"
                    className="max-w-[560px] text-[28px] tracking-[-0.05em] min-[761px]:text-[31px]"
                  >
                    {bareMetal.title}
                  </h2>
                  <p className="mt-3 max-w-[640px] text-base leading-[1.75] text-muted">
                    {bareMetal.intro}{" "}
                    <Link
                      href="/projects/kari-ai"
                      className="rounded-[3px] bg-accent/10 px-1.5 py-0.5 font-semibold text-accent underline decoration-accent/60 underline-offset-4 hover:bg-accent/20 hover:text-white"
                    >
                      Read more about it here <span aria-hidden="true">↗</span>
                    </Link>
                  </p>
                </div>
                <div className="rounded-[5px] border-t-[3px] border-wine bg-charcoal px-6 pt-[26px] pb-[28px] min-[761px]:px-[34px] min-[761px]:pt-[30px]">
                  <div className="grid grid-cols-2 gap-x-6 gap-y-[22px] min-[761px]:grid-cols-4 min-[761px]:gap-x-8">
                    {bareMetal.stats.map((stat) => (
                      <div key={stat.label}>
                        <p
                          className={`font-title text-[27px] font-semibold leading-[1.1] tracking-[-0.045em] ${
                            "tone" in stat && stat.tone === "crimson" ? "text-crimson" : "text-gold"
                          }`}
                        >
                          {stat.value}
                        </p>
                        <p className="mt-1.5 text-[15px] leading-[1.5] text-muted">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                  <ul className="mt-[26px] grid list-disc gap-2.5 border-t border-line pt-[24px] pl-[18px] text-[13px] leading-[1.7] text-muted marker:text-accent min-[761px]:grid-cols-2 min-[761px]:gap-x-9">
                    {bareMetal.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* ---------- Experience ---------- */}
              <section
                id="experience"
                aria-labelledby="experience-title"
                className="scroll-mt-4 pt-[42px] pb-10 min-[761px]:pt-16 min-[761px]:pb-[60px]"
              >
                <div className="mb-7">
                  <Eyebrow className="mb-[11px] text-[25.72px] text-accent">03 / Experience</Eyebrow>
                  <h2 id="experience-title" className="text-[28px] tracking-[-0.05em] min-[761px]:text-[31px]">
                    A systems-first perspective.
                  </h2>
                </div>
                <div className="mt-[26px] grid grid-cols-1 gap-2">
                  {experience.map((entry) => (
                    <article key={entry.org} className="border-t border-line py-6">
                      <div className="mb-2 flex flex-col items-start gap-[7px] min-[381px]:flex-row min-[381px]:items-baseline min-[381px]:justify-between min-[381px]:gap-5">
                        <h3 className="text-[22px] tracking-[-0.045em] min-[761px]:text-[23px]">{entry.org}</h3>
                        <span className="text-[10px] whitespace-nowrap text-muted min-[381px]:text-[13px]">
                          {entry.dates}
                        </span>
                      </div>
                      <p className="mb-[18px] text-sm font-medium leading-[1.6]">{entry.role}</p>
                      {"bullets" in entry && entry.bullets ? (
                        <ul className="grid list-disc gap-2.5 pl-[18px] text-base leading-[1.75] text-muted marker:text-accent">
                          {entry.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      ) : (
                        <>
                          {"body" in entry && entry.body && (
                            <p className="text-base leading-[1.75] text-muted">{entry.body}</p>
                          )}
                          {"note" in entry && entry.note && (
                            <p className="mt-3.5 text-sm text-accent">{entry.note}</p>
                          )}
                        </>
                      )}
                    </article>
                  ))}
                </div>
              </section>

              {/* ---------- Education ---------- */}
              <section
                id="education"
                aria-labelledby="education-title"
                className="mb-10 grid grid-cols-1 items-center gap-[26px] rounded-[5px] border border-line border-l-[3px] border-l-wine bg-surface p-[26px] min-[761px]:mb-[60px] min-[761px]:grid-cols-[1.5fr_1fr] min-[761px]:gap-8 min-[761px]:p-[34px]"
              >
                <div>
                  <Eyebrow className="mb-[22px] text-[25.72px] text-accent">04 / Education</Eyebrow>
                  <p className="mb-2.5 text-base font-medium">{education.school}</p>
                  <h2
                    id="education-title"
                    className="max-w-[520px] text-[26px] leading-[1.25] tracking-[-0.04em] min-[761px]:text-[29px]"
                  >
                    {education.degree} <span className="text-accent">{education.degreeAccent}</span>
                  </h2>
                  <p className="mt-2.5 text-[15px] text-muted">{education.major}</p>
                </div>
                <dl className="grid grid-cols-1 gap-5 border-t border-line pt-6 min-[761px]:grid-cols-[1fr_1fr] min-[761px]:gap-6 min-[761px]:border-t-0 min-[761px]:border-l min-[761px]:pt-0 min-[761px]:pl-9">
                  {education.facts.map((fact) => (
                    <div key={fact.label}>
                      <dt className="mb-[7px] text-[11px] tracking-[0.08em] text-muted uppercase">
                        {fact.label}
                      </dt>
                      <dd className="font-title text-[19px] leading-[1.4] tracking-[-0.025em] min-[761px]:text-[21px]">
                        {fact.value}
                        {"accent" in fact && fact.accent && (
                          <span className="mt-0.5 block font-body text-sm tracking-normal text-accent">
                            {fact.accent}
                          </span>
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>

              {/* ---------- Contact ---------- */}
              <section
                id="contact"
                aria-labelledby="contact-title"
                className="flex flex-col items-start gap-[25px] border-t border-line pt-[30px] pb-[30px] min-[761px]:flex-row min-[761px]:items-center min-[761px]:justify-between min-[761px]:gap-[30px] min-[761px]:pt-10 min-[761px]:pb-12"
              >
                <div>
                  <Eyebrow className="mb-3 text-[25.72px] text-accent">05 / Let&apos;s connect</Eyebrow>
                  <h2 id="contact-title" className="text-[28px] tracking-[-0.05em] min-[761px]:text-[31px]">
                    Have something in mind?
                  </h2>
                  <p className="mt-3 text-base text-muted">
                    I&apos;d love to talk AI, infrastructure, and what you&apos;re building.
                  </p>
                </div>
                <div className="grid w-full min-w-0 gap-4 min-[761px]:min-w-[320px]">
                  <a
                    href={`mailto:${site.email}`}
                    className="flex justify-between gap-5 border-b border-line pb-3.5 text-[18px] hover:text-accent"
                  >
                    {site.email} <span className="text-accent" aria-hidden="true">↗</span>
                  </a>
                  <a
                    href={site.phoneHref}
                    className="flex justify-between gap-5 border-b border-line pb-3.5 text-[18px] hover:text-accent"
                  >
                    {site.phone} <span className="text-accent" aria-hidden="true">↗</span>
                  </a>
                  <a
                    href={site.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex justify-between gap-5 text-[18px] hover:text-accent"
                  >
                    <span className="inline-flex items-center gap-2">
                      <svg
                        className="h-[18px] w-[18px] shrink-0 text-accent"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 16 16"
                        fill="currentColor"
                        aria-hidden="true"
                        focusable="false"
                      >
                        <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zM4.943 13.394V6.169H2.542v7.225zM3.743 5.182c.837 0 1.358-.554 1.358-1.248-.015-.709-.521-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.4V9.25c0-2.22-1.184-3.252-2.763-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z" />
                      </svg>
                      LinkedIN
                    </span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </section>
            </main>

            <SiteFooter className="text-[15px]" />
          </div>
        </div>
      </div>
    </>
  );
}