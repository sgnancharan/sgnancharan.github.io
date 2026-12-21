"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const BANDS = ["#22211F", "#2949DB", "#EC573B", "#F4D36C", "#F7F4EC"] as const;

const SECTION_LABELS: Record<string, string> = {
  top: "DESK",
  about: "ORIGIN",
  work: "WORK",
  "how-i-build": "WHAT I BUILD",
  numbers: "BY THE NUMBERS",
  outside: "OUTSIDE WORK",
  tools: "STACK",
  journey: "THE JOURNEY",
  contact: "SAY HI.",
};

export function useCinematicNav() {
  return (targetId: string) => {
    window.dispatchEvent(
      new CustomEvent("sgc:nav", { detail: { id: targetId } })
    );
  };
}

export function NavTransition() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const busyRef = useRef(false);

  useEffect(() => {
    const overlay = overlayRef.current;
    const backdrop = backdropRef.current;
    const labelEl = labelRef.current;
    if (!overlay || !backdrop || !labelEl) return;

    const bands = Array.from(overlay.querySelectorAll<HTMLElement>(".nav-band"));
    let unlockTimer = 0;

    const lockScroll = (locked: boolean) => {
      const docEl = document.documentElement;
      const coarse = window.matchMedia("(pointer: coarse)").matches;
      if (locked) {
        // Avoid overflow:hidden on mobile touch browsers to prevent iOS/Android momentum lockups;
        // touchmove + touch-action:none on .nav-curtain.active handles touch locking cleanly.
        if (!coarse) {
          const sbw = Math.max(0, window.innerWidth - docEl.clientWidth);
          if (sbw > 0) {
            document.body.style.paddingRight = `${sbw}px`;
          }
          docEl.classList.add("nav-locked");
        }
      } else {
        docEl.classList.remove("nav-locked");
        document.body.style.paddingRight = "";
      }
    };

    const blockScrollEvent = (e: Event) => {
      if (busyRef.current) e.preventDefault();
    };

    const blockScrollKeys = (e: KeyboardEvent) => {
      if (!busyRef.current) return;
      if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(e.key)) {
        e.preventDefault();
      }
    };

    window.addEventListener("wheel", blockScrollEvent, { passive: false });
    window.addEventListener("touchmove", blockScrollEvent, { passive: false });
    window.addEventListener("keydown", blockScrollKeys, { passive: false });

    const cleanupNow = () => {
      window.clearTimeout(unlockTimer);
      overlay.classList.remove("active");
      gsap.set(backdrop, { opacity: 0 });
      gsap.set(labelEl, { opacity: 0 });
      gsap.set(bands, { scaleY: 0 });
      busyRef.current = false;
      lockScroll(false);
    };

    const jumpToTarget = (targetId: string) => {
      const el = document.getElementById(targetId);
      if (!el) return;
      const docEl = document.documentElement;
      const headerH = targetId === "top" ? 0 : 46;
      const maxY = Math.max(0, docEl.scrollHeight - window.innerHeight);
      const rawY = el.getBoundingClientRect().top + window.scrollY - headerH;
      const y = Math.min(maxY, Math.max(0, Math.round(rawY)));

      const prevBehavior = docEl.style.scrollBehavior;
      docEl.style.scrollBehavior = "auto";
      window.scrollTo({ top: y, left: 0, behavior: "instant" as ScrollBehavior });
      docEl.style.scrollBehavior = prevBehavior;

      // Keep ScrollTrigger and floating chrome 100% synchronized while behind curtain
      ScrollTrigger.update();
      window.dispatchEvent(new CustomEvent("sgc:sync-scroll"));
    };

    const runTransition = (targetId: string) => {
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;

      // Cancel any interrupted nav timeline cleanly without leaking locks
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }
      window.clearTimeout(unlockTimer);

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        jumpToTarget(targetId);
        return;
      }

      const wasCovering = busyRef.current;
      busyRef.current = true;
      lockScroll(true);

      labelEl.textContent = SECTION_LABELS[targetId] ?? targetId.toUpperCase();
      overlay.classList.add("active");

      const tl = gsap.timeline({
        onComplete: () => {
          tlRef.current = null;
          cleanupNow();
        },
        onInterrupt: () => {
          tlRef.current = null;
        },
      });
      tlRef.current = tl;

      if (!wasCovering) {
        tl.set(bands, { scaleY: 0, transformOrigin: "50% 100%" })
          .set(backdrop, { opacity: 0 })
          .set(labelEl, { opacity: 0, y: 12, scale: 0.94 })
          .to(bands, {
            scaleY: 1,
            duration: 0.20,
            stagger: 0.022,
            ease: "power3.inOut",
          })
          // Full solid backing + section title guarantee zero seam leaks while jumping
          .to(backdrop, { opacity: 1, duration: 0.03 }, "-=0.03")
          .to(
            labelEl,
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.11,
              ease: "power2.out",
            },
            "-=0.10"
          );
      } else {
        // Rapid re-click mid-transition: snap straight behind opaque cover and retarget cleanly
        tl.set(bands, { scaleY: 1, transformOrigin: "50% 100%" })
          .set(backdrop, { opacity: 1 })
          .to(labelEl, { opacity: 1, y: 0, scale: 1, duration: 0.06, ease: "power2.out" });
      }

      // Jump & sync behind completely opaque veil, settle behind cover, then lift cleanly (~740ms total)
      tl.call(() => jumpToTarget(targetId))
        .to({}, { duration: 0.06 })
        .to(labelEl, {
          opacity: 0,
          y: -10,
          duration: 0.09,
          ease: "power2.in",
        })
        .set(bands, { transformOrigin: "50% 0%" })
        .set(backdrop, { opacity: 0 })
        .to(bands, {
          scaleY: 0,
          duration: 0.21,
          stagger: { each: 0.022, from: "end" },
          ease: "power3.inOut",
        });

      // Defensive watchdog guarantees scroll lock never gets stuck
      unlockTimer = window.setTimeout(cleanupNow, 1500);
    };

    const onCustomNav = (e: Event) => {
      const detail = (e as CustomEvent<{ id?: string }>).detail;
      if (detail?.id) runTransition(detail.id);
    };

    const onDocClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const link = target?.closest<HTMLAnchorElement>(
        ".bottom-dock a[href^='#'], .topbar-id[href^='#'], .site-footer a[href^='#']"
      );
      if (!link) return;
      const href = link.getAttribute("href");
      if (!href || !href.startsWith("#")) return;
      const id = href.slice(1);
      if (!document.getElementById(id)) return;
      e.preventDefault();
      if (window.location.hash !== href) {
        window.history.replaceState(null, "", href);
      }
      runTransition(id);
    };

    const onHashChange = () => {
      const id = window.location.hash.replace(/^#/, "");
      if (id && document.getElementById(id)) {
        runTransition(id);
      }
    };

    window.addEventListener("sgc:nav", onCustomNav);
    window.addEventListener("hashchange", onHashChange);
    document.addEventListener("click", onDocClick);

    return () => {
      if (tlRef.current) tlRef.current.kill();
      window.removeEventListener("wheel", blockScrollEvent);
      window.removeEventListener("touchmove", blockScrollEvent);
      window.removeEventListener("keydown", blockScrollKeys);
      window.removeEventListener("sgc:nav", onCustomNav);
      window.removeEventListener("hashchange", onHashChange);
      document.removeEventListener("click", onDocClick);
      cleanupNow();
    };
  }, []);

  return (
    <div ref={overlayRef} className="nav-curtain" aria-hidden="true">
      <div ref={backdropRef} className="nav-backdrop" />
      <div className="nav-bands">
        {BANDS.map((color, idx) => (
          <i key={idx} className="nav-band" style={{ background: color }} />
        ))}
      </div>
      <div ref={labelRef} className="nav-curtain-label" />
    </div>
  );
}
