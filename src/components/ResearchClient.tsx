"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, Copy, ExternalLink, FlaskConical } from "lucide-react";
import { RESEARCH_DATA, type AccentTone } from "@/data/portfolio";
import { useApp } from "./AppContext";

const TONE_RING: Record<AccentTone, string> = {
  cyan: "border-cyan-400/70 bg-cyan-500/15 shadow-[0_0_28px_rgba(6,182,212,0.22)]",
  emerald: "border-emerald-400/70 bg-emerald-500/15 shadow-[0_0_28px_rgba(16,185,129,0.22)]",
  crimson: "border-rose-400/70 bg-rose-500/15 shadow-[0_0_28px_rgba(244,63,94,0.22)]",
};

const TONE_TEXT: Record<AccentTone, string> = {
  cyan: "text-cyan-300",
  emerald: "text-emerald-300",
  crimson: "text-rose-300",
};

export function ResearchClient() {
  const { copyText } = useApp();
  const [nodeId, setNodeId] = useState(RESEARCH_DATA.nodes[0].id);
  const [phaseKey, setPhaseKey] = useState<"phase1" | "phase2" | "phase35">("phase1");

  const activeNode = RESEARCH_DATA.nodes.find((n) => n.id === nodeId) ?? RESEARCH_DATA.nodes[0];
  const activePhase = RESEARCH_DATA.phases.find((p) => p.key === phaseKey) ?? RESEARCH_DATA.phases[0];

  return (
    <div className="mx-auto max-w-6xl px-4 pb-28 pt-10 sm:px-6">
      {/* Header */}
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-emerald-300">
            <FlaskConical className="h-3 w-3" />
            ORIGINAL RESEARCH · PHASES 1–3.5 VERIFIED
          </div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-5xl">
            {RESEARCH_DATA.title}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            {RESEARCH_DATA.subtitle}
          </p>
        </div>
        <a
          href={RESEARCH_DATA.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_0_24px_rgba(6,182,212,0.28)] transition hover:brightness-110"
        >
          View Research Repo
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>

      {/* KPI Strip */}
      <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {RESEARCH_DATA.kpis.map((k) => (
          <div key={k.label} className="spatial-glass rounded-2xl p-4 sm:p-5">
            <div className={`font-mono text-2xl font-bold sm:text-3xl ${TONE_TEXT[k.tone]}`}>{k.val}</div>
            <div className="mt-1.5 text-sm font-semibold text-slate-100">{k.label}</div>
            <div className="mt-0.5 font-mono text-[11px] text-slate-400">{k.sub}</div>
          </div>
        ))}
      </div>

      {/* Interactive Clickable Architecture Explorer */}
      <section className="mt-12">
        <div className="mb-4">
          <div className="font-mono text-[11px] uppercase tracking-widest text-cyan-400">
            Interactive Architecture Explorer
          </div>
          <h2 className="mt-1 font-display text-2xl font-bold text-slate-50">
            Click any stage to inspect mechanics &amp; zero-forgetting guarantees
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="spatial-glass rounded-3xl p-4 sm:p-5 lg:col-span-6">
            {RESEARCH_DATA.nodes.map((node, idx) => {
              const active = node.id === activeNode.id;
              return (
                <div key={node.id}>
                  <button
                    type="button"
                    onClick={() => setNodeId(node.id)}
                    aria-pressed={active}
                    className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-4 text-left transition ${
                      active
                        ? TONE_RING[node.tone]
                        : "border-white/10 bg-[#0b1224]/70 hover:border-white/25 hover:bg-white/[0.04]"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border font-mono text-xs font-bold ${
                          active
                            ? "border-white/30 bg-white/15 text-white"
                            : "border-white/10 bg-white/5 text-slate-300"
                        }`}
                      >
                        {node.step}
                      </span>
                      <div className="min-w-0">
                        <div className="font-display text-sm font-bold text-slate-50 sm:text-base truncate">
                          {node.title}
                        </div>
                        <div className="font-mono text-[11px] text-slate-400 truncate">{node.sub}</div>
                      </div>
                    </div>
                    <span className={`shrink-0 font-mono text-[10px] font-semibold ${active ? TONE_TEXT[node.tone] : "text-slate-500"}`}>
                      {active ? "ACTIVE" : "INSPECT"}
                    </span>
                  </button>
                  {idx < RESEARCH_DATA.nodes.length - 1 && (
                    <div className="flex h-6 items-center pl-8 text-cyan-400/70" aria-hidden="true">
                      <ArrowDown className="h-3.5 w-3.5" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="spatial-glass rounded-3xl p-5 sm:p-6 lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeNode.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                <div className={`font-mono text-[11px] font-semibold uppercase tracking-widest ${TONE_TEXT[activeNode.tone]}`}>
                  Stage {activeNode.step} · Technical Inspector
                </div>
                <h3 className="mt-1 font-display text-2xl font-bold text-white">
                  {activeNode.title}
                </h3>

                <div className="mt-5 font-mono text-[10px] uppercase tracking-widest text-slate-400">
                  How It Works
                </div>
                <p className="mt-1 text-sm leading-relaxed text-slate-300">{activeNode.how}</p>

                <div className="mt-5 font-mono text-[10px] uppercase tracking-widest text-slate-400">
                  Why Base Weights Stay Frozen
                </div>
                <p className="mt-1 text-sm leading-relaxed text-slate-300">{activeNode.why}</p>

                <div className="mt-5 overflow-x-auto rounded-xl border border-emerald-400/25 bg-[#070d1c]/80 px-3.5 py-2.5 font-mono text-xs text-emerald-300">
                  {activeNode.spec}
                </div>

                <div className="mt-4 font-mono text-[11px] text-slate-400">
                  Source modules: <span className="text-slate-200">{activeNode.modules}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Animated Benchmark Visualizer */}
      <section className="mt-12">
        <div className="mb-4">
          <div className="font-mono text-[11px] uppercase tracking-widest text-emerald-400">
            Verified 3-Seed Benchmarks
          </div>
          <h2 className="mt-1 font-display text-2xl font-bold text-slate-50">
            Animated Benchmark Visualizer (Phases 1–3.5)
          </h2>
        </div>

        <div className="spatial-glass rounded-3xl p-5 sm:p-6">
          <div className="flex flex-wrap gap-2 border-b border-white/10 pb-4">
            {RESEARCH_DATA.phases.map((p) => (
              <button
                key={p.key}
                type="button"
                onClick={() => setPhaseKey(p.key)}
                className={`rounded-full border px-4 py-1.5 font-mono text-xs font-semibold transition ${
                  p.key === phaseKey
                    ? "border-cyan-400/60 bg-gradient-to-r from-cyan-500/25 to-emerald-500/20 text-white"
                    : "border-white/10 bg-white/5 text-slate-400 hover:text-slate-200"
                }`}
              >
                {p.tabLabel}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activePhase.key}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className="mt-5"
            >
              <h3 className="font-display text-lg font-bold text-white">{activePhase.title}</h3>
              <p className="mt-1 text-xs text-slate-400 sm:text-sm">{activePhase.subtitle}</p>

              <div className="mt-6 space-y-5">
                {activePhase.bars.map((bar) => (
                  <div key={bar.label}>
                    <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-slate-100">{bar.label}</span>
                      <div className="flex items-center gap-2 font-mono text-xs">
                        <span className={bar.highlight ? "font-bold text-emerald-300" : "text-slate-300"}>
                          {bar.accuracy.toFixed(2)}% acc
                        </span>
                        <span
                          className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${
                            bar.forgetting > 0
                              ? "border-rose-400/40 bg-rose-500/15 text-rose-300"
                              : "border-emerald-400/40 bg-emerald-500/15 text-emerald-300"
                          }`}
                        >
                          {bar.forgetting.toFixed(2)}% forget
                        </span>
                      </div>
                    </div>
                    <div className="h-4 overflow-hidden rounded-full border border-white/10 bg-[#080d1b]/90">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${bar.accuracy}%` }}
                        transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                        className={`h-full rounded-full ${
                          bar.highlight
                            ? "bg-gradient-to-r from-cyan-400 to-emerald-400 shadow-[0_0_18px_rgba(16,185,129,0.45)]"
                            : "bg-slate-600/70"
                        }`}
                      />
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-slate-400">{bar.note}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Reproducibility & Hardware Caveats */}
      <section className="mt-10 spatial-glass rounded-3xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold text-white">Reproducibility &amp; Honest Constraints</h2>
            <p className="mt-1 text-xs text-slate-400 sm:text-sm">{RESEARCH_DATA.hardware}</p>
          </div>
          <button
            type="button"
            onClick={() => copyText(RESEARCH_DATA.repro, "OS-CMS commands")}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-xs text-slate-200 transition hover:border-cyan-400/40"
          >
            <Copy className="h-3.5 w-3.5 text-cyan-400" />
            Copy CLI
          </button>
        </div>

        <pre className="mt-4 overflow-x-auto rounded-2xl border border-white/10 bg-[#060b16]/90 p-4 font-mono text-xs leading-relaxed text-slate-200">
          {RESEARCH_DATA.repro}
        </pre>

        <ul className="mt-4 space-y-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
          {RESEARCH_DATA.limitations.map((lim) => (
            <li key={lim} className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400" />
              <span>{lim}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
