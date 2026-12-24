"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Copy, ExternalLink, FileDown, Mail, Plus } from "lucide-react";
import { DECISIONS, IDENTITY } from "@/data/portfolio";
import { useLens } from "@/context/LensContext";

const CHANNELS = [
  { label: "GitHub", handle: "@XestalNitish", url: IDENTITY.links.github },
  { label: "LinkedIn", handle: "/in/nitish-kumar-ai", url: IDENTITY.links.linkedin },
  { label: "Streamlit Hub", handle: "user/xestalnitish", url: IDENTITY.links.streamlit },
  { label: "Docker Hub", handle: "u/xestalnitish", url: IDENTITY.links.docker },
  { label: "Instagram", handle: "@x_estal_nitish", url: IDENTITY.links.instagram },
];

export function ContactClient() {
  const { copyText } = useLens();
  const [openId, setOpenId] = useState<string | null>(DECISIONS[0].id);

  return (
    <div className="mx-auto max-w-6xl px-4 pb-28 pt-10 sm:px-6">
      {/* Engineering Decisions (DECISIONS.md) */}
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl">
          <div className="mb-2 font-mono text-[11px] uppercase tracking-widest text-cyan-400">
            DECISIONS.md · Engineering Tradeoffs
          </div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-5xl">
            Playbook &amp; Direct Connect
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            Three real architectural decisions shaping X-ESTAL Nitish systems — followed by direct hiring channels.
          </p>
        </div>
        <a
          href="https://github.com/XestalNitish/xestal-portfolio/blob/main/DECISIONS.md"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2 font-mono text-xs text-slate-200 hover:border-cyan-400/40"
        >
          View DECISIONS.md
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      <div className="mt-8 space-y-3">
        {DECISIONS.map((adr) => {
          const open = openId === adr.id;
          return (
            <div
              key={adr.id}
              className={`spatial-glass overflow-hidden rounded-2xl transition ${
                open ? "border-cyan-400/40" : ""
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenId(open ? null : adr.id)}
                aria-expanded={open}
                className="flex w-full items-start justify-between gap-4 p-5 text-left transition hover:bg-white/[0.03]"
              >
                <div>
                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-full border border-cyan-400/35 bg-cyan-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-cyan-300">
                      {adr.code}
                    </span>
                    <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
                      {adr.tag}
                    </span>
                  </div>
                  <h2 className="mt-2.5 font-display text-lg font-bold text-white">{adr.title}</h2>
                  <p className="mt-1 text-sm text-slate-300">{adr.summary}</p>
                </div>
                <Plus
                  className={`mt-1 h-5 w-5 shrink-0 text-cyan-300 transition-transform duration-200 ${
                    open ? "rotate-45" : ""
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {open && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-white/10 bg-[#080d1b]/65 px-5 pb-5 pt-4 space-y-2.5 text-sm leading-relaxed text-slate-300">
                      {adr.body.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                      <div className="pt-2 font-mono text-[11px] text-emerald-300">
                        Verified evidence: {adr.evidence}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Fast-Track Contact Hub */}
      <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="spatial-glass rounded-3xl p-6 sm:p-8 lg:col-span-7">
          <div className="font-mono text-[11px] uppercase tracking-widest text-emerald-400">
            Fast-Track Contact Hub
          </div>
          <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
            Let&apos;s build verifiable AI systems.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Open to AI Engineer internships, Agentic AI developer positions, junior LLM engineering roles, and Python AI application teams.
          </p>
          <div className="mt-3 font-mono text-xs text-slate-400">
            {IDENTITY.location} · Alt: {IDENTITY.emailSecondary}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => copyText(IDENTITY.email, IDENTITY.email)}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_0_24px_rgba(6,182,212,0.28)] transition hover:brightness-110"
            >
              <Copy className="h-4 w-4" />
              Copy Email ({IDENTITY.email})
            </button>
            <a
              href={IDENTITY.resumeFile}
              download="Nitish_Kumar_CV.pdf"
              className="spatial-glass inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-100 hover:border-cyan-400/40"
            >
              <FileDown className="h-4 w-4 text-emerald-300" />
              Download Resume
            </a>
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(IDENTITY.email)}&su=AI%20Engineering%20Inquiry%20-%20Nitish%20Kumar`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/10"
            >
              <Mail className="h-4 w-4 text-cyan-300" />
              Gmail Web ↗
            </a>
          </div>
        </div>

        <div className="spatial-glass rounded-3xl p-6 sm:p-8 lg:col-span-5">
          <div className="font-mono text-[11px] uppercase tracking-widest text-cyan-400">
            Verified Channels
          </div>
          <div className="mt-4 space-y-2.5">
            {CHANNELS.map((ch) => (
              <a
                key={ch.label}
                href={ch.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-white/10 bg-[#080d1b]/65 px-4 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-400/40 hover:bg-cyan-500/10 hover:text-cyan-200"
              >
                <span>{ch.label}</span>
                <span className="font-mono text-xs font-normal text-slate-400">{ch.handle} ↗</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
