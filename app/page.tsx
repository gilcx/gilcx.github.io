import Image from "next/image";
import Link from "next/link";
import { Sidebar } from "@/components/home/Sidebar";
import { ProjectCard, WideProjectCard, AiVisual, KvVisual } from "@/components/home/ProjectCard";
import { SiteFooter } from "@/components/shared/SiteFooter";
import { SkipLink } from "@/components/shared/SkipLink";
import { ZoomImage } from "@/components/shared/ZoomImage";
import {
  currentWork,
  education,
  experience,
  featuredProjects,
  highlights,
  moreWork,
  moreWorkThumbs,
  site,
} from "@/lib/data";

/** Section heading with a diamond marker so section starts scan at a glance. */
function SectionTitle({
  id,
  className = "",
  children,
}: {
  id: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <h2
      id={id}
      className={`flex items-center gap-3 text-[28px] tracking-[-0.05em] text-accent min-[761px]:text-[31px] ${className}`}
    >
      <span aria-hidden="true" className="h-2 w-2 shrink-0 rotate-45 bg-accent" />
      {children}
    </h2>
  );
}

export default function HomePage() {
  return (
    <>
      <SkipLink />
      <div className="grid grid-cols-1 min-[1280px]:grid-cols-[300px_1fr]">
        <Sidebar />
        <div className="min-w-0">
          <div className="mx-auto w-[calc(100%-96px)] max-w-[1200px] max-[1050px]:w-[calc(100%-64px)] max-[760px]:w-[calc(100%-40px)] max-[380px]:w-[calc(100%-32px)]">
            <main id="main" className="min-w-0">
              {/* ---------- Intro ---------- */}
              <section
                aria-labelledby="intro-title"
                className="grid grid-cols-1 items-center gap-9 py-10 pb-6 min-[761px]:grid-cols-[1.45fr_1fr] min-[761px]:gap-[48px] min-[761px]:pt-[58px] min-[761px]:pb-6"
              >
                <div>
                  <h1
                    id="intro-title"
                    className="font-title text-[clamp(40px,4.2vw,56px)] font-semibold leading-[1.02] tracking-[-0.065em]"
                  >
                    Christopher
                    <br />
                    Gil Icaza<span className="text-crimson">.</span>
                  </h1>
                  <p className="mt-5 flex items-center gap-2.5 text-[13px] font-semibold tracking-[0.13em] text-muted uppercase">
                    <span aria-hidden="true" className="h-2 w-2 shrink-0 rotate-45 bg-crimson" />
                    {site.role}
                  </p>
                  <p className="mt-5 max-w-[62ch] text-base leading-[1.8] text-muted">{site.intro}</p>
                  <div className="mt-7 flex flex-wrap items-center gap-[25px] max-[380px]:gap-4">
                    <a
                      href="#projects"
                      className="inline-flex min-h-[46px] items-center justify-center gap-[30px] rounded-[3px] bg-wine px-[19px] py-3 text-[13px] font-semibold text-on-wine hover:bg-accent-hover"
                    >
                      View projects <span aria-hidden="true">↘</span>
                    </a>
                    <a href={`mailto:${site.email}`} className="py-3 text-[13px] font-semibold hover:text-accent">
                      Email me <span className="ml-3" aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>

                {/* Desktop only: current-work panel balancing the hero */}
                <aside
                  aria-label="Current work at Cerio"
                  className="hidden rounded-[5px] border-t-[3px] border-wine bg-charcoal px-6 pt-4 pb-4 min-[761px]:block"
                >
                  <p className="flex items-center gap-2.5 text-[13px] font-semibold tracking-[0.13em] text-accent uppercase">
                    <span aria-hidden="true" className="h-[7px] w-[7px] shrink-0 rounded-full bg-accent" />
                    {currentWork.eyebrow}
                  </p>
                  <h2 className="mt-2.5 mb-2 text-[21px] font-semibold leading-[1.3] tracking-[-0.04em]">
                    {currentWork.title}
                  </h2>
                  <p className="pb-3 text-[14px] text-muted">{currentWork.dates}</p>
                  <p className="text-[14px] leading-[1.7] text-muted">{currentWork.detail}</p>
                  <Link
                    href="#experience"
                    className="mt-4 flex items-center justify-between border-t border-line pt-3 text-[13px] text-gold hover:text-white min-[761px]:text-[14px]"
                  >
                    {currentWork.link} <span aria-hidden="true">↗</span>
                  </Link>
                </aside>
              </section>

              {/* ---------- Highlights (desktop) ---------- */}
              <div
                aria-label="Career highlights"
                className="hidden border-y border-line min-[761px]:grid min-[761px]:grid-cols-3"
              >
                {highlights.map((item, i) => (
                  <div
                    key={item.strong}
                    className={`flex flex-col gap-1 py-6 ${i > 0 ? "border-l border-line px-[22px]" : ""}`}
                  >
                    <strong className="font-title text-[17px] font-medium tracking-[-0.035em]">
                      {item.strong}
                    </strong>
                    <span className="text-[14px] text-muted">{item.note}</span>
                  </div>
                ))}
              </div>

              {/* ---------- Projects ---------- */}
              <section id="projects" aria-labelledby="projects-title" className="scroll-mt-4 pt-6">
                <SectionTitle id="projects-title" className="mb-[23px] min-[761px]:mb-7">
                  Projects
                </SectionTitle>

                <div className="grid grid-cols-1 gap-6 min-[761px]:grid-cols-2 min-[761px]:gap-[26px]">
                  <ProjectCard project={featuredProjects[0]} visual={<AiVisual />} />
                  <ProjectCard project={featuredProjects[1]} visual={<KvVisual />} />
                  <WideProjectCard
                    project={featuredProjects[2]}
                    src={moreWorkThumbs["gil-nas"].src}
                    alt={moreWorkThumbs["gil-nas"].alt}
                    className="min-[761px]:col-span-2"
                  />
                </div>

                <h3 className="mt-[34px] mb-[15px] text-[17px] tracking-[-0.02em]">Other projects</h3>
                <div className="grid grid-cols-1 border-y border-line min-[981px]:grid-cols-2">
                  {moreWork.map((project, i) => {
                    const thumb = moreWorkThumbs[project.slug];
                    // Two columns on desktop: odd indices sit in the right
                    // column and get the vertical divider. One column below.
                    const rightColumn = i % 2 === 1 ? "min-[981px]:border-l min-[981px]:border-line" : "";
                    return (
                      <Link
                        key={project.slug}
                        href={`/projects/${project.slug}`}
                        className={`group grid grid-cols-[64px_1fr_12px] items-center gap-3 py-5 max-[760px]:px-[14px] min-[761px]:grid-cols-[78px_1fr_16px] min-[761px]:gap-[18px] min-[761px]:px-0 min-[981px]:grid-cols-[82px_1fr_16px] min-[981px]:gap-4 min-[981px]:px-[22px] min-[981px]:py-7 ${
                          i > 0 ? "border-t border-line" : ""
                        } ${rightColumn}`}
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
                          <h4 className="text-[18px] tracking-[-0.04em] group-hover:text-accent">
                            {project.title}
                          </h4>
                          <p className="mt-1.5 text-[13px] leading-[1.55] text-muted">{project.description}</p>
                        </div>
                        <span aria-hidden="true" className="text-lg text-accent">↗</span>
                      </Link>
                    );
                  })}
                </div>
              </section>

              {/* ---------- Experience ---------- */}
              <section
                id="experience"
                aria-labelledby="experience-title"
                className="scroll-mt-4 pt-[42px] min-[761px]:pt-16"
              >
                <SectionTitle id="experience-title" className="mb-7">
                  Experience
                </SectionTitle>
                <div className="grid grid-cols-1 gap-2">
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
                          {"terms" in entry && entry.terms && (
                            <div className="mt-4">
                              <p className="mb-1 text-[11px] tracking-[0.08em] text-muted uppercase">
                                Teaching assignments
                              </p>
                              <ul className="grid grid-cols-1 min-[761px]:grid-cols-2 min-[761px]:gap-x-10">
                                {entry.terms.map((term) => (
                                  <li
                                    key={`${term.course}-${term.dates}`}
                                    className="flex items-baseline justify-between gap-4 border-t border-line py-2 text-[14px]"
                                  >
                                    <span className="min-w-0">
                                      <span className="font-medium">{term.course}</span>{" "}
                                      <span>{term.name}</span>
                                    </span>
                                    <span className="whitespace-nowrap text-muted">{term.dates}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                          {"note" in entry && entry.note && (
                            <p className="mt-3.5 text-sm text-accent">{entry.note}</p>
                          )}
                          {"awardImage" in entry && entry.awardImage && (
                            <div className="mt-4 w-[220px] max-w-full">
                              <ZoomImage
                                src={entry.awardImage.src}
                                alt={entry.awardImage.alt}
                                width={entry.awardImage.width}
                                height={entry.awardImage.height}
                                barLabel="2025 Teaching Assistant Award"
                                ariaLabel="Zoom in: teaching award certificate"
                              />
                            </div>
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
                className="scroll-mt-4 pt-[42px] min-[761px]:pt-16"
              >
                <SectionTitle id="education-title" className="mb-7">
                  Education
                </SectionTitle>
                <article className="border-t border-line py-6">
                  <div className="mb-2 flex flex-col items-start gap-[7px] min-[381px]:flex-row min-[381px]:items-baseline min-[381px]:justify-between min-[381px]:gap-5">
                    <h3 className="text-[22px] tracking-[-0.045em] min-[761px]:text-[23px]">
                      {education.school}
                    </h3>
                    <span className="text-[10px] whitespace-nowrap text-muted min-[381px]:text-[13px]">
                      {education.dates}
                    </span>
                  </div>
                  <p className="mb-[18px] text-sm font-medium leading-[1.6]">{education.degree}</p>
                  <p className="text-sm text-accent">{education.recognition}</p>
                </article>
              </section>

              {/* ---------- Contact ---------- */}
              <section
                id="contact"
                aria-labelledby="contact-title"
                className="flex flex-col items-start gap-[25px] border-t border-line pt-[30px] pb-[30px] min-[761px]:flex-row min-[761px]:items-center min-[761px]:justify-between min-[761px]:gap-[30px] min-[761px]:pt-10 min-[761px]:pb-12"
              >
                <div>
                  <SectionTitle id="contact-title">Contact</SectionTitle>
                  <p className="mt-3 text-base text-muted">
                    Running vLLM on similar hardware? I&apos;d love to compare benchmarks.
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
                      LinkedIn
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