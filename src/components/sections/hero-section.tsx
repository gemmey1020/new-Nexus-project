import { Reveal } from "@/components/motion/reveal";
import { LinkButton } from "@/components/ui/button";

type HeroSectionProps = {
  id: string;
  eyebrow: string;
  headline: string;
  supportingText: string;
  primaryButtonText: string;
  primaryButtonHref: string;
  primaryButtonAriaLabel: string;
  secondaryButtonText: string;
  secondaryButtonHref: string;
};

export function HeroSection({
  id,
  eyebrow,
  headline,
  supportingText,
  primaryButtonText,
  primaryButtonHref,
  primaryButtonAriaLabel,
  secondaryButtonText,
  secondaryButtonHref,
}: HeroSectionProps) {
  return (
    <section id={id} className="section-container py-24 md:py-32">
      <div className="max-w-3xl space-y-8">
        <Reveal>
          <p className="inline-flex rounded-full border border-[var(--nexus-border-soft)] bg-[var(--nexus-surface-chip)] px-4 py-1 text-xs uppercase tracking-[0.2em] text-[var(--nexus-accent)]">
            {eyebrow}
          </p>
        </Reveal>

        <Reveal delay={0.06}>
          <h1 className="text-4xl font-semibold leading-tight text-[var(--nexus-text-heading)] md:text-6xl">
            {headline}
          </h1>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="max-w-2xl text-lg leading-relaxed text-[var(--nexus-text-muted)]">
            {supportingText}
          </p>
        </Reveal>

        <Reveal delay={0.18}>
          <div className="flex flex-wrap gap-4">
            <LinkButton
              href={primaryButtonHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={primaryButtonAriaLabel}
              size="lg"
            >
              {primaryButtonText}
            </LinkButton>
            <LinkButton href={secondaryButtonHref} variant="secondary" size="lg">
              {secondaryButtonText}
            </LinkButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
