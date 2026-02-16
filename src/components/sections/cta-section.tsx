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
        <div className="overflow-hidden rounded-3xl border border-white/12 bg-slate-900/65 p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] md:p-12">
          <div className="grid gap-10 md:grid-cols-5">
            <div className="space-y-4 md:col-span-3">
              <h2 className="text-3xl font-semibold text-slate-50 md:text-4xl">
                {headline}
              </h2>
              <p className="text-slate-300">{description}</p>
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

            <div className="space-y-4 text-sm text-slate-200 md:col-span-2 md:text-right">
              <p>{`${emailLabel}: ${email}`}</p>
              {address ? <p>{`${addressLabel}: ${address}`}</p> : null}
              <p className="text-slate-400">{capacityNote}</p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
