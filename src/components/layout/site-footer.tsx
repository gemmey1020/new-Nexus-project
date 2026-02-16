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
    <footer className="border-t border-white/10 py-10">
      <div className="section-container grid gap-6 text-sm text-slate-300 md:grid-cols-3">
        <div className="space-y-2">
          <p className="text-slate-100">{brandName}</p>
          <p>{brandDescription}</p>
        </div>

        <div className="space-y-2">
          <p className="text-slate-100">{emailLabel}</p>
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
