"use client";

import React from "react";
import Link from "next/link";
import { FileDown, Search } from "lucide-react";
import { useLens } from "@/context/LensContext";
import { IDENTITY } from "@/data/portfolio";

export function Navbar() {
  const { lens, setLens, setCmdOpen, isMac } = useLens();

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6">
      <div className="spatial-glass mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 rounded-2xl px-3 sm:gap-3 sm:px-4">
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2.5"
          aria-label="X-ESTAL Nitish Home"
        >
          <span className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#0B132B]/90 p-1.5 ring-1 ring-cyan-400/40 shadow-[0_0_30px_rgba(6,182,212,0.28)] transition group-hover:ring-cyan-300/70">
            <img
              src="/xestal-logo-core.png"
              alt="X-ESTAL Logo"
              className="h-full w-full object-contain"
              width={28}
              height={28}
            />
          </span>
          <span className="flex items-center gap-2 font-display text-sm font-bold tracking-tight text-slate-50 sm:text-[15px]">
            <span className="whitespace-nowrap">X-ESTAL Nitish</span>
            <span className="relative flex h-2 w-2 shrink-0" title="System online">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.85)]" />
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <div
            className="flex items-center rounded-xl border border-white/10 bg-[#090F1F]/80 p-0.5"
            role="group"
            aria-label="Recruiter or Engineer Lens"
          >
            <button
              type="button"
              onClick={() => setLens("recruiter")}
              aria-pressed={lens === "recruiter"}
              className={`rounded-[9px] px-2 py-1 font-mono text-[10.5px] font-semibold transition sm:px-2.5 sm:text-[11px] ${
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
              className={`rounded-[9px] px-2 py-1 font-mono text-[10.5px] font-semibold transition sm:px-2.5 sm:text-[11px] ${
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
            className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#090F1F]/80 px-2.5 py-1.5 text-xs text-slate-300 transition hover:border-cyan-400/40 hover:text-white"
            aria-label="Open command palette"
          >
            <Search className="h-3.5 w-3.5 text-cyan-400" />
            <span className="hidden md:inline">Search</span>
            <kbd className="hidden rounded border border-white/15 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-slate-300 sm:inline">
              {isMac ? "⌘K" : "Ctrl+K"}
            </kbd>
          </button>

          <a
            href={IDENTITY.resumeFile}
            download="Nitish_Kumar_CV.pdf"
            className="hidden items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-3 py-1.5 text-xs font-semibold text-slate-950 shadow-[0_0_20px_rgba(6,182,212,0.24)] transition hover:brightness-110 sm:inline-flex"
          >
            <FileDown className="h-3.5 w-3.5" />
            Resume
          </a>
        </div>
      </div>
    </header>
  );
}
