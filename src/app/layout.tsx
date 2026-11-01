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

export const metadata: Metadata = {
  title: { default: site.name, template: `%s, ${site.name}` },
  description: site.description,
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
