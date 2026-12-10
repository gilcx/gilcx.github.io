import type { Metadata } from "next";
import { ZoomImage } from "@/components/shared/ZoomImage";
import { AwardStrip, Breadcrumb, CaseHero, ProjectEnd } from "@/components/case/CaseHero";

export const metadata: Metadata = {
  title: "Handfluence",
  description:
    "An award-winning ASL recognition prototype. Christopher Gil Icaza’s work on real-time computer vision, custom LSTM training, and language post-processing.",
};

const pipeline = [
  {
    no: "01 / Capture",
    title: "Track the hands",
    body: "Extract hand landmarks from live camera frames.",
    tech: "OpenCV + MediaPipe",
  },
  {
    no: "02 / Sequence",
    title: "Give motion context",
    body: "Collect landmarks in a rolling 90-frame window.",
    tech: "Python + custom JSONL data",
  },
  {
    no: "03 / Predict",
    title: "Recognize the gesture",
    body: "Classify the sequence with a custom-trained model.",
    tech: "TensorFlow + LSTM",
  },
  {
    no: "04 / Refine",
    title: "Make it readable",
    body: "Debounce unstable predictions and suggest word corrections.",
    tech: "NLP post-processing",
  },
] as const;

/**
 * Divider borders for the pipeline grid, mirroring the original CSS:
 *  - ≤380px: single column, every item after the first gets a top border.
 *  - 381–760px: two columns; item 3 drops its left border, items 3–4 get a
 *    top border (item 2 keeps its left border).
 *  - ≥761px: four columns; every item after the first gets a left border.
 */
function pipelineDivider(index: number): string {
  switch (index) {
    case 1:
      return "border-t border-line min-[381px]:border-t-0 min-[381px]:border-l";
    case 2:
      return "border-t border-line min-[761px]:border-t-0 min-[761px]:border-l";
    case 3:
      return "border-t border-line min-[381px]:border-l min-[761px]:border-t-0";
    default:
      return "";
  }
}

export default function HandfluencePage() {
  return (
    <>
      <Breadcrumb>All projects</Breadcrumb>

      {/* ---------- Case hero ---------- */}
      <CaseHero
        eyebrow="Applied machine learning / Accessibility"
        title="Handfluence"
        subtitle={
          <>
            A bridge from signed gestures
            <br />
            to readable text.
          </>
        }
        intro="An award-winning accessibility prototype. I built the real-time ASL recognition pipeline, from collecting gesture data to turning model predictions into English text."
        actions={
          <>
            <a
              href="#demo"
              className="inline-flex min-h-[46px] items-center justify-center gap-[30px] rounded-[3px] bg-wine px-[19px] py-3 text-sm font-semibold text-on-wine hover:bg-accent-hover"
            >
              Watch the demo <span aria-hidden="true">↓</span>
            </a>
            <a href="#how-it-works" className="py-3 text-sm font-semibold hover:text-accent">
              How it works <span className="ml-3" aria-hidden="true">↘</span>
            </a>
          </>
        }
        meta={{
          pairs: [
            {
              label: "My contribution",
              value: (
                <>
                  Computer vision &amp;
                  <br />
                  ML inference pipeline
                </>
              ),
            },
            { label: "My involvement", value: "2025 · Through August" },
            { label: "Focus", value: "Real-time ASL recognition" },
            { label: "Original team", value: "3 · Computing & Robotics" },
          ],
          tags: ["Python", "TensorFlow", "LSTM", "MediaPipe", "OpenCV", "ONNX", "NLP"],
          sourceNote: (
            <>
              <strong>Source code is private.</strong> Development continues at Perceivable Design
              Studios.
            </>
          ),
        }}
      />

      {/* ---------- Award strip ---------- */}
      <AwardStrip
        strong="1st place · Mayor’s Innovation Challenge 2025"
        sub="Dunin–Deshpande Innovation Centre Prize"
        linkHref="#recognition"
        linkText="The story behind the award ↗"
      />

      {/* ---------- Demo ---------- */}
      <section
        id="demo"
        aria-labelledby="demo-title"
        className="mt-7 grid grid-cols-1 overflow-hidden rounded-[5px] bg-charcoal text-ink min-[761px]:grid-cols-[1.65fr_1fr]"
      >
        <figure className="flex flex-col items-center bg-surface-deep p-[17px] min-[761px]:p-[25px]">
          <video
            controls
            playsInline
            preload="none"
            poster="/assets/handfluence-name-prediction.png"
            aria-label="Handfluence live ASL recognition demonstration"
            aria-describedby="demo-caption"
            className="h-[360px] w-full rounded-[2px] bg-surface-deep object-contain min-[761px]:h-[350px]"
          >
            <source src="/assets/handfluence-demo-full.mp4" type="video/mp4" />
            Your browser does not support embedded video.{" "}
            <a href="/assets/handfluence-demo-full.mp4">Download the demonstration.</a>
          </video>
          <figcaption id="demo-caption" className="mt-3 self-start text-sm leading-[1.6] text-muted">
            Recorded prototype demo · Press play to watch gesture recognition in action.
          </figcaption>
        </figure>
        <div className="flex flex-col justify-center p-7 min-[761px]:p-[25px] min-[1051px]:px-8 min-[1051px]:py-10">
          <p className="flex items-center gap-2.5 text-sm font-semibold uppercase tracking-[0.13em] text-accent">
            See it in action
          </p>
          <h2
            id="demo-title"
            className="mt-[13px] mb-[13px] text-[30px] font-semibold leading-[1.15] tracking-[-0.04em] min-[761px]:mt-5 min-[761px]:mb-4 min-[1051px]:text-[35px]"
          >
            A camera.
            <br />
            A gesture.
            <br />
            A prediction.
          </h2>
          <p className="text-base leading-[1.75] text-muted">
            The pipeline tracks hand landmarks over time, classifies the gesture, and stabilizes the
            output into readable text.
          </p>
          <p className="mt-5 border-t border-line pt-[17px] text-[15px] leading-[1.7] text-muted min-[761px]:mt-[26px]">
            The recording shows live landmark tracking and a predicted gesture label, including an
            example of the sign for “name.”
          </p>
        </div>
      </section>

      {/* ---------- 01 / The short version ---------- */}
      <section id="overview" aria-labelledby="overview-title" className="border-b border-line py-8 min-[761px]:py-[42px]">
        <div className="mb-6 flex flex-col gap-2.5 min-[761px]:flex-row min-[761px]:items-baseline min-[761px]:gap-[25px]">
          <p className="shrink-0 text-lg font-semibold uppercase tracking-[0.13em] text-accent">
            01 / The short version
          </p>
          <h2 id="overview-title" className="text-[27px] tracking-[-0.045em] min-[761px]:text-[29px]">
            What I built, and why.
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-[25px] min-[761px]:grid-cols-3 min-[761px]:gap-6 min-[1051px]:gap-8">
          <article>
            <h3 className="mb-2.5 text-lg tracking-[-0.025em]">The problem</h3>
            <p className="text-base leading-[1.8] text-muted">
              Handfluence explored more accessible communication between Deaf, DeafBlind, and hearing
              people. My focus was the vision component: converting signed spelling and gestures into
              text.
            </p>
          </article>
          <article>
            <h3 className="mb-2.5 text-lg tracking-[-0.025em]">My contribution</h3>
            <p className="text-base leading-[1.8] text-muted">
              I collected a custom gesture dataset, trained an LSTM, and built the live OpenCV and
              MediaPipe pipeline. Debouncing and language post-processing made the predictions more
              usable.
            </p>
          </article>
          <article>
            <h3 className="mb-2.5 text-lg tracking-[-0.025em]">The result</h3>
            <p className="text-base leading-[1.8] text-muted">
              A working real-time recognition prototype, with the model exported to ONNX for
              in-browser inference. Our team presented Handfluence at Kingston City Hall and won first
              place.
            </p>
          </article>
        </div>
      </section>

      {/* ---------- 02 / Under the hood ---------- */}
      <section
        id="how-it-works"
        aria-labelledby="pipeline-title"
        className="border-b border-line py-8 min-[761px]:py-[42px]"
      >
        <div className="mb-6 flex flex-col gap-2.5 min-[761px]:flex-row min-[761px]:items-baseline min-[761px]:gap-[25px]">
          <p className="shrink-0 text-lg font-semibold uppercase tracking-[0.13em] text-accent">
            02 / Under the hood
          </p>
          <h2 id="pipeline-title" className="text-[27px] tracking-[-0.045em] min-[761px]:text-[29px]">
            From camera to text.
          </h2>
        </div>
        <ol className="grid grid-cols-1 rounded-[3px] border border-line bg-surface min-[381px]:grid-cols-2 min-[761px]:grid-cols-4">
          {pipeline.map((step, index) => (
            <li
              key={step.no}
              className={`relative px-[17px] py-5 min-[761px]:px-5 min-[761px]:py-[22px] ${pipelineDivider(index)}`}
            >
              <span className="mb-3 block font-title text-sm text-accent">{step.no}</span>
              <h3 className="mb-2 text-[17px]">{step.title}</h3>
              <p className="text-[15px] leading-[1.75] text-muted">{step.body}</p>
              <p className="mt-[13px] text-sm text-accent">{step.tech}</p>
            </li>
          ))}
        </ol>
        <details className="mt-[19px] text-base">
          <summary className="w-fit cursor-pointer py-2.5 font-medium text-accent">
            A little more engineering detail
          </summary>
          <div className="max-w-[850px] pt-[14px] pb-[3px] leading-[1.8] text-muted">
            <p>
              <strong>Temporal context:</strong> The spelling model processes 90 frames of flattened
              x/y hand landmarks, roughly 1.5 seconds at the target 60 FPS capture rate. This lets it
              use movement as well as individual poses. I also experimented with full-word gesture
              recognition.
            </p>
            <p className="mt-3">
              <strong>Usable output:</strong> A debounce layer suppresses unstable guesses during
              transitions. After a completion timeout, dictionary correction suggests likely words
              while letting the user preserve names and uncommon terms.
            </p>
            <p className="mt-3">
              <strong>Scope:</strong> My contribution was the recognition pipeline. English-to-ASL
              avatars and speech-to-tactile signing were part of the broader team concept; this case
              study focuses on the computer vision work.
            </p>
          </div>
        </details>
      </section>

      {/* ---------- 03 / Recognition & handoff ---------- */}
      <section
        id="recognition"
        aria-labelledby="recognition-title"
        className="border-b border-line py-8 min-[761px]:py-[42px]"
      >
        <div className="grid grid-cols-1 items-center gap-[25px] min-[761px]:grid-cols-[1.2fr_1fr] min-[761px]:gap-[50px]">
        <div>
          <p className="mb-4 text-lg font-semibold uppercase tracking-[0.13em] text-accent">
            03 / Recognition &amp; handoff
          </p>
          <h2
            id="recognition-title"
            className="mb-4 text-[30px] leading-[1.2] tracking-[-0.04em]"
          >
            From prototype to
            <br />
            the City Hall pitch.
          </h2>
          <p className="text-base leading-[1.8] text-muted">
            Our team presented Handfluence at the 2025 Mayor’s Innovation Challenge in Kingston,
            earning first place and the Dunin–Deshpande Innovation Centre Prize.
          </p>
          <p className="mt-5 text-[15px] leading-[1.8] text-muted">
            <strong>Built with</strong> Derek Youngman (Computer Science) and Emil Mathew
            (Mechatronics and Robotics Engineering).
          </p>
          <p className="mt-5 text-[15px] leading-[1.8] text-muted">
            I left the team in August 2025 before joining Cerio, and handed over the code. Emil
            continues the work through his startup, Perceivable Design Studios.
          </p>
          <a
            href="https://www.cs.queensu.ca/news/2025/04/01/queens-school-of-computing-students-take-the-2025-mayors-innovation-challenge-by-storm/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2.5 inline-block py-3 text-sm font-semibold text-accent hover:text-accent"
          >
            Read the Queen’s Computing coverage <span className="ml-3" aria-hidden="true">↗</span>
          </a>
        </div>
        <figure>
          <ZoomImage
            src="/assets/handfluence-team-award.png"
            alt="Handfluence team members receiving their award at Kingston City Hall"
            width={800}
            height={572}
            imgClassName="h-auto max-h-[340px] w-full rounded-[3px] object-cover [object-position:center_40%] min-[761px]:max-h-[300px]"
            ariaLabel="Zoom in: Handfluence team receiving the award"
          />
          <figcaption className="mt-2.5 text-sm leading-[1.6] text-muted">
            Receiving the award · Kingston City Hall, 2025
          </figcaption>
        </figure>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-6 min-[761px]:grid-cols-2">
          <figure>
            <ZoomImage
              src="/assets/handfluence-christopher-award.jpg"
              alt="Christopher Gil Icaza holding the Mayor's Innovation Challenge trophy and certificate beside the event welcome sign"
              width={1536}
              height={2048}
              imgClassName="h-auto max-h-[420px] w-full rounded-[3px] object-cover object-[center_35%]"
              ariaLabel="Zoom in: MIC winner trophy and certificate photo"
            />
            <figcaption className="mt-2.5 text-sm leading-[1.6] text-muted">
              The Dunin–Deshpande Innovation Centre Prize, MIC 2025 · Kingston City Hall.
            </figcaption>
          </figure>
          <figure>
            <ZoomImage
              src="/assets/handfluence-award.png"
              alt="Close-up of the acrylic MIC 2025 Mayor's Innovation Challenge winner trophy"
              width={1177}
              height={1920}
              imgClassName="h-auto max-h-[420px] w-full rounded-[3px] object-cover"
              ariaLabel="Zoom in: Mayor's Innovation Challenge winner trophy"
            />
            <figcaption className="mt-2.5 text-sm leading-[1.6] text-muted">
              The 2025 Mayor&apos;s Innovation Challenge winner trophy.
            </figcaption>
          </figure>
          <figure>
            <ZoomImage
              src="/assets/handfluence-pitch.png"
              alt="The team presenting Handfluence to judges in the Kingston council chamber"
              width={1980}
              height={1319}
              imgClassName="h-auto w-full rounded-[3px] object-cover"
              ariaLabel="Zoom in: Handfluence pitch to the judges"
            />
            <figcaption className="mt-2.5 text-sm leading-[1.6] text-muted">
              Pitching to the judges in the council chamber.
            </figcaption>
          </figure>
          <figure>
            <ZoomImage
              src="/assets/handfluence-event-group.png"
              alt="Winning team and organizers gathered on the council chamber stage at Kingston City Hall"
              width={1677}
              height={1193}
              imgClassName="h-auto w-full rounded-[3px] object-cover"
              ariaLabel="Zoom in: council chamber stage photo"
            />
            <figcaption className="mt-2.5 text-sm leading-[1.6] text-muted">
              On the council chamber stage after the final.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ---------- Project navigation ---------- */}
      <ProjectEnd
        next={{
          href: "/projects/kvwatch",
          label: "Explore next / AI infrastructure",
          title: "KVWatch",
        }}
      />
    </>
  );
}