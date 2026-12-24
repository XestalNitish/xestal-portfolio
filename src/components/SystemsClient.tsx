"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { FLAGSHIPS, type AccentTone } from "@/data/portfolio";
import { TiltCard } from "./TiltCard";

const BADGE_TONE: Record<AccentTone, string> = {
  cyan: "border-cyan-400/35 bg-cyan-500/15 text-cyan-300",
  emerald: "border-emerald-400/35 bg-emerald-500/15 text-emerald-300",
  crimson: "border-rose-400/35 bg-rose-500/15 text-rose-300",
};

export function SystemsClient() {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-28 pt-10 sm:px-6">
      <div className="max-w-3xl">
        <div className="mb-2 font-mono text-[11px] uppercase tracking-widest text-cyan-400">
          Flagship Production Systems
        </div>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-5xl">
          Three Deployed AI Architectures
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
          Select any flagship card to open its dedicated case study page — dynamically adapting to the global <span className="font-mono text-cyan-300">Recruiter / Engineer Lens</span> toggle in the top bar.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {FLAGSHIPS.map((sys) => (
          <TiltCard key={sys.slug} className="p-6">
            <div className="flex h-full flex-col justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${BADGE_TONE[sys.tone]}`}>
                    {sys.badge}
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">SYS-{sys.rank}</span>
                </div>

                <h2 className="mt-4 font-display text-2xl font-bold text-white">{sys.name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{sys.impact}</p>

                {/* Mini Pipeline Preview */}
                <div className="mt-4 flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-[#080d1b]/70 p-3">
                  {sys.pipeline.slice(0, 4).map((p, idx) => (
                    <React.Fragment key={p.id}>
                      <span
                        className={`rounded-md border px-2 py-0.5 font-mono text-[9.5px] font-semibold ${
                          p.type === "llm"
                            ? "border-rose-400/35 bg-rose-500/10 text-rose-300"
                            : "border-cyan-400/35 bg-cyan-500/10 text-cyan-300"
                        }`}
                      >
                        {p.label}
                      </span>
                      {idx < 3 && <span className="font-mono text-[10px] text-slate-500">→</span>}
                    </React.Fragment>
                  ))}
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2">
                  {sys.metrics.map((m) => (
                    <div key={m.k} className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2">
                      <div className="font-mono text-sm font-bold text-emerald-300">{m.v}</div>
                      <div className="font-mono text-[10px] text-slate-400">{m.k}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 border-t border-white/10 pt-4">
                <Link
                  href={`/systems/${sys.slug}`}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-cyan-500/20 px-4 py-2.5 font-mono text-xs font-semibold text-cyan-200 ring-1 ring-cyan-400/40 transition hover:bg-cyan-500/30"
                >
                  Open Case Study
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={sys.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-slate-200 transition hover:border-emerald-400/40 hover:text-emerald-300"
                  aria-label={`Launch ${sys.name} live demo`}
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          </TiltCard>
        ))}
      </div>
    </div>
  );
}
