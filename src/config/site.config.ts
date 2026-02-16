export type PageKey = "home" | "pricing";

export type PageConfig = {
  path: string;
};

export type SitePages = Record<PageKey, PageConfig>;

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

export type HomeSectionKey = Exclude<keyof SectionIds, "home">;

export type NavItem =
  | {
      label: string;
      type: "page";
      page: PageKey;
    }
  | {
      label: string;
      type: "homeSection";
      section: HomeSectionKey;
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

export type MotionTransitionsConfig = {
  enabled: boolean;
  durationMs: number;
};

export type MotionConfig = {
  transitions: MotionTransitionsConfig;
};

export type PricingHeroConfig = {
  id: string;
  eyebrow: string;
  headline: string;
  supportingText: string;
  primaryButtonText: string;
  primaryButtonAriaLabel: string;
  primaryButtonMessageTemplate: string;
  secondaryButtonText: string;
  secondaryButtonHref: string;
};

export type PricingTierItem = {
  name: string;
  priceLabel: string;
  summary: string;
  badge?: string;
  features: string[];
};

export type PricingTeaserConfig = {
  id: string;
  title: string;
  description: string;
  tiers: PricingTierItem[];
};

export type SiteConfig = {
  brand: {
    name: string;
    tagline: string;
    description: string;
    legalNotice: string;
  };
  pages: SitePages;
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
  motion: MotionConfig;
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
    pricing: {
      hero: PricingHeroConfig;
      teaser: PricingTeaserConfig;
      cta: CtaConfig;
    };
  };
  footer: {
    capacityNote: string;
  };
};

const pages: SitePages = {
  home: { path: "/" },
  pricing: { path: "/pricing" },
};

const sectionIds: SectionIds = {
  home: "home",
  services: "services",
  testimonials: "testimonials",
  trust: "trust",
  contact: "contact",
};

const pricingTeaserId = "pricing-teaser";

export const siteConfig: SiteConfig = {
  brand: {
    name: "Omega Nexus",
    tagline: "Premium corporate landing template",
    description:
      "Config-first Next.js landing template with Omega signature visuals and conversion-focused sections.",
    legalNotice: "{year} Omega Nexus. Built with the Omega workflow.",
  },
  pages,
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
  motion: {
    transitions: {
      enabled: true,
      durationMs: 320,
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
      { label: "Home", type: "page", page: "home" },
      { label: "Pricing", type: "page", page: "pricing" },
      { label: "Services", type: "homeSection", section: "services" },
      { label: "Testimonials", type: "homeSection", section: "testimonials" },
      { label: "Trust", type: "homeSection", section: "trust" },
      { label: "Contact", type: "homeSection", section: "contact" },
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
    pricing: {
      hero: {
        id: "pricing-hero",
        eyebrow: "Config-driven offer structure",
        headline: "Preview pricing tiers before your custom rollout.",
        supportingText:
          "Use this page to present baseline packages, then finalize scope in WhatsApp using your exact delivery requirements.",
        primaryButtonText: "Discuss your pricing fit",
        primaryButtonAriaLabel: "Open WhatsApp to discuss pricing options",
        primaryButtonMessageTemplate:
          "Hi Omega, I want to discuss pricing options for the Omega Nexus template.",
        secondaryButtonText: "View tier teaser",
        secondaryButtonHref: `#${pricingTeaserId}`,
      },
      teaser: {
        id: pricingTeaserId,
        title: "Pricing teaser tiers",
        description:
          "These are placeholder tier structures you can edit in config before publishing your final offer.",
        tiers: [
          {
            name: "Starter",
            priceLabel: "$600 base",
            summary: "Best for teams launching a single-page presence quickly.",
            badge: "Entry",
            features: [
              "Config setup and brand adaptation",
              "One revision round",
              "Production build handoff",
            ],
          },
          {
            name: "Growth",
            priceLabel: "$1,200 base",
            summary: "Adds tighter conversion structure and deeper content mapping.",
            badge: "Popular",
            features: [
              "Everything in Starter",
              "Additional section optimization",
              "Two revision rounds",
            ],
          },
          {
            name: "Scale",
            priceLabel: "Custom quote",
            summary:
              "For teams needing expanded pages, tailored flows, or advanced proof packs.",
            badge: "Custom",
            features: [
              "Everything in Growth",
              "Multi-page expansion planning",
              "Priority delivery window",
            ],
          },
        ],
      },
      cta: {
        id: "pricing-contact",
        headline: "Need exact pricing for your scope?",
        description:
          "Send your timeline and requirements, and we will reply with the clearest package recommendation.",
        buttonText: "Request pricing on WhatsApp",
        messageTemplate:
          "Hi Omega, I want an exact quote for my Omega Nexus project scope.",
      },
    },
  },
  footer: {
    capacityNote:
      "Capacity note: we take a limited number of template customizations each week.",
  },
};
