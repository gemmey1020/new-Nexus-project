import type { Metadata } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import type { CSSProperties } from "react";

import { PageTransitionShell } from "@/components/motion/reveal";
import { siteConfig } from "@/config/site.config";

import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-sans-custom",
  subsets: ["latin"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-mono-custom",
  subsets: ["latin"],
});

type RootThemeVars = CSSProperties & Record<`--${string}`, string>;

export const metadata: Metadata = {
  title: `${siteConfig.brand.name} | ${siteConfig.brand.tagline}`,
  description: siteConfig.brand.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const rootThemeVars: RootThemeVars = {
    "--nexus-primary": siteConfig.theme.primary,
    "--nexus-accent": siteConfig.theme.accent,
    "--nexus-bg": siteConfig.theme.bg,
    "--nexus-glow": siteConfig.theme.glow,
    "--nexus-text-base": siteConfig.theme.text.base,
    "--nexus-text-heading": siteConfig.theme.text.heading,
    "--nexus-text-muted": siteConfig.theme.text.muted,
    "--nexus-text-subtle": siteConfig.theme.text.subtle,
    "--nexus-text-on-primary": siteConfig.theme.text.onPrimary,
    "--nexus-surface-header": siteConfig.theme.surface.header,
    "--nexus-surface-card": siteConfig.theme.surface.card,
    "--nexus-surface-cta": siteConfig.theme.surface.cta,
    "--nexus-surface-chip": siteConfig.theme.surface.chip,
    "--nexus-surface-trust": siteConfig.theme.surface.trust,
    "--nexus-surface-icon": siteConfig.theme.surface.icon,
    "--nexus-border-soft": siteConfig.theme.border.soft,
    "--nexus-border-default": siteConfig.theme.border.default,
    "--nexus-border-strong": siteConfig.theme.border.strong,
    "--nexus-border-focus": siteConfig.theme.border.focus,
    "--nexus-overlay-gradient-start": siteConfig.theme.overlay.gradientStart,
    "--nexus-overlay-gradient-middle": siteConfig.theme.overlay.gradientMiddle,
    "--nexus-overlay-gradient-end": siteConfig.theme.overlay.gradientEnd,
    "--nexus-overlay-mesh-opacity": siteConfig.theme.overlay.meshOpacity,
    "--nexus-overlay-noise-opacity": siteConfig.theme.overlay.noiseOpacity,
    "--nexus-overlay-card-glow-opacity":
      siteConfig.theme.overlay.cardGlowOpacity,
    "--nexus-overlay-card-outline-opacity":
      siteConfig.theme.overlay.cardOutlineOpacity,
    "--nexus-overlay-inset-highlight": siteConfig.theme.overlay.insetHighlight,
    "--nexus-motion-transitions-enabled":
      siteConfig.motion.transitions.enabled ? "1" : "0",
    "--nexus-motion-transition-duration-ms": String(
      siteConfig.motion.transitions.durationMs,
    ),
    "--nexus-focus-offset": siteConfig.theme.bg,
  };

  return (
    <html
      lang="en"
      style={{
        ...rootThemeVars,
        backgroundColor: siteConfig.theme.bg,
        colorScheme: "dark",
      }}
    >
      <body
        className={`${spaceGrotesk.variable} ${jetBrainsMono.variable} bg-background font-sans antialiased`}
        style={{
          backgroundColor: siteConfig.theme.bg,
          color: siteConfig.theme.text.base,
        }}
      >
        <PageTransitionShell>{children}</PageTransitionShell>
      </body>
    </html>
  );
}
