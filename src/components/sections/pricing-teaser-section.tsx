import { Reveal } from "@/components/motion/reveal";
import { GlowCard } from "@/components/ui/glow-card";
import type { PricingTierItem } from "@/config/site.config";

type PricingTeaserSectionProps = {
  id: string;
  title: string;
  description: string;
  tiers: PricingTierItem[];
};

export function PricingTeaserSection({
  id,
  title,
  description,
  tiers,
}: PricingTeaserSectionProps) {
  return (
    <section id={id} className="section-container py-16 md:py-20">
      <Reveal>
        <div className="max-w-2xl space-y-4">
          <h2 className="text-3xl font-semibold text-[var(--nexus-text-heading)] md:text-4xl">
            {title}
          </h2>
          <p className="text-[var(--nexus-text-muted)]">{description}</p>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {tiers.map((tier, index) => (
          <Reveal key={tier.name} delay={0.05 * index}>
            <GlowCard className="h-full">
              {tier.badge ? (
                <p className="text-xs uppercase tracking-[0.16em] text-[var(--nexus-accent)]">
                  {tier.badge}
                </p>
              ) : null}
              <h3 className="mt-3 text-xl font-semibold text-[var(--nexus-text-heading)]">
                {tier.name}
              </h3>
              <p className="mt-2 text-sm font-semibold text-[var(--nexus-text-base)]">
                {tier.priceLabel}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--nexus-text-muted)]">
                {tier.summary}
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-[var(--nexus-text-muted)]">
                {tier.features.map((feature) => (
                  <li key={`${tier.name}-${feature}`}>{feature}</li>
                ))}
              </ul>
            </GlowCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
