import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ThemeProvider } from "next-themes";
import AsciiFlame from "@/components/AsciiFlame";
import PortfolioBack from "@/components/PortfolioBack";
import { ThemeToggleButton } from "@/components/ThemeToggleButton";
import { SITE_CONFIG } from "@/lib/constants";
import { AUTHOR } from "@/lib/seo";
import { SITE_THEMES } from "@/lib/themes";
import "./globals.css";

const mono = localFont({
  src: "./fonts/portfolio-mono-latin.woff2",
  weight: "400",
  display: "swap",
  variable: "--font-portfolio-mono",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: SITE_CONFIG.alternateName,
    template: "MSS | %s",
  },
  authors: [{ name: AUTHOR.name, url: AUTHOR.url }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#cccccf" },
    { media: "(prefers-color-scheme: dark)", color: "#11111a" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={SITE_CONFIG.language} className={mono.variable} suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="system"
          themes={[...SITE_THEMES]}
          enableColorScheme={false}
          disableTransitionOnChange
        >
          <a className="skip-link" href="#main-content">Skip to content</a>
          <div className="portfolio-shell">
            <div className="portfolio-column">
              <PortfolioBack />
              <main id="main-content" className="portfolio-main" tabIndex={-1}>{children}</main>
              <footer className="portfolio-theme"><ThemeToggleButton /></footer>
            </div>
            <AsciiFlame />
          </div>
          <SpeedInsights />
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
