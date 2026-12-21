"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

interface BootScreenProps {
  projectCount: number;
  repoCount: number;
}

interface BootStep {
  at: number;
  text: string;
  tag: string;
  tone?: "ok" | "warn";
}

export function BootScreen({ projectCount, repoCount }: BootScreenProps) {
  const [visible, setVisible] = useState(true);
  const [closing, setClosing] = useState(false);
  const [progress, setProgress] = useState(0);
  const dismissedRef = useRef(false);

  const steps: readonly BootStep[] = [
    { at: 0, text: "Opening my workbench...", tag: "OK", tone: "ok" },
    {
      at: 12,
      text: `Loading project files (${projectCount} curated · ${repoCount} repos)...`,
      tag: "DATA",
      tone: "ok",
    },
    { at: 28, text: "Waking up Arya (local voice + Qwen)...", tag: "LOCAL", tone: "warn" },
    { at: 50, text: "Starting the animation engine...", tag: "GSAP", tone: "ok" },
    { at: 74, text: "Ready.", tag: "GO", tone: "ok" },
  ];

  const dismiss = useCallback(() => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    setProgress(100);
    setClosing(true);
    window.dispatchEvent(new CustomEvent("sgc:bootdone"));
    window.setTimeout(() => {
      setVisible(false);
    }, 520);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      queueMicrotask(() => {
        dismissedRef.current = true;
        setVisible(false);
        window.dispatchEvent(new CustomEvent("sgc:bootdone"));
      });
      return;
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        dismiss();
      }
    };
    window.addEventListener("keydown", onKey);

    let raf = 0;
    let fontsDone = false;
    let current = 0;
    const start = performance.now();
    const minDuration = 1150;

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        fontsDone = true;
      });
    } else {
      fontsDone = true;
    }

    const tick = (now: number) => {
      if (dismissedRef.current) return;
      const elapsed = now - start;
      const timeFrac = Math.min(1, elapsed / minDuration);
      // Wait gently near 88% until fonts & document readiness settle (up to failsafe)
      const cap = fontsDone || elapsed > 1400 ? 100 : 88;
      const eased = 1 - Math.pow(1 - timeFrac, 2.2);
      current = Math.min(cap, Math.round(eased * 100));
      setProgress(current);

      if (current >= 100 && elapsed >= minDuration) {
        window.setTimeout(dismiss, 160);
        return;
      }
      raf = window.requestAnimationFrame(tick);
    };

    raf = window.requestAnimationFrame(tick);
    const failsafe = window.setTimeout(dismiss, 2400);

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(failsafe);
      window.removeEventListener("keydown", onKey);
    };
  }, [dismiss]);

  if (!visible) return null;

  return (
    <div
      className={`sgc-loader${closing ? " closing" : ""}`}
      role="status"
      aria-label="Loading S. Gnan Charan portfolio"
    >
      <div className="sgc-lcard">
        <div className="sgc-lhd">
          <span className="sgc-ldots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="sgc-los-title">SGC.OS</span>
          <span className="sgc-los-ver">V3 · VIZAG</span>
          <button
            type="button"
            className="sgc-lskip"
            onClick={dismiss}
            aria-label="Skip boot screen"
          >
            Skip
          </button>
        </div>

        <div className="sgc-lname" aria-hidden="true">
          <span>G</span>
          <span>N</span>
          <span>A</span>
          <span>N</span>
          <span className="dot">.</span>
        </div>

        <ol className="sgc-lboot">
          {steps
            .filter((s) => progress >= s.at)
            .map((step) => (
              <li key={step.text}>
                <span>{step.text}</span>
                <b className={step.tone === "warn" ? "w" : undefined}>{step.tag}</b>
              </li>
            ))}
        </ol>

        <div
          className="sgc-lbar"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
        >
          <i style={{ transform: `scaleX(${(progress / 100).toFixed(3)})` }} />
        </div>

        <div className="sgc-lfoot">
          <span>ESC OR CLICK SKIP ANYTIME</span>
          <b>LOADING {progress}%</b>
        </div>
      </div>

      {/* Personalized handwritten-style workspace stickers */}
      <span className="sgc-lstk s1" aria-hidden="true">
        LOCAL AI · VIZAG
      </span>
      <span className="sgc-lstk s2" aria-hidden="true">
        DEBIAN 13 TRIXIE
      </span>
      <span className="sgc-lstk s3" aria-hidden="true">
        ESP32 + BACKEND
      </span>
      <span className="sgc-lstk s4" aria-hidden="true">
        NIAT / NSRIT
      </span>
    </div>
  );
}
