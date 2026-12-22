"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const STATUS_LINES = [
  "AI & ML student at NIAT / NSRIT, Vizag.",
  "Currently building ARYA: wake phrases + local Qwen + Home Assistant.",
  "Debian 13 Trixie, MBR boot recovery, Docker Swarm & Jellyfin.",
  "ESP-WROOM-32 hardware tinkering & backend systems.",
];

const NAV_ITEMS = [
  { id: "top", label: "Desk" },
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "how-i-build", label: "Build" },
  { id: "numbers", label: "Numbers" },
  { id: "outside", label: "Outside" },
  { id: "tools", label: "Stack" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
] as const;

function NavIcon({ id }: { id: string }) {
  switch (id) {
    case "top":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="3.5" y="3.5" width="7" height="7" rx="1" />
          <rect x="13.5" y="3.5" width="7" height="7" rx="1" />
          <rect x="3.5" y="13.5" width="7" height="7" rx="1" />
          <path d="M13.5 17h7M17 13.5v7" />
        </svg>
      );
    case "about":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M3 5.5c3-1.3 6-1.3 9 .5 3-1.8 6-1.8 9-.5v13c-3-1.3-6-1.3-9 .5-3-1.8-6-1.8-9-.5z" />
          <path d="M12 6v13" />
        </svg>
      );
    case "work":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M3 7h6l2 2h10v10H3z" />
        </svg>
      );
    case "how-i-build":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M12 2.8 20.5 7.5v9L12 21.2 3.5 16.5v-9z" />
          <path d="M3.5 7.5 12 12l8.5-4.5M12 12v9.2" />
        </svg>
      );
    case "numbers":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M4 20h16" />
          <rect x="5.5" y="11" width="3" height="6" />
          <rect x="10.5" y="6" width="3" height="11" />
          <rect x="15.5" y="13.5" width="3" height="3.5" />
        </svg>
      );
    case "outside":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="5" y="6" width="12" height="14" rx="1" />
          <path d="M9 4h11v13" />
        </svg>
      );
    case "tools":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M12 3 21 8l-9 5-9-5z" />
          <path d="m3 12.5 9 5 9-5M3 16.5l9 5 9-5" />
        </svg>
      );
    case "journey":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="6" cy="18" r="2.2" />
          <circle cx="18" cy="6" r="2.2" />
          <path d="M8.2 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.8" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M4 5.5h16v10H10l-4.5 3.5v-3.5H4z" />
        </svg>
      );
  }
}

export function TopBarAndDock() {
  const [lineIndex, setLineIndex] = useState(0);
  const [swapping, setSwapping] = useState(false);
  const [activeId, setActiveId] = useState<string>("top");
  const [overDark, setOverDark] = useState(false);
  const progressBarRef = useRef<HTMLElement>(null);
  const pctRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const dockRef = useRef<HTMLElement>(null);
  const lensRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    const headerEl = headerRef.current;
    const dockEl = dockRef.current;
    if (!headerEl || !dockEl) return;

    const root = document.documentElement;
    let lastSig = "";

    const measure = () => {
      const topH = Math.max(40, Math.round(headerEl.getBoundingClientRect().height));
      const dockTop = dockEl.getBoundingClientRect().top;
      const winH = window.innerHeight || topH + 300;
      const dockClear = Math.max(54, Math.ceil(winH - dockTop + 8));
      const vvH = Math.round(window.visualViewport?.height || winH);
      const availH = Math.max(240, vvH - topH - dockClear);
      const sig = `${topH}|${dockClear}|${vvH}`;
      if (sig === lastSig) return;
      lastSig = sig;
      root.style.setProperty("--topbar-h", `${topH}px`);
      root.style.setProperty("--dock-clear", `${dockClear}px`);
      root.style.setProperty("--svh", `${vvH}px`);
      root.style.setProperty("--avail-h", `${availH}px`);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(headerEl);
    ro.observe(dockEl);
    window.addEventListener("resize", measure, { passive: true });
    window.visualViewport?.addEventListener("resize", measure, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.visualViewport?.removeEventListener("resize", measure);
    };
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setSwapping(true);
      window.setTimeout(() => {
        setLineIndex((prev) => (prev + 1) % STATUS_LINES.length);
        setSwapping(false);
      }, 260);
    }, 4400);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    let raf = 0;
    let lastActive = "top";

    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.max(0, Math.min(1, window.scrollY / max));

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${pct.toFixed(4)})`;
      }
      if (pctRef.current) {
        pctRef.current.textContent = `${Math.round(pct * 100)}%`;
      }

      let current = "top";
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= window.innerHeight * 0.45) {
          current = item.id;
        }
      }
      if (current !== lastActive) {
        lastActive = current;
        setActiveId(current);
      }
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    const onSyncScroll = () => {
      if (raf) {
        window.cancelAnimationFrame(raf);
        raf = 0;
      }
      update();
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    window.addEventListener("sgc:sync-scroll", onSyncScroll);
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("sgc:sync-scroll", onSyncScroll);
    };
  }, []);

  useEffect(() => {
    const syncTone = () => {
      if (activeId !== "about") {
        setOverDark(false);
        return;
      }
      const aboutEl = document.getElementById("about");
      setOverDark(Boolean(aboutEl && !aboutEl.classList.contains("lit")));
    };

    queueMicrotask(syncTone);
    const aboutEl = document.getElementById("about");
    if (!aboutEl) return;
    const obs = new MutationObserver(syncTone);
    obs.observe(aboutEl, { attributes: true, attributeFilter: ["class"] });
    return () => obs.disconnect();
  }, [activeId]);

  useEffect(() => {
    const link = linkRefs.current[activeId];
    const lens = lensRef.current;
    if (!link || !lens) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const x = link.offsetLeft;
    const w = link.offsetWidth;
    if (reduced) {
      gsap.set(lens, { x, width: w });
    } else {
      gsap.to(lens, {
        x,
        width: w,
        duration: 0.48,
        ease: "elastic.out(1, 0.8)",
        overwrite: "auto",
      });
    }
  }, [activeId]);

  return (
    <>
      <header ref={headerRef} className="topbar">
        <a className="topbar-id" href="#top" data-cur="home">
          <img src="./brand-mark.svg" alt="" width={20} height={20} />
          <span>S. Gnan Charan</span>
          <em>@sgnancharan</em>
        </a>

        <div className="topbar-whisper" aria-live="polite">
          <span className={swapping ? "out" : ""}>{STATUS_LINES[lineIndex]}</span>
        </div>

        <div className="topbar-seen" aria-label="Reading progress">
          <i ref={progressBarRef} style={{ transform: "scaleX(0)" }} aria-hidden="true" />
          <span>You&apos;ve seen</span>
          <strong ref={pctRef}>0%</strong>
        </div>
      </header>

      <nav
        ref={dockRef}
        className={`bottom-dock${overDark ? " over-dark" : ""}`}
        aria-label="Portfolio sections"
      >
        <i ref={lensRef} className="dock-lens" aria-hidden="true" />
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            ref={(el) => {
              linkRefs.current[item.id] = el;
            }}
            href={`#${item.id}`}
            aria-label={item.label}
            aria-current={activeId === item.id ? "true" : undefined}
          >
            <NavIcon id={item.id} />
            <span>{item.label}</span>
          </a>
        ))}
      </nav>
    </>
  );
}
