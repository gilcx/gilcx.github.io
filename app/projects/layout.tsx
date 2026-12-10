import { ProjectRail } from "@/components/shared/ProjectRail";
import { SiteFooter } from "@/components/shared/SiteFooter";
import { SkipLink } from "@/components/shared/SkipLink";
import { site } from "@/lib/data";
import { WRAP } from "@/lib/ui";

export default function ProjectsLayout({ children }: LayoutProps<"/projects">) {
  return (
    <>
      <SkipLink />
      <div className="grid grid-cols-1 min-[981px]:grid-cols-[280px_minmax(0,1fr)]">
        <ProjectRail />
        <div className="min-w-0">
          <main id="main" className={`${WRAP} min-w-0`}>
            {children}
          </main>
          <div className={WRAP}>
            <SiteFooter
              center={
                <a href={`mailto:${site.email}`} className="hover:text-accent">
                  Get in touch ↗
                </a>
              }
            />
          </div>
        </div>
      </div>
    </>
  );
}