import type { Metadata, Viewport } from "next";
import "./globals.css";
import { LensProvider } from "@/context/LensContext";
import { AuroraSpotlight } from "@/components/AuroraSpotlight";
import { Navbar } from "@/components/Navbar";
import { FloatingDock } from "@/components/FloatingDock";
import { CommandPalette } from "@/components/CommandPalette";
import { PageTransition } from "@/components/PageTransition";

export const viewport: Viewport = {
  themeColor: "#090F1F",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://xestal-nitish.vercel.app"),
  title: {
    default: "X-ESTAL Neural Canvas — Nitish Kumar | AI & Agentic Systems",
    template: "%s | X-ESTAL AI",
  },
  description:
    "Interactive AI Systems & Research Portfolio for Nitish Kumar (X-ESTAL AI): OS-CMS Continual Learning, Xestal Global Alpha, Ultimate Coding Agent, Enterprise Hybrid RAG Engine, and Systems Vault.",
  openGraph: {
    type: "website",
    siteName: "X-ESTAL Neural Canvas",
    title: "X-ESTAL Neural Canvas — Nitish Kumar | AI & Agentic Systems",
    description:
      "Architecting Verifiable Agentic AI & Zero-Forgetting Systems. Interactive neural topology, live trace simulator, OS-CMS benchmarks, and Dockerized multi-agent systems.",
    images: [{ url: "/og-preview.png", width: 1200, height: 630, alt: "X-ESTAL AI — Nitish Kumar" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "X-ESTAL Neural Canvas — Nitish Kumar",
    description: "Architecting Verifiable Agentic AI & Zero-Forgetting Systems.",
    images: ["/og-preview.png"],
  },
  alternates: {
    types: { "text/plain": "/llms.txt" },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans text-slate-50 antialiased">
        <LensProvider>
          <AuroraSpotlight />
          <div className="relative z-10 flex min-h-screen flex-col overflow-x-clip">
            <Navbar />
            <main className="flex-1">
              <PageTransition>{children}</PageTransition>
            </main>
          </div>
          <FloatingDock />
          <CommandPalette />
        </LensProvider>
      </body>
    </html>
  );
}
