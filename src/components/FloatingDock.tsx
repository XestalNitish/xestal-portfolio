"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Cpu, FlaskConical, Layers, Archive, Mail } from "lucide-react";

const DOCK_ITEMS = [
  { href: "/", label: "Core", icon: Cpu },
  { href: "/research", label: "Research", icon: FlaskConical },
  { href: "/systems", label: "Systems", icon: Layers },
  { href: "/projects", label: "Projects", icon: Archive },
  { href: "/contact", label: "Connect", icon: Mail },
];

export function FloatingDock() {
  const pathname = usePathname() || "/";

  return (
    <nav
      aria-label="Spatial Navigation Dock"
      className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 px-2 max-w-[calc(100vw-16px)]"
    >
      <div className="spatial-glass-strong flex items-center gap-1 rounded-2xl p-1.5 sm:gap-1.5 sm:rounded-full sm:px-2.5">
        {DOCK_ITEMS.map((item) => {
          const isActive =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="group relative flex flex-col items-center justify-center rounded-xl px-3 py-1.5 sm:flex-row sm:gap-2 sm:rounded-full sm:px-3.5 sm:py-2"
            >
              {isActive && (
                <motion.span
                  layoutId="dock-active-pill"
                  transition={{ type: "spring", stiffness: 430, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/20 to-emerald-500/20 ring-1 ring-cyan-400/40 sm:rounded-full"
                />
              )}
              <motion.span
                whileHover={{ scale: 1.18, y: -2 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: "spring", stiffness: 420, damping: 24 }}
                className="relative z-10 flex items-center"
              >
                <Icon
                  className={`h-4 w-4 transition ${
                    isActive ? "text-cyan-300" : "text-slate-400 group-hover:text-slate-100"
                  }`}
                />
              </motion.span>
              <span
                className={`relative z-10 font-mono text-[10px] font-semibold tracking-tight transition sm:text-[11px] ${
                  isActive ? "text-white" : "text-slate-400 group-hover:text-slate-100"
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
