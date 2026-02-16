import type {
  NavItem,
  SectionIds,
  SitePages,
} from "@/config/site.config";

import { TransitionLink } from "@/components/motion/reveal";
import { LinkButton } from "@/components/ui/button";

type SiteHeaderProps = {
  brandName: string;
  brandTagline: string;
  homePath: string;
  currentPath: string;
  pages: SitePages;
  sectionIds: SectionIds;
  navItems: NavItem[];
  ctaHref: string;
  ctaText: string;
  ctaAriaLabel: string;
};

function resolveNavHref(
  item: NavItem,
  homePath: string,
  currentPath: string,
  pages: SitePages,
  sectionIds: SectionIds,
): string {
  if (item.type === "page") {
    return pages[item.page].path;
  }

  if (currentPath === homePath) {
    return `#${sectionIds[item.section]}`;
  }

  return `${homePath}#${sectionIds[item.section]}`;
}

export function SiteHeader({
  brandName,
  brandTagline,
  homePath,
  currentPath,
  pages,
  sectionIds,
  navItems,
  ctaHref,
  ctaText,
  ctaAriaLabel,
}: SiteHeaderProps) {
  const brandHref =
    currentPath === homePath ? `#${sectionIds.home}` : homePath;

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--nexus-border-soft)] bg-[var(--nexus-surface-header)] backdrop-blur-xl">
      <div className="section-container py-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {brandHref.startsWith("#") ? (
            <a href={brandHref} className="space-y-1">
              <div className="text-sm uppercase tracking-[0.2em] text-[var(--nexus-accent)]">
                {brandName}
              </div>
              <div className="text-xs text-[var(--nexus-text-muted)]">{brandTagline}</div>
            </a>
          ) : (
            <TransitionLink href={brandHref} className="space-y-1">
              <div className="text-sm uppercase tracking-[0.2em] text-[var(--nexus-accent)]">
                {brandName}
              </div>
              <div className="text-xs text-[var(--nexus-text-muted)]">{brandTagline}</div>
            </TransitionLink>
          )}

          <nav className="flex flex-wrap items-center justify-center gap-4 text-sm text-[var(--nexus-text-base)]">
            {navItems.map((item) => {
              const resolvedHref = resolveNavHref(
                item,
                homePath,
                currentPath,
                pages,
                sectionIds,
              );
              const itemKey =
                item.type === "page"
                  ? `page-${item.page}`
                  : `section-${item.section}`;

              if (resolvedHref.startsWith("#")) {
                return (
                  <a
                    key={itemKey}
                    href={resolvedHref}
                    className="transition hover:text-[var(--nexus-accent)]"
                  >
                    {item.label}
                  </a>
                );
              }

              return (
                <TransitionLink
                  key={itemKey}
                  href={resolvedHref}
                  className="transition hover:text-[var(--nexus-accent)]"
                >
                  {item.label}
                </TransitionLink>
              );
            })}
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
