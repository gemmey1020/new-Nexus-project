import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { CtaSection } from "@/components/sections/cta-section";
import { HeroSection } from "@/components/sections/hero-section";
import { PricingTeaserSection } from "@/components/sections/pricing-teaser-section";
import { siteConfig } from "@/config/site.config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export default function PricingPage() {
  const heroPrimaryHref = buildWhatsAppUrl(
    siteConfig.contact.whatsappNumber,
    siteConfig.sections.pricing.hero.primaryButtonMessageTemplate,
  );

  const pricingCtaHref = buildWhatsAppUrl(
    siteConfig.contact.whatsappNumber,
    siteConfig.sections.pricing.cta.messageTemplate,
  );

  return (
    <div className="nexus-shell text-[var(--nexus-text-base)]">
      <SiteHeader
        brandName={siteConfig.brand.name}
        brandTagline={siteConfig.brand.tagline}
        homePath={siteConfig.pages.home.path}
        currentPath={siteConfig.pages.pricing.path}
        pages={siteConfig.pages}
        sectionIds={siteConfig.sections.ids}
        navItems={siteConfig.nav.items}
        ctaHref={pricingCtaHref}
        ctaText={siteConfig.sections.pricing.cta.buttonText}
        ctaAriaLabel={siteConfig.contact.whatsappLabel}
      />

      <main>
        <HeroSection
          id={siteConfig.sections.pricing.hero.id}
          eyebrow={siteConfig.sections.pricing.hero.eyebrow}
          headline={siteConfig.sections.pricing.hero.headline}
          supportingText={siteConfig.sections.pricing.hero.supportingText}
          primaryButtonText={siteConfig.sections.pricing.hero.primaryButtonText}
          primaryButtonHref={heroPrimaryHref}
          primaryButtonAriaLabel={siteConfig.sections.pricing.hero.primaryButtonAriaLabel}
          secondaryButtonText={siteConfig.sections.pricing.hero.secondaryButtonText}
          secondaryButtonHref={siteConfig.sections.pricing.hero.secondaryButtonHref}
        />

        <PricingTeaserSection
          id={siteConfig.sections.pricing.teaser.id}
          title={siteConfig.sections.pricing.teaser.title}
          description={siteConfig.sections.pricing.teaser.description}
          tiers={siteConfig.sections.pricing.teaser.tiers}
        />

        <CtaSection
          id={siteConfig.sections.pricing.cta.id}
          headline={siteConfig.sections.pricing.cta.headline}
          description={siteConfig.sections.pricing.cta.description}
          buttonText={siteConfig.sections.pricing.cta.buttonText}
          buttonHref={pricingCtaHref}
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
