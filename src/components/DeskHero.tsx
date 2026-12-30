"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const NOTES = [
  "build it locally first. worry about the cloud later.",
  "Currently tinkering with local Qwen & wake phrases. Again.",
  "if Debian still boots after MBR surgery, it's a win.",
];

interface TerminalLine {
  text: string;
  tone: "dim" | "kw" | "ok" | "warn";
}

interface DeskTerminalConfig {
  id: string;
  title: string;
  projectId: string;
  cmd: string;
  lines: TerminalLine[];
  showEndCursor?: boolean;
  hx: number;
  hy: number;
  rot: string;
  mobRot: string;
  delayMs: number;
}

const DESK_TERMINALS: DeskTerminalConfig[] = [
  {
    id: "openwrt",
    title: "OpenWrt · AAP4221ZY",
    projectId: "openwrt",
    cmd: "ssh root@openwrt",
    lines: [
      { text: "BusyBox / OpenWrt", tone: "dim" },
      { text: "> MT7981B detected", tone: "kw" },
      { text: "> Network interfaces ready", tone: "kw" },
      { text: "✓ Router online", tone: "ok" },
    ],
    hx: 640,
    hy: 680,
    rot: "-3deg",
    mobRot: "-1.4deg",
    delayMs: 320,
  },
  {
    id: "arya",
    title: "ARYA · Local Voice",
    projectId: "arya",
    cmd: "./arya",
    lines: [
      { text: "✓ Wake-word engine ready", tone: "ok" },
      { text: "✓ Local Qwen connected", tone: "ok" },
      { text: '> Listening for "Hey Arya..."', tone: "kw" },
    ],
    showEndCursor: true,
    hx: 1750,
    hy: 970,
    rot: "2.6deg",
    mobRot: "1.6deg",
    delayMs: 720,
  },
  {
    id: "homelab",
    title: "Homelab · Debian 13",
    projectId: "homelab",
    cmd: "docker service ls",
    lines: [
      { text: "> Jellyfin       Running", tone: "kw" },
      { text: "> Docker Swarm   Active", tone: "ok" },
      { text: "✓ Infrastructure online", tone: "ok" },
    ],
    hx: 650,
    hy: 1020,
    rot: "2deg",
    mobRot: "-1deg",
    delayMs: 1120,
  },
];

function TerminalWindowContent({
  term,
  onOpenProject,
}: {
  term: DeskTerminalConfig;
  onOpenProject: (projectId: string) => void;
}) {
  const [typedCount, setTypedCount] = useState(0);
  const [visibleLines, setVisibleLines] = useState(0);
  const [typingDone, setTypingDone] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cancelled = false;
    const timers: number[] = [];

    if (reduced) {
      timers.push(
        window.setTimeout(() => {
          if (cancelled) return;
          setTypedCount(term.cmd.length);
          setVisibleLines(term.lines.length);
          setTypingDone(true);
        }, 0)
      );
      return () => {
        cancelled = true;
        timers.forEach((id) => window.clearTimeout(id));
      };
    }

    const startTimer = window.setTimeout(() => {
      if (cancelled) return;
      let idx = 0;
      const typeNext = () => {
        if (cancelled) return;
        idx += 1;
        setTypedCount(idx);
        if (idx < term.cmd.length) {
          timers.push(window.setTimeout(typeNext, 42));
        } else {
          term.lines.forEach((_, lineIdx) => {
            timers.push(
              window.setTimeout(() => {
                if (cancelled) return;
                setVisibleLines(lineIdx + 1);
                if (lineIdx === term.lines.length - 1) {
                  setTypingDone(true);
                }
              }, 160 + lineIdx * 170)
            );
          });
        }
      };
      typeNext();
    }, term.delayMs);

    timers.push(startTimer);
    return () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [term.cmd, term.delayMs, term.lines]);

  const cmdShown = term.cmd.slice(0, typedCount);
  const showCmdCursor = typedCount < term.cmd.length;

  return (
    <>
      <div className="tbar">
        <span className="tbar-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <button
          type="button"
          className="tbar-proj"
          data-cur="open"
          aria-label={`Open ${term.title} project`}
          onClick={(e) => {
            e.stopPropagation();
            onOpenProject(term.projectId);
          }}
        >
          {term.title}
          <span className="tbar-arrow" aria-hidden="true">↗</span>
        </button>
        <span className="tbar-sim" title="Illustrative console preview">sample</span>
      </div>
      <div className="t-body">
        <div className="t-line t-cmd-line">
          <span className="t-prompt">$</span>{" "}
          <span className="cmd">{cmdShown}</span>
          {showCmdCursor && <span className="t-cursor" aria-hidden="true" />}
        </div>
        {term.lines.map((ln, idx) => (
          <div
            key={`${term.id}-ln-${idx}`}
            className={`t-line ${ln.tone} ${idx < visibleLines ? "is-vis" : "is-hid"}`}
          >
            {ln.text}
          </div>
        ))}
        {term.showEndCursor && (
          <div className={`t-line ${typingDone ? "is-vis" : "is-hid"}`}>
            <span className="t-cursor" aria-hidden="true" />
          </div>
        )}
        {!term.showEndCursor && typingDone && (
          <div className="t-line t-prompt-idle">
            <span className="t-prompt">$</span> <span className="t-cursor" aria-hidden="true" />
          </div>
        )}
      </div>
    </>
  );
}

function SlicedWord({ text, tone }: { text: string; tone: "cob" | "ink" }) {
  const slices = Array.from({ length: 8 }, (_, i) => i);
  return (
    <span className={`gl ${tone}`} data-t={text}>
      {text}
      {slices.map((i) => (
        <span
          key={i}
          className="sl"
          aria-hidden="true"
          data-t={text}
          style={{
            clipPath: `inset(${(i * 100) / 8}% -2% ${100 - ((i + 1) * 100) / 8}% -2%)`,
          }}
        />
      ))}
    </span>
  );
}

export function DeskHero({ avatarSrc, projectCount = 15 }: { avatarSrc: string; projectCount?: number }) {
  const wrapRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const panState = useRef({ bx: 0, by: 0, vx: 0, vy: 0, raf: 0, zTop: 40 });
  const [clockText, setClockText] = useState("--:-- IST");
  const [clockSub, setClockSub] = useState("tinkering on Debian");
  const [noteIdx, setNoteIdx] = useState(0);
  const [isPanning, setIsPanning] = useState(false);
  const [mobTopTerm, setMobTopTerm] = useState<string>("arya");

  const jitterSlices = (amt: number) => {
    const nameEl = nameRef.current;
    if (!nameEl) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    nameEl.querySelectorAll<HTMLElement>(".sl").forEach((s, i) => {
      const sign = i % 2 === 0 ? 1 : -1;
      const amp = ((i * 7) % 3 + 1) * 0.018 * amt * sign;
      s.style.transform = `translateX(${amp.toFixed(3)}em)`;
    });
  };

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const updateClock = () => {
      const str = fmt.format(new Date());
      const hr = parseInt(str.slice(0, 2), 10);
      setClockText(`${str} IST`);
      setClockSub(
        hr < 7
          ? "late-night Debian recovery?"
          : hr < 12
            ? "tea, code, local models"
            : hr < 17
              ? "at NIAT / NSRIT Vizag"
              : "building ARYA & backend routes"
      );
    };
    updateClock();
    const t = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(t);
  }, []);

  // Smart collision-free layout around the centerpiece name & arrows + responsive scaling
  const layoutBoard = () => {
    const wrap = stageRef.current ?? wrapRef.current;
    const board = boardRef.current;
    const nameEl = nameRef.current;
    const waysEl = board?.querySelector<HTMLElement>(".desk-ways");
    if (!wrap || !board || !nameEl || !waysEl) return;

    const mob = window.innerWidth < 700;
    const tiny = window.innerWidth <= 420;
    const tab = window.innerWidth < 1024;
    const compact = mob || tab;
    const z = tiny ? 0.45 : mob ? 0.52 : tab ? 0.72 : window.innerWidth < 1540 ? 0.85 : 0.96;
    board.style.setProperty("--z", String(z));

    const cards = Array.from(board.querySelectorAll<HTMLElement>(".dcard")).filter(
      (el) => el.offsetWidth > 0 && el.offsetHeight > 0
    );
    const W = wrap.clientWidth;
    const H = wrap.clientHeight;
    const vx = 1300 - W / 2;
    const vy = 900 - H / 2;
    const br = board.getBoundingClientRect();

    const relBox = (el: HTMLElement) => {
      const r = el.getBoundingClientRect();
      return {
        l: r.left - br.left,
        t: r.top - br.top,
        r: r.right - br.left,
        b: r.bottom - br.top,
      };
    };
    const grow = (b: { l: number; t: number; r: number; b: number }, p: number) => ({
      l: b.l - p,
      t: b.t - p,
      r: b.r + p,
      b: b.b + p,
    });
    const hit = (
      a: { l: number; t: number; r: number; b: number },
      b: { l: number; t: number; r: number; b: number }
    ) => a.l < b.r && a.r > b.l && a.t < b.b && a.b > b.t;

    const pad = mob ? 14 : 16;
    const rotSlack = mob ? 8 : 10;
    const haloEl = board.querySelector<HTMLElement>(".desk-center-halo") ?? nameEl;
    const dockObst = {
      l: vx + W / 2 - Math.min(380, W * 0.48),
      t: vy + H - (mob ? 92 : 84),
      r: vx + W / 2 + Math.min(380, W * 0.48),
      b: vy + H + 30,
    };
    const hudObst = {
      l: vx,
      t: vy + H - (mob ? 124 : 74),
      r: vx + (mob ? 160 : 180),
      b: vy + H + 20,
    };
    const obst = [
      grow(relBox(haloEl), mob ? 12 : 14),
      grow(relBox(nameEl), mob ? 14 : 14),
      grow(relBox(waysEl), mob ? 14 : 14),
      dockObst,
      hudObst,
    ];
    const view = {
      l: vx + pad + rotSlack,
      t: vy + pad + rotSlack * 0.7,
      r: vx + W - pad - rotSlack,
      b: vy + H - pad - rotSlack * 0.7,
    };
    const placed: Array<{ l: number; t: number; r: number; b: number }> = [];

    const items = cards.map((el) => {
      const rotMargin = compact ? 10 : 10;
      const cw = el.offsetWidth * z + rotMargin;
      const ch = el.offsetHeight * z + rotMargin;
      const x0 = el.offsetWidth / 2 - cw / 2;
      const y0 = el.offsetHeight / 2 - ch / 2;
      let px = parseFloat(el.dataset.hx || "1300");
      let py = parseFloat(el.dataset.hy || "900");
      const pri = parseInt(el.dataset.pri || "3", 10);
      // Intentional art-directed corner placement on compact viewports (no clipped edges)
      if (compact) {
        if (el.classList.contains("d-now")) {
          px = vx + 14;
          py = vy + 18;
        } else if (el.classList.contains("d-clock")) {
          px = vx + W - cw - 14;
          py = vy + 18;
        } else if (el.classList.contains("d-note") && !el.classList.contains("rose")) {
          px = vx + 16;
          py = vy + H - ch - (mob ? 132 : 96);
        } else if (el.classList.contains("d-pola")) {
          px = vx + W - cw - 16;
          py = vy + H - ch - (mob ? 84 : 88);
        }
      }
      return { el, cw, ch, x0, y0, px, py, pri };
    });

    items.sort((a, b) => a.pri - b.pri);

    const findSpot = (
      it: (typeof items)[number],
      reg: { l: number; t: number; r: number; b: number },
      exclude: { l: number; t: number; r: number; b: number } | null,
      step: number
    ) => {
      let best: { l: number; t: number; r: number; b: number } | null = null;
      let bestScore = Infinity;
      for (let y = reg.t; y + it.ch <= reg.b; y += step) {
        for (let x = reg.l; x + it.cw <= reg.r; x += step) {
          const r = { l: x, t: y, r: x + it.cw, b: y + it.ch };
          if (
            obst.some((o) => hit(r, o)) ||
            placed.some((o) => hit(r, grow(o, compact ? 16 : 6))) ||
            (exclude && hit(r, exclude))
          ) {
            continue;
          }
          const score = (x - it.x0 - it.px) ** 2 + (y - it.y0 - it.py) ** 2;
          if (score < bestScore) {
            bestScore = score;
            best = r;
          }
        }
      }
      return best;
    };

    const offscreen: typeof items = [];
    const maxHeroInView = mob ? 4 : tab ? 6 : items.length;
    let placedInView = 0;
    items.forEach((it) => {
      if (placedInView < maxHeroInView) {
        const r = findSpot(it, view, null, mob ? 12 : 16);
        if (r) {
          placed.push(r);
          placedInView++;
          it.el.style.left = `${Math.round(r.l - it.x0)}px`;
          it.el.style.top = `${Math.round(r.t - it.y0)}px`;
          return;
        }
      }
      offscreen.push(it);
    });

    offscreen.forEach((it) => {
      const r = findSpot(it, { l: 80, t: 80, r: 2520, b: 1720 }, grow(view, 92), 28);
      if (r) {
        placed.push(r);
        it.el.style.left = `${Math.round(r.l - it.x0)}px`;
        it.el.style.top = `${Math.round(r.t - it.y0)}px`;
      }
    });
  };

  const placeBoard = () => {
    const wrap = stageRef.current ?? wrapRef.current;
    const board = boardRef.current;
    if (!wrap || !board) return;
    const mx = Math.max(0, (2600 - wrap.clientWidth) / 2 - 20);
    const my = Math.max(0, (1800 - wrap.clientHeight) / 2 - 20);
    panState.current.bx = Math.max(-mx, Math.min(mx, panState.current.bx));
    panState.current.by = Math.max(-my, Math.min(my, panState.current.by));
    board.style.transform = `translate3d(calc(-50% + ${panState.current.bx.toFixed(1)}px), calc(-50% + ${panState.current.by.toFixed(1)}px), 0)`;
  };

  useEffect(() => {
    let prevW = stageRef.current?.clientWidth ?? wrapRef.current?.clientWidth ?? window.innerWidth;
    let prevH = stageRef.current?.clientHeight ?? wrapRef.current?.clientHeight ?? window.innerHeight;

    placeBoard();
    layoutBoard();
    jitterSlices(0.08);
    wrapRef.current?.classList.add("desk-laid");

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const board = boardRef.current;
    if (board && !reduced) {
      const cards = board.querySelectorAll(".dcard");
      gsap.from(cards, {
        opacity: 0,
        y: 16,
        duration: 0.55,
        stagger: { each: 0.024, from: "random" },
        ease: "power2.out",
        clearProps: "transform,opacity",
      });
    }

    const onResize = () => {
      const w = stageRef.current?.clientWidth ?? wrapRef.current?.clientWidth ?? window.innerWidth;
      const h = stageRef.current?.clientHeight ?? wrapRef.current?.clientHeight ?? window.innerHeight;
      // Ignore minor vertical browser-chrome resizes on mobile to avoid mid-scroll jumps
      if (w === prevW && Math.abs(h - prevH) < 120) return;
      prevW = w;
      prevH = h;
      placeBoard();
      layoutBoard();
    };
    window.addEventListener("resize", onResize);
    if (document.fonts) {
      document.fonts.ready.then(() => {
        layoutBoard();
      });
    }

    // Gentle 3D tilt following cursor
    const wrap = wrapRef.current;
    let tiltRaf = 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    const tiltTick = () => {
      cx += (tx - cx) * 0.14;
      cy += (ty - cy) * 0.14;
      if (board) {
        board.style.setProperty("--mx", cx.toFixed(3));
        board.style.setProperty("--my", cy.toFixed(3));
      }
      tiltRaf =
        Math.abs(tx - cx) + Math.abs(ty - cy) > 0.002
          ? window.requestAnimationFrame(tiltTick)
          : 0;
    };

    const onTilt = (e: PointerEvent) => {
      if (!wrap || reduced || !fine) return;
      const r = wrap.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width) * 2 - 1;
      ty = ((e.clientY - r.top) / r.height) * 2 - 1;
      if (!tiltRaf) tiltRaf = window.requestAnimationFrame(tiltTick);
    };

    const pan = panState.current;
    wrap?.addEventListener("pointermove", onTilt, { passive: true });
    return () => {
      window.removeEventListener("resize", onResize);
      wrap?.removeEventListener("pointermove", onTilt);
      if (tiltRaf) window.cancelAnimationFrame(tiltRaf);
      if (pan.raf) window.cancelAnimationFrame(pan.raf);
    };
  }, []);

  const activeCleanRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      activeCleanRef.current?.();
    };
  }, []);

  const handleWrapPointerDown = (e: React.PointerEvent<HTMLElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest("button, a, .paper-btn")) return;

    const touch = e.pointerType === "touch";
    const card = target.closest<HTMLElement>(".dcard");
    if (card) {
      if (!touch) {
        e.preventDefault();
        card.setPointerCapture(e.pointerId);
        card.style.zIndex = String(++panState.current.zTop);
      }
      const sx = e.clientX;
      const sy = e.clientY;
      const startL = parseFloat(card.style.left) || 0;
      const startT = parseFloat(card.style.top) || 0;
      let moved = false;
      let touchDragging = false;
      let abortedForScroll = false;

      const mv = (ev: PointerEvent) => {
        if (abortedForScroll) return;
        const dx = ev.clientX - sx;
        const dy = ev.clientY - sy;
        if (touch && !touchDragging) {
          if (Math.abs(dy) > 8 && Math.abs(dy) >= Math.abs(dx)) {
            // Vertical touch intent: yield immediately to native page scrolling
            abortedForScroll = true;
            up();
            return;
          }
          if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.4) {
            touchDragging = true;
            card.classList.add("drag");
            card.style.zIndex = String(++panState.current.zTop);
          } else {
            return;
          }
        }
        if (!moved && Math.hypot(dx, dy) > 4) {
          moved = true;
          card.classList.add("drag");
        }
        if (moved) {
          const nextL = Math.max(40, Math.min(2560 - card.offsetWidth, startL + dx));
          const nextT = Math.max(40, Math.min(1760 - card.offsetHeight, startT + dy));
          card.style.left = `${nextL}px`;
          card.style.top = `${nextT}px`;
        }
      };

      const up = () => {
        card.classList.remove("drag");
        card.removeEventListener("pointermove", mv);
        card.removeEventListener("pointerup", up);
        card.removeEventListener("pointercancel", up);
        activeCleanRef.current = null;
        if (!moved && !abortedForScroll) {
          card.style.zIndex = String(++panState.current.zTop);
          if (card.dataset.action === "note") {
            setNoteIdx((i) => (i + 1) % NOTES.length);
          } else if (card.dataset.jump) {
            jumpTo(card.dataset.jump);
          }
        }
      };

      activeCleanRef.current = up;
      card.addEventListener("pointermove", mv);
      card.addEventListener("pointerup", up);
      card.addEventListener("pointercancel", up);
      return;
    }

    // Do not hijack touch background swipes on mobile so native vertical page scroll never stalls
    if (touch) return;

    // Pan the explorable 2600x1800 canvas with inertia (desktop/mouse)
    window.cancelAnimationFrame(panState.current.raf);
    const startX = e.clientX;
    const startY = e.clientY;
    const startBx = panState.current.bx;
    const startBy = panState.current.by;
    let lastX = e.clientX;
    let lastY = e.clientY;
    panState.current.vx = 0;
    panState.current.vy = 0;
    setIsPanning(true);

    const wrap = wrapRef.current;
    if (wrap) wrap.setPointerCapture(e.pointerId);

    const onPanMove = (ev: PointerEvent) => {
      panState.current.bx = startBx + (ev.clientX - startX);
      panState.current.by = startBy + (ev.clientY - startY);
      panState.current.vx = ev.clientX - lastX;
      panState.current.vy = ev.clientY - lastY;
      lastX = ev.clientX;
      lastY = ev.clientY;
      placeBoard();
      if (Math.abs(panState.current.vx) > 10) jitterSlices(2.2);
    };

    const onPanUp = () => {
      setIsPanning(false);
      jitterSlices(0.08);
      wrap?.removeEventListener("pointermove", onPanMove);
      wrap?.removeEventListener("pointerup", onPanUp);
      wrap?.removeEventListener("pointercancel", onPanUp);
      activeCleanRef.current = null;
      wrap?.removeEventListener("pointerup", onPanUp);
      wrap?.removeEventListener("pointercancel", onPanUp);

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const glide = () => {
        panState.current.vx *= 0.92;
        panState.current.vy *= 0.92;
        panState.current.bx += panState.current.vx;
        panState.current.by += panState.current.vy;
        placeBoard();
        if (Math.abs(panState.current.vx) + Math.abs(panState.current.vy) > 0.35) {
          panState.current.raf = window.requestAnimationFrame(glide);
        }
      };
      panState.current.raf = window.requestAnimationFrame(glide);
    };

    wrap?.addEventListener("pointermove", onPanMove);
    wrap?.addEventListener("pointerup", onPanUp);
    wrap?.addEventListener("pointercancel", onPanUp);
  };

  const resetDesk = () => {
    window.cancelAnimationFrame(panState.current.raf);
    panState.current.bx = 0;
    panState.current.by = 0;
    panState.current.vx = 0;
    panState.current.vy = 0;
    placeBoard();
    layoutBoard();
  };

  const jumpTo = (id: string) => {
    window.dispatchEvent(new CustomEvent("sgc:nav", { detail: { id } }));
  };

  const openProjectFromTerm = (projectId: string) => {
    window.dispatchEvent(new CustomEvent("sgc:open-project", { detail: { id: projectId } }));
    jumpTo("work");
  };

  return (
    <section
      id="top"
      ref={wrapRef}
      className="desk-wrap"
      aria-label="Interactive spatial desk. Drag objects or pan the board."
    >
      <div
        ref={stageRef}
        className="desk-stage"
        data-cur={isPanning ? "pan" : "drag"}
        onPointerDown={handleWrapPointerDown}
      >
      <div ref={boardRef} className="spatial-board">
        {/* Centerpiece Anchor */}
        <div className="desk-center">
          <div className="desk-center-halo">
            <h1
              ref={nameRef}
              className="sliced-name"
              aria-label="Gnan Charan."
              onPointerEnter={() => jitterSlices(1.8)}
              onPointerLeave={() => jitterSlices(0.08)}
            >
              <SlicedWord text="Gnan" tone="cob" />{" "}
              <SlicedWord text="Charan." tone="ink" />
            </h1>
            <p className="desk-sub">
              I like making things work — mostly locally, sometimes loudly.
            </p>
            <div className="desk-ways">
              <button type="button" className="desk-way u" onClick={() => jumpTo("about")}>
                <svg width="14" height="24" viewBox="0 0 14 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M7 23V2M2 7l5-5 5 5" />
                </svg>
                about me
              </button>
              <button type="button" className="desk-way l" onClick={() => jumpTo("work")}>
                <svg width="30" height="14" viewBox="0 0 30 14" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M29 7H2M7 2L2 7l5 5" />
                </svg>
                work
              </button>
              <span className="desk-dragme">
                <svg width="16" height="16" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M9 1v16M1 9h16M6 4l3-3 3 3M6 14l3 3 3-3M4 6L1 9l3 3M14 6l3 3-3 3" />
                </svg>
                DRAG TO MOVE
              </span>
              <button type="button" className="desk-way r" onClick={() => jumpTo("outside")}>
                outside work
                <svg width="30" height="14" viewBox="0 0 30 14" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M1 7h27M23 2l5 5-5 5" />
                </svg>
              </button>
              <button type="button" className="desk-way d" onClick={() => jumpTo("journey")}>
                the journey
                <svg width="14" height="24" viewBox="0 0 14 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M7 1v21M2 17l5 5 5-5" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Interactive tactile spatial objects */}
        <div className="dcard d-now" data-cur="move" data-hx="980" data-hy="530" data-pri="1" style={{ "--r": "-3deg" } as React.CSSProperties}>
          <span className="pulse-dot" aria-hidden="true" />
          currently building
          <b>ARYA — local voice + Qwen + Home Assistant</b>
        </div>

        <div className="dcard d-clock" data-cur="move" data-hx="1340" data-hy="510" data-pri="1" style={{ "--r": "2deg" } as React.CSSProperties}>
          <small>LOCAL TIME · VIZAG</small>
          <b>{clockText}</b>
          <span>{clockSub}</span>
        </div>

        <div className="dcard d-pola" data-cur="move" data-hx="1720" data-hy="620" data-pri="0" style={{ "--r": "5deg" } as React.CSSProperties}>
          <div className="crop">
            <img src={avatarSrc} alt="Portrait of S. Gnan Charan" width={190} height={190} fetchPriority="high" />
          </div>
          <p>this is me (on paper)</p>
        </div>

        <div className="dcard d-note" data-cur="move" data-action="note" data-hx="1140" data-hy="1170" data-pri="1" style={{ "--r": "-6deg" } as React.CSSProperties}>
          {NOTES[noteIdx]}
        </div>

        {DESK_TERMINALS.map((term) => (
          <div
            key={term.id}
            className={`dcard d-term d-term-${term.id}`}
            data-cur="move"
            data-hx={term.hx}
            data-hy={term.hy}
            data-pri="0"
            style={{ "--r": term.rot } as React.CSSProperties}
          >
            <TerminalWindowContent term={term} onOpenProject={openProjectFromTerm} />
          </div>
        ))}

        <div className="dcard d-ticket" data-cur="move" data-jump="about" data-hx="1580" data-hy="530" data-pri="1" style={{ "--r": "4deg" } as React.CSSProperties}>
          <small>FIELD PASS · VIZAG</small>
          <b>NIAT / NSRIT</b>
          <small>AI &amp; ML · local models · backend</small>
        </div>

        <div className="dcard d-folder" data-cur="move" data-jump="work" data-hx="920" data-hy="1160" data-pri="1" style={{ "--r": "-3deg" } as React.CSSProperties}>
          <svg viewBox="0 0 150 118" width="150" height="118" aria-hidden="true">
            <path d="M6 20a10 10 0 0110-10h38l12 12h68a10 10 0 0110 10v72a10 10 0 01-10 10H16A10 10 0 016 104z" fill="#4865EA" stroke="#22211F" strokeWidth="3" />
            <path d="M6 38a10 10 0 0110-10h118a10 10 0 0110 10v66a10 10 0 01-10 10H16A10 10 0 016 104z" fill="#2949DB" stroke="#22211F" strokeWidth="3" />
            <text x="75" y="84" textAnchor="middle" style={{ font: "28px sans-serif", fontWeight: 900, fill: "#FFFDF6" }}>
              {projectCount}
            </text>
          </svg>
          <b>projects/ ↗</b>
        </div>

        <div className="dcard d-mini" data-cur="move" data-jump="how-i-build" data-hx="1720" data-hy="1140" data-pri="1" style={{ "--r": "4deg" } as React.CSSProperties}>
          <svg viewBox="0 0 216 110" width="216" height="110" aria-label="Original ESP32 board drawing">
            <rect width="216" height="110" fill="#E4E9D9" />
            <rect x="34" y="14" width="148" height="82" rx="4" fill="#8C9C78" stroke="#22211F" strokeWidth="2" />
            <rect x="82" y="30" width="52" height="48" fill="#22211F" />
            <rect x="44" y="38" width="20" height="32" fill="#D9D6CC" stroke="#22211F" strokeWidth="1.5" />
            <circle cx="160" cy="54" r="6" fill="#EC573B" stroke="#22211F" strokeWidth="1.5" />
          </svg>
          <p>
            <b>ESP-WROOM-32</b> · Marauder &amp; bench
          </p>
        </div>

        <div className="dcard d-sticker round" data-cur="move" data-hx="650" data-hy="1180" data-pri="2" style={{ "--r": "-8deg" } as React.CSSProperties}>
          <b>127.0.0.1</b>
          <small>LOCAL AI · NO CLOUD BILLS</small>
        </div>

        <div className="dcard d-sticker pill" data-cur="move" data-hx="1480" data-hy="1240" data-pri="2" style={{ "--r": "3deg" } as React.CSSProperties}>
          <b>git status</b>
          <small>BRANCH: FIGURING-IT-OUT</small>
        </div>

        <div className="dcard d-sticker chat" data-cur="move" data-hx="1920" data-hy="860" data-pri="2" style={{ "--r": "5deg" } as React.CSSProperties}>
          <p className="a">Wake: &ldquo;Hey Arya&rdquo;</p>
          <p className="b">Local Qwen: listening</p>
        </div>

        <div className="dcard d-mini" data-cur="move" data-hx="460" data-hy="960" data-pri="3" style={{ "--r": "6deg" } as React.CSSProperties}>
          <svg viewBox="0 0 216 104" width="216" height="104" aria-hidden="true">
            <rect width="216" height="104" fill="#FFFDF6" />
            <circle cx="62" cy="52" r="26" fill="#F4D36C" stroke="#22211F" strokeWidth="2" />
            <circle cx="154" cy="52" r="26" fill="#2949DB" stroke="#22211F" strokeWidth="2" />
            <path d="M90 52h36" stroke="#EC573B" strokeWidth="3" strokeDasharray="5 4" />
          </svg>
          <p>
            <b>MediGuide AI</b> · local MedGemma
          </p>
        </div>

        <div className="dcard d-note rose" data-cur="move" data-hx="2050" data-hy="580" data-pri="3" style={{ "--r": "-5deg" } as React.CSSProperties}>
          also contributed backgrounds &amp; lighting to Ganesh: The Quest.
        </div>

        <div className="dcard d-sticker pill" data-cur="move" data-hx="500" data-hy="1380" data-pri="4" style={{ "--r": "-4deg", background: "#FFFDF6" } as React.CSSProperties}>
          <b>MBR SURVIVOR</b>
          <small>DEBIAN HOST STILL BOOTS</small>
        </div>
      </div>

      <div className="desk-hud-corner">
        <button type="button" className="paper-btn" onClick={resetDesk}>
          reset desk
        </button>
        <span className="desk-margin-note" aria-hidden="true">
          click yellow note · drag anywhere
        </span>
      </div>
      </div>

      {/* Mobile dedicated terminal stack (kept crisp & readable at >= 12px mono) */}
      <div className="desk-mob-terms" aria-label="Interactive illustrative project terminals">
        <div className="desk-mob-terms-head">
          <span className="desk-mob-kicker">workbench consoles</span>
          <span className="desk-mob-sub">illustrative outputs · tap title to inspect project</span>
        </div>
        <div className="desk-mob-terms-stack">
          {DESK_TERMINALS.map((term) => (
            <div
              key={`mob-${term.id}`}
              className={`d-term mob d-term-${term.id} ${mobTopTerm === term.id ? "is-top" : ""}`}
              style={{ "--mr": term.mobRot } as React.CSSProperties}
              onClick={() => setMobTopTerm(term.id)}
            >
              <TerminalWindowContent term={term} onOpenProject={openProjectFromTerm} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
