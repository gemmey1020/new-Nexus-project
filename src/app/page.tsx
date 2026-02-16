import type { CSSProperties } from "react";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { CtaSection } from "@/components/sections/cta-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ServicesSection } from "@/components/sections/services-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { TrustSection } from "@/components/sections/trust-section";
import { siteConfig } from "@/config/site.config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

type ThemeVars = CSSProperties & Record<`--${string}`, string>;

export default function Home() {
  const whatsappHref = buildWhatsAppUrl(
    siteConfig.contact.whatsappNumber,
    siteConfig.sections.cta.messageTemplate,
  );

  const themeVars: ThemeVars = {
    "--nexus-primary": siteConfig.theme.primary,
    "--nexus-accent": siteConfig.theme.accent,
    "--nexus-bg": siteConfig.theme.bg,
    "--nexus-glow": siteConfig.theme.glow,
    "--nexus-text-base": siteConfig.theme.text.base,
    "--nexus-text-heading": siteConfig.theme.text.heading,
    "--nexus-text-muted": siteConfig.theme.text.muted,
    "--nexus-text-subtle": siteConfig.theme.text.subtle,
    "--nexus-text-on-primary": siteConfig.theme.text.onPrimary,
    "--nexus-surface-header": siteConfig.theme.surface.header,
    "--nexus-surface-card": siteConfig.theme.surface.card,
    "--nexus-surface-cta": siteConfig.theme.surface.cta,
    "--nexus-surface-chip": siteConfig.theme.surface.chip,
    "--nexus-surface-trust": siteConfig.theme.surface.trust,
    "--nexus-surface-icon": siteConfig.theme.surface.icon,
    "--nexus-border-soft": siteConfig.theme.border.soft,
    "--nexus-border-default": siteConfig.theme.border.default,
    "--nexus-border-strong": siteConfig.theme.border.strong,
    "--nexus-border-focus": siteConfig.theme.border.focus,
    "--nexus-overlay-gradient-start": siteConfig.theme.overlay.gradientStart,
    "--nexus-overlay-gradient-middle": siteConfig.theme.overlay.gradientMiddle,
    "--nexus-overlay-gradient-end": siteConfig.theme.overlay.gradientEnd,
    "--nexus-overlay-mesh-opacity": siteConfig.theme.overlay.meshOpacity,
    "--nexus-overlay-noise-opacity": siteConfig.theme.overlay.noiseOpacity,
    "--nexus-overlay-card-glow-opacity":
      siteConfig.theme.overlay.cardGlowOpacity,
    "--nexus-overlay-card-outline-opacity":
      siteConfig.theme.overlay.cardOutlineOpacity,
    "--nexus-overlay-inset-highlight": siteConfig.theme.overlay.insetHighlight,
    "--nexus-focus-offset": siteConfig.theme.bg,
  };

  return (
    <div className="nexus-shell text-[var(--nexus-text-base)]" style={themeVars}>
      <SiteHeader
        brandName={siteConfig.brand.name}
        brandTagline={siteConfig.brand.tagline}
        homePath={siteConfig.pages.home.path}
        currentPath={siteConfig.pages.home.path}
        pages={siteConfig.pages}
        sectionIds={siteConfig.sections.ids}
        navItems={siteConfig.nav.items}
        ctaHref={whatsappHref}
        ctaText={siteConfig.sections.cta.buttonText}
        ctaAriaLabel={siteConfig.contact.whatsappLabel}
      />

      <main>
        <HeroSection
          id={siteConfig.sections.hero.id}
          eyebrow={siteConfig.sections.hero.eyebrow}
          headline={siteConfig.sections.hero.headline}
          supportingText={siteConfig.sections.hero.supportingText}
          primaryButtonText={siteConfig.sections.cta.buttonText}
          primaryButtonHref={whatsappHref}
          primaryButtonAriaLabel={siteConfig.contact.whatsappLabel}
          secondaryButtonText={siteConfig.sections.hero.secondaryButtonText}
          secondaryButtonHref={siteConfig.sections.hero.secondaryButtonHref}
        />

        <ServicesSection
          id={siteConfig.sections.services.id}
          title={siteConfig.sections.services.title}
          description={siteConfig.sections.services.description}
          services={siteConfig.sections.services.items}
        />

        <TestimonialsSection
          id={siteConfig.sections.testimonials.id}
          title={siteConfig.sections.testimonials.title}
          description={siteConfig.sections.testimonials.description}
          testimonials={siteConfig.sections.testimonials.items}
        />

        <TrustSection
          id={siteConfig.sections.trust.id}
          title={siteConfig.sections.trust.title}
          description={siteConfig.sections.trust.description}
          trustLogos={siteConfig.sections.trust.logos}
        />

        <CtaSection
          id={siteConfig.sections.cta.id}
          headline={siteConfig.sections.cta.headline}
          description={siteConfig.sections.cta.description}
          buttonText={siteConfig.sections.cta.buttonText}
          buttonHref={whatsappHref}
          buttonAriaLabel={siteConfig.contact.whatsappLabel}
          emailLabel={siteConfig.contact.emailLabel}
          email={siteConfig.contact.email}
          addressLabel={siteConfig.contact.addressLabel}
          address={siteConfig.contact.address}
          capacityNote={siteConfig.footer.capacityNote}
        />
      </main>

      <SiteFooter
        brandName={siteConfig.brand.name}
        brandDescription={siteConfig.brand.description}
        legalNotice={siteConfig.brand.legalNotice}
        email={siteConfig.contact.email}
        emailLabel={siteConfig.contact.emailLabel}
        address={siteConfig.contact.address}
        addressLabel={siteConfig.contact.addressLabel}
        capacityNote={siteConfig.footer.capacityNote}
      />
    </div>
  );
}
