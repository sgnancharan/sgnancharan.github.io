"use client";

import React, { useEffect, useRef, useState } from "react";
import type {
  AreaCountEntry,
  TimelineMilestone,
} from "@/lib/portfolio-data";

interface ByTheNumbersProps {
  totalCurated: number;
  publicRepoCount: number;
  areaBreakdown: AreaCountEntry[];
  datedRepoMilestones: TimelineMilestone[];
}

const ARYA_MODULES = [
  { name: "Wake phrases", state: "Active dev", desc: "Always-listening local trigger", done: true },
  { name: "Local Qwen model", state: "On-device", desc: "Private local inference loop", done: true },
  { name: "PC workflow routing", state: "In progress", desc: "OS command dispatch", done: false },
  { name: "Home Assistant bridge", state: "In progress", desc: "Smart-home intent relay", done: false },
] as const;

const INFRA_BENCH = [
  {
    id: "esp32",
    title: "ESP32 Marauder",
    badge: "ESP-WROOM-32",
    detail: "Owner-built 2.4 GHz board running upstream firmware for authorized Wi-Fi lab tests.",
    accent: "#EC573B",
  },
  {
    id: "openwrt",
    title: "OpenWrt Wi-Fi 6 AP",
    badge: "MT7981B + ESP32 UART",
    detail:
      "Airtel AirFiber — OpenWrt Conversion: replaced ISP firmware on owner's AAP4221ZY router using ESP32 3.3V UART logs, OpenWrt & LuCI.",
    accent: "#2949DB",
  },
  {
    id: "debian",
    title: "Debian 13 Trixie Host",
    badge: "HOMELAB + MBR",
    detail: "Bare-metal Linux host administration, MBR boot recovery & self-hosted Jellyfin media.",
    accent: "#8FE3C0",
  },
  {
    id: "swarm",
    title: "Docker Swarm",
    badge: "ORCHESTRATION",
    detail: "Container orchestration and isolated internal service networking experiments.",
    accent: "#F4D36C",
  },
] as const;

export function ByTheNumbers({
  totalCurated,
  publicRepoCount,
  areaBreakdown,
  datedRepoMilestones,
}: ByTheNumbersProps) {
  const secRef = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [activeArea, setActiveArea] = useState<string | null>(null);
  const [activeInfra, setActiveInfra] = useState<string>("esp32");
  const [activeNode, setActiveNode] = useState<number>(
    Math.max(0, datedRepoMilestones.length - 1)
  );
  const [donutCounter, setDonutCounter] = useState(0);
  const [repoCounter, setRepoCounter] = useState(0);
  const [aryaCounter, setAryaCounter] = useState(0);
  const [infraCounter, setInfraCounter] = useState(0);

  useEffect(() => {
    const el = secRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const triggerReveal = () => {
      setRevealed(true);
      if (reduced) {
        setDonutCounter(totalCurated);
        setRepoCounter(publicRepoCount);
        setAryaCounter(ARYA_MODULES.length);
        setInfraCounter(INFRA_BENCH.length);
        return;
      }
      const start = performance.now();
      const dur = 1150;
      let raf = 0;
      const tick = (now: number) => {
        const k = Math.min(1, (now - start) / dur);
        const ease = 1 - Math.pow(1 - k, 3);
        setDonutCounter(Math.round(totalCurated * ease));
        setRepoCounter(Math.round(publicRepoCount * ease));
        setAryaCounter(Math.round(ARYA_MODULES.length * ease));
        setInfraCounter(Math.round(INFRA_BENCH.length * ease));
        if (k < 1) raf = window.requestAnimationFrame(tick);
      };
      raf = window.requestAnimationFrame(tick);
      return () => window.cancelAnimationFrame(raf);
    };

    if (reduced) {
      queueMicrotask(triggerReveal);
      return;
    }

    let cancelAnim: (() => void) | undefined;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          io.disconnect();
          cancelAnim = triggerReveal();
        }
      },
      { threshold: 0.16 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnim?.();
    };
  }, [totalCurated, publicRepoCount]);

  // Build SVG donut geometry
  const radius = 78;
  const circum = 2 * Math.PI * radius;
  const donutSegments = areaBreakdown.reduce<
    Array<AreaCountEntry & { len: number; offset: number }>
  >((list, item) => {
    const prevOffset =
      list.length > 0
        ? list[list.length - 1].offset +
          (list[list.length - 1].count / Math.max(1, totalCurated)) * circum
        : 0;
    const segArc = (item.count / Math.max(1, totalCurated)) * circum;
    list.push({
      ...item,
      len: Math.max(4, segArc - 3),
      offset: prevOffset,
    });
    return list;
  }, []);

  const selectedArea =
    areaBreakdown.find((a) => a.key === activeArea) ?? areaBreakdown[0];
  const selectedInfra =
    INFRA_BENCH.find((i) => i.id === activeInfra) ?? INFRA_BENCH[0];

  // Combine foundational personal journey note + dated GitHub repos into the climb path
  const allNodes: TimelineMilestone[] = [
    {
      id: "foundation",
      dateLabel: "FOUNDATION",
      sortKey: 202400,
      title: "Vizag · Bihar · Kurmannapalem",
      detail: "Born in Vizag -> Classes 1–10 in Bihar -> Classes 11–12 at Sri Chaitanya -> NIAT / NSRIT",
      kind: "stage",
      color: "#22211F",
    },
    ...datedRepoMilestones,
  ];
  const clampedNode = Math.min(activeNode, allNodes.length - 1);
  const currentMilestone = allNodes[clampedNode] ?? allNodes[0];

  return (
    <section
      ref={secRef}
      id="numbers"
      className={`numbers-sec${revealed ? " is-in" : ""}`}
      aria-labelledby="numbers-heading"
    >
      <div className="num-head">
        <div>
          <span className="num-kicker">DATA SNAPSHOT · ZERO INVENTED METRICS</span>
          <h2 id="numbers-heading">
            by the{" "}
            <span className="num-accent">
              numbers
              <svg viewBox="0 0 220 18" preserveAspectRatio="none" aria-hidden="true">
                <path
                  d="M4 12 Q110 2 216 11"
                  fill="none"
                  stroke="#EC573B"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>
          <p className="num-sub">
            Calculated directly from <code>projects.json</code> and synced public GitHub
            repositories — zero double-counting, no invented benchmarks.
          </p>
        </div>
        <div className="num-pill-row" aria-label="Snapshot totals">
          <div className="num-mini-stat">
            <b>{donutCounter}</b>
            <span>CURATED BUILDS</span>
          </div>
          <div className="num-mini-stat cob">
            <b>{repoCounter}</b>
            <span>PUBLIC REPOS</span>
          </div>
        </div>
      </div>

      <div className="num-grid">
        {/* PANEL 1: PROJECTS BY AREA (Wide 2-col Editorial Donut Infographic) */}
        <article className="num-card num-w2 num-white">
          <div className="num-ck">PROJECTS BY AREA · NO DOUBLE-COUNTING</div>
          <h3>{totalCurated} documented builds across five areas</h3>

          <div className="num-donut-wrap">
            <svg
              viewBox="0 0 220 220"
              className="num-donut-svg"
              role="img"
              aria-label={areaBreakdown
                .map((a) => `${a.label}: ${a.count}`)
                .join(", ")}
            >
              <circle
                cx="110"
                cy="110"
                r={radius}
                fill="none"
                stroke="#EAE6DA"
                strokeWidth="26"
              />
              <g transform="rotate(-90 110 110)">
                {donutSegments.map((seg) => {
                  const isDim =
                    activeArea !== null && activeArea !== seg.key;
                  return (
                    <circle
                      key={seg.key}
                      cx="110"
                      cy="110"
                      r={radius}
                      fill="none"
                      stroke={seg.color}
                      strokeWidth={activeArea === seg.key ? "31" : "26"}
                      strokeDasharray={
                        revealed
                          ? `${seg.len.toFixed(2)} ${circum.toFixed(2)}`
                          : `0 ${circum.toFixed(2)}`
                      }
                      strokeDashoffset={-seg.offset.toFixed(2)}
                      style={{
                        opacity: isDim ? 0.35 : 1,
                        cursor: "pointer",
                        transition:
                          "stroke-dasharray 1.2s cubic-bezier(0.22, 1, 0.36, 1), stroke-width 0.2s ease, opacity 0.2s ease",
                      }}
                      onMouseEnter={() => setActiveArea(seg.key)}
                      onClick={() =>
                        setActiveArea((prev) =>
                          prev === seg.key ? null : seg.key
                        )
                      }
                    />
                  );
                })}
              </g>
              <text
                x="110"
                y="112"
                textAnchor="middle"
                className="num-donut-big"
              >
                {donutCounter}
              </text>
              <text
                x="110"
                y="134"
                textAnchor="middle"
                className="num-donut-lbl"
              >
                CURATED
              </text>
            </svg>

            <ul className="num-legend" aria-label="Area breakdown">
              {areaBreakdown.map((area) => {
                const selected = activeArea === area.key;
                return (
                  <li key={area.key}>
                    <button
                      type="button"
                      className={`num-leg-btn${selected ? " on" : ""}`}
                      onClick={() =>
                        setActiveArea((prev) =>
                          prev === area.key ? null : area.key
                        )
                      }
                      aria-pressed={selected}
                    >
                      <i style={{ background: area.color }} aria-hidden="true" />
                      <span>{area.label}</span>
                      <b>{area.count}</b>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {selectedArea && (
            <div className="num-area-foot">
              <strong>{selectedArea.label}:</strong>{" "}
              <span>{selectedArea.projects.join(" · ")}</span>
            </div>
          )}
        </article>

        {/* PANEL 2: ARYA (Cobalt Panel) */}
        <article className="num-card num-cobalt">
          <div className="num-ck">ARYA · LOCAL VOICE ASSISTANT</div>
          <div className="num-bignum">{aryaCounter} stages</div>
          <h3>Wake phrases &amp; local Qwen inference</h3>

          <ul className="num-pipe-list">
            {ARYA_MODULES.map((m) => (
              <li key={m.name} className={m.done ? "active" : "wip"}>
                <div>
                  <strong>{m.name}</strong>
                  <small>{m.desc}</small>
                </div>
                <span>{m.state}</span>
              </li>
            ))}
          </ul>

          <p className="num-honest-note">
            Local Qwen runs offline without cloud APIs. Exact model parameter
            size and hardware telemetry are not hardcoded here.
          </p>
        </article>

        {/* PANEL 3: MEDIGUIDE AI (Warm Stone Panel) */}
        <article className="num-card num-stone">
          <div className="num-ck">MEDIGUIDE AI · PROTOTYPE</div>
          <h3>Multilingual local MedGemma ID</h3>

          <div className="num-medi-bars" aria-label="Verified capabilities">
            <div className="num-hbar">
              <div>
                <span>Inference mode</span>
                <b>Local MedGemma</b>
              </div>
              <div className="num-bar-tr">
                <i
                  style={{
                    transform: revealed ? "scaleX(1)" : "scaleX(0)",
                    background: "#2949DB",
                  }}
                />
              </div>
            </div>
            <div className="num-hbar">
              <div>
                <span>Explanations</span>
                <b>Multilingual UI</b>
              </div>
              <div className="num-bar-tr">
                <i
                  style={{
                    transform: revealed ? "scaleX(0.84)" : "scaleX(0)",
                    background: "#EC573B",
                  }}
                />
              </div>
            </div>
            <div className="num-hbar">
              <div>
                <span>GitHub repo</span>
                <b>TypeScript · Oct 2026</b>
              </div>
              <div className="num-bar-tr">
                <i
                  style={{
                    transform: revealed ? "scaleX(0.92)" : "scaleX(0)",
                    background: "#22211F",
                  }}
                />
              </div>
            </div>
          </div>

          <div className="num-disclaimer">
            College hackathon prototype only — no dosage advice, not a clinical
            product, and no unverified test/accuracy claims.
          </div>
        </article>

        {/* PANEL 4: HARDWARE & INFRASTRUCTURE (Butter Yellow Panel) */}
        <article className="num-card num-w2 num-butter">
          <div className="num-ck">HARDWARE &amp; INFRASTRUCTURE</div>
          <div className="num-infra-head">
            <h3>{infraCounter} physical &amp; host experiments</h3>
            <span className="num-infra-hint">Tap a build to inspect verified notes</span>
          </div>

          <div className="num-infra-tabs" role="tablist" aria-label="Hardware and infrastructure experiments">
            {INFRA_BENCH.map((item) => {
              const isSel = selectedInfra.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSel}
                  className={`num-infra-chip${isSel ? " on" : ""}`}
                  style={{ "--iac": item.accent } as React.CSSProperties}
                  onClick={() => setActiveInfra(item.id)}
                >
                  <b>{item.title}</b>
                  <small>{item.badge}</small>
                </button>
              );
            })}
          </div>

          <div className="num-infra-detail" role="tabpanel">
            <span
              className="num-infra-dot"
              style={{ background: selectedInfra.accent }}
              aria-hidden="true"
            />
            <div>
              <strong>{selectedInfra.title}</strong>
              <p>{selectedInfra.detail}</p>
            </div>
          </div>
        </article>

        {/* PANEL 5: ENGINEERING MILESTONES TIMELINE (Full-Width White Panel) */}
        <article className="num-card num-w4 num-white">
          <div className="num-ck">ENGINEERING MILESTONES · PERSONAL PATH &amp; DATED GITHUB ACTIVITY</div>
          <div className="num-tl-top">
            <h3>A documented climb from Vizag to recent hardware &amp; AI builds</h3>
            <div className="num-tl-readout" aria-live="polite">
              <span className="num-tl-date">{currentMilestone.dateLabel}</span>
              <strong>{currentMilestone.title}</strong>
            </div>
          </div>

          <div className="num-tl-svg-wrap">
            <svg
              viewBox="0 0 980 210"
              className="num-tl-svg"
              aria-label="Engineering milestones climb chart"
            >
              <defs>
                <linearGradient id="numClimbGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#2949DB" stopOpacity="0.26" />
                  <stop offset="1" stopColor="#2949DB" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Horizontal guide lines */}
              {[42, 88, 134, 174].map((gy) => (
                <line
                  key={gy}
                  x1="36"
                  x2="944"
                  y1={gy}
                  y2={gy}
                  stroke="#EAE6DA"
                  strokeWidth="1.2"
                />
              ))}

              {/* Stepped area & animated ink-cobalt line */}
              {(() => {
                const startX = 64;
                const endX = 916;
                const count = Math.max(2, allNodes.length);
                const pts = allNodes.map((n, i) => {
                  const x = startX + (i / (count - 1)) * (endX - startX);
                  const y = 166 - i * (126 / (count - 1));
                  return { x, y, n, i };
                });
                let d = `M ${startX} 182 V ${pts[0].y.toFixed(1)}`;
                pts.forEach((pt, idx) => {
                  if (idx > 0) d += ` H ${pt.x.toFixed(1)} V ${pt.y.toFixed(1)}`;
                });
                const areaD = `${d} H ${endX} V 182 Z`;

                return (
                  <>
                    <path d={areaD} fill="url(#numClimbGrad)" />
                    <path
                      d={d}
                      fill="none"
                      stroke="#2949DB"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      pathLength="1"
                      className="num-tl-path"
                    />
                    {pts.map(({ x, y, n, i }) => {
                      const isCur = i === clampedNode;
                      return (
                        <g
                          key={n.id}
                          style={{ cursor: "pointer" }}
                          onClick={() => setActiveNode(i)}
                        >
                          <text
                            x={x.toFixed(1)}
                            y="198"
                            textAnchor="middle"
                            className="num-tl-xlab"
                          >
                            {n.dateLabel}
                          </text>
                          <circle
                            cx={x.toFixed(1)}
                            cy={y.toFixed(1)}
                            r={isCur ? "11" : "8"}
                            fill={n.color}
                            stroke="#22211F"
                            strokeWidth="2.5"
                          />
                        </g>
                      );
                    })}
                  </>
                );
              })()}
            </svg>
          </div>

          <div className="num-tl-pills" role="tablist" aria-label="Select milestone">
            {allNodes.map((n, i) => (
              <button
                key={n.id}
                type="button"
                role="tab"
                aria-selected={i === clampedNode}
                className={`num-tl-chip${i === clampedNode ? " on" : ""}`}
                onClick={() => setActiveNode(i)}
              >
                <span>{n.dateLabel}</span>
                <b>{n.title}</b>
              </button>
            ))}
          </div>

          <p className="num-tl-detail">
            {currentMilestone.detail}
            {currentMilestone.url && (
              <>
                {" "}
                ·{" "}
                <a
                  href={currentMilestone.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  github ↗
                </a>
              </>
            )}
          </p>
        </article>
      </div>
    </section>
  );
}
