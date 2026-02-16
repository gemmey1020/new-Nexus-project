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
  };

  return (
    <div className="nexus-shell text-slate-100" style={themeVars}>
      <SiteHeader
        brandName={siteConfig.brand.name}
        brandTagline={siteConfig.brand.tagline}
        homeHref={`#${siteConfig.sections.hero.id}`}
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
          id="services"
          title={siteConfig.sections.servicesTitle}
          description={siteConfig.sections.servicesDescription}
          services={siteConfig.sections.services}
        />

        <TestimonialsSection
          id="testimonials"
          title={siteConfig.sections.testimonialsTitle}
          description={siteConfig.sections.testimonialsDescription}
          testimonials={siteConfig.sections.testimonials}
        />

        <TrustSection
          id="trust"
          title={siteConfig.sections.trustTitle}
          description={siteConfig.sections.trustDescription}
          trustLogos={siteConfig.sections.trustLogos}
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
