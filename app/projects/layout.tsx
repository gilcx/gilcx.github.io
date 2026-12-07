import { ProjectHeader } from "@/components/case/ProjectHeader";
import { SiteFooter } from "@/components/shared/SiteFooter";
import { SkipLink } from "@/components/shared/SkipLink";
import { site } from "@/lib/data";
import { WRAP } from "@/lib/ui";

export default function ProjectsLayout({ children }: LayoutProps<"/projects">) {
  return (
    <>
      <SkipLink />
      <ProjectHeader />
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
    </>
  );
}