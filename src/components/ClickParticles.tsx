"use client";

import React, { useEffect, useRef } from "react";

interface Particle {
  el: SVGSVGElement;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vr: number;
  scale0: number;
  born: number;
  life: number;
}

const COLORS = ["#2949DB", "#F4D36C", "#EC573B", "#8FE3C0", "#FFFDF6"] as const;
const SHAPES = ["circle", "square", "sparkle"] as const;

function createParticleSvg(shape: (typeof SHAPES)[number], color: string): SVGSVGElement {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 16 16");
  svg.setAttribute("width", "14");
  svg.setAttribute("height", "14");
  svg.className.baseVal = "cp-item";

  const stroke = "#22211F";
  if (shape === "circle") {
    const c = document.createElementNS(ns, "circle");
    c.setAttribute("cx", "8");
    c.setAttribute("cy", "8");
    c.setAttribute("r", "4.8");
    c.setAttribute("fill", color);
    c.setAttribute("stroke", stroke);
    c.setAttribute("strokeWidth", "1.4");
    c.setAttribute("stroke-width", "1.4");
    svg.appendChild(c);
  } else if (shape === "square") {
    const r = document.createElementNS(ns, "rect");
    r.setAttribute("x", "3.2");
    r.setAttribute("y", "3.2");
    r.setAttribute("width", "9.6");
    r.setAttribute("height", "9.6");
    r.setAttribute("rx", "1.6");
    r.setAttribute("fill", color);
    r.setAttribute("stroke", stroke);
    r.setAttribute("stroke-width", "1.4");
    svg.appendChild(r);
  } else {
    const p = document.createElementNS(ns, "path");
    p.setAttribute("d", "M8 1 L9.9 6.1 L15 8 L9.9 9.9 L8 15 L6.1 9.9 L1 8 L6.1 6.1 Z");
    p.setAttribute("fill", color);
    p.setAttribute("stroke", stroke);
    p.setAttribute("stroke-width", "1.2");
    p.setAttribute("stroke-linejoin", "round");
    svg.appendChild(p);
  }
  return svg;
}

export function ClickParticles() {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const particles: Particle[] = [];
    let raf = 0;
    let lastNow = 0;

    let downInfo: {
      id: number;
      x: number;
      y: number;
      scrollY: number;
      time: number;
      moved: boolean;
    } | null = null;

    const tick = (now: number) => {
      const dt = Math.min(0.04, Math.max(0.004, (now - lastNow) / 1000));
      lastNow = now;

      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        const age = now - pt.born;
        if (age >= pt.life) {
          pt.el.remove();
          particles.splice(i, 1);
          continue;
        }
        const t = age / pt.life;
        pt.vy += 380 * dt; // subtle playful downward gravity
        pt.vx *= 1 - 1.6 * dt;
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.rot += pt.vr * dt;

        const op = t < 0.15 ? 1 : 1 - Math.pow((t - 0.15) / 0.85, 1.5);
        const sc = pt.scale0 * (1 - t * 0.38);

        pt.el.style.opacity = Math.max(0, op).toFixed(2);
        pt.el.style.transform = `translate3d(${(pt.x - 7).toFixed(1)}px, ${(pt.y - 7).toFixed(1)}px, 0) rotate(${pt.rot.toFixed(1)}deg) scale(${sc.toFixed(2)})`;
      }

      if (particles.length > 0) {
        raf = window.requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const spawnBurst = (cx: number, cy: number) => {
      if (mq.matches || document.hidden) return;
      // Keep active pool lightweight
      while (particles.length > 56) {
        const old = particles.shift();
        old?.el.remove();
      }

      const count = 8 + Math.floor(Math.random() * 6); // 8..13 particles
      const now = performance.now();

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
        const speed = 78 + Math.random() * 115;
        const color = COLORS[(i + Math.floor(Math.random() * COLORS.length)) % COLORS.length];
        const shape = SHAPES[i % SHAPES.length];
        const el = createParticleSvg(shape, color);
        el.style.transform = `translate3d(${(cx - 7).toFixed(1)}px, ${(cy - 7).toFixed(1)}px, 0)`;
        layer.appendChild(el);

        particles.push({
          el,
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 48,
          rot: Math.random() * 180,
          vr: (Math.random() - 0.5) * 420,
          scale0: 0.72 + Math.random() * 0.48,
          born: now,
          life: 480 + Math.random() * 200, // 480..680ms
        });
      }

      if (!raf) {
        lastNow = now;
        raf = window.requestAnimationFrame(tick);
      }
    };

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      downInfo = {
        id: e.pointerId,
        x: e.clientX,
        y: e.clientY,
        scrollY: window.scrollY,
        time: performance.now(),
        moved: false,
      };
    };

    const onMove = (e: PointerEvent) => {
      if (!downInfo || e.pointerId !== downInfo.id || downInfo.moved) return;
      if (
        Math.hypot(e.clientX - downInfo.x, e.clientY - downInfo.y) > 7 ||
        Math.abs(window.scrollY - downInfo.scrollY) > 6
      ) {
        downInfo.moved = true;
      }
    };

    const onUp = (e: PointerEvent) => {
      if (!downInfo || e.pointerId !== downInfo.id) return;
      const d = downInfo;
      downInfo = null;

      if (
        d.moved ||
        Math.hypot(e.clientX - d.x, e.clientY - d.y) > 7 ||
        Math.abs(window.scrollY - d.scrollY) > 6 ||
        performance.now() - d.time > 460
      ) {
        return;
      }
      if (document.querySelector(".dcard.drag") || document.documentElement.classList.contains("nav-locked")) {
        return;
      }
      spawnBurst(e.clientX, e.clientY);
    };

    const onCancel = () => {
      downInfo = null;
    };

    window.addEventListener("pointerdown", onDown, { passive: true, capture: true });
    window.addEventListener("pointermove", onMove, { passive: true, capture: true });
    window.addEventListener("pointerup", onUp, { passive: true, capture: true });
    window.addEventListener("pointercancel", onCancel, { passive: true, capture: true });

    return () => {
      window.removeEventListener("pointerdown", onDown, { capture: true });
      window.removeEventListener("pointermove", onMove, { capture: true });
      window.removeEventListener("pointerup", onUp, { capture: true });
      window.removeEventListener("pointercancel", onCancel, { capture: true });
      if (raf) window.cancelAnimationFrame(raf);
      particles.forEach((p) => p.el.remove());
    };
  }, []);

  return <div ref={layerRef} className="click-particles-layer" aria-hidden="true" />;
}
