"use client";

import React from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { useApp } from "./AppContext";

export function TopBar() {
  const { lens, setLens, setCmdOpen, isMac } = useApp();

  return (
    <header className="sticky top-0 z-40 px-4 pt-3 sm:px-6">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 rounded-2xl px-3.5 sm:px-4 spatial-glass">
        <Link href="/" className="group flex items-center gap-2.5 shrink-0" aria-label="X-ESTAL Neural Canvas Home">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[#0b1328]/90 ring-1 ring-cyan-400/40 shadow-[0_0_20px_rgba(6,182,212,0.22)] transition group-hover:ring-cyan-300/70">
            <img
              src="/xestal-logo-core.png"
              alt="X-ESTAL"
              className="h-7 w-7 object-contain"
              width={28}
              height={28}
            />
          </span>
          <span className="flex items-center gap-1.5 font-display text-sm font-bold tracking-tight text-slate-50 sm:text-[15px]">
            X-ESTAL
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.8)]" />
            <span className="hidden font-mono text-[10px] font-medium tracking-widest text-cyan-300/80 sm:inline">
              NEURAL
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <div
            className="flex items-center rounded-xl border border-white/10 bg-[#0b1120]/70 p-0.5"
            role="group"
            aria-label="Portfolio Lens Toggle"
          >
            <button
              type="button"
              onClick={() => setLens("recruiter")}
              aria-pressed={lens === "recruiter"}
              className={`rounded-[9px] px-2.5 py-1 font-mono text-[11px] font-semibold transition ${
                lens === "recruiter"
                  ? "bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/40"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <span className="hidden sm:inline">Recruiter</span>
              <span className="sm:hidden">REC</span>
            </button>
            <button
              type="button"
              onClick={() => setLens("engineer")}
              aria-pressed={lens === "engineer"}
              className={`rounded-[9px] px-2.5 py-1 font-mono text-[11px] font-semibold transition ${
                lens === "engineer"
                  ? "bg-cyan-500/20 text-cyan-300 ring-1 ring-cyan-400/40"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <span className="hidden sm:inline">Engineer</span>
              <span className="sm:hidden">ENG</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setCmdOpen(true)}
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#0b1120]/70 px-2.5 py-1.5 text-xs text-slate-300 transition hover:border-cyan-400/40 hover:text-white"
            aria-label="Open command palette"
          >
            <Search className="h-3.5 w-3.5 text-cyan-400" />
            <span className="hidden md:inline">Search</span>
            <kbd className="hidden rounded border border-white/15 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-slate-300 sm:inline">
              {isMac ? "⌘K" : "Ctrl+K"}
            </kbd>
          </button>
        </div>
      </div>
    </header>
  );
}
