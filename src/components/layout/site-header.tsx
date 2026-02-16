import type { NavItem } from "@/config/site.config";

import { LinkButton } from "@/components/ui/button";

type SiteHeaderProps = {
  brandName: string;
  brandTagline: string;
  homeHref: string;
  navItems: NavItem[];
  ctaHref: string;
  ctaText: string;
  ctaAriaLabel: string;
};

export function SiteHeader({
  brandName,
  brandTagline,
  homeHref,
  navItems,
  ctaHref,
  ctaText,
  ctaAriaLabel,
}: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <div className="section-container py-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <a href={homeHref} className="space-y-1">
            <div className="text-sm uppercase tracking-[0.2em] text-[var(--nexus-accent)]">
              {brandName}
            </div>
            <div className="text-xs text-slate-300">{brandTagline}</div>
          </a>

          <nav className="flex flex-wrap items-center justify-center gap-4 text-sm text-slate-200">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition hover:text-[var(--nexus-accent)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <LinkButton
            href={ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={ctaAriaLabel}
            size="md"
          >
            {ctaText}
          </LinkButton>
        </div>
      </div>
    </header>
  );
}
