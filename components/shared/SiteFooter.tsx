import { site } from "@/lib/data";

type SiteFooterProps = {
  /** Extra link shown in the middle slot (project pages use a mailto). */
  center?: React.ReactNode;
  className?: string;
};

export function SiteFooter({ center, className = "" }: SiteFooterProps) {
  return (
    <footer
      className={`flex items-center justify-between gap-5 border-t border-line py-6 text-xs text-muted max-sm:flex-wrap max-sm:gap-3.5 max-sm:text-[10px] ${className}`}
    >
      <span>© 2026 {site.name}</span>
      {center ?? <span className="max-sm:hidden">{site.footerNote}</span>}
      <a href="#main" className="hover:text-accent">
        Back to top ↑
      </a>
    </footer>
  );
}