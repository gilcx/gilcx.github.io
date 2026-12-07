import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumb, CaseHero, ProjectEnd } from "@/components/case/CaseHero";
import { CaseColumns, CaseSection, Eyebrow, TechnicalNotes } from "@/components/case/sections";

export const metadata: Metadata = {
  title: "QGDC Website",
  description:
    "A React and Tailwind website for Queen's Game Development Club, with Sanity content management and Jest and Cypress testing.",
};

const PIPELINE = [
  {
    no: "01 / Edit",
    title: "Open the Studio",
    body: "An authorized executive creates or updates a project through the CMS.",
    tech: "Sanity Studio + Google OAuth",
  },
  {
    no: "02 / Publish",
    title: "Structure the content",
    body: "Store the title, description, creators, website, and project image.",
    tech: "Custom project schema",
  },
  {
    no: "03 / Fetch",
    title: "Connect the frontend",
    body: "Request published project entries from the CMS at runtime.",
    tech: "React + JavaScript",
  },
  {
    no: "04 / Display",
    title: "Showcase the work",
    body: "Render entries as consistent cards with images and project links.",
    tech: "Reusable layouts + Tailwind",
  },
];

type GalleryShot = {
  src: string;
  alt: string;
  width: number;
  height: number;
  action: string;
  ariaLabel: string;
};

function GalleryGrid({ shots }: { shots: GalleryShot[] }) {
  return (
    <div className="mt-[26px] grid grid-cols-1 gap-6 min-[761px]:grid-cols-2">
      {shots.map((shot) => (
        <figure key={shot.src} className="min-w-0">
          <a
            href={shot.src}
            target="_blank"
            rel="noopener"
            aria-label={shot.ariaLabel}
            className="block overflow-hidden rounded-[3px] border border-line bg-surface-deep hover:border-accent focus-visible:-outline-offset-4"
          >
            <Image
              src={shot.src}
              alt={shot.alt}
              width={shot.width}
              height={shot.height}
              loading="lazy"
              className="aspect-video w-full bg-surface-deep object-cover"
            />
            <span className="flex items-center justify-between gap-4 border-t border-line bg-surface px-4 py-3 text-sm font-medium text-accent">
              {shot.action} <span aria-hidden="true">↗</span>
            </span>
          </a>
        </figure>
      ))}
    </div>
  );
}

export default function GameDesignClubPage() {
  return (
    <>
      <Breadcrumb />
      <CaseHero
        eyebrow="Web development / Headless CMS / QA"
        title={
          <>
            QGDC
            <br />
            Website
          </>
        }
        subtitle={
          <>
            A home for the club.
            <br />
            A showcase for its creators.
          </>
        }
        intro="I helped build a React website for Queen's Game Development Club, connected student projects to Sanity Studio, and tested the experience so executives could publish without editing code."
        actions={
          <>
            <a
              href="https://www.qgdc.ca/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-[30px] rounded-[3px] bg-wine px-[19px] py-3 text-sm font-semibold text-on-wine hover:bg-accent-hover"
            >
              Visit qgdc.ca <span aria-hidden="true">↗</span>
            </a>
            <a href="#publishing" className="py-3 text-sm font-semibold hover:text-accent">
              Explore the CMS <span className="ml-3" aria-hidden="true">↓</span>
            </a>
          </>
        }
        meta={{
          pairs: [
            { label: "My role", value: "Full-stack developer & QA" },
            { label: "My involvement", value: "January–April 2025" },
            { label: "Built for", value: "Queen's Game Development Club" },
            { label: "Focus", value: "Frontend, content modeling & testing" },
          ],
          tags: ["React", "JavaScript", "Tailwind CSS", "Sanity", "Google OAuth", "Jest", "Cypress"],
          sourceNote: "This case study covers my 2025 contribution. Later club teams continue to evolve the live website.",
        }}
      />

      {/* Landing page showcase */}
      <section aria-labelledby="preview-title" className="grid grid-cols-1 overflow-hidden rounded-[5px] border border-line bg-charcoal min-[761px]:grid-cols-[1.65fr_1fr]">
        <figure className="min-w-0 bg-surface-deep p-6 max-[760px]:p-[17px]">
          <a
            href="/assets/qgdc-landing-page.png"
            target="_blank"
            rel="noopener"
            aria-label="Open the full QGDC landing page screenshot in a new tab"
            className="block overflow-hidden rounded-[3px] border border-line bg-surface-deep hover:border-accent focus-visible:-outline-offset-4"
          >
            <Image
              src="/assets/qgdc-landing-page.png"
              alt="Queen's Game Development Club landing page with bold typography, controller artwork, and main navigation"
              width={2003}
              height={1243}
              className="h-auto w-full"
            />
            <span className="flex items-center justify-between gap-4 border-t border-line bg-surface px-4 py-3 text-sm font-medium text-accent">
              Explore the landing page <span aria-hidden="true">↗</span>
            </span>
          </a>
          <figcaption className="mt-3 text-sm leading-[1.65] text-muted">
            The club&apos;s game-inspired visual identity, translated into a responsive website.
          </figcaption>
        </figure>
        <div className="flex flex-col justify-center p-8 max-[1050px]:p-6 max-[760px]:p-[26px]">
          <Eyebrow className="text-sm text-accent">Built for a creative community</Eyebrow>
          <h2 id="preview-title" className="my-[18px] text-[30px] leading-[1.2] tracking-[-0.04em]">
            Find the club.
            <br />
            Discover the games.
          </h2>
          <p className="text-base leading-[1.75]">
            The public site brings the club&apos;s story, events, team, and student work together through clear
            navigation and reusable layouts.
          </p>
          <ul className="grid list-disc gap-2.5 pt-5 pl-4 text-[15px] leading-[1.7] marker:text-accent">
            <li>Home, About, Game Jam, and Community Projects</li>
            <li>Project cards with creators and direct links</li>
            <li>Collapsible team groups for easier browsing</li>
          </ul>
        </div>
      </section>

      <CaseSection eyebrow="01 / The short version" title="Built for visitors and editors." titleId="overview-title">
        <CaseColumns
          columns={[
            {
              title: "The goal",
              body: "Give visitors a clear way to discover the club and its student games, while making project updates manageable for executives without requiring code changes.",
            },
            {
              title: "My contribution",
              body: "I helped implement React and Tailwind pages, connected Community Projects to a custom Sanity schema, and contributed component and end-to-end tests.",
            },
            {
              title: "The result",
              body: "A content-driven project showcase with a dedicated editing interface. Published entries become consistent, responsive cards on the public site.",
            },
          ]}
        />
      </CaseSection>

      <CaseSection id="publishing" eyebrow="02 / Content architecture" title="From an editor's form to a project card." titleId="publishing-title">
        <ol className="grid grid-cols-1 gap-y-[25px] min-[761px]:grid-cols-4 min-[761px]:gap-y-7">
          {PIPELINE.map((step, i) => (
            <li
              key={step.no}
              className={
                i === 3
                  ? "border-t border-line pt-[23px] max-[380px]:pt-[19px] min-[761px]:ml-[19px] min-[761px]:border-l min-[761px]:border-line min-[761px]:pl-[19px] min-[761px]:border-t-0 min-[761px]:pt-0"
                  : i === 0
                    ? ""
                    : "ml-[19px] border-l border-line pl-[19px] border-t border-line pt-[23px] max-[380px]:ml-0 max-[380px]:border-l-0 max-[380px]:pl-0 max-[380px]:pt-[19px] min-[761px]:border-t-0 min-[761px]:pt-0"
              }
            >
              <span className="block text-xs font-semibold tracking-[0.13em] text-gold uppercase">{step.no}</span>
              <h3 className="mt-3 mb-2 text-[19px] tracking-[-0.035em]">{step.title}</h3>
              <p className="text-[15px] leading-[1.7] text-muted">{step.body}</p>
              <p className="mt-2.5 text-[13px] font-medium text-[#b3a9d6]">{step.tech}</p>
            </li>
          ))}
        </ol>
        <GalleryGrid
          shots={[
            {
              src: "/assets/qgdc-sanity-studio.png",
              alt: "Sanity Studio form with Arrow Dynamix project title, description, creators, website, and image fields",
              width: 2269,
              height: 1280,
              action: "The editing experience",
              ariaLabel: "Open the Sanity Studio project editor screenshot in a new tab",
            },
            {
              src: "/assets/qgdc-community-projects.png",
              alt: "QGDC Community Projects page displaying student game entries",
              width: 2167,
              height: 1286,
              action: "The public showcase",
              ariaLabel: "Open the Community Projects page screenshot in a new tab",
            },
          ]}
        />
        <TechnicalNotes summary="Content modeling & editor access">
          <p>
            The custom project schema captures each entry&apos;s title, description, creators, website, and image.
            Keeping these fields in Sanity separates editorial updates from the React source and gives the frontend a
            consistent content structure.
          </p>
          <p>
            Google OAuth provides access to the Studio for authorized club executives. Editors maintain project
            information in the CMS, and the frontend fetches the published entries for the Community Projects page.
          </p>
        </TechnicalNotes>
      </CaseSection>

      <CaseSection eyebrow="03 / Experience & quality" title="Usable pages. Tested journeys." titleId="quality-title">
        <CaseColumns
          columns={[
            {
              title: "Reusable frontend",
              body: "I helped implement public-facing layouts and interactive sections in React and Tailwind, matching the club's bold visual direction across responsive pages.",
            },
            {
              title: "Organized team directory",
              body: "Collapsible groups organize portraits, names, and roles by team. Visitors can explore the directory without scrolling through every profile at once.",
            },
            {
              title: "Component to end-to-end",
              body: "I contributed Jest and Cypress tests covering components, navigation, CMS-driven content, and important user flows across the site.",
            },
          ]}
        />
        <TechnicalNotes summary="See the About page & team directory">
          <p>
            The About page combines the club mission with a rotating wireframe logo, while expandable team sections
            organize the directory. These screenshots document the contributed site design.
          </p>
          <GalleryGrid
            shots={[
              {
                src: "/assets/qgdc-about-page.png",
                alt: "QGDC About page with club mission text over a wireframe logo",
                width: 2337,
                height: 1037,
                action: "About the club",
                ariaLabel: "Open the QGDC About page screenshot in a new tab",
              },
              {
                src: "/assets/qgdc-team-sections.png",
                alt: "QGDC directory with co-chairs and an expanded Website team section",
                width: 2311,
                height: 1343,
                action: "Meet the teams",
                ariaLabel: "Open the QGDC team directory screenshot in a new tab",
              },
            ]}
          />
        </TechnicalNotes>
      </CaseSection>

      <ProjectEnd next={{ href: "/projects/kvwatch", label: "Explore next / AI infrastructure", title: "KVWatch" }} />
    </>
  );
}