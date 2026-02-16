import { Reveal } from "@/components/motion/reveal";
import type { TrustLogoItem } from "@/config/site.config";

type TrustSectionProps = {
  id: string;
  title: string;
  description: string;
  trustLogos?: TrustLogoItem[];
};

export function TrustSection({
  id,
  title,
  description,
  trustLogos,
}: TrustSectionProps) {
  if (!trustLogos?.length) {
    return null;
  }

  return (
    <section id={id} className="section-container py-16 md:py-20">
      <Reveal>
        <div className="max-w-2xl space-y-4">
          <h2 className="text-3xl font-semibold text-slate-50 md:text-4xl">{title}</h2>
          <p className="text-slate-300">{description}</p>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {trustLogos.map((logo, index) => (
          <Reveal key={logo.name} delay={0.05 * index}>
            <a
              href={logo.href}
              className="block rounded-2xl border border-white/12 bg-white/[0.03] p-6 text-center text-sm font-semibold uppercase tracking-[0.14em] text-slate-200 transition hover:border-[var(--nexus-glow)] hover:text-[var(--nexus-accent)]"
            >
              {logo.name}
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
