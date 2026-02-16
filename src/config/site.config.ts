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

export type SectionIds = {
  home: string;
  services: string;
  testimonials: string;
  trust: string;
  contact: string;
};

export type ThemeTextTokens = {
  base: string;
  heading: string;
  muted: string;
  subtle: string;
  onPrimary: string;
};

export type ThemeSurfaceTokens = {
  header: string;
  card: string;
  cta: string;
  chip: string;
  trust: string;
  icon: string;
};

export type ThemeBorderTokens = {
  soft: string;
  default: string;
  strong: string;
  focus: string;
};

export type ThemeOverlayTokens = {
  gradientStart: string;
  gradientMiddle: string;
  gradientEnd: string;
  meshOpacity: string;
  noiseOpacity: string;
  cardGlowOpacity: string;
  cardOutlineOpacity: string;
  insetHighlight: string;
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
    text: ThemeTextTokens;
    surface: ThemeSurfaceTokens;
    border: ThemeBorderTokens;
    overlay: ThemeOverlayTokens;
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
    ids: SectionIds;
    hero: {
      id: string;
      eyebrow: string;
      headline: string;
      supportingText: string;
      secondaryButtonText: string;
      secondaryButtonHref: string;
    };
    services: {
      id: string;
      title: string;
      description: string;
      items: ServiceItem[];
    };
    testimonials: {
      id: string;
      title: string;
      description: string;
      items: TestimonialItem[];
    };
    trust: {
      id: string;
      title: string;
      description: string;
      logos?: TrustLogoItem[];
    };
    cta: CtaConfig;
  };
  footer: {
    capacityNote: string;
  };
};

const sectionIds: SectionIds = {
  home: "home",
  services: "services",
  testimonials: "testimonials",
  trust: "trust",
  contact: "contact",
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
    text: {
      base: "#e2e8f0",
      heading: "#f8fafc",
      muted: "#cbd5e1",
      subtle: "#94a3b8",
      onPrimary: "#082f49",
    },
    surface: {
      header: "rgba(2, 6, 23, 0.76)",
      card: "rgba(15, 23, 42, 0.60)",
      cta: "rgba(15, 23, 42, 0.72)",
      chip: "rgba(255, 255, 255, 0.05)",
      trust: "rgba(255, 255, 255, 0.04)",
      icon: "rgba(2, 6, 23, 0.72)",
    },
    border: {
      soft: "rgba(255, 255, 255, 0.10)",
      default: "rgba(255, 255, 255, 0.16)",
      strong: "rgba(255, 255, 255, 0.30)",
      focus: "rgba(255, 255, 255, 0.40)",
    },
    overlay: {
      gradientStart: "#020617",
      gradientMiddle: "#0b1730",
      gradientEnd: "#020617",
      meshOpacity: "0.46",
      noiseOpacity: "0.045",
      cardGlowOpacity: "0.36",
      cardOutlineOpacity: "1",
      insetHighlight: "rgba(255, 255, 255, 0.08)",
    },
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
      { label: "Home", href: `#${sectionIds.home}` },
      { label: "Services", href: `#${sectionIds.services}` },
      { label: "Testimonials", href: `#${sectionIds.testimonials}` },
      { label: "Trust", href: `#${sectionIds.trust}` },
      { label: "Contact", href: `#${sectionIds.contact}` },
    ],
  },
  sections: {
    ids: sectionIds,
    hero: {
      id: sectionIds.home,
      eyebrow: "Omega internal workflow + tooling",
      headline: "Launch a premium corporate landing page from one config file.",
      supportingText:
        "Omega Nexus ships with a clean conversion path, responsive layout, and visual DNA designed for productized web offers.",
      secondaryButtonText: "View services",
      secondaryButtonHref: `#${sectionIds.services}`,
    },
    services: {
      id: sectionIds.services,
      title: "Service-ready sections",
      description:
        "Each block is designed to be edited from config so teams can adapt copy, links, and visual emphasis without component rewrites.",
      items: [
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
    },
    testimonials: {
      id: sectionIds.testimonials,
      title: "Placeholder testimonials",
      description: "Swap these with verified client quotes before publication.",
      items: [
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
    },
    trust: {
      id: sectionIds.trust,
      title: "Trust block",
      description:
        "Use these placeholders for approved logos or hide this section when not needed.",
      logos: [
        { name: "Logo Placeholder A", href: `#${sectionIds.contact}` },
        { name: "Logo Placeholder B", href: `#${sectionIds.contact}` },
        { name: "Logo Placeholder C", href: `#${sectionIds.contact}` },
        { name: "Logo Placeholder D", href: `#${sectionIds.contact}` },
      ],
    },
    cta: {
      id: sectionIds.contact,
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
