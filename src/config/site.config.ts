export type NavItem = {
  label: string;
  href: string;
};

export type ServiceIconName =
  | "ShieldCheck"
  | "Workflow"
  | "Sparkles"
  | "BriefcaseBusiness"
  | "Rocket"
  | "MessageSquareQuote";

export type ServiceItem = {
  title: string;
  desc: string;
  icon: ServiceIconName;
};

export type TestimonialItem = {
  name: string;
  role: string;
  quote: string;
};

export type TrustLogoItem = {
  name: string;
  href: string;
};

export type CtaConfig = {
  id: string;
  headline: string;
  description: string;
  buttonText: string;
  messageTemplate: string;
};

export type SiteConfig = {
  brand: {
    name: string;
    tagline: string;
    description: string;
    legalNotice: string;
  };
  theme: {
    primary: string;
    accent: string;
    bg: string;
    glow: string;
  };
  contact: {
    whatsappNumber: string;
    whatsappLabel: string;
    email: string;
    emailLabel: string;
    address?: string;
    addressLabel: string;
  };
  nav: {
    items: NavItem[];
  };
  sections: {
    hero: {
      id: string;
      eyebrow: string;
      headline: string;
      supportingText: string;
      secondaryButtonText: string;
      secondaryButtonHref: string;
    };
    services: ServiceItem[];
    servicesTitle: string;
    servicesDescription: string;
    testimonials: TestimonialItem[];
    testimonialsTitle: string;
    testimonialsDescription: string;
    trustLogos?: TrustLogoItem[];
    trustTitle: string;
    trustDescription: string;
    cta: CtaConfig;
  };
  footer: {
    capacityNote: string;
  };
};

export const siteConfig: SiteConfig = {
  brand: {
    name: "Omega Nexus",
    tagline: "Premium corporate landing template",
    description:
      "Config-first Next.js landing template with Omega signature visuals and conversion-focused sections.",
    legalNotice: "{year} Omega Nexus. Built with the Omega workflow.",
  },
  theme: {
    primary: "#38bdf8",
    accent: "#22d3ee",
    bg: "#020617",
    glow: "#06b6d4",
  },
  contact: {
    whatsappNumber: "15551234567",
    whatsappLabel: "Open WhatsApp to discuss template customization",
    email: "hello@omeganexus.dev",
    emailLabel: "Email",
    address: "Remote-first studio, UTC-5",
    addressLabel: "Studio",
  },
  nav: {
    items: [
      { label: "Home", href: "#home" },
      { label: "Services", href: "#services" },
      { label: "Testimonials", href: "#testimonials" },
      { label: "Trust", href: "#trust" },
      { label: "Contact", href: "#contact" },
    ],
  },
  sections: {
    hero: {
      id: "home",
      eyebrow: "Omega internal workflow + tooling",
      headline: "Launch a premium corporate landing page from one config file.",
      supportingText:
        "Omega Nexus ships with a clean conversion path, responsive layout, and visual DNA designed for productized web offers.",
      secondaryButtonText: "View services",
      secondaryButtonHref: "#services",
    },
    servicesTitle: "Service-ready sections",
    servicesDescription:
      "Each block is designed to be edited from config so teams can adapt copy, links, and visual emphasis without component rewrites.",
    services: [
      {
        title: "Brand-safe structure",
        desc: "Replace messaging and palette in one location while preserving layout integrity.",
        icon: "ShieldCheck",
      },
      {
        title: "Modular handoff",
        desc: "Sections map to focused files so handoffs to other engineers stay clear and fast.",
        icon: "Workflow",
      },
      {
        title: "Signature visuals",
        desc: "Mesh depth, grain texture, and reveal motion create a premium first impression.",
        icon: "Sparkles",
      },
      {
        title: "Consulting-friendly",
        desc: "Use the template as a base offer for client landings with predictable scope.",
        icon: "BriefcaseBusiness",
      },
      {
        title: "Fast launch path",
        desc: "Start with a production-ready stack and move from draft to publish quickly.",
        icon: "Rocket",
      },
      {
        title: "Proof workflow",
        desc: "Capture screenshots and motion clips each step for audit and marketing reuse.",
        icon: "MessageSquareQuote",
      },
    ],
    testimonialsTitle: "Placeholder testimonials",
    testimonialsDescription:
      "Swap these with verified client quotes before publication.",
    testimonials: [
      {
        name: "Client Name 01",
        role: "Operations Director",
        quote:
          "Replace this line with a verified quote that describes your delivery quality.",
      },
      {
        name: "Client Name 02",
        role: "Founder",
        quote:
          "Replace this line with a verified quote focused on communication and trust.",
      },
      {
        name: "Client Name 03",
        role: "Marketing Lead",
        quote:
          "Replace this line with a verified quote about outcomes after launch.",
      },
    ],
    trustTitle: "Trust block",
    trustDescription:
      "Use these placeholders for approved logos or hide this section when not needed.",
    trustLogos: [
      { name: "Logo Placeholder A", href: "#contact" },
      { name: "Logo Placeholder B", href: "#contact" },
      { name: "Logo Placeholder C", href: "#contact" },
      { name: "Logo Placeholder D", href: "#contact" },
    ],
    cta: {
      id: "contact",
      headline: "Ready to adapt Omega Nexus to your brand?",
      description:
        "Share your brand details and timeline, and we will map the fastest launch path.",
      buttonText: "Start on WhatsApp",
      messageTemplate:
        "Hi Omega, I want to customize the Omega Nexus landing template for my business.",
    },
  },
  footer: {
    capacityNote:
      "Capacity note: we take a limited number of template customizations each week.",
  },
};
