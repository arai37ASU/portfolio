import type { Metadata } from "next";
import { Bodoni_Moda, IBM_Plex_Mono, Newsreader } from "next/font/google";
import type { ReactNode } from "react";
import { site } from "@content/site";
import { Header } from "@/components/site/Header";
import { MotionLayer } from "@/components/site/MotionLayer";
import { preferencesScript } from "@/lib/preferences";
import "./globals.css";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-bodoni",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-newsreader",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
});

// Tells browsers to load scripts, fonts and images only from this site, and never to send form
// data or requests elsewhere. GitHub Pages can't set headers, so it goes in the page itself.
// Left out in development, where the tooling needs more freedom.
const policy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'", // Next.js writes inline scripts into every static page
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
].join("; ");

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}, ${site.headline.join(", ")}`, template: `%s, ${site.name}` },
  description: site.description,
  // The preview shown when the link is shared, for example on LinkedIn.
  openGraph: {
    type: "website",
    siteName: site.name,
    images: [{ url: "/images/share-card.jpg", width: 1200, height: 630, alt: `${site.name}. ${site.headline.join(", ")}.` }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // The inline script sets attributes before React loads, so the server's markup differs on purpose.
    <html
      lang="en"
      className={`${bodoni.variable} ${newsreader.variable} ${plexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {process.env.NODE_ENV === "production" && <meta httpEquiv="Content-Security-Policy" content={policy} />}
        <script dangerouslySetInnerHTML={{ __html: preferencesScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="data sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-30 focus:bg-wine focus:p-2"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <MotionLayer />
      </body>
    </html>
  );
}
