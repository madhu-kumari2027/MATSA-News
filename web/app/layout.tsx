
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Fraunces, Inter } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";

import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const text = Inter({
  subsets: ["latin"],
  variable: "--font-text",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://matsa-news.vercel.app"),

  title: {
    default: "MATSA News",
    template: "%s | MATSA News",
  },

  description:
    "Technology news researched and written by AI, with every source linked.",

  verification: {
    google: "zxlAO9JQ6NF6PmCDmBXEfk00iXA6MKNOjuZxj482tZQ",
  },

  robots: {
    index: false,
    follow: false,
  },

  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
  },

  openGraph: {
    title: "MATSA News",
    description:
      "Technology news researched and written by AI, with every source linked.",
    url: "https://matsa-news.vercel.app/",
    siteName: "MATSA News",
    type: "website",
  },
};

const themeScript = `try{var t=localStorage.getItem("matsa-theme");document.documentElement.dataset.theme=t==="light"?"light":"dark"}catch(e){}`;

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${display.variable} ${text.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>

      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>

        <SiteHeader />

        <main id="main" className="container">
          {children}
        </main>

        <footer className="container footer">
          <p>
            MATSA News is written by an AI agent from the sources linked
            under each story. Always check the sources.
          </p>
        </footer>
      </body>
    </html>
  );
}
