import Image from "next/image";
import Link from "next/link";
import type { FeaturedProject } from "@/lib/data";
import { KvThumb } from "./KvThumb";

/** Visual for the kari-ai card: the build photo carries the card on its own. */
function AiVisual() {
  return (
    <div className="grid grid-cols-2 gap-1 bg-surface-deep p-4 max-[760px]:p-3">
      <Image
        src="/assets/ai-server-finished-front.webp"
        alt="The kari-ai open frame with RTX 3060 GPUs held by yellow 3D-printed supports"
        width={745}
        height={1024}
        className="h-[245px] w-full rounded-l object-cover object-[50%_58%] max-[760px]:h-[230px]"
      />
      <Image
        src="/assets/ai-server-finished-above.webp"
        alt="Overhead view showing the GPU spacing, power cables, and motherboard"
        width={762}
        height={1024}
        className="h-[245px] w-full rounded-r object-cover object-bottom max-[760px]:h-[230px]"
      />
    </div>
  );
}

/** Visual for the KVWatch card: the dashboard snapshot carries the card. */
function KvVisual() {
  return (
    <div className="bg-surface-raised p-4 max-[420px]:p-3">
      <KvThumb />
    </div>
  );
}

type ProjectCardProps = {
  project: FeaturedProject;
  visual: React.ReactNode;
  className?: string;
};

/**
 * One keyboard stop per card: the whole card is a single link. The explicit
 * aria-label keeps the dashboard artwork, context line and call-to-action
 * arrow out of the accessible name; the visual stays clickable because it
 * lives inside the same link. On phones the title sits above the visual so a
 * named project reaches the first screen before any artwork.
 */
export function ProjectCard({ project, visual, className = "" }: ProjectCardProps) {
  return (
    <article
      className={`flex flex-col overflow-hidden rounded-[5px] border border-line bg-surface ${className}`}
    >
      <Link
        href={`/projects/${project.slug}`}
        aria-label={`${project.title} — ${project.cta}`}
        className="group flex flex-1 flex-col focus-visible:-outline-offset-4"
      >
        <div className="order-1 max-[760px]:order-2">{visual}</div>
        <div className="order-2 max-[760px]:order-1 px-[27px] pt-6 max-[760px]:px-[23px]">
          {project.context && (
            <span className="text-xs tracking-[0.06em] text-muted uppercase">{project.context}</span>
          )}
          <h3 className="mt-2.5 mb-3 text-[29px] tracking-[-0.045em] group-hover:text-accent">
            {project.title}
          </h3>
        </div>
        <div className="order-3 flex flex-1 flex-col px-[27px] pb-6 max-[760px]:px-[23px] max-[760px]:pt-5">
          <p className="mb-6 max-w-[470px] text-base leading-[1.75] text-muted max-[760px]:max-w-none">
            {project.description}
          </p>
          <span className="mt-auto flex items-center justify-between border-t border-line pt-4 text-sm font-semibold group-hover:text-accent max-[760px]:text-[13px]">
            {project.cta} <span aria-hidden="true">→</span>
          </span>
        </div>
      </Link>
    </article>
  );
}

type WideProjectCardProps = {
  project: FeaturedProject;
  src: string;
  alt: string;
  className?: string;
};

/**
 * Wide, shallower featured card: the photo sits beside the text and stacks
 * below the title on phones. The image area is a fill container, so the row
 * height follows the text column (~260-300px on desktop) instead of the
 * portrait photo's aspect ratio. Same single-link pattern as ProjectCard.
 */
export function WideProjectCard({ project, src, alt, className = "" }: WideProjectCardProps) {
  return (
    <article className={`overflow-hidden rounded-[5px] border border-line bg-surface ${className}`}>
      <Link
        href={`/projects/${project.slug}`}
        aria-label={`${project.title} — ${project.cta}`}
        className="group grid h-full grid-cols-1 min-[761px]:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] min-[761px]:grid-rows-[auto_1fr] focus-visible:-outline-offset-4"
      >
        <div className="px-[27px] pt-7 max-[760px]:px-[23px] min-[761px]:col-start-2 min-[761px]:row-start-1">
          {project.context && (
            <span className="text-xs tracking-[0.06em] text-muted uppercase">{project.context}</span>
          )}
          <h3 className="mt-2.5 mb-3 text-[26px] tracking-[-0.045em] group-hover:text-accent">
            {project.title}
          </h3>
        </div>
        <div className="relative h-[230px] min-[761px]:col-start-1 min-[761px]:row-start-1 min-[761px]:row-span-2 min-[761px]:h-auto">
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(min-width: 761px) 40vw, 100vw"
            className="object-cover object-[18%_50%]"
          />
        </div>
        <div className="px-[27px] pb-7 max-[760px]:px-[23px] min-[761px]:col-start-2 min-[761px]:row-start-2">
          <p className="max-w-[52ch] text-base leading-[1.75] text-muted">{project.description}</p>
          <span className="mt-5 flex items-center gap-2 text-sm font-semibold text-gold group-hover:text-accent">
            {project.cta} <span aria-hidden="true">→</span>
          </span>
        </div>
      </Link>
    </article>
  );
}

export { AiVisual, KvVisual };