import type { Metadata } from "next";
import { ZoomImage } from "@/components/shared/ZoomImage";
import { Breadcrumb, CaseHero, ProjectEnd } from "@/components/case/CaseHero";
import { CaseColumns, CaseSection, Eyebrow, TechnicalNotes } from "@/components/case/sections";

export const metadata: Metadata = {
  title: "Arrow Dynamix",
  description:
    "Arrow Dynamix: a Unity and C# puzzle platformer built by a four-person team. Explore Christopher Gil Icaza's gameplay engineering, object interactions, and showcase work.",
};

const ITCH = "https://chocokari.itch.io/arrow-dynamix";

const CONTROLS: { key: React.ReactNode; action: string }[] = [
  { key: <kbd className="inline-block rounded-[3px] border border-panel-line bg-surface px-[9px] py-[3px] text-sm text-ink">WASD</kbd>, action: "Move" },
  { key: <kbd className="inline-block rounded-[3px] border border-panel-line bg-surface px-[9px] py-[3px] text-sm text-ink">Space</kbd>, action: "Jump" },
  { key: <>Hold left click</>, action: "Draw and aim the bow" },
  { key: <>Release left click</>, action: "Shoot an arrow" },
  {
    key: (
      <>
        <kbd className="inline-block rounded-[3px] border border-panel-line bg-surface px-[9px] py-[3px] text-sm text-ink">P</kbd>
        {" / "}
        <kbd className="inline-block rounded-[3px] border border-panel-line bg-surface px-[9px] py-[3px] text-sm text-ink">Esc</kbd>
      </>
    ),
    action: "Pause",
  },
  { key: <kbd className="inline-block rounded-[3px] border border-panel-line bg-surface px-[9px] py-[3px] text-sm text-ink">R</kbd>, action: "Retry" },
  { key: <kbd className="inline-block rounded-[3px] border border-panel-line bg-surface px-[9px] py-[3px] text-sm text-ink">M</kbd>, action: "Mute music" },
];

export default function ArrowDynamixPage() {
  return (
    <>
      <Breadcrumb />
      <CaseHero
        eyebrow="Game development / Unity & C#"
        title={
          <>
            Arrow
            <br />
            Dynamix
          </>
        }
        subtitle="One bow. A dungeon full of possibilities."
        intro="A 2D puzzle platformer where arrows are tools for changing the environment. I worked on gameplay and object interactions in a four-person team, then helped bring the game to players."
        actions={
          <>
            <a
              href={ITCH}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-[30px] rounded-[3px] bg-wine px-[19px] py-3 text-sm font-semibold text-on-wine hover:bg-accent-hover"
            >
              Play on itch.io <span aria-hidden="true">↗</span>
            </a>
            <a href="#demo" className="py-3 text-sm font-semibold hover:text-accent">
              Watch a level <span className="ml-3" aria-hidden="true">↓</span>
            </a>
          </>
        }
        meta={{
          pairs: [
            {
              label: "My contribution",
              value: (
                <>
                  Gameplay engineering,
                  <br />
                  marketing &amp; presentation
                </>
              ),
            },
            { label: "Team / Year", value: "4 developers · 2024" },
            { label: "Platforms", value: "HTML5 & Windows" },
            { label: "Game structure", value: "11 levels · Puzzle platformer" },
          ],
          tags: ["Unity", "C#", "2D physics", "Gameplay systems", "Object interactions"],
          sourceNote: (
            <>
              <strong>Source code is private.</strong> Public browser and Windows builds are available on itch.io.
            </>
          ),
        }}
      />

      {/* Gameplay demo */}
      <section id="demo" aria-labelledby="demo-title" className="scroll-mt-6">
        <div className="mb-4 flex flex-col items-start gap-4 min-[761px]:flex-row min-[761px]:items-end min-[761px]:justify-between min-[761px]:gap-10">
          <div>
            <Eyebrow className="mb-4 text-lg text-accent">See it in action</Eyebrow>
            <h2 id="demo-title" className="text-[32px] tracking-[-0.05em]">
              One level, start to finish.
            </h2>
          </div>
          <p className="text-[17px] text-muted max-[760px]:text-left min-[761px]:text-right">
            Recorded gameplay · Audio included
          </p>
        </div>
        <figure>
          <video
            controls
            playsInline
            preload="none"
            poster="/assets/arrow-gameplay-4.png"
            aria-label="Arrow Dynamix complete level gameplay demo"
            aria-describedby="demo-caption"
            className="aspect-video w-full bg-surface-deep"
          >
            <source src="/assets/arrow-level-demo.mp4" type="video/mp4" />
            Your browser does not support embedded video.{" "}
            <a href="/assets/arrow-level-demo.mp4" className="text-accent underline underline-offset-3">
              Download the gameplay demo.
            </a>
          </video>
          <figcaption id="demo-caption" className="mt-3 text-[15px] text-muted">
            Movement, precision shots, switches, and hazards come together in a full level clear. Press play to watch.
          </figcaption>
        </figure>
      </section>

      <CaseSection id="overview" eyebrow="01 / The short version" title="A bow that does more than shoot." titleId="overview-title">
        <CaseColumns
          columns={[
            {
              title: "The idea",
              body: "The player wakes in a dungeon with a bow and arrow. Shooting objects changes the room, turning aim, movement, and experimentation into the way to discover a path forward.",
            },
            {
              title: "My contribution",
              body: "I developed custom C# scripts for movement and physics behavior, helped build arrow-driven object interactions, and coordinated the poster, showcase presentation, and itch.io page.",
            },
            {
              title: "The release",
              body: "Our team released 11 levels for browser and Windows play and presented the game at the Queen's Creative Computing Showcase. The itch.io page attracted more than 600 visits.",
            },
          ]}
        />
      </CaseSection>

      <CaseSection id="mechanics" eyebrow="02 / Gameplay systems" title="Movement meets experimentation." titleId="mechanics-title">
        <CaseColumns
          columns={[
            {
              title: "Responsive platforming",
              body: "Player movement and physics scripts support jumping between platforms, avoiding hazards, and positioning for the next shot.",
            },
            {
              title: "Arrows as interactions",
              body: "Targets, magnets, barriers, and other objects respond to arrows, giving players a way to manipulate the environment and solve puzzles.",
            },
            {
              title: "Mechanics in combination",
              body: "Rooms combine movement, timing, and precise aim. New interactions build on earlier ones as players progress through the dungeon.",
            },
          ]}
        />
        <div className="mt-[26px] grid grid-cols-1 gap-6 min-[761px]:grid-cols-2">
          {[
            {
              src: "/assets/arrow-gameplay-1.png",
              alt: "The Arrow Dynamix archer navigating moving platforms, spikes, and a magnet",
              width: 1270,
              height: 685,
              action: "Magnets, movement & hazards",
              ariaLabel: "Zoom in: magnet and moving platforms screenshot",
            },
            {
              src: "/assets/arrow-gameplay-5.png",
              alt: "The archer below three colored blocks and a locked dungeon door",
              width: 1277,
              height: 720,
              action: "Reading the room",
              ariaLabel: "Zoom in: colored mechanism screenshot",
            },
          ].map((shot) => (
            <figure key={shot.src} className="min-w-0">
              <ZoomImage
                src={shot.src}
                alt={shot.alt}
                width={shot.width}
                height={shot.height}
                imgClassName="aspect-video w-full bg-surface-deep object-cover"
                ariaLabel={shot.ariaLabel}
              />
            </figure>
          ))}
        </div>
        <TechnicalNotes summary="Game controls">
          <dl className="grid gap-3">
            {CONTROLS.map((control) => (
              <div key={control.action} className="flex items-start gap-3.5">
                <dt className="min-w-[140px] text-sm text-ink min-[761px]:min-w-[168px]">{control.key}</dt>
                <dd className="text-[15px] leading-[1.7] text-muted">{control.action}</dd>
              </div>
            ))}
          </dl>
        </TechnicalNotes>
      </CaseSection>

      {/* Showcase recognition */}
      <section id="showcase" aria-labelledby="showcase-title" className="scroll-mt-6 border-b border-line py-8 min-[761px]:py-[42px]">
        <div className="grid grid-cols-1 items-start gap-[26px] min-[761px]:grid-cols-[1.2fr_1fr] min-[761px]:gap-[30px]">
          <div className="min-w-0">
            <Eyebrow className="mb-4 text-lg text-accent">03 / From build to players</Eyebrow>
            <h2 id="showcase-title" className="text-[35px] leading-[1.2] tracking-[-0.05em]">
              Out of the editor.
              <br />
              Into the showcase.
            </h2>
            <p className="mt-[15px] mb-6 max-w-[520px] text-[17px] leading-[1.8] text-muted">
              We presented Arrow Dynamix at the 2024 Queen&apos;s Creative Computing Showcase, where visitors could
              play the game, ask questions, and try to escape the dungeon.
            </p>
            <p className="mt-[-10px] mb-[19px] text-[17px] leading-[1.75] text-muted">
              Alongside development, I coordinated the game&apos;s marketing and presentation, including the printed
              poster and itch.io page.
            </p>
            <a
              href="https://www.cs.queensu.ca/news/2024/04/15/2024-creative-computing-showcase-2/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center py-3 text-sm font-semibold text-accent hover:text-crimson"
            >
              View the Queen&apos;s showcase coverage <span className="ml-3" aria-hidden="true">↗</span>
            </a>
          </div>
          <figure className="min-w-0">
            <ZoomImage
              src="/assets/arrow-showcase-official-3.jpg"
              alt="A visitor playing Arrow Dynamix on a laptop beneath the team's showcase poster"
              width={768}
              height={960}
              imgClassName="h-auto w-full object-cover"
              buttonClassName="block w-full cursor-zoom-in overflow-hidden rounded-[3px] border border-line hover:border-accent focus-visible:-outline-offset-4"
              ariaLabel="Zoom in: Arrow Dynamix showcase photo"
            />
            <figcaption className="mt-2.5 text-sm leading-[1.65] text-muted">
              2024 Creative Computing Showcase · Photo courtesy of Queen&apos;s School of Computing.
            </figcaption>
          </figure>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-6 min-[761px]:grid-cols-2">
          <figure>
            <ZoomImage
              src="/assets/arrow-showcase-official-1.jpg"
              alt="Visitors playing Arrow Dynamix at the booth beneath the team's poster"
              width={768}
              height={960}
              imgClassName="h-auto max-h-[380px] w-full rounded-[3px] object-cover min-[761px]:max-h-[420px]"
              ariaLabel="Zoom in: booth photo with visitors playing"
            />
            <figcaption className="mt-2.5 text-sm leading-[1.65] text-muted">
              Visitors at the booth · Photo courtesy of Queen&apos;s School of Computing.
            </figcaption>
          </figure>
          <figure>
            <ZoomImage
              src="/assets/arrow-showcase-official-2.jpg"
              alt="The Arrow Dynamix booth during the showcase with visitors gathered at the demo table"
              width={768}
              height={960}
              imgClassName="h-auto max-h-[380px] w-full rounded-[3px] object-cover min-[761px]:max-h-[420px]"
              ariaLabel="Zoom in: booth photo with queue at the table"
            />
            <figcaption className="mt-2.5 text-sm leading-[1.65] text-muted">
              The demo table during the rush · Photo courtesy of Queen&apos;s School of Computing.
            </figcaption>
          </figure>
          <figure>
            <ZoomImage
              src="/assets/arrow-showcase-personal-2.jpg"
              alt="Booth close-up with demo monitor, laptop build, plush companion, and a handwritten play-at-home sign"
              width={1440}
              height={1800}
              imgClassName="h-auto max-h-[380px] w-full rounded-[3px] object-cover min-[761px]:max-h-[420px]"
              ariaLabel="Zoom in: booth close-up photo"
            />
            <figcaption className="mt-2.5 text-sm leading-[1.65] text-muted">
              The booth up close: demo monitor, build laptop, and the &quot;play at home&quot; sign.
            </figcaption>
          </figure>
          <figure>
            <ZoomImage
              src="/assets/arrow-showcase-personal-5.jpg"
              alt="Team member holding the printed Arrow Dynamix poster with the full team credits"
              width={1285}
              height={1345}
              imgClassName="h-auto max-h-[380px] w-full rounded-[3px] object-cover min-[761px]:max-h-[420px]"
              ariaLabel="Zoom in: printed Arrow Dynamix poster photo"
            />
            <figcaption className="mt-2.5 text-sm leading-[1.65] text-muted">
              The printed poster with the full team credits.
            </figcaption>
          </figure>
        </div>
      </section>

      <CaseSection id="team" eyebrow="04 / The team" title="Built together." titleId="team-title">
        <p className="mt-5 max-w-[880px] text-[18px] leading-[1.8] text-muted">
          Developed with <strong className="font-semibold text-ink">Craig Tylman, Xavier Awadalla, and Sungmoon Choi.</strong>{" "}
          My work spanned gameplay development, marketing, and presentation.
        </p>
        <p className="mt-[15px] max-w-[880px] text-[18px] leading-[1.8] text-muted">
          Music by{" "}
          <a
            href="https://incompetech.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent underline underline-offset-3"
          >
            Kevin MacLeod via Incompetech
          </a>
          .
        </p>
        <a
          href={ITCH}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-[18px] inline-flex items-center py-3 text-sm font-semibold text-accent hover:text-crimson"
        >
          Play in your browser or download for Windows <span className="ml-3" aria-hidden="true">↗</span>
        </a>
      </CaseSection>

      <ProjectEnd next={{ href: "/projects/handfluence", label: "Explore next / Applied ML", title: "Handfluence" }} />
    </>
  );
}