import type { LucideIcon } from "lucide-react";
import {
  BriefcaseBusiness,
  MessageSquareQuote,
  Rocket,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { GlowCard } from "@/components/ui/glow-card";
import type { ServiceIconName, ServiceItem } from "@/config/site.config";

const iconMap: Record<ServiceIconName, LucideIcon> = {
  ShieldCheck,
  Workflow,
  Sparkles,
  BriefcaseBusiness,
  Rocket,
  MessageSquareQuote,
};

type ServicesSectionProps = {
  id: string;
  title: string;
  description: string;
  services: ServiceItem[];
};

export function ServicesSection({
  id,
  title,
  description,
  services,
}: ServicesSectionProps) {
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
        {services.map((service, index) => {
          const Icon = iconMap[service.icon];

          return (
            <Reveal key={service.title} delay={0.05 * index}>
              <GlowCard className="h-full">
                <div className="mb-5 inline-flex rounded-xl border border-[var(--nexus-border-soft)] bg-[var(--nexus-surface-icon)] p-2 text-[var(--nexus-accent)]">
                  <Icon size={20} />
                </div>
                <h3 className="text-lg font-semibold text-[var(--nexus-text-heading)]">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--nexus-text-muted)]">
                  {service.desc}
                </p>
              </GlowCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
