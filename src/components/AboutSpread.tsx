"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ProfileData } from "@/lib/portfolio-data";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

const clamp = (v: number, min = 0, max = 1) => Math.max(min, Math.min(max, v));

function getBookOffset(el: HTMLElement, book: HTMLElement) {
  let x = 0;
  let y = 0;
  let cur: HTMLElement | null = el;
  while (cur && cur !== book) {
    x += cur.offsetLeft;
    y += cur.offsetTop;
    cur = cur.offsetParent as HTMLElement | null;
  }
  return { x, y };
}

export function AboutSpread({ profile }: { profile: ProfileData }) {
  const secRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const bookFitRef = useRef<HTMLDivElement>(null);
  const bookRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const measRef = useRef<SVGPathElement>(null);
  const headRef = useRef<SVGGElement>(null);
  const circleRef = useRef<SVGPathElement>(null);
  const badgeRef = useRef<HTMLSpanElement>(null);
  const tipRef = useRef<HTMLSpanElement>(null);

  const [lit, setLit] = useState(false);
  const litRef = useRef(false);

  const toggleLights = () => {
    setLit((prev) => {
      const next = !prev;
      litRef.current = next;
      return next;
    });
  };

  useEffect(() => {
    const sec = secRef.current;
    const sticky = stickyRef.current;
    const bookFit = bookFitRef.current;
    const book = bookRef.current;
    const canvas = canvasRef.current;
    const svgEl = svgRef.current;
    const pathEl = pathRef.current;
    const measEl = measRef.current;
    const headEl = headRef.current;
    const circleEl = circleRef.current;
    const badgeEl = badgeRef.current;
    const tipEl = tipRef.current;
    if (
      !sec ||
      !sticky ||
      !bookFit ||
      !book ||
      !canvas ||
      !svgEl ||
      !pathEl ||
      !measEl ||
      !headEl
    ) {
      return;
    }

    const ctx2d = canvas.getContext("2d");
    if (!ctx2d) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      queueMicrotask(() => {
        litRef.current = true;
        setLit(true);
      });
    }

    let tW = 0;
    let tH = 0;
    let tR = 190;
    let tLen = 0;
    let tPts: Array<[number, number]> = [];
    let tLastKey = -1;
    let tCur = reduced ? 1 : 0;
    let eCur = reduced ? 1 : 0;
    let tFollow = false;
    let tScale = 1;
    let tAvail = 0;
    let tHy = 0;
    let scrollRaf = 0;
    let rzTimer = 0;

    const setBadge = (ok: boolean) => {
      if (!badgeEl) return;
      badgeEl.textContent = ok ? "HOST VERIFIED" : "TRACING...";
      badgeEl.style.opacity = ok ? "1" : "0.32";
      badgeEl.style.transform = ok
        ? "rotate(10deg) scale(1)"
        : "rotate(18deg) scale(1.16)";
    };

    const drawTorch = (t: number, end: number) => {
      if (!tLen || !tPts.length) return;
      const key =
        Math.round(t * 4000) * 16 +
        Math.round(end * 12) * 2 +
        (litRef.current ? 1 : 0);
      if (key === tLastKey) return;
      tLastKey = key;

      const h = measEl.getPointAtLength(clamp(t) * tLen);
      tHy = h.y;
      headEl.setAttribute(
        "transform",
        `translate(${h.x.toFixed(1)} ${h.y.toFixed(1)})`
      );
      sec.classList.toggle("done", end >= 0.99);
      setBadge(t >= 0.94 || end >= 0.99);

      ctx2d.globalCompositeOperation = "source-over";
      ctx2d.clearRect(0, 0, tW, tH);
      if (litRef.current || end >= 0.995) return;

      const R = tR;
      const darkAlpha = clamp(0.62 * (1 - end), 0, 0.65);
      ctx2d.fillStyle = `rgba(10, 10, 16, ${darkAlpha.toFixed(3)})`;
      ctx2d.fillRect(0, 0, tW, tH);

      const paintDisc = (x: number, y: number, r: number, a: number, core = 0.58) => {
        const grad = ctx2d.createRadialGradient(x, y, 0, x, y, r);
        grad.addColorStop(0, `rgba(0, 0, 0, ${a})`);
        grad.addColorStop(core, `rgba(0, 0, 0, ${(a * 0.92).toFixed(3)})`);
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx2d.fillStyle = grad;
        ctx2d.fillRect(x - r, y - r, r * 2, r * 2);
      };

      // Erase darkness across visited trail & live zone so black ink stays 100% crisp
      ctx2d.globalCompositeOperation = "destination-out";
      const trailEndIdx = Math.round(clamp(t) * (tPts.length - 1));
      const stride = Math.max(2, Math.round((R * 0.28) / 8));
      const trailStrength = Math.min(0.68, 0.14 * stride);
      for (let i = 0; i < trailEndIdx; i += stride) {
        paintDisc(tPts[i][0], tPts[i][1], R * 0.88, trailStrength, 0.45);
      }
      // Full clear spotlight plateau around active text block (zero washed-out haze over letters)
      paintDisc(h.x, h.y, R, 1, 0.56);

      // Gentle edge warmth (negligible over center text so legibility is completely preserved)
      ctx2d.globalCompositeOperation = "source-over";
      const warm = ctx2d.createRadialGradient(h.x, h.y, R * 0.25, h.x, h.y, R);
      warm.addColorStop(0, "rgba(255, 245, 218, 0.02)");
      warm.addColorStop(0.7, "rgba(255, 236, 188, 0.06)");
      warm.addColorStop(1, "rgba(255, 236, 188, 0)");
      ctx2d.fillStyle = warm;
      ctx2d.fillRect(h.x - R, h.y - R, R * 2, R * 2);
    };

    const fitBook = () => {
      const cs = getComputedStyle(sticky);
      const av =
        sticky.clientHeight -
        parseFloat(cs.paddingTop) -
        parseFloat(cs.paddingBottom);
      const aw =
        sticky.clientWidth -
        parseFloat(cs.paddingLeft) -
        parseFloat(cs.paddingRight);
      const bw = book.offsetWidth;
      const bh = book.offsetHeight;
      if (!bw || !bh || !av || !aw) return;

      const sFit = Math.min(1, av / (bh * 1.03), aw / bw);
      tFollow = sFit < 0.64;
      tScale = tFollow ? Math.min(1, aw / bw) : sFit;
      tAvail = av;

      sticky.classList.toggle("tall", tFollow);
      const extraVh = tFollow
        ? Math.max(window.innerHeight * 2.1, bh * tScale * 1.65)
        : Math.max(window.innerHeight * 1.65, 1180);
      sec.style.setProperty("--oextra", `${Math.round(extraVh)}px`);

      bookFit.style.transformOrigin = tFollow ? "50% 0" : "50% 50%";
      if (tFollow) {
        const off = clamp(tHy * tScale - tAvail * 0.42, 0, Math.max(0, tH * tScale - tAvail));
        bookFit.style.transform = `translate3d(0, ${(-off).toFixed(1)}px, 0) scale(${tScale.toFixed(3)})`;
      } else {
        bookFit.style.transform = `scale(${tScale.toFixed(3)})`;
      }
    };

    const buildThread = () => {
      const W = book.offsetWidth;
      const H = book.offsetHeight;
      if (!W || !H) return;
      tW = W;
      tH = H;
      const isStacked = window.innerWidth <= 820;
      tR = isStacked
        ? Math.max(152, Math.min(215, W * 0.49))
        : Math.max(180, Math.min(268, Math.min(W / 2, H) * 0.42));

      const pts: Array<[number, number]> = [];

      const traceBaseline = (
        el: HTMLElement | null,
        dir: 1 | -1,
        extraY = 2
      ) => {
        if (!el || !el.offsetWidth || !el.offsetHeight) return;
        const o = getBookOffset(el, book);
        const w = el.offsetWidth;
        const h = el.offsetHeight;
        const y = o.y + h + extraY;
        const xL = o.x + 8;
        const xR = o.x + Math.min(w - 6, w * 0.88);
        if (dir > 0) {
          pts.push([xL, y], [o.x + w * 0.5, y + 2], [xR, y]);
        } else {
          pts.push([xR, y], [o.x + w * 0.5, y + 2], [xL, y]);
        }
      };

      // Left page reading flow: trace smoothly along baselines & outer gutters without cutting words
      const handEl = book.querySelector<HTMLElement>(".nb-hand");
      traceBaseline(handEl, 1, 3);

      const circWord = book.querySelector<HTMLElement>(".nb-circ");
      if (circWord && circWord.offsetWidth) {
        const co = getBookOffset(circWord, book);
        pts.push(
          [co.x + circWord.offsetWidth * 0.45, co.y + circWord.offsetHeight + 4],
          [co.x + circWord.offsetWidth * 0.92, co.y + circWord.offsetHeight + 2]
        );
      }

      const bigEl = book.querySelector<HTMLElement>(".nb-big");
      if (bigEl && bigEl.offsetWidth) {
        const bo = getBookOffset(bigEl, book);
        pts.push([bo.x + bigEl.offsetWidth + 8, bo.y + bigEl.offsetHeight * 0.65]);
        traceBaseline(bigEl, -1, 5);
      }

      const leftParas = Array.from(book.querySelectorAll<HTMLElement>(".nb-page.l .nb-hw"));
      let curRight = false; // previous traceBaseline(bigEl, -1) ended at left edge (xL)
      leftParas.forEach((pEl) => {
        const po = getBookOffset(pEl, book);
        // Curve along whichever side margin the path is currently resting on (zero diagonal cuts!)
        pts.push([
          curRight ? po.x + pEl.offsetWidth + 8 : po.x - 10,
          po.y + pEl.offsetHeight * 0.52,
        ]);
        const nextDir: 1 | -1 = curRight ? -1 : 1;
        traceBaseline(pEl, nextDir, 3);
        curRight = !curRight;
      });

      // Bridge cleanly across central spine toward right page
      const spineEl = book.querySelector<HTMLElement>(".nb-spine");
      const rightNote = book.querySelector<HTMLElement>(".nb-page.r .nb-lined");
      if (spineEl && rightNote) {
        const so = getBookOffset(spineEl, book);
        const ro = getBookOffset(rightNote, book);
        const lastPt = pts[pts.length - 1] || [so.x, ro.y];
        pts.push([
          so.x + spineEl.offsetWidth * 0.5,
          isStacked ? so.y + spineEl.offsetHeight * 0.5 : (lastPt[1] + ro.y) * 0.48,
        ]);
        pts.push([ro.x - 10, ro.y + rightNote.offsetHeight * 0.5]);
      }

      // Right page: underline the focus note box -> descend along checkbox rail -> underline last check item -> stamp corner
      traceBaseline(rightNote, 1, 6);

      const checks = Array.from(book.querySelectorAll<HTMLElement>(".nb-check li"));
      checks.forEach((liEl, idx) => {
        const lo = getBookOffset(liEl, book);
        pts.push([lo.x + 9, lo.y + liEl.offsetHeight * 0.5]);
        if (idx === checks.length - 1) {
          traceBaseline(liEl, 1, 4);
        }
      });

      const badge = book.querySelector<HTMLElement>(".nb-pola-stamp");
      if (badge && badge.offsetWidth) {
        const so = getBookOffset(badge, book);
        pts.push([so.x + badge.offsetWidth - 18, so.y - 4]);
      }

      if (pts.length < 2) return;

      // Smooth Catmull-Rom spline through all measured reading waypoints
      let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
      for (let i = 0; i < pts.length - 1; i++) {
        const p0 = pts[i - 1] || pts[i];
        const p1 = pts[i];
        const p2 = pts[i + 1];
        const p3 = pts[i + 2] || p2;
        const cp1x = p1[0] + (p2[0] - p0[0]) / 6;
        const cp1y = p1[1] + (p2[1] - p0[1]) / 6;
        const cp2x = p2[0] - (p3[0] - p1[0]) / 6;
        const cp2y = p2[1] - (p3[1] - p1[1]) / 6;
        d += ` C${cp1x.toFixed(1)} ${cp1y.toFixed(1)} ${cp2x.toFixed(1)} ${cp2y.toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
      }

      svgEl.setAttribute("viewBox", `0 0 ${W} ${H}`);
      pathEl.setAttribute("d", d);
      measEl.setAttribute("d", d);

      const L = measEl.getTotalLength();
      tLen = L;
      tPts = [];
      pathEl.style.strokeDasharray = `${L.toFixed(1)} ${(L + 12).toFixed(1)}`;
      pathEl.style.strokeDashoffset = `${(L * (1 - tCur)).toFixed(1)}`;

      for (let s = 0; s <= L; s += 8) {
        const q = measEl.getPointAtLength(s);
        tPts.push([q.x, q.y]);
      }

      const dpr = Math.min(window.devicePixelRatio || 1, tFollow ? 1.25 : 2);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
      tLastKey = -1;
      drawTorch(tCur, eCur);
    };

    const updateScroll = (force = false) => {
      scrollRaf = 0;
      const r = sec.getBoundingClientRect();
      if (!force && (r.bottom < -120 || r.top > window.innerHeight + 120)) return;

      const span = Math.max(1, r.height - (window.innerHeight - 46));
      const q = clamp((46 - r.top) / span);
      const tTarget = reduced ? 1 : clamp((q - 0.02) / 0.84);
      const eTarget = reduced ? 1 : clamp((q - 0.87) / 0.11);

      const jumpDist = Math.abs(tTarget - tCur);
      if (jumpDist > 0.34 || reduced) {
        tCur = tTarget;
        eCur = eTarget;
      } else {
        tCur += (tTarget - tCur) * 0.18;
        eCur += (eTarget - eCur) * 0.18;
        if (Math.abs(tTarget - tCur) < 0.0005) tCur = tTarget;
        if (Math.abs(eTarget - eCur) < 0.002) eCur = eTarget;
      }

      if (tLen) {
        pathEl.style.strokeDashoffset = `${(tLen * (1 - tCur)).toFixed(1)}`;
      }
      drawTorch(tCur, eCur);

      if (tipEl) {
        tipEl.style.opacity = q > 0.03 ? "0" : "1";
      }

      if (tFollow && tH > 0) {
        const off = clamp(tHy * tScale - tAvail * 0.42, 0, Math.max(0, tH * tScale - tAvail));
        bookFit.style.transform = `translate3d(0, ${(-off).toFixed(1)}px, 0) scale(${tScale.toFixed(3)})`;
      }

      if (
        !reduced &&
        (Math.abs(tTarget - tCur) > 0.0005 || Math.abs(eTarget - eCur) > 0.002)
      ) {
        scrollRaf = window.requestAnimationFrame(() => updateScroll(true));
      }
    };

    const scheduleScroll = () => {
      if (!scrollRaf) {
        scrollRaf = window.requestAnimationFrame(() => updateScroll(false));
      }
    };

    // Initial setup + circle mark animation
    if (circleEl) {
      const cLen = circleEl.getTotalLength();
      circleEl.style.strokeDasharray = `${cLen}`;
      circleEl.style.strokeDashoffset = reduced ? "0" : `${cLen}`;
    }

    let lastLayoutW = sticky.clientWidth;
    let lastLayoutH = sticky.clientHeight;

    fitBook();
    buildThread();
    updateScroll(true);

    const ro = new ResizeObserver(() => {
      const nw = sticky.clientWidth;
      const nh = sticky.clientHeight;
      // Ignore small height changes when mobile URL bars expand/collapse during touch scroll
      if (Math.abs(nw - lastLayoutW) < 2 && Math.abs(nh - lastLayoutH) < 120) return;
      lastLayoutW = nw;
      lastLayoutH = nh;
      window.clearTimeout(rzTimer);
      rzTimer = window.setTimeout(() => {
        fitBook();
        buildThread();
        updateScroll(true);
      }, 90);
    });
    ro.observe(book);
    ro.observe(sticky);

    if (document.fonts) {
      document.fonts.ready.then(() => {
        fitBook();
        buildThread();
        updateScroll(true);
      });
    }

    const gsapCtx = gsap.context(() => {
      if (!reduced && !window.matchMedia("(max-width: 820px)").matches) {
        gsap.fromTo(
          book,
          { rotateX: 34, scale: 0.91, transformPerspective: 1600 },
          {
            rotateX: 8,
            scale: 1,
            transformPerspective: 1600,
            ease: "none",
            scrollTrigger: {
              trigger: sec,
              start: "top bottom",
              end: "top 18%",
              scrub: true,
            },
          }
        );
      }

      if (circleEl && !reduced) {
        gsap.to(circleEl, {
          strokeDashoffset: 0,
          duration: 1.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sec,
            start: "top 68%",
            once: true,
          },
        });
      }

      if (!reduced) {
        gsap.to(sec.querySelectorAll(".origin-stk"), {
          rotate: (i: number) => [18, -16, 14, -20][i % 4],
          y: (i: number) => (i % 2 === 0 ? -42 : 42),
          ease: "none",
          scrollTrigger: {
            trigger: sec,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      }
    }, sec);

    window.addEventListener("scroll", scheduleScroll, { passive: true });
    window.addEventListener("resize", scheduleScroll, { passive: true });

    const onLightsSync = () => {
      tLastKey = -1;
      updateScroll(true);
    };
    const obs = new MutationObserver(onLightsSync);
    obs.observe(sec, { attributes: true, attributeFilter: ["class"] });

    return () => {
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
      window.clearTimeout(rzTimer);
      ro.disconnect();
      obs.disconnect();
      gsapCtx.revert();
      window.removeEventListener("scroll", scheduleScroll);
      window.removeEventListener("resize", scheduleScroll);
    };
  }, []);

  return (
    <section
      id="about"
      ref={secRef}
      className={`origin-sec${lit ? " lit" : ""}`}
      aria-label="About and bench notes notebook"
    >
      <div ref={stickyRef} className="origin-sticky">
        <div className="origin-hint">
          <button
            type="button"
            className="origin-lights-btn"
            aria-pressed={lit}
            onClick={toggleLights}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              aria-hidden="true"
            >
              <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.7.6 1 1.4 1 2.3h6c0-.9.3-1.7 1-2.3A7 7 0 0 0 12 2z" />
            </svg>
            {lit ? "Lights off, use the torch" : "Lights on"}
          </button>
          <span ref={tipRef} className="origin-tip">
            Scroll to follow the thread
          </span>
        </div>

        <div ref={bookFitRef} className="book-fit">
          <div ref={bookRef} className="notebook-book">
            <div className="nb-page l">
              <span className="nb-tape tl" aria-hidden="true" />
              <div className="nb-runner">
                <span>01 · ORIGIN</span>
                <span>{profile.location.toUpperCase()}</span>
              </div>
              <span className="nb-hand">how it&apos;s going so far.</span>
              <h2 className="nb-big">
                I build{" "}
                <span className="nb-circ">
                  systems
                  <svg viewBox="0 0 120 52" preserveAspectRatio="none" aria-hidden="true">
                    <path
                      ref={circleRef}
                      d="M8 32C4 10 42 3 78 6s34 25 6 36S10 46 6 28"
                      fill="none"
                      stroke="#EC573B"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>{" "}
                closer to the metal than the mockup.
              </h2>

              <p className="nb-hw">{profile.bio}</p>
              <p className="nb-hw">
                Studying AI &amp; ML at <b>{profile.education.institution}</b> in Vizag —
                running local Qwen &amp; MedGemma models, wiring backend services, and
                experimenting on ESP-WROOM-32 boards.
              </p>
              <p className="nb-hw">
                If a machine boots cleanly after I touch MBR and a local model responds on
                wake phrase, that&apos;s a solid day.
              </p>
              <span className="nb-tea" aria-hidden="true" />
            </div>

            <div className="nb-spine" aria-hidden="true" />

            <div className="nb-page r">
              <span className="nb-tape tr" aria-hidden="true" />
              <div className="nb-runner">
                <span>02 · BENCH NOTES</span>
                <span>NIAT / NSRIT</span>
              </div>

              <div className="nb-lined">
                Focus areas: local AI assistants, Linux &amp; Docker hosts, and practical
                hardware builds.
              </div>

              <ul className="nb-check">
                <li>ARYA — wake phrases + local Qwen + Home Assistant (WIP)</li>
                <li>MediGuide AI — local MedGemma hackathon prototype</li>
                <li>Debian 13 Trixie, MBR recovery &amp; self-hosted Jellyfin</li>
                <li>AI Reality Hackers — evaluation backend &amp; coordination</li>
              </ul>

              <div className="nb-pola-stamp">
                <span
                  ref={badgeRef}
                  className="badge"
                  style={{ opacity: 0.32, transform: "rotate(18deg) scale(1.16)" }}
                >
                  TRACING...
                </span>
                <svg
                  viewBox="0 0 210 92"
                  width="210"
                  height="92"
                  aria-label="Original Debian homelab node illustration"
                >
                  <rect width="210" height="92" fill="#E4E9D9" stroke="#22211F" strokeWidth="2" />
                  <rect x="20" y="20" width="46" height="52" fill="#2949DB" stroke="#22211F" strokeWidth="2" />
                  <rect x="82" y="20" width="46" height="52" fill="#FFFDF6" stroke="#22211F" strokeWidth="2" />
                  <rect x="144" y="20" width="46" height="52" fill="#F4D36C" stroke="#22211F" strokeWidth="2" />
                  <path d="M66 46h16M128 46h16" stroke="#EC573B" strokeWidth="3" />
                </svg>
                <p
                  style={{
                    margin: "8px 0 0",
                    fontFamily: "var(--font-hand)",
                    fontSize: "21px",
                    fontWeight: 700,
                  }}
                >
                  where everything runs
                </p>
              </div>
            </div>

            {/* Canvas Torch Spotlight Layer (Masks darkness around live thread head & history) */}
            <canvas ref={canvasRef} className="torchc" aria-hidden="true" />

            {/* Measured Synchronized Reading Path + Red Tracing Dot */}
            <svg ref={svgRef} className="nb-thread-svg" aria-hidden="true">
              <path ref={pathRef} className="cpath" />
              <path ref={measRef} className="cmeas" />
              <g ref={headRef} className="chead">
                <circle className="halo" r="15" />
                <circle className="bead" r="6" />
              </g>
            </svg>
          </div>
        </div>

        {/* Die-cut Tech Logo Stickers */}
        <div
          className="origin-stk"
          style={{ left: "2.8%", top: "17%", transform: "rotate(-9deg)" }}
          aria-hidden="true"
        >
          <svg viewBox="0 0 36 36">
            <path
              d="M18 4c-5 0-6.5 2.2-6.5 4.8V12h6.5v1.5H8.5C5.5 13.5 4 15.8 4 19.5s1.5 6 4.5 6H12v-3.4c0-2.3 1.9-4.1 4.3-4.1h6.9c2 0 3.3-1.4 3.3-3.4V8.8C26.5 6.2 24.4 4 18 4zm-3.2 3.2a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8z"
              fill="#2949DB"
            />
            <path
              d="M18 32c5 0 6.5-2.2 6.5-4.8V24H18v-1.5h9.5c3 0 4.5-2.3 4.5-6s-1.5-6-4.5-6H24v3.4c0 2.3-1.9 4.1-4.3 4.1h-6.9c-2 0-3.3 1.4-3.3 3.4v5.8c0 2.6 2.1 4.8 8.5 4.8zm3.2-3.2a1.4 1.4 0 1 1 0-2.8 1.4 1.4 0 0 1 0 2.8z"
              fill="#F4D36C"
              stroke="#22211F"
              strokeWidth="1.2"
            />
          </svg>
          <b>PYTHON</b>
        </div>

        <div
          className="origin-stk round"
          style={{ right: "3.2%", top: "15%", transform: "rotate(8deg)" }}
          aria-hidden="true"
        >
          <svg viewBox="0 0 36 36">
            <circle cx="18" cy="18" r="12" fill="none" stroke="#2949DB" strokeWidth="2.8" />
            <circle cx="18" cy="18" r="4" fill="#EC573B" />
            <path d="M18 3v5M18 28v5M3 18h5M28 18h5" stroke="#22211F" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
          <b>QWEN AI</b>
        </div>

        <div
          className="origin-stk"
          style={{ left: "3.8%", bottom: "13%", transform: "rotate(6deg)", background: "#FFFDF6" }}
          aria-hidden="true"
        >
          <svg viewBox="0 0 36 36">
            <path
              d="M18.6 21.5c-2.8-.4-4.5-2.6-4-5.2.5-2.5 2.7-4 5.3-3.6 3.1.6 4.9 3.6 4.2 7-1 4.4-5.5 7.4-10.2 6.5-5.7-1.1-9.4-6.7-8.2-12.5 1.4-6.9 8.2-11.2 15-9.8 7.6 1.5 12.6 8.8 11 16.4-.8 3.9-3.1 7.1-6.4 9.2"
              fill="none"
              stroke="#EC573B"
              strokeWidth="3.1"
              strokeLinecap="round"
            />
          </svg>
          <b>DEBIAN</b>
        </div>

        <div
          className="origin-stk round"
          style={{
            right: "3.8%",
            bottom: "13%",
            transform: "rotate(-6deg)",
            background: "#2949DB",
            borderColor: "#2949DB",
          }}
          aria-hidden="true"
        >
          <b style={{ color: "#FFFDF6", fontSize: "10.5px", textAlign: "center", lineHeight: 1.35 }}>
            NIAT
            <br />
            VIZAG
          </b>
        </div>
      </div>
    </section>
  );
}
