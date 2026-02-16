import { Reveal } from "@/components/motion/reveal";
import { LinkButton } from "@/components/ui/button";

type CtaSectionProps = {
  id: string;
  headline: string;
  description: string;
  buttonText: string;
  buttonHref: string;
  buttonAriaLabel: string;
  emailLabel: string;
  email: string;
  addressLabel: string;
  address?: string;
  capacityNote: string;
};

export function CtaSection({
  id,
  headline,
  description,
  buttonText,
  buttonHref,
  buttonAriaLabel,
  emailLabel,
  email,
  addressLabel,
  address,
  capacityNote,
}: CtaSectionProps) {
  return (
    <section id={id} className="section-container py-20 md:py-24">
      <Reveal>
        <div
          className="overflow-hidden rounded-3xl border border-[var(--nexus-border-default)] bg-[var(--nexus-surface-cta)] p-8 md:p-12"
          style={{ boxShadow: "inset 0 1px 0 var(--nexus-overlay-inset-highlight)" }}
        >
          <div className="grid gap-10 md:grid-cols-5">
            <div className="space-y-4 md:col-span-3">
              <h2 className="text-3xl font-semibold text-[var(--nexus-text-heading)] md:text-4xl">
                {headline}
              </h2>
              <p className="text-[var(--nexus-text-muted)]">{description}</p>
              <LinkButton
                href={buttonHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={buttonAriaLabel}
                size="lg"
              >
                {buttonText}
              </LinkButton>
            </div>

            <div className="space-y-4 text-sm text-[var(--nexus-text-base)] md:col-span-2 md:text-right">
              <p>{`${emailLabel}: ${email}`}</p>
              {address ? <p>{`${addressLabel}: ${address}`}</p> : null}
              <p className="text-[var(--nexus-text-subtle)]">{capacityNote}</p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
