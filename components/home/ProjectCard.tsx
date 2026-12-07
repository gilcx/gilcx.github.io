import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/data";
import { KvThumb } from "./KvThumb";

/** Visual for the kari-ai card: copy + framed server photo. */
function AiVisual() {
  return (
    <div className="flex h-[265px] items-center gap-2.5 bg-surface-deep px-6 max-[1050px]:px-5 max-[760px]:h-[270px] max-[760px]:px-4 max-[380px]:gap-0 max-[380px]:px-[15px]">
      <div className="flex w-[52%] shrink-0 flex-col justify-between self-stretch py-[25px]">
        <span className="text-xs tracking-[0.08em] text-crimson uppercase">Home lab / 2026</span>
        <span className="font-title text-[32px] font-medium tracking-[-0.045em] leading-[1.12] max-[1050px]:text-[27px] max-[760px]:text-[32px] max-[380px]:text-[26px]">
          48GB of
          <br />
          VRAM<span className="text-accent">.</span>
        </span>
        <span className="text-[13px] leading-[1.6] text-[#b3a9d6]">
          kari-ai
          <br />
          Four-GPU LLM inference server
        </span>
      </div>
      <Image
        src="/assets/ai-server-finished-front.webp"
        alt="The kari-ai open frame with RTX 3060 GPUs held by yellow 3D-printed supports"
        width={745}
        height={1024}
        className="h-[222px] w-[45%] rounded-[5px] border-[5px] border-panel-line object-cover object-center shadow-[0_8px_22px_#0003] max-[1050px]:h-[195px] max-[760px]:h-[230px] max-[760px]:max-w-[210px] max-[380px]:h-[215px] max-[380px]:w-[48%]"
      />
    </div>
  );
}

/** Visual for the KVWatch card: topline + dashboard mock-up. */
function KvVisual() {
  return (
    <div className="h-[310px] bg-surface-raised px-5 pt-[19px] max-[760px]:h-[305px] max-[420px]:px-3.5">
      <div className="mb-[18px] flex justify-between text-xs tracking-[0.08em] text-gold uppercase">
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="h-[5px] w-[5px] rounded-full bg-accent" />
          GPU infrastructure
        </span>
        <span>01</span>
      </div>
      <KvThumb />
    </div>
  );
}

type ProjectCardProps = {
  project: Project;
  visual: React.ReactNode;
};

export function ProjectCard({ project, visual }: ProjectCardProps) {
  return (
    <article className="flex flex-col overflow-hidden rounded-[5px] border border-line bg-surface">
      <Link
        href={`/projects/${project.slug}`}
        aria-label={`Explore ${project.title}`}
        className="block border-b border-line focus-visible:-outline-offset-[5px]"
      >
        {visual}
      </Link>
      <div className="flex flex-1 flex-col px-[27px] py-6 max-[760px]:px-[23px]">
        <div className="flex justify-between gap-2 text-xs tracking-[0.06em] text-muted uppercase">
          <span>{project.category}</span>
          <span>{project.context}</span>
        </div>
        <h3 className="mt-[13px] mb-3 text-[29px] tracking-[-0.045em]">
          <Link href={`/projects/${project.slug}`} className="flex items-center justify-between hover:text-accent">
            {project.title} <span className="text-[21px] font-normal text-accent" aria-hidden="true">↗</span>
          </Link>
        </h3>
        <p className="mb-[19px] max-w-[470px] text-base leading-[1.75] text-muted max-[760px]:max-w-none">
          {project.description}
        </p>
        <ul aria-label={`${project.title} technologies`} className="mt-auto flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-[3px] bg-[#221d44] px-[9px] py-1 text-xs font-medium leading-[1.5] text-[#b3a9d6]"
            >
              {tag}
            </li>
          ))}
        </ul>
        <Link
          href={`/projects/${project.slug}`}
          className="mt-[22px] flex items-center justify-between border-t border-line pt-4 text-sm font-semibold hover:text-accent max-[760px]:text-[13px]"
        >
          {project.cta} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}

export { AiVisual, KvVisual };