import { Reveal } from "@/components/motion/reveal";
import { GlowCard } from "@/components/ui/glow-card";
import type { TestimonialItem } from "@/config/site.config";

type TestimonialsSectionProps = {
  id: string;
  title: string;
  description: string;
  testimonials: TestimonialItem[];
};

export function TestimonialsSection({
  id,
  title,
  description,
  testimonials,
}: TestimonialsSectionProps) {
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

      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <Reveal key={testimonial.name} delay={0.05 * index}>
            <GlowCard className="h-full">
              <p className="text-sm leading-relaxed text-[var(--nexus-text-base)]">
                {testimonial.quote}
              </p>
              <div className="mt-6 space-y-1">
                <p className="text-sm font-semibold text-[var(--nexus-text-heading)]">
                  {testimonial.name}
                </p>
                <p className="text-xs uppercase tracking-[0.16em] text-[var(--nexus-text-subtle)]">
                  {testimonial.role}
                </p>
              </div>
            </GlowCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
