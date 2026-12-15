import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";

import "./globals.css";

const display = Fraunces({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const text = Inter({ subsets: ["latin"], variable: "--font-text", display: "swap" });

export const metadata: Metadata = {
  title: { default: "MATSA News", template: "%s · MATSA News" },
  description: "Technology news researched and written by AI, with every source linked.",
  robots: "noindex",
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
  },
};

const themeScript = `try{var t=localStorage.getItem("matsa-theme");document.documentElement.dataset.theme=t==="light"?"light":"dark"}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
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
            MATSA News is written by an AI agent from the sources linked under each story. Always
            check the sources.
          </p>
        </footer>
      </body>
    </html>
  );
}
