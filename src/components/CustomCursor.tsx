"use client";

import React, { useEffect, useRef } from "react";

export function CustomCursor() {
  const curRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const ringPosRef = useRef<HTMLSpanElement>(null);
  const ringShapeRef = useRef<HTMLSpanElement>(null);
  const lblRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine =
      window.matchMedia("(pointer: fine)").matches &&
      window.matchMedia("(hover: hover)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    document.documentElement.classList.add("has-custom-cursor");

    const pos = { mx: -120, my: -120, rx: -120, ry: -120, active: false, down: false };
    let raf = 0;
    let lastTs = performance.now();
    let lastMode = "";
    let lastLabel = "";

    const applyTargetState = (target: HTMLElement | null) => {
      const cur = curRef.current;
      const lbl = lblRef.current;
      if (!cur || !lbl) return;

      const lab = target?.closest<HTMLElement>("[data-cur]");
      const hov = target?.closest("a, button, label, .kb-key, .dc");

      let nextMode = "idle";
      let nextLabel = "";

      if (lab && !(hov && hov !== lab && lab.contains(hov) && lab.dataset.cur === "drag")) {
        nextMode = "lbl";
        nextLabel = (lab.dataset.cur || "").toUpperCase();
      } else if (hov) {
        nextMode = "hov";
      }

      if (nextMode !== lastMode) {
        lastMode = nextMode;
        cur.classList.toggle("lbl", nextMode === "lbl");
        cur.classList.toggle("hov", nextMode === "hov");
      }
      if (nextLabel !== lastLabel) {
        lastLabel = nextLabel;
        lbl.textContent = nextLabel;
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(32, Math.max(4, now - lastTs));
      lastTs = now;
      // Frame-rate independent smooth short follow (~0.32 at 60Hz)
      const alpha = 1 - Math.pow(1 - 0.34, dt / 16.67);
      pos.rx += (pos.mx - pos.rx) * alpha;
      pos.ry += (pos.my - pos.ry) * alpha;

      if (ringPosRef.current) {
        ringPosRef.current.style.transform = `translate3d(${pos.rx.toFixed(1)}px, ${pos.ry.toFixed(1)}px, 0)`;
      }

      if (Math.abs(pos.mx - pos.rx) > 0.15 || Math.abs(pos.my - pos.ry) > 0.15) {
        raf = window.requestAnimationFrame(tick);
      } else {
        pos.rx = pos.mx;
        pos.ry = pos.my;
        if (ringPosRef.current) {
          ringPosRef.current.style.transform = `translate3d(${pos.rx.toFixed(1)}px, ${pos.ry.toFixed(1)}px, 0)`;
        }
        raf = 0;
      }
    };

    const kick = () => {
      if (!raf) {
        lastTs = performance.now();
        raf = window.requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      pos.mx = e.clientX;
      pos.my = e.clientY;
      if (!pos.active) {
        pos.active = true;
        pos.rx = pos.mx;
        pos.ry = pos.my;
      }
      // Primary dot tracks pointer with ZERO delay
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.mx}px, ${pos.my}px, 0)`;
      }
      applyTargetState(e.target as HTMLElement | null);
      kick();
    };

    let scrollScheduled = false;
    const onScroll = () => {
      if (scrollScheduled || !pos.active) return;
      scrollScheduled = true;
      window.requestAnimationFrame(() => {
        scrollScheduled = false;
        applyTargetState(document.elementFromPoint(pos.mx, pos.my) as HTMLElement | null);
      });
    };

    const onDown = () => {
      pos.down = true;
      curRef.current?.classList.add("down");
    };

    const onUp = () => {
      pos.down = false;
      curRef.current?.classList.remove("down");
    };

    const onLeave = () => {
      pos.mx = -120;
      pos.my = -120;
      pos.active = false;
      if (dotRef.current) {
        dotRef.current.style.transform = "translate3d(-120px, -120px, 0)";
      }
      kick();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerleave", onLeave);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={curRef} className="mcur" aria-hidden="true">
      <span ref={dotRef} className="dot" />
      <span ref={ringPosRef} className="ring-pos">
        <span ref={ringShapeRef} className="ring-shape">
          <span ref={lblRef} className="ring-lbl" />
        </span>
      </span>
    </div>
  );
}
