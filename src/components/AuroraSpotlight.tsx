"use client";

import React, { useEffect, useRef } from "react";

export function AuroraSpotlight() {
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = spotRef.current;
    if (!el) return;
    let raf = 0;
    let tx = 50;
    let ty = 32;
    let cx = 50;
    let cy = 32;

    const onMove = (e: MouseEvent) => {
      tx = (e.clientX / window.innerWidth) * 100;
      ty = (e.clientY / window.innerHeight) * 100;
    };

    const tick = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      el.style.background = `radial-gradient(640px circle at ${cx.toFixed(2)}% ${cy.toFixed(2)}%, rgba(6, 182, 212, 0.11), rgba(16, 185, 129, 0.04) 38%, transparent 70%)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 subtle-grid opacity-80" />
      <div
        className="aurora-cyan absolute -top-[18%] -left-[10%] h-[62vw] w-[62vw] max-h-[760px] max-w-[760px] rounded-full blur-[120px]"
        style={{ background: "radial-gradient(circle, rgba(6, 182, 212, 0.12) 0%, transparent 70%)" }}
      />
      <div
        className="aurora-emerald absolute -bottom-[20%] -right-[8%] h-[58vw] w-[58vw] max-h-[720px] max-w-[720px] rounded-full blur-[125px]"
        style={{ background: "radial-gradient(circle, rgba(16, 185, 129, 0.09) 0%, transparent 70%)" }}
      />
      <div
        className="aurora-crimson absolute top-[14%] right-[14%] h-[42vw] w-[42vw] max-h-[520px] max-w-[520px] rounded-full blur-[110px]"
        style={{ background: "radial-gradient(circle, rgba(244, 63, 94, 0.065) 0%, transparent 70%)" }}
      />
      <div ref={spotRef} className="absolute inset-0 transition-opacity duration-500" />
    </div>
  );
}
