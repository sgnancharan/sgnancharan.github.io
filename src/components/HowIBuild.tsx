"use client";

import React, { useEffect, useRef, useState } from "react";
import type * as ThreeTypes from "three";

interface BuildTag {
  text: string;
  pos: [number, number]; // [x%, y%] within morph-frame
}

interface BuildStage {
  label: string;
  fig: string;
  color: string;
  desc: string;
  tags: readonly BuildTag[];
}

const STAGES: readonly BuildStage[] = [
  {
    label: "Local AI & ARYA",
    fig: "FIG. 01 · NEURAL CORTEX + SIGNAL FLOW",
    color: "#2949DB",
    desc: "Conceptual simulation: microphone wake-phrase capture feeds a locally running Qwen model to route intents to PC and Home Assistant (in progress), alongside MediGuide AI on local MedGemma.",
    tags: [
      { text: "Wake Phrase Input", pos: [2, 16] },
      { text: "Local Qwen Cortex", pos: [62, 12] },
      { text: "ARYA Signal Path", pos: [70, 46] },
      { text: "MediGuide AI · MedGemma", pos: [4, 76] },
      { text: "Home Assistant (WIP)", pos: [56, 82] },
    ],
  },
  {
    label: "ESP32 & Hardware",
    fig: "FIG. 02 · ESP-WROOM-32 & OPENWRT UART BENCH",
    color: "#EC573B",
    desc: "Owner-built ESP-WROOM-32 running upstream Marauder firmware for authorized Wi-Fi lab tests, plus ESP32 used as a 3.3V UART bridge to convert an Airtel AirFiber AAP4221ZY (MT7981B) to OpenWrt + LuCI.",
    tags: [
      { text: "PCB Antenna · 2.4 GHz", pos: [4, 12] },
      { text: "ESP-WROOM-32 Shield", pos: [62, 18] },
      { text: "30-Pin GPIO + UART Bridge", pos: [2, 50] },
      { text: "OpenWrt + LuCI · MT7981B", pos: [62, 54] },
      { text: "Authorized Bench Only", pos: [6, 82] },
    ],
  },
  {
    label: "Systems & Docker",
    fig: "FIG. 03 · DOCKER CONTAINER WHALE + SWARM",
    color: "#22211F",
    desc: "Debian 13 Trixie host administration, MBR boot recovery, Docker Swarm replica containers, OpenWrt wired Wi-Fi 6 AP networking, AI Reality Hackers backend, and self-hosted Jellyfin.",
    tags: [
      { text: "7 Container Replicas", pos: [6, 12] },
      { text: "AI Reality Hackers API", pos: [58, 12] },
      { text: "Jellyfin Stream Node", pos: [68, 48] },
      { text: "Docker Swarm Whale", pos: [4, 78] },
      { text: "Debian 13 Trixie · MBR", pos: [60, 82] },
    ],
  },
  {
    label: "Interactive Web",
    fig: "FIG. 04 · BROWSER VIEWPORT & UI CARDS",
    color: "#2949DB",
    desc: "Frontend and interactive experiences: Ganesh: The Quest (backgrounds & lighting), Little Listen Lab audio webhook UI, MovieStream discovery, Onyx Studio Lab, and ISRO 3D Launch.",
    tags: [
      { text: "ISRO 3D Launch Hero", pos: [6, 12] },
      { text: "Onyx Studio Lab", pos: [64, 14] },
      { text: "MovieStream Sidebar", pos: [4, 52] },
      { text: "Ganesh: The Quest", pos: [62, 54] },
      { text: "Little Listen Lab", pos: [34, 84] },
    ],
  },
];

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const smoothstep = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

export function HowIBuild() {
  const secRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progRef = useRef<HTMLElement>(null);
  const [activeStage, setActiveStage] = useState(0);
  const [webglOk, setWebglOk] = useState(true);

  const switchFnRef = useRef<((nextIdx: number) => void) | null>(null);

  useEffect(() => {
    const sec = secRef.current;
    const cv = canvasRef.current;
    if (!sec || !cv) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer =
      window.matchMedia("(pointer: fine)").matches &&
      window.matchMedia("(hover: hover)").matches;

    let disposed = false;
    let cleanupInner: (() => void) | null = null;

    const boot = async () => {
      const THREE: typeof ThreeTypes = await import("three");
      if (disposed) return;

      let renderer: ThreeTypes.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          canvas: cv,
          antialias: false,
          alpha: true,
          powerPreference: "high-performance",
        });
      } catch {
        queueMicrotask(() => setWebglOk(false));
        return;
      }

    const mob = window.innerWidth < 820;
    const N = mob ? 3800 : 6800;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    cam.position.set(0, 0, mob ? 8.2 : 6.4);

    // Deterministic seeded PRNG for locked formation geometry
    let seed = 4219;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const jit = (s: number) => (rnd() - 0.5) * s;

    const P: [Float32Array, Float32Array, Float32Array, Float32Array] = [
      new Float32Array(N * 3),
      new Float32Array(N * 3),
      new Float32Array(N * 3),
      new Float32Array(N * 3),
    ];
    const HL: [Float32Array, Float32Array, Float32Array, Float32Array] = [
      new Float32Array(N),
      new Float32Array(N),
      new Float32Array(N),
      new Float32Array(N),
    ];
    const SIG: [Float32Array, Float32Array, Float32Array, Float32Array] = [
      new Float32Array(N),
      new Float32Array(N),
      new Float32Array(N),
      new Float32Array(N),
    ];

    const aFrom = new Float32Array(N * 3);
    const aTo = new Float32Array(N * 3);
    const aHlFrom = new Float32Array(N);
    const aHlTo = new Float32Array(N);
    const aSigFrom = new Float32Array(N);
    const aSigTo = new Float32Array(N);
    const rArr = new Float32Array(N);

    const setPt = (
      k: 0 | 1 | 2 | 3,
      i: number,
      x: number,
      y: number,
      z: number,
      hl = 0,
      sig = -1
    ) => {
      P[k][i * 3] = x;
      P[k][i * 3 + 1] = y;
      P[k][i * 3 + 2] = z;
      HL[k][i] = hl;
      SIG[k][i] = sig;
    };

    const sampleLine = (
      ax: number,
      ay: number,
      az: number,
      bx: number,
      by: number,
      bz: number,
      t: number,
      j = 0.008
    ): [number, number, number] => [
      ax + (bx - ax) * t + jit(j),
      ay + (by - ay) * t + jit(j),
      az + (bz - az) * t + jit(j),
    ];

    const samplePoly = (
      poly: ReadonlyArray<readonly [number, number]>,
      tVal: number,
      z = 0,
      j = 0.008
    ): [number, number, number] => {
      const segs = poly.length - 1;
      const scaled = clamp01(tVal) * segs;
      const idx = Math.min(segs - 1, Math.floor(scaled));
      const f = scaled - idx;
      const a = poly[idx];
      const b = poly[idx + 1];
      return [
        a[0] + (b[0] - a[0]) * f + jit(j),
        a[1] + (b[1] - a[1]) * f + jit(j),
        z + jit(j),
      ];
    };

    const sampleRectEdges = (
      cx: number,
      cy: number,
      cz: number,
      w: number,
      h: number,
      tVal: number,
      j = 0.008
    ): [number, number, number] => {
      const hw = w / 2;
      const hh = h / 2;
      const e = Math.floor(tVal * 4) % 4;
      const f = (tVal * 4) % 1;
      if (e === 0) return sampleLine(cx - hw, cy + hh, cz, cx + hw, cy + hh, cz, f, j);
      if (e === 1) return sampleLine(cx + hw, cy + hh, cz, cx + hw, cy - hh, cz, f, j);
      if (e === 2) return sampleLine(cx + hw, cy - hh, cz, cx - hw, cy - hh, cz, f, j);
      return sampleLine(cx - hw, cy - hh, cz, cx - hw, cy + hh, cz, f, j);
    };

    const sampleBoxEdges = (
      cx: number,
      cy: number,
      cz: number,
      w: number,
      h: number,
      d: number,
      tVal: number,
      j = 0.008
    ): [number, number, number] => {
      const hw = w / 2;
      const hh = h / 2;
      const hd = d / 2;
      if (tVal < 0.4) return sampleRectEdges(cx, cy, cz + hd, w, h, tVal / 0.4, j);
      if (tVal < 0.8) return sampleRectEdges(cx, cy, cz - hd, w, h, (tVal - 0.4) / 0.4, j);
      const u = (tVal - 0.8) / 0.2;
      const c = Math.min(3, Math.floor(u * 4));
      const f = (u * 4) % 1;
      const sx = c === 0 || c === 3 ? -hw : hw;
      const sy = c < 2 ? hh : -hh;
      return sampleLine(cx + sx, cy + sy, cz - hd, cx + sx, cy + sy, cz + hd, f, j);
    };

    // =========================================================================
    // BUILD LOCKED DETERMINISTIC FORMATIONS FOR ALL 4 STAGES
    // =========================================================================
    for (let i = 0; i < N; i++) {
      const u = i / N;
      rArr[i] = rnd();

      // -----------------------------------------------------------------------
      // STAGE 0: LOCAL AI & ARYA — Recognizable Side-Profile Brain Cortex + Neural Network
      // -----------------------------------------------------------------------
      {
        const cortexPoly: ReadonlyArray<readonly [number, number]> = [
          [-1.58, -0.18],
          [-1.62, 0.28],
          [-1.38, 0.78],
          [-0.88, 1.12],
          [-0.22, 1.24],
          [0.52, 1.18],
          [1.14, 0.94],
          [1.54, 0.48],
          [1.62, -0.06],
          [1.38, -0.52],
          [0.92, -0.66],
          [0.44, -0.58],
          [0.24, -0.82],
          [-0.08, -0.86],
          [-0.36, -0.64],
          [-0.44, -1.08],
          [-0.78, -1.08],
          [-0.72, -0.56],
          [-1.24, -0.52],
          [-1.58, -0.18],
        ];
        const cerebellumPoly: ReadonlyArray<readonly [number, number]> = [
          [0.34, -0.58],
          [0.62, -0.98],
          [1.14, -0.96],
          [1.38, -0.56],
        ];

        const layers = [
          [-1.12, 3],
          [-0.38, 5],
          [0.38, 5],
          [1.12, 3],
        ] as const;
        const nodePos = (l: number, idx: number): [number, number, number] => [
          layers[l][0],
          0.16 + (idx - (layers[l][1] - 1) / 2) * 0.4,
          l === 1 || l === 2 ? 0.14 : 0,
        ];

        if (u < 0.28) {
          // Crisp Outer Brain Silhouette + Cerebellum (layered depth for clear 3D profile)
          const sub = u / 0.28;
          if (sub < 0.85) {
            const zLayer = (i % 3 - 1) * 0.14;
            const [x, y, z] = samplePoly(cortexPoly, sub / 0.85, zLayer, 0.01);
            setPt(0, i, x, y, z, 0.25, -1);
          } else {
            const [x, y, z] = samplePoly(cerebellumPoly, (sub - 0.85) / 0.15, 0.08, 0.01);
            setPt(0, i, x, y, z, 0.25, -1);
          }
        } else if (u < 0.42) {
          // Inner Gyri Brain Folds (corpus callosum & sulci arcs)
          const sub = (u - 0.28) / 0.14;
          const gyri: ReadonlyArray<ReadonlyArray<readonly [number, number]>> = [
            [[-0.85, 0.72], [-0.4, 0.88], [0.15, 0.78], [0.55, 0.92]],
            [[-1.18, 0.22], [-0.82, 0.46], [-0.52, 0.25]],
            [[0.62, 0.44], [0.98, 0.56], [1.26, 0.22]],
            [[-0.25, -0.18], [0.12, -0.32], [0.52, -0.22]],
          ];
          const g = gyri[i % gyri.length];
          const [x, y, z] = samplePoly(g, (sub * gyri.length) % 1, 0.16, 0.008);
          setPt(0, i, x, y, z, 0.2, -1);
        } else if (u < 0.62) {
          // 16 Neural Nodes (3 -> 5 -> 5 -> 3)
          const nodeIdx = i % 16;
          let acc = 0;
          let l = 0;
          let j = 0;
          for (let li = 0; li < layers.length; li++) {
            if (nodeIdx < acc + layers[li][1]) {
              l = li;
              j = nodeIdx - acc;
              break;
            }
            acc += layers[li][1];
          }
          const c = nodePos(l, j);
          const a = rnd() * Math.PI * 2;
          const r = 0.04 + rnd() * 0.065;
          setPt(0, i, c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r, c[2] + jit(0.02), 1, l / 3);
        } else {
          // Axonal Synaptic Pathways carrying animated pulse from Wake Input -> Brain -> Output
          const sub = (u - 0.62) / 0.38;
          const l = Math.min(2, Math.floor(sub * 3));
          const aIdx = (i * 3) % layers[l][1];
          const bIdx = (i * 5 + 1) % layers[l + 1][1];
          const pa = nodePos(l, aIdx);
          const pb = nodePos(l + 1, bIdx);
          const lt = rnd();
          const [x, y, z] = sampleLine(pa[0], pa[1], pa[2], pb[0], pb[1], pb[2], lt, 0.006);
          const sigProgress = (l + lt) / 3;
          setPt(0, i, x, y, z, 0.85, sigProgress);
        }
      }

      // -----------------------------------------------------------------------
      // STAGE 1: ESP32 & HARDWARE — Detailed ESP-WROOM-32 DevKit Board
      // -----------------------------------------------------------------------
      {
        if (u < 0.2) {
          // Crisp PCB Main Frame Outline + 4 Corner Mounting Holes
          const sub = u / 0.2;
          if (sub < 0.86) {
            const [x, y, z] = sampleBoxEdges(0, -0.04, 0, 2.08, 3.18, 0.1, sub / 0.86, 0.006);
            setPt(1, i, x, y, z, 0, -1);
          } else {
            const corners: ReadonlyArray<readonly [number, number]> = [
              [-0.86, 1.38],
              [0.86, 1.38],
              [-0.86, -1.44],
              [0.86, -1.44],
            ];
            const c = corners[i % 4];
            const a = rnd() * Math.PI * 2;
            setPt(1, i, c[0] + Math.cos(a) * 0.08, c[1] + Math.sin(a) * 0.08, 0.05, 0.5, -1);
          }
        } else if (u < 0.35) {
          // Distinctive Meander PCB Wi-Fi Antenna + Gentle Radiating Arcs
          const sub = (u - 0.2) / 0.15;
          if (sub < 0.76) {
            const antPoly: ReadonlyArray<readonly [number, number]> = [
              [-0.64, 1.14],
              [-0.64, 1.44],
              [-0.36, 1.44],
              [-0.36, 1.18],
              [-0.08, 1.18],
              [-0.08, 1.44],
              [0.2, 1.44],
              [0.2, 1.18],
              [0.48, 1.18],
              [0.48, 1.44],
              [0.64, 1.44],
            ];
            const [x, y, z] = samplePoly(antPoly, (sub / 0.76 + (i % 7) * 0.001) % 1, 0.08, 0.006);
            setPt(1, i, x, y, z, 1, sub);
          } else {
            const ring = i % 2 === 0 ? 1.72 : 1.94;
            const a = ((sub - 0.76) / 0.24 - 0.5) * 1.15 + Math.PI / 2;
            setPt(1, i, Math.cos(a) * (ring - 0.45), 0.72 + Math.sin(a) * (ring - 0.42), 0.05, 1, 0.5);
          }
        } else if (u < 0.6) {
          // Raised Metal ESP-WROOM-32 RF Shield Can + Inner Silicon Package Outline
          const sub = (u - 0.35) / 0.25;
          if (sub < 0.75) {
            const [x, y, z] = sampleBoxEdges(0, 0.42, 0.12, 1.3, 1.16, 0.2, sub / 0.75, 0.006);
            setPt(1, i, x, y, z, 0.2, -1);
          } else {
            const [x, y, z] = sampleRectEdges(0, 0.42, 0.23, 0.72, 0.58, (sub - 0.75) / 0.25, 0.006);
            setPt(1, i, x, y, z, 0.8, 0.3);
          }
        } else if (u < 0.84) {
          // 30 GPIO Pins (15 left + 15 right header pads & metal pins)
          const side = i % 2 === 0 ? -0.91 : 0.91;
          const pinIdx = Math.floor(i / 2) % 15;
          const py = 1.0 - pinIdx * 0.165;
          const a = rnd() * Math.PI * 2;
          const r = 0.02 + rnd() * 0.032;
          setPt(1, i, side + Math.cos(a) * r, py + Math.sin(a) * r, 0.08 + jit(0.015), 0.75, -1);
        } else {
          // Bottom USB-C Port Housing + EN / BOOT Push Buttons + Traces + Status LED
          const sub = (u - 0.84) / 0.16;
          if (sub < 0.45) {
            const [x, y, z] = sampleBoxEdges(0, -1.48, 0.12, 0.58, 0.3, 0.16, sub / 0.45, 0.006);
            setPt(1, i, x, y, z, 0.4, -1);
          } else if (sub < 0.75) {
            const bx = i % 2 === 0 ? -0.45 : 0.45;
            const [x, y, z] = sampleBoxEdges(bx, -1.12, 0.12, 0.24, 0.2, 0.1, ((sub - 0.45) / 0.3) % 1, 0.006);
            setPt(1, i, x, y, z, 0.6, -1);
          } else if (sub < 0.9) {
            // PCB bus traces connecting shield -> USB/pins
            const tx = -0.35 + (i % 5) * 0.175;
            const [x, y, z] = sampleLine(tx, -0.18, 0.06, tx, -1.28, 0.06, rnd(), 0.005);
            setPt(1, i, x, y, z, 0.85, 0.65);
          } else {
            // Red Status LED
            const a = rnd() * Math.PI * 2;
            const r = rnd() * 0.06;
            setPt(1, i, 0.55 + Math.cos(a) * r, -0.58 + Math.sin(a) * r, 0.16, 1, 0.9);
          }
        }
      }

      // -----------------------------------------------------------------------
      // STAGE 2: SYSTEMS & DOCKER — Recognizable Docker Whale Carrying Containers + Infra Links
      // -----------------------------------------------------------------------
      {
        // Classic Docker whale contour (tail rising left, flat cargo back, smiling bow right)
        const whaleDeckPoly: ReadonlyArray<readonly [number, number]> = [
          [-1.36, -0.02],
          [1.48, -0.02],
        ];
        const whaleBellyPoly: ReadonlyArray<readonly [number, number]> = [
          [-1.36, -0.02],
          [-1.12, -0.42],
          [-0.58, -0.82],
          [0.24, -0.96],
          [0.98, -0.8],
          [1.44, -0.36],
          [1.48, -0.02],
        ];
        const whaleTailPoly: ReadonlyArray<readonly [number, number]> = [
          [-1.22, -0.08],
          [-1.46, 0.24],
          [-1.76, 0.36],
          [-1.56, 0.58],
          [-1.36, 0.38],
          [-1.34, 0.68],
          [-1.14, 0.56],
          [-1.16, 0.2],
          [-1.08, -0.02],
        ];
        const mouthPoly: ReadonlyArray<readonly [number, number]> = [
          [0.72, -0.42],
          [1.04, -0.5],
          [1.36, -0.38],
        ];

        // 7 Containers stacked neatly on whale's deck (4 bottom, 3 top)
        const containers: ReadonlyArray<readonly [number, number]> = [
          [-0.78, 0.24],
          [-0.24, 0.24],
          [0.3, 0.24],
          [0.84, 0.24],
          [-0.51, 0.68],
          [0.03, 0.68],
          [0.57, 0.68],
        ];

        if (u < 0.36) {
          // Whale Hull + Tail Flukes + Smile + Eye
          const sub = u / 0.36;
          if (sub < 0.24) {
            const zL = (i % 3 - 1) * 0.22;
            const [x, y, z] = samplePoly(whaleDeckPoly, sub / 0.24, zL, 0.008);
            setPt(2, i, x, y, z, 0.2, -1);
          } else if (sub < 0.64) {
            const zL = (i % 3 - 1) * 0.22;
            const [x, y, z] = samplePoly(whaleBellyPoly, (sub - 0.24) / 0.4, zL, 0.01);
            setPt(2, i, x, y, z, 0.25, -1);
          } else if (sub < 0.88) {
            const [x, y, z] = samplePoly(whaleTailPoly, (sub - 0.64) / 0.24, jit(0.08), 0.008);
            setPt(2, i, x, y, z, 0.35, -1);
          } else if (sub < 0.95) {
            const [x, y, z] = samplePoly(mouthPoly, (sub - 0.88) / 0.07, 0.24, 0.006);
            setPt(2, i, x, y, z, 0.85, -1);
          } else {
            // Eye
            const a = rnd() * Math.PI * 2;
            const r = rnd() * 0.055;
            setPt(2, i, 1.08 + Math.cos(a) * r, -0.24 + Math.sin(a) * r, 0.25, 1, -1);
          }
        } else if (u < 0.44) {
          // Horizontal water ripple line underneath Docker whale + belly ribbing
          const sub = (u - 0.36) / 0.08;
          const x = -1.65 + sub * 3.35;
          const waveY = -1.08 + Math.sin(sub * Math.PI * 5.0) * 0.04;
          setPt(2, i, x, waveY, jit(0.06), 0.15, -1);
        } else if (u < 0.88) {
          // 7 Distinct 3D Cargo Containers on Whale's Back
          const cIdx = i % containers.length;
          const [cx, cy] = containers[cIdx];
          const [x, y, z] = sampleBoxEdges(cx, cy, 0, 0.46, 0.38, 0.46, rnd(), 0.006);
          const isHighlight = cIdx >= 4;
          setPt(2, i, x, y, z, isHighlight ? 0.85 : 0.45, cIdx / 7);
        } else {
          // Subtle Swarm Orchestration Topology Nodes & Dashed Signal Paths Above Containers
          const sub = (u - 0.88) / 0.12;
          const swarmNodes: ReadonlyArray<readonly [number, number]> = [
            [-0.95, 1.32],
            [0.03, 1.46],
            [1.02, 1.32],
          ];
          if (sub < 0.45) {
            const sn = swarmNodes[i % 3];
            const a = rnd() * Math.PI * 2;
            setPt(2, i, sn[0] + Math.cos(a) * 0.1, sn[1] + Math.sin(a) * 0.1, jit(0.04), 1, (i % 3) * 0.33);
          } else {
            const targetBox = containers[4 + (i % 3)];
            const sn = swarmNodes[i % 3];
            const lt = rnd();
            const [x, y, z] = sampleLine(targetBox[0], targetBox[1] + 0.19, 0, sn[0], sn[1], 0, lt, 0.006);
            setPt(2, i, x, y, z, 0.9, lt);
          }
        }
      }

      // -----------------------------------------------------------------------
      // STAGE 3: INTERACTIVE WEB — Recognizable Browser Frame, Nav, Sidebar, Hero & UI Cards
      // -----------------------------------------------------------------------
      {
        if (u < 0.24) {
          // Browser Viewport Outer Frame + Address Bar Strip
          const sub = u / 0.24;
          if (sub < 0.65) {
            const [x, y, z] = sampleRectEdges(0, 0, 0, 3.44, 2.38, sub / 0.65, 0.006);
            setPt(3, i, x, y, z, 0.15, -1);
          } else if (sub < 0.8) {
            const [x, y, z] = sampleLine(-1.72, 0.84, 0, 1.72, 0.84, 0, (sub - 0.65) / 0.15, 0.006);
            setPt(3, i, x, y, z, 0.2, -1);
          } else if (sub < 0.88) {
            // 3 Browser Traffic-Light Window Controls
            const btnIdx = i % 3;
            const bx = -1.52 + btnIdx * 0.15;
            const a = rnd() * Math.PI * 2;
            setPt(3, i, bx + Math.cos(a) * 0.042, 1.01 + Math.sin(a) * 0.042, 0.04, 1, -1);
          } else {
            // Rounded URL Address Input Pill
            const [x, y, z] = sampleRectEdges(0.24, 1.01, 0.02, 2.04, 0.17, rnd(), 0.005);
            setPt(3, i, x, y, z, 0.4, -1);
          }
        } else if (u < 0.38) {
          // Left Sidebar Column + Nav Links + Logo Badge
          const sub = (u - 0.24) / 0.14;
          if (sub < 0.35) {
            const [x, y, z] = sampleLine(-0.96, 0.84, 0, -0.96, -1.19, 0, sub / 0.35, 0.006);
            setPt(3, i, x, y, z, 0.2, -1);
          } else {
            const row = i % 6;
            const ry = 0.62 - row * 0.28;
            const len = row === 0 ? 0.42 : 0.48;
            const [x, y, z] = sampleLine(-1.54, ry, 0.02, -1.54 + len, ry, 0.02, rnd(), 0.006);
            setPt(3, i, x, y, z, row === 0 ? 1 : 0.4, -1);
          }
        } else if (u < 0.68) {
          // Main Hero Interface Panel + Interactive 3D Trajectory Arc + Heading Text Bars
          const sub = (u - 0.38) / 0.3;
          if (sub < 0.38) {
            const [x, y, z] = sampleRectEdges(0.36, 0.38, 0.03, 2.34, 0.72, sub / 0.38, 0.006);
            setPt(3, i, x, y, z, 0.25, -1);
          } else if (sub < 0.68) {
            // Typography Heading + Subtext skeleton lines inside Hero Panel
            const row = i % 3;
            const yT = 0.56 - row * 0.13;
            const wT = row === 0 ? 0.92 : row === 1 ? 0.74 : 0.44;
            const [x, y, z] = sampleLine(-0.68, yT, 0.05, -0.68 + wT, yT, 0.05, rnd(), 0.005);
            setPt(3, i, x, y, z, row === 0 ? 0.9 : 0.4, -1);
          } else {
            // Hero Interactive Launch Arc Visual on right side of Hero Panel
            const t = (sub - 0.68) / 0.32;
            const ax = 0.38 + t * 0.96;
            const ay = 0.16 + Math.sin(Math.PI * t * 0.88) * 0.46;
            setPt(3, i, ax + jit(0.008), ay + jit(0.008), 0.12 + t * 0.08, 1, t);
          }
        } else {
          // Bottom Row of 3 Structured UI Component Cards (Thumbnails + Text Lines inside each)
          const sub = (u - 0.68) / 0.32;
          const cardIdx = i % 3;
          const cx = -0.44 + cardIdx * 0.8;
          if (sub < 0.52) {
            const [x, y, z] = sampleRectEdges(cx, -0.56, 0.03, 0.68, 0.94, rnd(), 0.006);
            setPt(3, i, x, y, z, 0.3, -1);
          } else if (sub < 0.78) {
            // Card thumbnail window
            const [x, y, z] = sampleRectEdges(cx, -0.34, 0.05, 0.52, 0.34, rnd(), 0.005);
            setPt(3, i, x, y, z, 0.8, 0.2 + cardIdx * 0.25);
          } else {
            // Card caption lines + CTA button pill
            const row = i % 2;
            const ly = row === 0 ? -0.66 : -0.82;
            const lw = row === 0 ? 0.44 : 0.3;
            const [x, y, z] = sampleLine(cx - lw / 2, ly, 0.05, cx + lw / 2, ly, 0.05, rnd(), 0.005);
            setPt(3, i, x, y, z, row === 1 ? 1 : 0.4, -1);
          }
        }
      }
    }

    // Initialize current morph buffers cleanly to Stage 0 (already assembled!)
    aFrom.set(P[0]);
    aTo.set(P[0]);
    aHlFrom.set(HL[0]);
    aHlTo.set(HL[0]);
    aSigFrom.set(SIG[0]);
    aSigTo.set(SIG[0]);

    const geo = new THREE.BufferGeometry();
    const attrFrom = new THREE.BufferAttribute(aFrom, 3);
    const attrTo = new THREE.BufferAttribute(aTo, 3);
    const attrHlFrom = new THREE.BufferAttribute(aHlFrom, 1);
    const attrHlTo = new THREE.BufferAttribute(aHlTo, 1);
    const attrSigFrom = new THREE.BufferAttribute(aSigFrom, 1);
    const attrSigTo = new THREE.BufferAttribute(aSigTo, 1);

    geo.setAttribute("position", attrTo);
    geo.setAttribute("aFrom", attrFrom);
    geo.setAttribute("aTo", attrTo);
    geo.setAttribute("aHlFrom", attrHlFrom);
    geo.setAttribute("aHlTo", attrHlTo);
    geo.setAttribute("aSigFrom", attrSigFrom);
    geo.setAttribute("aSigTo", attrSigTo);
    geo.setAttribute("rnd", new THREE.BufferAttribute(rArr, 1));

    const colPalette = [
      new THREE.Color("#2949DB"), // Local AI & ARYA
      new THREE.Color("#22211F"), // ESP32 PCB
      new THREE.Color("#2949DB"), // Docker Whale
      new THREE.Color("#22211F"), // Browser Frame
    ];

    const uniforms = {
      uMorph: { value: 1.0 },
      uLoosen: { value: 0.0 },
      uT: { value: 0.0 },
      uPx: { value: Math.min(window.devicePixelRatio || 1, 1.5) * (mob ? 1.15 : 1) },
      uCursor: { value: new THREE.Vector2(99, 99) },
      uCursorActive: { value: 0.0 },
      cFrom: { value: colPalette[0].clone() },
      cTo: { value: colPalette[0].clone() },
    };

    const mat = new THREE.ShaderMaterial({
      uniforms,
      transparent: true,
      depthWrite: false,
      vertexShader: `
        attribute vec3 aFrom, aTo;
        attribute float aHlFrom, aHlTo, aSigFrom, aSigTo, rnd;
        uniform float uMorph, uLoosen, uT, uPx, uCursorActive;
        uniform vec2 uCursor;
        uniform vec3 cFrom, cTo;
        varying vec3 vC;
        varying float vA;

        void main() {
          vec3 p = mix(aFrom, aTo, uMorph);

          // Controlled category-switch expansion (peaks during morph, settles to 0 at 1000ms)
          vec3 spreadDir = normalize(vec3(sin(rnd * 91.7), cos(rnd * 53.3), sin(rnd * 17.1 + 1.0)) + 0.001);
          p += spreadDir * uLoosen * (0.16 + rnd * 0.34);

          // Subtle ambient breathing / shimmer (<= 0.007 units — never distorts silhouette!)
          p += 0.006 * vec3(
            sin(uT * 1.15 + rnd * 28.0),
            cos(uT * 1.05 + rnd * 22.0),
            sin(uT * 0.8 + rnd * 18.0)
          );

          // Bounded local cursor ripple on desktop hover only (clamped so silhouette stays clear)
          if (uCursorActive > 0.01) {
            vec2 diff = p.xy - uCursor;
            float d = length(diff);
            float rad = 0.56;
            if (d < rad && d > 0.001) {
              float push = (1.0 - d / rad);
              push = push * push * 0.19 * uCursorActive;
              p.xy += (diff / d) * push;
              p.z += push * 0.35;
            }
          }

          float hl = mix(aHlFrom, aHlTo, uMorph);
          float sig = mix(aSigFrom, aSigTo, uMorph);

          // Gentle traveling signal shimmer along pathways without moving particles
          float pulse = 0.0;
          if (sig >= 0.0) {
            float wave = fract(uT * 0.42 - sig);
            pulse = smoothstep(0.18, 0.0, wave) * (1.0 - uLoosen * 0.8);
          }

          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = uPx * (1.85 + rnd * 1.05 + hl * 1.15 + pulse * 1.1) * (6.6 / -mv.z);

          vec3 baseCol = mix(cFrom, cTo, uMorph);
          vec3 accent = vec3(0.92, 0.34, 0.23); // Vermilion signal accent
          vC = mix(baseCol, accent, clamp(hl * 0.72 + pulse * 0.85, 0.0, 1.0));
          vA = 0.68 + 0.28 * rnd + pulse * 0.14;
        }
      `,
      fragmentShader: `
        varying vec3 vC;
        varying float vA;
        void main() {
          vec2 c = gl_PointCoord - 0.5;
          float d = length(c);
          if (d > 0.5) discard;
          float a = smoothstep(0.5, 0.08, d);
          gl_FragColor = vec4(vC, min(1.0, a * 1.75) * vA);
        }
      `,
    });

    const pts = new THREE.Points(geo, mat);
    pts.frustumCulled = false;
    const grp = new THREE.Group();
    grp.add(pts);
    scene.add(grp);

    const resize = () => {
      const w = cv.clientWidth;
      const h = cv.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      const aspect = w / h;
      cam.aspect = aspect;
      const isShortLandscape = window.innerHeight <= 500 && window.innerWidth <= 960;
      const isMobStage = !isShortLandscape && window.innerWidth <= 900;
      if (isMobStage) {
        cam.position.z = w < 360 || h < 250 ? 7.6 : aspect < 1.15 ? 7.8 : 6.9;
        cam.updateProjectionMatrix();
        grp.position.set(0, 0, 0);
        const fitScale = Math.min(0.95, aspect * 0.72, h / 315);
        grp.scale.setScalar(Math.max(0.56, fitScale));
      } else {
        cam.position.z = isShortLandscape ? 7.2 : window.innerWidth < 1024 ? 8.2 : 6.4;
        cam.updateProjectionMatrix();
        grp.position.x = window.innerWidth < 1024 && !isShortLandscape ? 0 : Math.min(1.85, aspect * 0.82);
        grp.position.y = 0;
        grp.scale.setScalar(isShortLandscape ? 0.76 : window.innerWidth < 1024 ? 0.78 : 1);
      }
    };
    resize();
    window.addEventListener("resize", resize);

    // Locked Hero-Three-Quarter Angle per Category (Zero uncontrolled orbit!)
    const lockRot: ReadonlyArray<readonly [number, number]> = [
      [0.04, -0.06], // Neural Brain
      [0.08, -0.14], // ESP32 DevKit
      [0.06, -0.12], // Docker Whale + Containers
      [0.04, -0.08], // Browser Window UI
    ];

    let curStage = 0;
    let lastScrollStage = -1;
    let morphStartMs = 0;
    let morphActive = false;
    const DURATION_MS = 1000;

    // Evaluate choreography timeline at elapsed ms:
    // 0-150ms: Loosen previous | 150-850ms: Smooth Morph | 850-1000ms: Settle | 1000ms+: Locked Idle
    const evalChoreo = (elapsedMs: number) => {
      if (reduced || !morphActive) return { morph: 1, loosen: 0, done: true };
      if (elapsedMs >= DURATION_MS) return { morph: 1, loosen: 0, done: true };
      const tNorm = elapsedMs / DURATION_MS; // 0..1
      let loosen = 0;
      if (tNorm < 0.15) {
        loosen = smoothstep(0, 0.15, tNorm) * 0.55;
      } else if (tNorm < 0.85) {
        const mid = (tNorm - 0.15) / 0.7;
        loosen = 0.55 + Math.sin(Math.PI * mid) * 0.45;
      } else {
        loosen = (1 - smoothstep(0.85, 1.0, tNorm)) * 0.55;
      }
      const morph = smoothstep(0.15, 0.88, tNorm);
      return { morph, loosen, done: false };
    };

    const startSwitch = (nextIdx: number) => {
      const clampedIdx = Math.max(0, Math.min(3, nextIdx));
      if (clampedIdx === curStage && !morphActive) return;

      const now = performance.now();
      // Retarget mid-flight seamlessly from exact current particle positions (zero jump!)
      const st = morphActive ? evalChoreo(now - morphStartMs) : { morph: 1, loosen: 0 };
      const m = st.morph;

      for (let i = 0; i < N; i++) {
        const i3 = i * 3;
        aFrom[i3] = aFrom[i3] + (aTo[i3] - aFrom[i3]) * m;
        aFrom[i3 + 1] = aFrom[i3 + 1] + (aTo[i3 + 1] - aFrom[i3 + 1]) * m;
        aFrom[i3 + 2] = aFrom[i3 + 2] + (aTo[i3 + 2] - aFrom[i3 + 2]) * m;
        aHlFrom[i] = aHlFrom[i] + (aHlTo[i] - aHlFrom[i]) * m;
        aSigFrom[i] = aSigFrom[i] + (aSigTo[i] - aSigFrom[i]) * m;
      }
      aTo.set(P[clampedIdx]);
      aHlTo.set(HL[clampedIdx]);
      aSigTo.set(SIG[clampedIdx]);

      attrFrom.needsUpdate = true;
      attrTo.needsUpdate = true;
      attrHlFrom.needsUpdate = true;
      attrHlTo.needsUpdate = true;
      attrSigFrom.needsUpdate = true;
      attrSigTo.needsUpdate = true;

      uniforms.cFrom.value.lerpColors(uniforms.cFrom.value, uniforms.cTo.value, m);
      uniforms.cTo.value.copy(colPalette[clampedIdx]);

      curStage = clampedIdx;
      setActiveStage(clampedIdx);

      if (reduced) {
        morphActive = false;
        uniforms.uMorph.value = 1;
        uniforms.uLoosen.value = 0;
      } else {
        morphStartMs = now;
        morphActive = true;
        uniforms.uMorph.value = 0;
        uniforms.uLoosen.value = 0;
      }
    };
    switchFnRef.current = startSwitch;

    let vis = false;
    let raf = 0;
    let rx = lockRot[0][0];
    let ry = lockRot[0][1];
    let ptrTargetX = 99;
    let ptrTargetY = 99;
    let ptrHovering = false;
    const t0 = performance.now();

    const tick = (now: number) => {
      if (!vis || document.hidden || disposed) {
        raf = 0;
        return;
      }
      raf = window.requestAnimationFrame(tick);

      const b = sec.getBoundingClientRect();
      const span = Math.max(1, b.height - (window.innerHeight - 46));
      const p = clamp01((46 - b.top) / span);
      if (progRef.current) {
        progRef.current.style.transform = `scaleY(${p.toFixed(4)})`;
      }

      // Discrete scroll threshold switching: ONLY trigger when user actually crosses a boundary!
      const scrollStage = p < 0.25 ? 0 : p < 0.55 ? 1 : p < 0.82 ? 2 : 3;
      if (lastScrollStage === -1) {
        lastScrollStage = scrollStage;
        if (scrollStage !== curStage) startSwitch(scrollStage);
      } else if (scrollStage !== lastScrollStage) {
        lastScrollStage = scrollStage;
        if (scrollStage !== curStage) startSwitch(scrollStage);
      }

      if (morphActive) {
        const st = evalChoreo(now - morphStartMs);
        uniforms.uMorph.value = st.morph;
        uniforms.uLoosen.value = st.loosen;
        if (st.done) {
          morphActive = false;
        }
      } else {
        uniforms.uMorph.value = 1;
        uniforms.uLoosen.value = 0;
      }

      uniforms.uT.value = reduced ? 0 : (now - t0) / 1000;

      // Locked hero three-quarter angle with ultra-gentle damped pointer micro-tilt
      const [baseRx, baseRy] = lockRot[curStage];
      const hoverX = ptrHovering ? ptrTargetX : 0;
      const hoverY = ptrHovering ? ptrTargetY : 0;
      const targetRx = baseRx + hoverY * 0.04;
      const targetRy = baseRy + hoverX * 0.06;
      rx += (targetRx - rx) * 0.1;
      ry += (targetRy - ry) * 0.1;
      grp.rotation.x = rx;
      grp.rotation.y = ry;

      // Return displaced cursor particles cleanly when pointer leaves frame
      const cTarget = ptrHovering && finePointer && !reduced ? 1 : 0;
      uniforms.uCursorActive.value += (cTarget - uniforms.uCursorActive.value) * 0.14;
      if (ptrHovering) {
        uniforms.uCursor.value.x += (ptrTargetX - uniforms.uCursor.value.x) * 0.28;
        uniforms.uCursor.value.y += (ptrTargetY - uniforms.uCursor.value.y) * 0.28;
      }

      renderer.render(scene, cam);
    };

    const io = new IntersectionObserver(
      (es) => {
        vis = es[0].isIntersecting;
        if (vis && !document.hidden && !raf && !disposed) {
          raf = window.requestAnimationFrame(tick);
        }
      },
      { rootMargin: "120px" }
    );
    io.observe(sec);

    const onVisibilityChange = () => {
      if (!document.hidden && vis && !raf && !disposed) {
        raf = window.requestAnimationFrame(tick);
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    const onMove = (e: PointerEvent) => {
      if (!vis || !finePointer || reduced) return;
      const frame = sec.querySelector<HTMLElement>(".morph-frame");
      if (!frame) return;
      const fr = frame.getBoundingClientRect();
      const inside =
        e.clientX >= fr.left &&
        e.clientX <= fr.right &&
        e.clientY >= fr.top &&
        e.clientY <= fr.bottom;
      ptrHovering = inside;
      if (inside) {
        // Map cursor inside morph-frame cleanly into local object XY space (~[-1.9..1.9])
        ptrTargetX = ((e.clientX - fr.left) / fr.width - 0.5) * 3.6;
        ptrTargetY = (0.5 - (e.clientY - fr.top) / fr.height) * 2.8;
      }
    };
    const onLeave = () => {
      ptrHovering = false;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);

    cleanupInner = () => {
      vis = false;
      if (raf) window.cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      io.disconnect();
      geo.dispose();
      mat.dispose();
      renderer.dispose();
    };
    };

    let booted = false;
    const triggerBoot = () => {
      if (booted || disposed) return;
      booted = true;
      bootIo.disconnect();
      window.removeEventListener("sgc:nav", onNavBoot);
      void boot();
    };

    const bootIo = new IntersectionObserver(
      (es) => {
        if (es[0]?.isIntersecting) triggerBoot();
      },
      { rootMargin: "900px 0px" }
    );
    bootIo.observe(sec);

    const onNavBoot = (e: Event) => {
      const id = (e as CustomEvent<{ id?: string }>).detail?.id;
      if (id === "how-i-build") triggerBoot();
    };
    window.addEventListener("sgc:nav", onNavBoot);

    return () => {
      disposed = true;
      bootIo.disconnect();
      window.removeEventListener("sgc:nav", onNavBoot);
      cleanupInner?.();
    };
  }, []);

  const st = STAGES[activeStage];

  return (
    <section
      id="how-i-build"
      ref={secRef}
      className="morph-sec"
      aria-label="What I build interactive simulation"
    >
      <div className="morph-stick">
        <div className="morph-vis-stage">
          {webglOk ? (
            <canvas ref={canvasRef} className="morph-canvas" aria-hidden="true" />
          ) : (
            <div className="morph-canvas" style={{ display: "grid", placeItems: "center" }}>
              <svg viewBox="0 0 320 220" width="320" height="220" aria-label="Static architecture fallback">
                <rect x="60" y="30" width="200" height="160" fill="none" stroke={st.color} strokeWidth="4" strokeDasharray="6 6" />
                <text x="160" y="114" textAnchor="middle" fontFamily="monospace" fontSize="13">
                  {st.label}
                </text>
              </svg>
            </div>
          )}

          <div className="morph-frame" aria-hidden="true">
            <i className="cm tl" />
            <i className="cm tr" />
            <i className="cm bl" />
            <i className="cm br" />
            <span className="morph-num">
              0{activeStage + 1}
              <small>/04</small>
            </span>
            <span className="morph-fig">{st.fig}</span>
            <div className="morph-tags">
              {st.tags.map((tag, i) => {
                const [x, y] = tag.pos;
                const posStyle =
                  x > 50
                    ? { right: `${Math.max(2, 100 - x - 24)}%`, top: `${y}%` }
                    : { left: `${x}%`, top: `${y}%` };
                return (
                  <span key={tag.text} className={`mtag mtag-i${i}${i >= 2 ? " mtag-extra" : ""}`} style={posStyle}>
                    {tag.text}
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        <div className="morph-text">
          <div className="mk">CONCEPTUAL SIMULATION · SCROLL OR SELECT STAGE</div>
          <h2>what I build</h2>
          <ul className="morph-list">
            {STAGES.map((stage, idx) => (
              <li key={stage.label} className={idx === activeStage ? "on" : ""}>
                <button
                  type="button"
                  style={{ "--c": stage.color } as React.CSSProperties}
                  onClick={() => switchFnRef.current?.(idx)}
                >
                  <i />
                  {stage.label}
                </button>
              </li>
            ))}
          </ul>
          <p className="morph-desc">{st.desc}</p>
        </div>

        <div className="morph-prog" aria-hidden="true">
          <i ref={progRef} />
        </div>
      </div>
    </section>
  );
}
