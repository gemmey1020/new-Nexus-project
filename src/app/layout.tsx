import type { Metadata } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";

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

export const metadata: Metadata = {
  title: `${siteConfig.brand.name} | ${siteConfig.brand.tagline}`,
  description: siteConfig.brand.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      style={{ backgroundColor: siteConfig.theme.bg, colorScheme: "dark" }}
    >
      <body
        className={`${spaceGrotesk.variable} ${jetBrainsMono.variable} bg-background font-sans antialiased`}
        style={{
          backgroundColor: siteConfig.theme.bg,
          color: "var(--foreground)",
        }}
      >
        {children}
      </body>
    </html>
  );
}
