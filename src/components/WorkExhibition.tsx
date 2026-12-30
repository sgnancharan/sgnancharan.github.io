"use client";

import React, { useEffect, useRef, useState } from "react";
import type { CuratedProject, GitHubRepoEntry } from "@/lib/portfolio-data";

interface WorkExhibitionProps {
  featured: CuratedProject[];
  secondary: CuratedProject[];
  projectsNote: string;
  githubRepos: Array<GitHubRepoEntry & { alreadyCurated: boolean }>;
  githubUpdatedLabel: string;
}

const PALETTES = [
  { bg: "#FFFDF6", fg: "#22211F", art: "#EEE9DC" },
  { bg: "#2949DB", fg: "#FFFDF6", art: "#1E38B5" },
  { bg: "#F4D36C", fg: "#22211F", art: "#FAE6A7" },
  { bg: "#22211F", fg: "#FFFDF6", art: "#33302B" },
  { bg: "#E4E9D9", fg: "#22211F", art: "#F3F6EC" },
  { bg: "#EC573B", fg: "#22211F", art: "#FF836B" },
] as const;

function OpenWrtRouterArt() {
  const [openwrtMode, setOpenwrtMode] = useState(true);

  return (
    <div className="owrt-art">
      <svg
        viewBox="0 0 380 230"
        role="img"
        aria-label="Interactive Airtel AirFiber AAP4221ZY router and ESP32 UART OpenWrt transition diagram"
      >
        {/* Antennas */}
        {[82, 134, 246, 298].map((ax, i) => (
          <g key={ax}>
            <rect
              x={ax - 6}
              y="22"
              width="12"
              height="68"
              rx="5"
              fill={openwrtMode ? "#22211F" : "#6E6A62"}
              stroke="#22211F"
              strokeWidth="2.2"
            />
            <rect x={ax - 4} y="30" width="8" height="7" rx="1.5" fill={openwrtMode ? "#2949DB" : "#B8B3A6"} />
            {openwrtMode && (i === 0 || i === 3) && (
              <path
                d={i === 0 ? "M56 36 A26 26 0 0 0 56 64 M45 28 A38 38 0 0 0 45 72" : "M324 36 A26 26 0 0 1 324 64 M335 28 A38 38 0 0 1 335 72"}
                fill="none"
                stroke="#2949DB"
                strokeWidth="2.2"
                strokeLinecap="round"
                className="svg-pulse"
              />
            )}
          </g>
        ))}

        {/* Router Main Enclosure */}
        <rect x="44" y="84" width="292" height="78" rx="9" fill="#FFFDF6" stroke="#22211F" strokeWidth="2.5" />
        <rect x="52" y="90" width="276" height="16" rx="3" fill={openwrtMode ? "#2949DB" : "#47443F"} />
        <text x="62" y="101.5" fontSize="8.8" fontWeight="800" fontFamily="monospace" fill="#FFFDF6">
          AAP4221ZY · MT7981B · {openwrtMode ? "OPENWRT + LUCI (WIFI-6 AP)" : "STOCK ISP FIRMWARE"}
        </text>

        {/* Indicator LEDs */}
        {[
          { lbl: "PWR", x: 68, onColor: "#1B8A5A", offColor: "#EC573B" },
          { lbl: "SYS", x: 102, onColor: "#2949DB", offColor: "#F4D36C" },
          { lbl: "2.4G", x: 136, onColor: "#1B8A5A", offColor: "#9B968B" },
          { lbl: "5G AX", x: 170, onColor: "#2949DB", offColor: "#9B968B" },
          { lbl: "ETH", x: 204, onColor: "#F4D36C", offColor: "#9B968B" },
        ].map((led) => (
          <g key={led.lbl}>
            <circle
              cx={led.x}
              cy="122"
              r="5.2"
              fill={openwrtMode ? led.onColor : led.offColor}
              stroke="#22211F"
              strokeWidth="1.5"
            />
            <text x={led.x} y="135" textAnchor="middle" fontSize="7.4" fontWeight="700" fontFamily="monospace" fill="#22211F">
              {led.lbl}
            </text>
          </g>
        ))}

        {/* Gigabit Ethernet Bay (AN8855: WAN/PoE + LAN1 + LAN2) */}
        {[
          { lbl: "WAN", x: 238, fill: "#F4D36C" },
          { lbl: "LAN1", x: 268, fill: "#E4E9D9" },
          { lbl: "LAN2", x: 298, fill: "#E4E9D9" },
        ].map((port) => (
          <g key={port.lbl}>
            <rect x={port.x} y="114" width="24" height="22" rx="2.5" fill={port.fill} stroke="#22211F" strokeWidth="1.8" />
            <rect x={port.x + 5} y="118" width="14" height="9" fill="#22211F" />
            <text x={port.x + 12} y="146" textAnchor="middle" fontSize="7.2" fontWeight="700" fontFamily="monospace" fill="#22211F">
              {port.lbl}
            </text>
          </g>
        ))}

        {/* UART Bridge to ESP32 */}
        <path d="M98 162 V174" fill="none" stroke="#EC573B" strokeWidth="2.6" className="svg-flow" />
        <rect x="24" y="174" width="150" height="32" rx="4" fill="#22211F" />
        <text x="99" y="188" textAnchor="middle" fontSize="8" fontWeight="800" fontFamily="monospace" fill="#F4D36C">
          ESP32 3.3V UART
        </text>
        <text x="99" y="199" textAnchor="middle" fontSize="7.2" fontFamily="monospace" fill="#FFFDF6">
          115200 8N1 · SERIAL LOGS
        </text>
      </svg>

      <button
        type="button"
        className="owrt-toggle-btn"
        onPointerDown={(e) => e.stopPropagation()}
        onClick={() => setOpenwrtMode((v) => !v)}
        aria-pressed={openwrtMode}
      >
        {openwrtMode ? "Mode: OpenWrt AP (Click for Stock)" : "Mode: Stock ISP (Click to Flash)"}
      </button>
    </div>
  );
}

function ProjectSvg({ id }: { id: string }) {
  switch (id) {
    case "arya":
      return (
        <svg viewBox="0 0 380 230" role="img" aria-label="ARYA voice pipeline animation">
          <circle cx="78" cy="115" r="34" fill="#F4D36C" stroke="#22211F" strokeWidth="2.5" />
          <circle cx="78" cy="115" r="34" fill="none" stroke="#EC573B" strokeWidth="2" className="svg-pulse" />
          <path d="M78 100v18m-9-7a9 9 0 0 0 18 0m-9 9v9m-7 0h14" fill="none" stroke="#22211F" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M114 115h56" stroke="#2949DB" strokeWidth="3" className="svg-flow" />
          <rect x="170" y="78" width="106" height="74" rx="6" fill="#2949DB" stroke="#22211F" strokeWidth="2.5" />
          <text x="223" y="110" textAnchor="middle" fill="#FFFDF6" fontSize="13" fontWeight="800" fontFamily="sans-serif">
            LOCAL QWEN
          </text>
          <text x="223" y="129" textAnchor="middle" fill="#F4D36C" fontSize="10" fontFamily="monospace">
            WAKE PHRASE
          </text>
          <path d="M276 115h34" stroke="#22211F" strokeWidth="2.5" className="svg-flow" />
          <rect x="310" y="64" width="52" height="42" rx="4" fill="#E4E9D9" stroke="#22211F" strokeWidth="2" />
          <text x="336" y="89" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="monospace" fill="#22211F">
            PC
          </text>
          <rect x="310" y="122" width="52" height="42" rx="4" fill="#F4D36C" stroke="#22211F" strokeWidth="2" />
          <text x="336" y="147" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="monospace" fill="#22211F">
            HASS
          </text>
        </svg>
      );
    case "submitsafe":
      return (
        <svg viewBox="0 0 380 230" role="img" aria-label="SUBMITSAFE requirements verification and document readiness diagram">
          <rect x="26" y="28" width="328" height="174" rx="8" fill="#FFFDF6" stroke="#22211F" strokeWidth="2.5" />
          <rect x="26" y="28" width="328" height="30" rx="6" fill="#2949DB" stroke="#22211F" strokeWidth="2.2" />
          <text x="42" y="47" fontSize="10.5" fontWeight="800" fontFamily="monospace" fill="#FFFDF6">
            SUBMITSAFE · READINESS CHECK
          </text>
          <rect x="276" y="34" width="66" height="18" rx="4" fill="#F4D36C" stroke="#22211F" strokeWidth="1.5" />
          <text x="309" y="46" textAnchor="middle" fontSize="8.8" fontWeight="800" fontFamily="monospace" fill="#22211F">
            40/30/30
          </text>
          {[
            { y: 74, label: "CLASS 12 MARKSHEET", badge: "MATCHED", fill: "#8FE3C0" },
            { y: 112, label: "OFFICIAL SOURCE CHECK", badge: "VERIFIED", fill: "#F4D36C" },
            { y: 150, label: "OWNER STORAGE ISOLATION", badge: "RLS ACTIVE", fill: "#D9EBFF" },
          ].map((row) => (
            <g key={row.label}>
              <rect x="42" y={row.y} width="296" height="28" rx="5" fill="#EEE9DC" stroke="#22211F" strokeWidth="1.8" />
              <circle cx="58" cy={row.y + 14} r="6.5" fill={row.fill} stroke="#22211F" strokeWidth="1.5" />
              <path d={`M54.5 ${row.y + 14}l2.5 2.5 4.5-4.8`} fill="none" stroke="#22211F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              <text x="72" y={row.y + 17.5} fontSize="9.5" fontWeight="700" fontFamily="monospace" fill="#22211F">
                {row.label}
              </text>
              <rect x="256" y={row.y + 6} width="72" height="16" rx="3" fill={row.fill} stroke="#22211F" strokeWidth="1.4" />
              <text x="292" y={row.y + 17} textAnchor="middle" fontSize="7.6" fontWeight="800" fontFamily="monospace" fill="#22211F">
                {row.badge}
              </text>
            </g>
          ))}
        </svg>
      );
    case "paid-by-pixels":
      return (
        <svg viewBox="0 0 380 230" role="img" aria-label="Paid by Pixels studio showcase and A4 PDF generator preview">
          <rect width="380" height="230" fill="#22211F" />
          <rect x="24" y="26" width="186" height="178" rx="6" fill="#FFFDF6" stroke="#22211F" strokeWidth="2.5" />
          <rect x="38" y="40" width="158" height="28" fill="#F4D36C" stroke="#22211F" strokeWidth="2" />
          <text x="117" y="58" textAnchor="middle" fontSize="10.5" fontWeight="900" fontFamily="monospace" fill="#22211F">
            PAID BY PIXELS
          </text>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const col = i % 3;
            const row = Math.floor(i / 3);
            const colors = ["#2949DB", "#EC573B", "#8FE3C0", "#F4D36C", "#E4E9D9", "#2949DB"];
            return (
              <rect
                key={i}
                x={38 + col * 54}
                y={82 + row * 48}
                width="48"
                height="40"
                rx="4"
                fill={colors[i]}
                stroke="#22211F"
                strokeWidth="1.8"
              />
            );
          })}
          <text x="38" y="191" fontSize="8.5" fontWeight="700" fontFamily="monospace" fill="#57534C">
            6 SHOWCASES · GSAP + 3D
          </text>
          <g className="svg-bob">
            <rect x="228" y="34" width="128" height="162" rx="5" fill="#FFFDF6" stroke="#EC573B" strokeWidth="2.5" />
            <rect x="242" y="48" width="100" height="16" fill="#22211F" />
            <text x="292" y="59.5" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="monospace" fill="#F4D36C">
              A4 PDF EXPORT
            </text>
            <rect x="242" y="76" width="84" height="8" fill="#E4E9D9" />
            <rect x="242" y="92" width="100" height="8" fill="#E4E9D9" />
            <rect x="242" y="108" width="72" height="8" fill="#E4E9D9" />
            <rect x="242" y="132" width="100" height="22" rx="4" fill="#2949DB" />
            <text x="292" y="146.5" textAnchor="middle" fontSize="8.2" fontWeight="800" fontFamily="monospace" fill="#FFFDF6">
              QUOTE PRE-FILL ↗
            </text>
          </g>
        </svg>
      );
    case "mediguide":
      return (
        <svg viewBox="0 0 380 230" role="img" aria-label="MediGuide AI medicine identification graphic">
          <rect x="34" y="34" width="312" height="162" rx="8" fill="#FFFDF6" stroke="#22211F" strokeWidth="2.5" />
          <rect x="52" y="54" width="144" height="24" fill="#F4D36C" stroke="#22211F" strokeWidth="2" />
          <text x="124" y="70" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="monospace" fill="#22211F">
            MEDGEMMA · LOCAL
          </text>
          <rect x="52" y="96" width="176" height="12" fill="#E4E9D9" />
          <rect x="52" y="118" width="140" height="12" fill="#E4E9D9" />
          <rect x="52" y="140" width="160" height="12" fill="#E4E9D9" />
          <g className="svg-bob">
            <rect x="242" y="76" width="84" height="84" rx="8" fill="#EC573B" stroke="#22211F" strokeWidth="2.5" />
            <path d="M284 96v44M262 118h44" stroke="#FFFDF6" strokeWidth="7" strokeLinecap="round" />
          </g>
          <text x="52" y="178" fontSize="10" fontFamily="monospace" fill="#57534C">
            PROTOTYPE · NO DOSAGE ADVICE
          </text>
        </svg>
      );
    case "marauder":
      return (
        <svg viewBox="0 0 380 230" role="img" aria-label="ESP-WROOM-32 Marauder conceptual board and wireless channels">
          <rect x="30" y="36" width="150" height="158" rx="6" fill="#8C9C78" stroke="#22211F" strokeWidth="2.5" />
          <rect x="58" y="64" width="94" height="66" fill="#22211F" />
          <text x="105" y="101" textAnchor="middle" fontSize="10.5" fill="#FFFDF6" fontFamily="monospace">
            ESP-WROOM-32
          </text>
          <rect x="82" y="148" width="46" height="24" fill="#D9D6CC" stroke="#22211F" strokeWidth="2" />
          <circle cx="162" cy="52" r="5" fill="#EC573B" />
          <circle cx="286" cy="115" r="24" fill="none" stroke="#22211F" strokeOpacity="0.35" />
          <circle cx="286" cy="115" r="50" fill="none" stroke="#22211F" strokeOpacity="0.35" />
          <circle cx="286" cy="115" r="76" fill="none" stroke="#22211F" strokeOpacity="0.35" />
          <g className="svg-spin" style={{ transformOrigin: "286px 115px" }}>
            <path d="M286 115L286 39A76 76 0 0 1 352 78Z" fill="#EC573B" opacity="0.35" />
            <line x1="286" y1="115" x2="286" y2="39" stroke="#22211F" strokeWidth="2.2" />
          </g>
          <circle cx="286" cy="115" r="6" fill="#22211F" />
          <text x="286" y="212" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill="#22211F">
            CONCEPTUAL · AUTHORIZED LAB
          </text>
        </svg>
      );
    case "openwrt":
      return <OpenWrtRouterArt />;
    case "arh":
      return (
        <svg viewBox="0 0 380 230" role="img" aria-label="AI Reality Hackers evaluation flow">
          <rect x="28" y="34" width="144" height="162" rx="6" fill="#F4D36C" stroke="#22211F" strokeWidth="2.5" />
          <text x="42" y="64" fontSize="10" fontFamily="monospace" fontWeight="700" fill="#EC573B">
            EVENT PLATFORM
          </text>
          <text x="42" y="96" fontSize="20" fontWeight="900" fontFamily="sans-serif" fill="#22211F">
            AI REALITY
          </text>
          <text x="42" y="120" fontSize="20" fontWeight="900" fontFamily="sans-serif" fill="#2949DB">
            HACKERS
          </text>
          <text x="42" y="168" fontSize="10" fontFamily="monospace" fill="#22211F">
            SYNTHETIC FLOW
          </text>
          <path d="M172 115h34" stroke="#22211F" strokeWidth="2.5" className="svg-flow" />
          <rect x="206" y="44" width="146" height="42" rx="4" fill="#FFFDF6" stroke="#22211F" strokeWidth="2" />
          <text x="279" y="69" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fill="#22211F">
            SUBMISSION API
          </text>
          <rect x="206" y="102" width="146" height="42" rx="4" fill="#2949DB" stroke="#22211F" strokeWidth="2" />
          <text x="279" y="127" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fill="#FFFDF6">
            AI EVALUATION
          </text>
          <rect x="206" y="160" width="146" height="36" rx="4" fill="#E4E9D9" stroke="#22211F" strokeWidth="2" />
          <text x="279" y="182" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fill="#22211F">
            ORGANIZER QUEUE
          </text>
        </svg>
      );
    case "ganesh":
      return (
        <svg viewBox="0 0 380 230" role="img" aria-label="Ganesh: The Quest illustrated pandal">
          <rect width="380" height="230" fill="#F4D36C" />
          <rect y="182" width="380" height="48" fill="#EC573B" stroke="#22211F" strokeWidth="2" />
          <path d="M90 182V76l100-44 100 44v106" fill="#FFFDF6" stroke="#22211F" strokeWidth="2.5" />
          <path d="M82 82L190 28l108 54" fill="none" stroke="#2949DB" strokeWidth="6" />
          <g className="svg-bob">
            <path d="M190 112c9 11 9 22 0 29c-9-7-9-18 0-29z" fill="#2949DB" stroke="#22211F" strokeWidth="2" />
          </g>
          <path d="M164 146h52l-10 18h-32z" fill="#EC573B" stroke="#22211F" strokeWidth="2" />
          <text x="190" y="210" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="monospace" fill="#FFFDF6">
            2.5D GAME · PHOTO MODE + LIGHTING
          </text>
        </svg>
      );
    case "little-listen":
      return (
        <svg viewBox="0 0 380 230" role="img" aria-label="Little Listen Lab cassette deck">
          <rect x="44" y="34" width="292" height="162" rx="10" fill="#FFFDF6" stroke="#22211F" strokeWidth="2.5" />
          <rect x="66" y="50" width="248" height="42" fill="#2949DB" stroke="#22211F" strokeWidth="2" />
          <text x="190" y="76" textAnchor="middle" fontSize="12.5" fontWeight="700" fontFamily="monospace" fill="#FFFDF6">
            TOPIC → WEBHOOK → AUDIO
          </text>
          <rect x="86" y="108" width="208" height="58" rx="22" fill="#22211F" />
          <circle cx="132" cy="137" r="18" fill="#FFFDF6" stroke="#F4D36C" strokeWidth="4" className="svg-spin" />
          <circle cx="248" cy="137" r="18" fill="#FFFDF6" stroke="#F4D36C" strokeWidth="4" className="svg-spin" />
          <line x1="154" y1="137" x2="226" y2="137" stroke="#EC573B" strokeWidth="3" />
        </svg>
      );
    case "launch":
      return (
        <svg viewBox="0 0 380 230" role="img" aria-label="ISRO 3D Launch Engine diagram">
          <rect width="380" height="230" fill="#1D1B17" />
          <path d="M50 190Q190 40 330 60" fill="none" stroke="#F4D36C" strokeWidth="3" className="svg-flow" />
          <g className="svg-bob">
            <path d="M178 138l12-46 12 46z" fill="#FFFDF6" stroke="#22211F" strokeWidth="2" />
            <path d="M182 140l8 16 8-16z" fill="#EC573B" />
          </g>
          <text x="190" y="206" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#FFFDF6">
            THREE.JS LAUNCH SIMULATION
          </text>
        </svg>
      );
    case "homelab":
      return (
        <svg viewBox="0 0 380 230" role="img" aria-label="Debian Homelab illustration">
          <rect x="64" y="42" width="252" height="146" rx="6" fill="#22211F" />
          <rect x="84" y="64" width="212" height="24" fill="#E4E9D9" />
          <rect x="84" y="102" width="212" height="24" fill="#F4D36C" />
          <rect x="84" y="140" width="212" height="24" fill="#2949DB" />
          <circle cx="278" cy="76" r="4" fill="#EC573B" />
          <circle cx="278" cy="114" r="4" fill="#22211F" />
          <circle cx="278" cy="152" r="4" fill="#FFFDF6" />
        </svg>
      );
    case "swarm":
      return (
        <svg viewBox="0 0 380 230" role="img" aria-label="Docker Swarm node topology">
          <path d="M190 66L100 154M190 66L190 154M190 66L280 154" stroke="#2949DB" strokeWidth="3" className="svg-flow" />
          <rect x="148" y="34" width="84" height="36" rx="4" fill="#2949DB" stroke="#22211F" strokeWidth="2" />
          <text x="190" y="56" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#FFFDF6">
            MANAGER
          </text>
          {[100, 190, 280].map((x, idx) => (
            <g key={x}>
              <rect x={x - 32} y="146" width="64" height="36" rx="4" fill="#FFFDF6" stroke="#22211F" strokeWidth="2" />
              <text x={x} y="168" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#22211F">
                NODE 0{idx + 1}
              </text>
            </g>
          ))}
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 380 230" role="img" aria-label="Web project illustration">
          <rect x="34" y="32" width="312" height="166" rx="8" fill="#FFFDF6" stroke="#22211F" strokeWidth="2.5" />
          <rect x="34" y="32" width="312" height="28" fill="#22211F" />
          <circle cx="52" cy="46" r="5" fill="#EC573B" />
          <circle cx="68" cy="46" r="5" fill="#F4D36C" />
          <rect x="54" y="80" width="120" height="94" rx="4" fill="#2949DB" stroke="#22211F" strokeWidth="2" />
          <rect x="190" y="80" width="136" height="42" rx="4" fill="#F4D36C" stroke="#22211F" strokeWidth="2" />
          <rect x="190" y="132" width="136" height="42" rx="4" fill="#E4E9D9" stroke="#22211F" strokeWidth="2" />
        </svg>
      );
  }
}

export function WorkExhibition({
  featured,
  secondary,
  projectsNote,
  githubRepos,
  githubUpdatedLabel,
}: WorkExhibitionProps) {
  const allProjects = [...featured, ...secondary];
  const [filter, setFilter] = useState<"all" | "ai" | "sys" | "web">("all");
  const [activeIdx, setActiveIdx] = useState(0);
  const [showGithubCatalog, setShowGithubCatalog] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const filmRefs = useRef<Array<HTMLDivElement | null>>([]);
  const dragRef = useRef<{ x: number; scroll: number; moved: boolean } | null>(null);

  const visibleProjects = allProjects.filter(
    (p) => filter === "all" || p.category === filter
  );

  const counts = {
    all: allProjects.length,
    ai: allProjects.filter((p) => p.category === "ai").length,
    sys: allProjects.filter((p) => p.category === "sys").length,
    web: allProjects.filter((p) => p.category === "web").length,
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollLeft = 0;
    setActiveIdx(0);
  }, [filter]);

  useEffect(() => {
    const onOpenProject = (e: Event) => {
      const id = (e as CustomEvent<{ id?: string }>).detail?.id;
      if (!id) return;
      const targetIdx = allProjects.findIndex((p) => p.id === id);
      if (targetIdx < 0) return;
      setFilter("all");
      window.setTimeout(() => {
        const track = trackRef.current;
        if (!track) return;
        const cards = Array.from(track.querySelectorAll<HTMLElement>(".pcard"));
        if (!cards[targetIdx] || !cards[0]) return;
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        track.scrollTo({
          left: cards[targetIdx].offsetLeft - cards[0].offsetLeft,
          behavior: reduced ? "auto" : "smooth",
        });
        setActiveIdx(targetIdx);
      }, 120);
    };
    window.addEventListener("sgc:open-project", onOpenProject);
    return () => window.removeEventListener("sgc:open-project", onOpenProject);
  });

  const goToIndex = (idx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.querySelectorAll<HTMLElement>(".pcard"));
    if (!cards.length) return;
    const clamped = Math.max(0, Math.min(cards.length - 1, idx));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({
      left: cards[clamped].offsetLeft - cards[0].offsetLeft,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    filmRefs.current.forEach((f) => {
      if (f) f.style.backgroundPosition = `${-track.scrollLeft}px 50%`;
    });
    const cards = Array.from(track.querySelectorAll<HTMLElement>(".pcard"));
    if (cards.length > 1) {
      const step = cards[1].offsetLeft - cards[0].offsetLeft;
      if (step > 0) {
        const idx = Math.max(0, Math.min(cards.length - 1, Math.round(track.scrollLeft / step)));
        setActiveIdx(idx);
      }
    }
  };

  return (
    <section id="work" className="sec work-sec">
      <div className="sec-head">
        <div>
          <h2>work</h2>
          <p>
            Priority builds first — honest about prototypes, in-progress integrations, and
            owner hardware experiments.
          </p>
        </div>

        <div className="ctrls">
          <button
            type="button"
            className="rb"
            aria-label="Previous project"
            onClick={() => goToIndex(activeIdx - 1)}
          >
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
              <path d="M13 3l-7 7 7 7" />
            </svg>
          </button>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "13px",
              fontWeight: 700,
              minWidth: "66px",
              textAlign: "center",
            }}
          >
            {activeIdx + 1} / {visibleProjects.length}
          </span>
          <button
            type="button"
            className="rb"
            aria-label="Next project"
            onClick={() => goToIndex(activeIdx + 1)}
          >
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
              <path d="M7 3l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <div className="work-filters" role="group" aria-label="Filter projects">
        {(
          [
            ["all", "All", "#2949DB"],
            ["ai", "Local AI & Backend", "#EC573B"],
            ["sys", "Systems & Hardware", "#22211F"],
            ["web", "Web & Games", "#1B8A5A"],
          ] as const
        ).map(([key, label, color]) => (
          <button
            key={key}
            type="button"
            aria-pressed={filter === key}
            style={{ "--fc": color } as React.CSSProperties}
            onClick={() => setFilter(key)}
          >
            {label}
            <small>{counts[key]}</small>
          </button>
        ))}
      </div>

      <div
        ref={(el) => {
          filmRefs.current[0] = el;
        }}
        className="film-strip"
        aria-hidden="true"
      />

      <div
        ref={trackRef}
        className="work-track"
        tabIndex={0}
        aria-label="Projects horizontal carousel"
        data-cur="drag"
        onScroll={handleTrackScroll}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            goToIndex(activeIdx + 1);
          }
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            goToIndex(activeIdx - 1);
          }
        }}
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse" || (e.target as HTMLElement).closest("a, button")) {
            return;
          }
          dragRef.current = {
            x: e.clientX,
            scroll: e.currentTarget.scrollLeft,
            moved: false,
          };
        }}
        onPointerMove={(e) => {
          if (!dragRef.current) return;
          const dx = e.clientX - dragRef.current.x;
          if (Math.abs(dx) > 5) {
            dragRef.current.moved = true;
            e.currentTarget.classList.add("dragging");
          }
          if (dragRef.current.moved) {
            e.currentTarget.scrollLeft = dragRef.current.scroll - dx;
          }
        }}
        onPointerUp={(e) => {
          if (!dragRef.current) return;
          const moved = dragRef.current.moved;
          dragRef.current = null;
          e.currentTarget.classList.remove("dragging");
          if (moved) goToIndex(activeIdx);
        }}
        onPointerLeave={(e) => {
          dragRef.current = null;
          e.currentTarget.classList.remove("dragging");
        }}
      >
        {visibleProjects.map((proj, idx) => {
          const pal = PALETTES[idx % PALETTES.length];
          return (
            <article
              key={proj.id}
              className="pcard"
              style={
                {
                  "--bgc": pal.bg,
                  "--fgc": pal.fg,
                  "--artc": pal.art,
                } as React.CSSProperties
              }
              aria-label={proj.title}
              onPointerMove={(e) => {
                if (e.pointerType !== "mouse") return;
                if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
                if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
                if (dragRef.current?.moved) return;
                const r = e.currentTarget.getBoundingClientRect();
                const x = (e.clientX - r.left) / r.width - 0.5;
                const y = (e.clientY - r.top) / r.height - 0.5;
                e.currentTarget.style.transform = `perspective(900px) rotateY(${(x * 8).toFixed(1)}deg) rotateX(${(-y * 7).toFixed(1)}deg) translateY(-5px)`;
              }}
              onPointerLeave={(e) => {
                e.currentTarget.style.transform = "";
              }}
            >
              <div className="part">
                <ProjectSvg id={proj.id} />
              </div>

              <div className="pcard-body">
                <div className="pk">
                  <span>{proj.role.toUpperCase()}</span>
                  <span className="pst">{proj.status}</span>
                </div>
                <h3>{proj.title}</h3>
                <p>{proj.description}</p>
                {proj.disclaimer && (
                  <p style={{ fontSize: "12px", opacity: 0.85, fontStyle: "italic" }}>
                    {proj.disclaimer}
                  </p>
                )}
                <div className="ptags">
                  {proj.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <div className="pfoot">
                  {proj.demo && (
                    <a href={proj.demo} target="_blank" rel="noopener noreferrer" data-cur="open">
                      Live demo ↗
                    </a>
                  )}
                  {proj.repository && (
                    <a href={proj.repository} target="_blank" rel="noopener noreferrer" data-cur="open">
                      On GitHub ↗
                    </a>
                  )}
                  {!proj.demo && !proj.repository && (
                    <span style={{ fontSize: "12px", opacity: 0.8 }}>
                      Local / owner-verified build
                    </span>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div
        ref={(el) => {
          filmRefs.current[1] = el;
        }}
        className="film-strip"
        aria-hidden="true"
      />

      <div className="work-dots">
        {visibleProjects.map((p, idx) => (
          <button
            key={p.id}
            type="button"
            aria-label={`Go to ${p.title}`}
            aria-current={idx === activeIdx ? "true" : undefined}
            onClick={() => goToIndex(idx)}
          />
        ))}
      </div>

      <div className="gh-drawer">
        <div className="gh-panel">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
            <div>
              <strong style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "26px" }}>
                Public GitHub repository catalog ({githubRepos.length})
              </strong>
              <span style={{ display: "block", fontSize: "13px", color: "var(--ink-soft)" }}>
                Synced from GitHub public REST API ({githubUpdatedLabel || "cached"}). Forks,
                archived repos, profile README, and portfolio repo excluded.
              </span>
            </div>
            <button
              type="button"
              className="paper-btn"
              aria-expanded={showGithubCatalog}
              onClick={() => setShowGithubCatalog((v) => !v)}
            >
              {showGithubCatalog ? "Hide synced list" : "Inspect synced GitHub repos"}
            </button>
          </div>

          {showGithubCatalog && (
            <>
              <ul className="gh-list">
                {githubRepos.map((repo) => (
                  <li key={repo.full_name}>
                    <div>
                      <strong>{repo.name}</strong>
                      <span style={{ display: "block", fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--ink-soft)" }}>
                        {repo.language ?? "Public"} ·{" "}
                        {repo.alreadyCurated ? "Curated above" : "Synced · unreviewed"}
                      </span>
                    </div>
                    <span style={{ fontSize: "14px", color: "var(--ink-soft)" }}>
                      {repo.description || "No GitHub description provided."}
                    </span>
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cur="open"
                      style={{ fontFamily: "var(--font-mono)", fontSize: "12px", fontWeight: 700, color: "var(--cobalt)" }}
                    >
                      GitHub ↗
                    </a>
                  </li>
                ))}
              </ul>
              {projectsNote && (
                <p style={{ margin: "12px 0 0", fontSize: "12px", color: "var(--ink-soft)", fontFamily: "var(--font-mono)" }}>
                  {projectsNote}
                </p>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
