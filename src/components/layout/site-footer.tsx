type SiteFooterProps = {
  brandName: string;
  brandDescription: string;
  legalNotice: string;
  email: string;
  emailLabel: string;
  address?: string;
  addressLabel: string;
  capacityNote: string;
};

export function SiteFooter({
  brandName,
  brandDescription,
  legalNotice,
  email,
  emailLabel,
  address,
  addressLabel,
  capacityNote,
}: SiteFooterProps) {
  const legalLine = legalNotice.replace("{year}", String(new Date().getFullYear()));

  return (
    <footer className="border-t border-[var(--nexus-border-soft)] py-10">
      <div className="section-container grid gap-6 text-sm text-[var(--nexus-text-muted)] md:grid-cols-3">
        <div className="space-y-2">
          <p className="text-[var(--nexus-text-heading)]">{brandName}</p>
          <p>{brandDescription}</p>
        </div>

        <div className="space-y-2">
          <p className="text-[var(--nexus-text-heading)]">{emailLabel}</p>
          <a href={`mailto:${email}`} className="hover:text-[var(--nexus-accent)]">
            {email}
          </a>
          {address ? <p>{`${addressLabel}: ${address}`}</p> : null}
        </div>

        <div className="space-y-2">
          <p>{capacityNote}</p>
          <p>{legalLine}</p>
        </div>
      </div>
    </footer>
  );
}
