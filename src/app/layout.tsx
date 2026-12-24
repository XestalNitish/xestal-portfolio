import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/components/AppContext";
import { AuroraSpotlight } from "@/components/AuroraSpotlight";
import { TopBar } from "@/components/TopBar";
import { FloatingDock } from "@/components/FloatingDock";
import { CommandPalette } from "@/components/CommandPalette";
import { PageTransition } from "@/components/PageTransition";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
});

export const viewport: Viewport = {
  themeColor: "#0B1120",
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
    "Interactive AI Systems Portfolio for Nitish Kumar (X-ESTAL AI): OS-CMS Continual Learning (0.00% forgetting), Xestal Global Alpha, Ultimate Coding Agent, Enterprise Hybrid RAG Engine, and Systems Vault.",
  openGraph: {
    type: "website",
    siteName: "X-ESTAL AI",
    title: "X-ESTAL Neural Canvas — Nitish Kumar | AI & Agentic Systems",
    description:
      "Architecting Agentic AI & Zero-Forgetting Systems. Interactive neural topology, live trace simulator, OS-CMS benchmarks, and Dockerized multi-agent systems.",
    images: [{ url: "/og-preview.png", width: 1200, height: 630, alt: "X-ESTAL Neural Canvas" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "X-ESTAL Neural Canvas — Nitish Kumar",
    description: "Architecting Agentic AI & Zero-Forgetting Systems.",
    images: ["/og-preview.png"],
  },
  alternates: {
    types: { "text/plain": "/llms.txt" },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans text-slate-50 antialiased">
        <AppProvider>
          <AuroraSpotlight />
          <div className="relative z-10 flex min-h-screen flex-col">
            <TopBar />
            <main className="flex-1">
              <PageTransition>{children}</PageTransition>
            </main>
          </div>
          <FloatingDock />
          <CommandPalette />
        </AppProvider>
      </body>
    </html>
  );
}
