import Link from "next/link";
import { NeuralTopologyHero } from "@/components/NeuralTopologyHero";
import { TraceSimulator } from "@/components/TraceSimulator";
import { ProofStrip } from "@/components/ProofStrip";
import { IDENTITY } from "@/data/portfolio";

export default function HomePage() {
  return (
    <>
      <NeuralTopologyHero />
      <TraceSimulator />
      <ProofStrip />

      {/* Minimal sleek footer (above floating dock padding) */}
      <footer className="mx-auto max-w-6xl border-t border-white/10 px-4 pb-24 pt-6 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-3 font-mono text-[11px] text-slate-400 sm:flex-row">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span>
              © {new Date().getFullYear()} {IDENTITY.name} · {IDENTITY.brand}
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href={IDENTITY.links.github} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-300">
              GitHub ↗
            </a>
            <a href={IDENTITY.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-300">
              LinkedIn ↗
            </a>
            <a href={IDENTITY.links.docker} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-300">
              Docker Hub ↗
            </a>
            <a href="/llms.txt" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">
              /llms.txt
            </a>
            <Link href="/contact" className="text-emerald-300 hover:underline">
              Connect →
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
