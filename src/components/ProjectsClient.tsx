"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ExternalLink, Search, X } from "lucide-react";
import { ALL_PROJECTS, ARCHIVE_REPOS, type AccentTone, type VaultItem } from "@/data/portfolio";
import { TiltCard } from "./TiltCard";

const CATS = ["All", "Flagships", "Agentic AI", "Quant & Finance", "Deep Learning"] as const;

const BADGE_TONE: Record<AccentTone, string> = {
  cyan: "border-cyan-400/35 bg-cyan-500/15 text-cyan-300",
  emerald: "border-emerald-400/35 bg-emerald-500/15 text-emerald-300",
  crimson: "border-rose-400/35 bg-rose-500/15 text-rose-300",
};

export function ProjectsClient() {
  const [cat, setCat] = useState<(typeof CATS)[number]>("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<VaultItem | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_PROJECTS.filter((v) => {
      const catOk =
        cat === "All"
          ? true
          : cat === "Flagships"
          ? Boolean(v.isFlagship)
          : v.category === cat;
      const qOk =
        !q ||
        `${v.name} ${v.category} ${v.description} ${v.metrics} ${v.stack.join(" ")} ${v.isFlagship ? "flagship" : ""}`
          .toLowerCase()
          .includes(q);
      return catOk && qOk;
    });
  }, [cat, query]);

  return (
    <div className="mx-auto max-w-6xl px-4 pb-28 pt-10 sm:px-6">
      <div className="max-w-3xl">
        <div className="mb-3 flex flex-wrap items-center gap-2.5">
          <span className="font-mono text-[11px] uppercase tracking-widest text-cyan-400">
            Unified Project Directory
          </span>
          <span className="inline-flex items-center rounded-full border border-emerald-400/35 bg-emerald-500/10 px-3 py-0.5 font-mono text-[10.5px] font-semibold text-emerald-300">
            {ALL_PROJECTS.length} Shipped AI &amp; Agentic Projects
          </span>
        </div>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-5xl">
          All Projects &amp; Systems
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
          Browse all 3 flagship production architectures alongside 6 Agentic AI, Quant &amp; Finance, and Deep Learning builds. Open flagship case studies directly or click any lab card to inspect details inside the slide-over drawer.
        </p>
      </div>

      {/* Animated Filter Pills + Live Search */}
      <div className="mt-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATS.map((c) => {
            const count =
              c === "All"
                ? ALL_PROJECTS.length
                : c === "Flagships"
                ? ALL_PROJECTS.filter((i) => i.isFlagship).length
                : ALL_PROJECTS.filter((i) => i.category === c).length;
            const active = cat === c;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className="relative rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold transition"
              >
                {active && (
                  <motion.span
                    layoutId="projects-filter-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500/25 to-emerald-500/20 ring-1 ring-cyan-400/50"
                  />
                )}
                <span className={`relative z-10 ${active ? "text-white" : "text-slate-400 hover:text-slate-200"}`}>
                  {c} ({count})
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search LangGraph, RAG, ONNX..."
            aria-label="Search projects"
            className="w-full rounded-xl border border-white/10 bg-[#0a1122]/75 py-2 pl-9 pr-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400/50 focus:outline-none"
          />
        </div>
      </div>

      {/* Unified Card Grid */}
      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => {
          const cardContent = (
            <>
              <div>
                <div className="flex flex-wrap gap-1.5">
                  {item.isFlagship && (
                    <span className="rounded-full border border-emerald-400/45 bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
                      ★ FLAGSHIP
                    </span>
                  )}
                  <span className="rounded-full border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-slate-300">
                    {item.category}
                  </span>
                  {!item.isFlagship && (
                    <span className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold ${BADGE_TONE[item.tone]}`}>
                      {item.badge}
                    </span>
                  )}
                </div>
                <h2 className="mt-3 break-words font-mono text-base font-bold text-white">
                  {item.name}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {item.description}
                </p>
                <div className="mt-3 font-mono text-[11px] font-semibold text-emerald-300">
                  {item.metrics}
                </div>
              </div>

              <div>
                <div className="mb-3 flex flex-wrap gap-1.5">
                  {item.stack.slice(0, 4).map((s) => (
                    <span key={s} className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-slate-300">
                      {s}
                    </span>
                  ))}
                </div>
                {item.isFlagship && item.caseStudyRoute ? (
                  <div className="flex items-center justify-between gap-2 border-t border-white/10 pt-3">
                    <Link
                      href={item.caseStudyRoute}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-500/20 px-3 py-1.5 font-mono text-[11px] font-semibold text-cyan-200 ring-1 ring-cyan-400/40 transition hover:bg-cyan-500/30"
                    >
                      Open Case Study
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                    {item.demoUrl ? (
                      <a
                        href={item.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[11px] font-semibold text-emerald-300 hover:underline"
                      >
                        ● Live ↗
                      </a>
                    ) : null}
                  </div>
                ) : (
                  <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[11px] text-cyan-300">
                    <span>Inspect Details →</span>
                    {item.demoUrl ? <span className="text-emerald-300">● Live</span> : <span className="text-slate-500">Repo</span>}
                  </div>
                )}
              </div>
            </>
          );

          if (item.isFlagship) {
            return (
              <TiltCard
                key={item.id}
                className="p-5 ring-1 ring-emerald-400/15"
              >
                <div className="flex h-full w-full flex-col justify-between gap-4">
                  {cardContent}
                </div>
              </TiltCard>
            );
          }

          return (
            <TiltCard
              key={item.id}
              onClick={() => setSelected(item)}
              className="cursor-pointer p-5"
            >
              <button
                type="button"
                className="flex h-full w-full flex-col justify-between gap-4 rounded-xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60"
              >
                {cardContent}
              </button>
            </TiltCard>
          );
        })}

        {filtered.length === 0 && (
          <div className="spatial-glass col-span-full rounded-2xl p-10 text-center font-mono text-xs text-slate-400">
            No projects match &ldquo;{query}&rdquo; in {cat}.
          </div>
        )}
      </div>

      {/* Additional Public Repositories */}
      <div className="spatial-glass mt-10 overflow-hidden rounded-3xl">
        <div className="border-b border-white/10 bg-white/[0.03] px-5 py-3 font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-400">
          Additional Public Repositories · Foundations &amp; Deterministic Pipelines
        </div>
        {ARCHIVE_REPOS.map((repo) => (
          <div
            key={repo.name}
            className="grid grid-cols-1 gap-2 border-b border-white/5 px-5 py-3.5 text-sm last:border-b-0 md:grid-cols-[230px_160px_1fr_auto] md:items-center md:gap-4"
          >
            <span className="break-words font-mono text-xs font-bold text-slate-100">{repo.name}</span>
            <span className="font-mono text-[11px] text-slate-500">{repo.category}</span>
            <span className="text-xs text-slate-300">{repo.note}</span>
            <a
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap font-mono text-xs font-semibold text-cyan-300 hover:underline"
            >
              GitHub ↗
            </a>
          </div>
        ))}
      </div>

      {/* Frosted-Glass Slide-Over Drawer (portaled above FloatingDock stacking context) */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {selected && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[110] flex justify-end bg-[#050914]/70 backdrop-blur-sm"
                onClick={() => setSelected(null)}
              >
                <motion.aside
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%" }}
                  transition={{ type: "spring", stiffness: 360, damping: 36 }}
                  onClick={(e) => e.stopPropagation()}
                  className="spatial-glass-strong flex h-full w-full max-w-md flex-col border-l border-white/15"
                  role="dialog"
                  aria-modal="true"
                  aria-label={selected.name}
                >
                  <div className="flex items-start justify-between gap-3 border-b border-white/10 p-5">
                    <div className="min-w-0">
                      <div className="mb-2 flex flex-wrap gap-1.5">
                        <span className="rounded-full border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-slate-300">
                          {selected.category}
                        </span>
                        <span className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold ${BADGE_TONE[selected.tone]}`}>
                          {selected.badge}
                        </span>
                      </div>
                      <h2 className="break-words font-mono text-lg font-bold text-white">{selected.name}</h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelected(null)}
                      className="rounded-xl border border-white/15 bg-white/5 p-2 text-slate-300 hover:border-rose-400/40 hover:text-rose-300"
                      aria-label="Close drawer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex-1 overflow-y-auto p-5">
                    <p className="text-sm leading-relaxed text-slate-200">{selected.description}</p>
                    <div className="mt-4 rounded-xl border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-2.5 font-mono text-xs font-semibold text-emerald-300">
                      {selected.metrics}
                    </div>

                    <div className="mt-5 font-mono text-[10px] uppercase tracking-widest text-cyan-300">
                      Engineering Notes &amp; Caveats
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{selected.engineerNote}</p>

                    <div className="mt-5 font-mono text-[10px] uppercase tracking-widest text-slate-400">
                      Stack
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {selected.stack.map((s) => (
                        <span key={s} className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-200">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2.5 border-t border-white/10 p-5">
                    {selected.demoUrl && (
                      <a
                        href={selected.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950"
                      >
                        Launch Live Demo
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                    <a
                      href={selected.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
                    >
                      Open GitHub Repository
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </motion.aside>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
