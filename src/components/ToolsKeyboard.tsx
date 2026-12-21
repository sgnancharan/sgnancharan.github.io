"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

interface StackKey {
  id: string;
  letter: string;
  name: string;
  kind: string;
  use: string;
  projects: string;
  pairs: string[];
  color: string;
}

const KEYS: readonly StackKey[] = [
  {
    id: "python",
    letter: "P",
    name: "Python",
    kind: "Language",
    use: "Local AI pipelines, wake-phrase tooling, and backend automation scripts.",
    projects: "ARYA · MediGuide AI",
    pairs: ["Local Qwen", "Home Assistant"],
    color: "#2949DB",
  },
  {
    id: "typescript",
    letter: "T",
    name: "TypeScript",
    kind: "Language",
    use: "Type-safe frontends and interactive tooling with predictable state.",
    projects: "Little Listen Lab · Portfolio",
    pairs: ["Next.js", "React"],
    color: "#2949DB",
  },
  {
    id: "nextjs",
    letter: "N",
    name: "Next.js",
    kind: "Web framework",
    use: "Static-exportable apps and visual portfolios built to run anywhere.",
    projects: "Portfolio · Previous 3D site",
    pairs: ["TypeScript", "Three.js"],
    color: "#22211F",
  },
  {
    id: "react",
    letter: "R",
    name: "React",
    kind: "UI library",
    use: "Composable interfaces for Little Listen Lab and interactive demos.",
    projects: "Little Listen Lab · Onyx Studio Lab",
    pairs: ["TypeScript", "Next.js"],
    color: "#2949DB",
  },
  {
    id: "linux",
    letter: "L",
    name: "Debian 13",
    kind: "Operating system",
    use: "Daily Linux administration, service upkeep, and MBR-level boot recovery.",
    projects: "Debian Homelab",
    pairs: ["Docker", "Jellyfin"],
    color: "#EC573B",
  },
  {
    id: "docker",
    letter: "D",
    name: "Docker",
    kind: "Containers",
    use: "Keeping workloads fenced cleanly instead of cluttering the base host.",
    projects: "Docker Swarm · Homelab",
    pairs: ["Swarm", "Debian 13"],
    color: "#2949DB",
  },
  {
    id: "swarm",
    letter: "S",
    name: "Swarm",
    kind: "Orchestration",
    use: "Coordinating multi-service replicas and isolation across local nodes.",
    projects: "Docker Swarm Experiments",
    pairs: ["Docker", "Debian 13"],
    color: "#2949DB",
  },
  {
    id: "qwen",
    letter: "Q",
    name: "Local Qwen",
    kind: "Local model",
    use: "On-device inference for ARYA without shipping voice intents to a cloud API.",
    projects: "ARYA",
    pairs: ["Python", "Home Assistant"],
    color: "#EC573B",
  },
  {
    id: "medgemma",
    letter: "M",
    name: "MedGemma",
    kind: "Local model",
    use: "Powering medicine identification & multilingual explanations locally in MediGuide AI.",
    projects: "MediGuide AI",
    pairs: ["Python", "Local Qwen"],
    color: "#2949DB",
  },
  {
    id: "esp32",
    letter: "E",
    name: "ESP32",
    kind: "Microcontroller",
    use: "ESP-WROOM-32 bench builds and 3.3V UART serial adapter for flashing OpenWrt.",
    projects: "ESP32 Marauder · Airtel AirFiber OpenWrt",
    pairs: ["OpenWrt", "UART Serial"],
    color: "#EC573B",
  },
  {
    id: "hass",
    letter: "H",
    name: "Home Asst",
    kind: "Automation (WIP)",
    use: "In-progress smart home integration target for ARYA voice actions.",
    projects: "ARYA",
    pairs: ["Local Qwen", "ESP32"],
    color: "#2949DB",
  },
  {
    id: "jellyfin",
    letter: "J",
    name: "Jellyfin",
    kind: "Self-hosted",
    use: "Self-hosted multimedia streaming path on hardware I administer.",
    projects: "Debian Homelab",
    pairs: ["Debian 13", "Docker"],
    color: "#22211F",
  },
  {
    id: "threejs",
    letter: "3",
    name: "Three.js",
    kind: "3D & WebGL",
    use: "Interactive aerospace launch visuals and particle morph experiments.",
    projects: "ISRO 3D Launch Engine",
    pairs: ["Next.js", "GSAP"],
    color: "#22211F",
  },
  {
    id: "gsap",
    letter: "G",
    name: "GSAP",
    kind: "Motion",
    use: "ScrollTrigger pinned storytelling, elastic springs, and choreographed reveals.",
    projects: "Portfolio",
    pairs: ["Three.js", "TypeScript"],
    color: "#1B8A5A",
  },
  {
    id: "git",
    letter: "K",
    name: "Git / GH",
    kind: "Workflow",
    use: "Version control, public repository curation, and automated catalog sync.",
    projects: "All public repositories",
    pairs: ["Node.js", "TypeScript"],
    color: "#EC573B",
  },
  {
    id: "node",
    letter: "B",
    name: "Node.js",
    kind: "Runtime",
    use: "Build tooling, GitHub sync automation, and web service scripting.",
    projects: "GitHub Sync · Web apps",
    pairs: ["TypeScript", "Git / GH"],
    color: "#1B8A5A",
  },
  {
    id: "openwrt",
    letter: "O",
    name: "OpenWrt",
    kind: "Embedded Linux & LuCI (2u)",
    use: "Replaced ISP firmware on owner's Airtel AirFiber AAP4221ZY (MediaTek MT7981B) into a wired Wi-Fi 6 AP with LuCI and clean channel planning.",
    projects: "Airtel AirFiber — OpenWrt Conversion",
    pairs: ["UART Serial", "ESP32"],
    color: "#2949DB",
  },
  {
    id: "uart",
    letter: "U",
    name: "UART Serial",
    kind: "Hardware Console (2u)",
    use: "115200-baud 3.3V serial boot-log capture, bootloader recovery, and TFTP staging over ESP32.",
    projects: "Airtel AirFiber — OpenWrt Conversion · ESP32",
    pairs: ["OpenWrt", "Debian 13"],
    color: "#EC573B",
  },
];

function KeyGlyph({ id, color }: { id: string; color: string }) {
  switch (id) {
    case "python":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3c-3.2 0-4 1.4-4 3v2h4v1H6c-2 0-3 1.4-3 4s1 4 3 4h2v-2.2c0-1.5 1.2-2.8 2.8-2.8h4.4c1.3 0 2.3-1 2.3-2.3V6c0-1.7-1.4-3-3.5-3H12zm-2 2a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8z" fill={color} />
          <path d="M12 21c3.2 0 4-1.4 4-3v-2h-4v-1h6c2 0 3-1.4 3-4s-1-4-3-4h-2v2.2c0 1.5-1.2 2.8-2.8 2.8H8.8C7.5 12 6.5 13 6.5 14.3V18c0 1.7 1.4 3 3.5 3H12zm2-2a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8z" fill="#EC573B" />
        </svg>
      );
    case "typescript":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill={color} stroke="#22211F" strokeWidth="1.4" />
          <path d="M6 10.5h5.5M8.75 10.5v7.5M14.5 12c0-1 .8-1.6 2.1-1.6 1 0 1.8.4 2.2 1.1m-4.2 5.4c.5.7 1.4 1.1 2.4 1.1 1.4 0 2.3-.7 2.3-1.8 0-2.1-4.5-1.3-4.5-3.9" fill="none" stroke="#FFFDF6" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#22211F" />
          <path d="M8.5 16.5v-9l8.5 10.5" fill="none" stroke="#FFFDF6" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="15.5" y1="7.5" x2="15.5" y2="12.5" stroke="#FFFDF6" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill={color} />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" fill="none" stroke={color} strokeWidth="1.6" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" fill="none" stroke={color} strokeWidth="1.6" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" fill="none" stroke={color} strokeWidth="1.6" transform="rotate(120 12 12)" />
        </svg>
      );
    case "linux":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12.3 14.3c-1.8-.3-2.9-1.7-2.6-3.4.3-1.6 1.8-2.6 3.5-2.3 2 .4 3.2 2.4 2.7 4.6-.7 2.8-3.6 4.7-6.6 4.2-3.7-.7-6.1-4.3-5.3-8.1C5 5.2 9 2.6 13.3 3.4c4.9.9 8.1 5.6 7.1 10.5-.5 2.5-2 4.6-4.1 6" fill="none" stroke="#EC573B" strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      );
    case "docker":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="4" y="9" width="3.5" height="3" fill={color} />
          <rect x="8.5" y="9" width="3.5" height="3" fill={color} />
          <rect x="13" y="9" width="3.5" height="3" fill={color} />
          <rect x="8.5" y="5" width="3.5" height="3" fill={color} />
          <rect x="13" y="5" width="3.5" height="3" fill={color} />
          <path d="M2.5 13.5h15.5c1.5 0 2.8-1 3.5-2.2 0 4.5-3.4 8.2-9 8.2-5.4 0-9.6-2.4-10-6z" fill={color} />
        </svg>
      );
    case "swarm":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <line x1="12" y1="6" x2="6" y2="17" stroke="#22211F" strokeWidth="1.8" />
          <line x1="12" y1="6" x2="18" y2="17" stroke="#22211F" strokeWidth="1.8" />
          <line x1="6" y1="17" x2="18" y2="17" stroke="#22211F" strokeWidth="1.8" />
          <circle cx="12" cy="6" r="3" fill="#EC573B" stroke="#22211F" strokeWidth="1.5" />
          <circle cx="6" cy="17" r="2.8" fill={color} stroke="#22211F" strokeWidth="1.5" />
          <circle cx="18" cy="17" r="2.8" fill={color} stroke="#22211F" strokeWidth="1.5" />
        </svg>
      );
    case "qwen":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="7.5" fill="none" stroke={color} strokeWidth="2.2" />
          <circle cx="12" cy="12" r="2.5" fill="#2949DB" />
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3" stroke="#22211F" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "medgemma":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="4" fill="#FFFDF6" stroke="#22211F" strokeWidth="1.8" />
          <path d="M12 7v10M7 12h10" stroke="#EC573B" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case "esp32":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="6" y="5" width="12" height="14" rx="2" fill="#22211F" />
          <rect x="8.5" y="8" width="7" height="7" fill="#8C9C78" />
          <path d="M6 8H3M6 12H3M6 16H3M21 8h-3M21 12h-3M21 16h-3" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "hass":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 11.5L12 4l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-8.5z" fill="none" stroke={color} strokeWidth="2.1" strokeLinejoin="round" />
          <circle cx="12" cy="14" r="2.3" fill="#EC573B" />
          <path d="M12 9v3" stroke="#22211F" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "jellyfin":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3L4.5 18.5c-.5 1 .2 2 1.3 2h12.4c1.1 0 1.8-1 1.3-2L12 3z" fill="none" stroke={color} strokeWidth="2.1" strokeLinejoin="round" />
          <polygon points="10.5,11 10.5,16.5 15,13.75" fill="#EC573B" />
        </svg>
      );
    case "threejs":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <polygon points="12,3 20,18 4,18" fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" />
          <polygon points="12,18 8,10.5 16,10.5" fill="none" stroke="#2949DB" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );
    case "gsap":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M13.5 3L5.5 13.5h5.5L9.5 21l9-11h-5.5L13.5 3z" fill={color} stroke="#22211F" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case "git":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="7" cy="6" r="2.3" fill="none" stroke={color} strokeWidth="2" />
          <circle cx="7" cy="18" r="2.3" fill="none" stroke={color} strokeWidth="2" />
          <circle cx="17" cy="11" r="2.3" fill="none" stroke="#2949DB" strokeWidth="2" />
          <path d="M7 8.3v7.4M17 13.3c0 2.5-3 3-10 3" fill="none" stroke="#22211F" strokeWidth="1.9" />
        </svg>
      );
    case "openwrt":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="4" y="13" width="16" height="6" rx="1.5" fill="#22211F" />
          <line x1="7.5" y1="13" x2="7.5" y2="5" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <line x1="16.5" y1="13" x2="16.5" y2="5" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <circle cx="8" cy="16" r="1" fill="#8FE3C0" />
          <circle cx="12" cy="16" r="1" fill="#F4D36C" />
          <circle cx="16" cy="16" r="1" fill={color} />
        </svg>
      );
    case "uart":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3.5" y="7" width="17" height="10" rx="2" fill="none" stroke="#22211F" strokeWidth="1.9" />
          <circle cx="8" cy="12" r="1.4" fill="#EC573B" />
          <circle cx="12" cy="12" r="1.4" fill="#22211F" />
          <circle cx="16" cy="12" r="1.4" fill="#2949DB" />
          <path d="M8 14v5M12 14v5M16 14v5" stroke="#22211F" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5" fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="3" fill={color} />
        </svg>
      );
  }
}

export function ToolsKeyboard() {
  const secRef = useRef<HTMLElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [downIdx, setDownIdx] = useState<number | null>(null);
  const [pulseSet, setPulseSet] = useState<Set<number>>(new Set());
  const [soundOn, setSoundOn] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const playTimer = useRef<number | null>(null);
  const audioRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    const sec = secRef.current;
    if (!sec) return;
    const io = new IntersectionObserver((es) => setVisible(es[0].isIntersecting), {
      threshold: 0.2,
    });
    io.observe(sec);
    return () => io.disconnect();
  }, []);

  const clack = useCallback(() => {
    if (!soundOn) return;
    try {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!Ctx) return;
      if (!audioRef.current) audioRef.current = new Ctx();
      const ctx = audioRef.current;
      if (ctx.state === "suspended") ctx.resume();

      const len = Math.floor(ctx.sampleRate * 0.035);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 5);
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const filt = ctx.createBiquadFilter();
      filt.type = "bandpass";
      filt.frequency.value = 1800 + Math.random() * 1100;
      filt.Q.value = 1.4;
      const gain = ctx.createGain();
      gain.gain.value = 0.15;
      src.connect(filt);
      filt.connect(gain);
      gain.connect(ctx.destination);
      src.start();
    } catch {
      // ignore audio restrictions
    }
  }, [soundOn]);

  const pressKey = useCallback(
    (idx: number, user = true) => {
      if (idx < 0 || idx >= KEYS.length) return;
      setSelectedIdx(idx);
      setDownIdx(idx);
      clack();

      if (user && playTimer.current) {
        window.clearInterval(playTimer.current);
        playTimer.current = null;
        setPlaying(false);
      }

      window.setTimeout(() => setDownIdx((c) => (c === idx ? null : c)), 140);

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!reduced) {
        const C = 4;
        const r0 = Math.floor(idx / C);
        const c0 = idx % C;
        const next = new Set<number>();
        KEYS.forEach((_, j) => {
          if (j !== idx && Math.abs(Math.floor(j / C) - r0) + Math.abs((j % C) - c0) === 1) {
            next.add(j);
          }
        });
        setPulseSet(next);
        window.setTimeout(() => setPulseSet(new Set()), 220);
      }
    },
    [clack]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!visible || e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target as HTMLElement | null)?.tagName ?? "";
      if (/INPUT|TEXTAREA|SELECT/.test(tag)) return;
      const idx = KEYS.findIndex((k) => k.letter.toLowerCase() === e.key.toLowerCase());
      if (idx >= 0) {
        e.preventDefault();
        pressKey(idx, true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [visible, pressKey]);

  useEffect(() => {
    return () => {
      if (playTimer.current) window.clearInterval(playTimer.current);
    };
  }, []);

  const togglePlay = () => {
    if (playing) {
      if (playTimer.current) window.clearInterval(playTimer.current);
      playTimer.current = null;
      setPlaying(false);
      return;
    }
    setPlaying(true);
    let i = selectedIdx;
    playTimer.current = window.setInterval(() => {
      i = (i + 1) % KEYS.length;
      pressKey(i, false);
    }, 950);
  };

  const active = KEYS[selectedIdx];

  return (
    <section id="tools" ref={secRef} className="sec stack-sec">
      <div className="sec-head">
        <div>
          <h2>stack</h2>
          <p>
            Click a key or type its letter on your keyboard; press Play and it steps through
            itself.
          </p>
        </div>

        <div className="ctrls">
          <button
            type="button"
            className="paper-btn"
            aria-pressed={soundOn}
            onClick={() => setSoundOn((s) => !s)}
          >
            Click sound: {soundOn ? "On" : "Off"}
          </button>
          <button type="button" className="paper-btn" onClick={togglePlay}>
            {playing ? "Stop" : "Play"}
          </button>
        </div>
      </div>

      <div className="kbwrap">
        <div className="kb-readout" aria-live="polite">
          <div className="kb-rbar">
            <span>SPEC SHEET · #{String(selectedIdx + 1).padStart(2, "0")}</span>
            <span>PRESS [{active.letter}]</span>
          </div>
          <div key={active.id} className="kb-rswap">
            <div className="kb-rbody">
              <div className="kb-rlogo">
                <KeyGlyph id={active.id} color={active.color} />
              </div>
              <div>
                <div className="kb-rkind">{active.kind.toUpperCase()}</div>
                <h3>{active.name}</h3>
              </div>
            </div>
            <div className="kb-rtext">
              {active.use}
              <span className="kb-proj">Used in: {active.projects}</span>
            </div>
            <div className="kb-pairs">
              {active.pairs.map((pair) => {
                const pIdx = KEYS.findIndex((k) => k.name === pair);
                return (
                  <button
                    key={pair}
                    type="button"
                    onClick={() => pIdx >= 0 && pressKey(pIdx, true)}
                  >
                    + {pair}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div
          ref={boardRef}
          className="kb-board"
          onPointerMove={(e) => {
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            const r = e.currentTarget.getBoundingClientRect();
            const ry = ((e.clientX - r.left) / r.width - 0.5) * 10;
            const rx = (0.5 - (e.clientY - r.top) / r.height) * 8;
            e.currentTarget.style.setProperty("--rx", `${rx.toFixed(1)}deg`);
            e.currentTarget.style.setProperty("--ry", `${ry.toFixed(1)}deg`);
          }}
          onPointerLeave={(e) => {
            e.currentTarget.style.setProperty("--rx", "6deg");
            e.currentTarget.style.setProperty("--ry", "-4deg");
          }}
        >
          <div className="kb-top">
            <span>
              <i className={`kb-led ${playing ? "busy" : ""}`} />
              CHARAN-18 · VERIFIED TOOLS
            </span>
            <span>{playing ? "AUTO-TYPING" : "READY"}</span>
          </div>

          <div className="kb-keys" role="group" aria-label="Verified tools keyboard">
            {KEYS.map((key, idx) => (
              <button
                key={key.id}
                type="button"
                data-cur="press"
                className={`kb-key${key.id === "openwrt" || key.id === "uart" ? " wide" : ""} ${idx === selectedIdx ? "on" : ""} ${
                  idx === downIdx ? "down" : ""
                } ${pulseSet.has(idx) ? "pulse" : ""}`}
                aria-label={`${key.name} (key ${key.letter})`}
                onClick={() => pressKey(idx, true)}
              >
                <span className="klt" aria-hidden="true">{key.letter}</span>
                <span className="kico">
                  <KeyGlyph id={key.id} color={key.color} />
                </span>
                <span className="klbl">{key.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
