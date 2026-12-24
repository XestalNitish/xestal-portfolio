"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Copy, ExternalLink, ShieldCheck, Sparkles } from "lucide-react";
import type { AccentTone, FlagshipSystem } from "@/data/portfolio";
import { useLens } from "@/context/LensContext";

const BADGE_TONE: Record<AccentTone, string> = {
  cyan: "border-cyan-400/35 bg-cyan-500/15 text-cyan-300",
  emerald: "border-emerald-400/35 bg-emerald-500/15 text-emerald-300",
  crimson: "border-rose-400/35 bg-rose-500/15 text-rose-300",
};

export function CaseStudyClient({ system }: { system: FlagshipSystem }) {
  const { lens, setLens, copyText } = useLens();
  const [stageId, setStageId] = useState(system.pipeline[0].id);

  const stage = system.pipeline.find((p) => p.id === stageId) ?? system.pipeline[0];

  return (
    <div className="mx-auto max-w-6xl px-4 pb-28 pt-10 sm:px-6">
      <Link
        href="/systems"
        className="mb-5 inline-flex items-center gap-1.5 font-mono text-xs text-slate-400 transition hover:text-cyan-300"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        All Flagship Systems
      </Link>

      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${BADGE_TONE[system.tone]}`}>
              {system.badge}
            </span>
            <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
              ● {system.status}
            </span>
          </div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-5xl">
            {system.name}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">{system.tagline}</p>
        </div>

        <div className="flex flex-wrap gap-2.5 shrink-0">
          <a
            href={system.liveDemoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_0_24px_rgba(16,185,129,0.28)] transition hover:brightness-110"
          >
            Launch Live Demo
            <ExternalLink className="h-4 w-4" />
          </a>
          <a
            href={system.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="spatial-glass inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-cyan-400/40"
          >
            GitHub
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          {system.dockerUrl && (
            <a
              href={system.dockerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/10"
            >
              {system.dockerImage ? "Docker Hub ↗" : "Streamlit Hub ↗"}
            </a>
          )}
        </div>
      </div>

      {/* Metrics Strip */}
      <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {system.metrics.map((m) => (
          <div key={m.k} className="spatial-glass rounded-2xl p-4">
            <div className="font-mono text-xl font-bold text-emerald-300 sm:text-2xl">{m.v}</div>
            <div className="mt-1 font-mono text-[11px] text-slate-400">{m.k}</div>
          </div>
        ))}
      </div>

      {/* Lens Adaptive Content */}
      <AnimatePresence mode="wait">
        {lens === "recruiter" ? (
          <motion.div
            key="recruiter"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="mt-8 space-y-6"
          >
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="spatial-glass rounded-3xl p-6">
                <div className="font-mono text-[10px] uppercase tracking-widest text-rose-300">
                  The Problem
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">{system.problem}</p>
              </div>
              <div className="spatial-glass rounded-3xl p-6">
                <div className="font-mono text-[10px] uppercase tracking-widest text-emerald-300">
                  Business &amp; Engineering Impact
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">{system.impact}</p>
              </div>
            </div>

            <div className="spatial-glass rounded-3xl p-6">
              <h2 className="font-display text-xl font-bold text-white">Key Verified Highlights</h2>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-300">
                {system.highlights.map((h) => (
                  <li key={h} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                {system.stack.map((s) => (
                  <span key={s} className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-200">
                    {s}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                <span className="text-xs text-slate-400">
                  Switch to <strong className="text-cyan-300">Engineer Lens</strong> for interactive pipeline diagram, Docker commands &amp; failure modes.
                </span>
                <button
                  type="button"
                  onClick={() => setLens("engineer")}
                  className="rounded-xl bg-cyan-500/20 px-4 py-2 font-mono text-xs font-semibold text-cyan-200 ring-1 ring-cyan-400/40 transition hover:bg-cyan-500/30"
                >
                  Open Engineer Lens →
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="engineer"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="mt-8 space-y-6"
          >
            {/* Interactive Pipeline Diagram */}
            <div className="spatial-glass rounded-3xl p-5 sm:p-6">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-cyan-400">
                    Engineer Lens · Interactive Architecture Pipeline
                  </div>
                  <h2 className="font-display text-xl font-bold text-white">
                    Deterministic Code vs. Model Reasoning
                  </h2>
                </div>
                <div className="flex gap-2 font-mono text-[10px]">
                  <span className="inline-flex items-center gap-1 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-0.5 text-cyan-300">
                    <ShieldCheck className="h-3 w-3" /> CODE
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-rose-400/30 bg-rose-500/10 px-2.5 py-0.5 text-rose-300">
                    <Sparkles className="h-3 w-3" /> MODEL
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
                {system.pipeline.map((p) => {
                  const active = p.id === stage.id;
                  const isLLM = p.type === "llm";
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setStageId(p.id)}
                      className={`rounded-2xl border p-3.5 text-left transition ${
                        active
                          ? isLLM
                            ? "border-rose-400/70 bg-rose-500/15 shadow-[0_0_24px_rgba(244,63,94,0.22)]"
                            : "border-cyan-400/70 bg-cyan-500/15 shadow-[0_0_24px_rgba(6,182,212,0.22)]"
                          : "border-white/10 bg-[#0a1122]/70 hover:border-white/25"
                      }`}
                    >
                      <div className="font-mono text-[10px] text-slate-400">
                        {p.step} · {isLLM ? "MODEL" : "CODE"}
                      </div>
                      <div className="mt-1 font-display text-sm font-bold text-white">{p.label}</div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 rounded-2xl border border-white/10 bg-[#080d1b]/80 p-4">
                <div className={`font-mono text-[11px] font-semibold ${stage.type === "llm" ? "text-rose-300" : "text-cyan-300"}`}>
                  Stage {stage.step} · {stage.label}
                </div>
                <p className="mt-1 text-sm text-slate-200">{stage.detail}</p>
                <div className="mt-2 font-mono text-xs text-emerald-300">
                  Guarantee: {stage.boundary}
                </div>
              </div>
            </div>

            {/* Docker / Setup + Eval Breakdown */}
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              <div className="spatial-glass rounded-3xl p-5 sm:p-6 lg:col-span-7">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-lg font-bold text-white">
                    {system.dockerImage ? "Docker Pull & Run" : "Local Setup"}
                  </h2>
                  <button
                    type="button"
                    onClick={() => copyText(system.dockerCmd, `${system.name} command`)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-slate-200 hover:border-cyan-400/40"
                  >
                    <Copy className="h-3 w-3 text-cyan-400" />
                    Copy
                  </button>
                </div>
                <pre className="mt-3 overflow-x-auto rounded-2xl border border-white/10 bg-[#060b16]/90 p-4 font-mono text-xs leading-relaxed text-cyan-100">
                  {system.dockerCmd}
                </pre>
              </div>

              <div className="spatial-glass rounded-3xl p-5 sm:p-6 lg:col-span-5">
                <h2 className="font-display text-lg font-bold text-white">Evaluation Breakdown</h2>
                <div className="mt-3 space-y-2.5">
                  {system.evalBreakdown.map((ev) => (
                    <div key={ev.label} className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs">
                      <span className="text-slate-400">{ev.label}</span>
                      <span className="text-right font-mono font-semibold text-emerald-300">{ev.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Failure Modes & Tradeoffs */}
            <div className="spatial-glass rounded-3xl p-5 sm:p-6">
              <h2 className="font-display text-lg font-bold text-white">Failure Modes &amp; Engineering Tradeoffs</h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                {system.failureModes.map((fm) => (
                  <li key={fm} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400" />
                    <span>{fm}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 rounded-2xl border border-rose-400/25 bg-rose-500/[0.07] p-4 text-sm text-slate-200">
                <strong className="text-rose-300">Key Tradeoff:</strong> {system.tradeoff}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
