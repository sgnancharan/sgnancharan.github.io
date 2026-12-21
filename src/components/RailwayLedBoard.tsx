"use client";

import React, { useEffect, useRef } from "react";

// Compact 5x7 uppercase LED bitmap font (each row is 5 bits, MSB left)
const GLYPHS_5X7: Record<string, readonly number[]> = {
  " ": [0, 0, 0, 0, 0, 0, 0],
  A: [14, 17, 17, 31, 17, 17, 17],
  B: [30, 17, 17, 30, 17, 17, 30],
  C: [14, 17, 16, 16, 16, 17, 14],
  D: [30, 17, 17, 17, 17, 17, 30],
  E: [31, 16, 16, 30, 16, 16, 31],
  F: [31, 16, 16, 30, 16, 16, 16],
  G: [14, 17, 16, 23, 17, 17, 15],
  H: [17, 17, 17, 31, 17, 17, 17],
  I: [14, 4, 4, 4, 4, 4, 14],
  J: [7, 2, 2, 2, 18, 18, 12],
  K: [17, 18, 20, 24, 20, 18, 17],
  L: [16, 16, 16, 16, 16, 16, 31],
  M: [17, 27, 21, 21, 17, 17, 17],
  N: [17, 25, 21, 19, 17, 17, 17],
  O: [14, 17, 17, 17, 17, 17, 14],
  P: [30, 17, 17, 30, 16, 16, 16],
  Q: [14, 17, 17, 17, 21, 18, 13],
  R: [30, 17, 17, 30, 20, 18, 17],
  S: [15, 16, 16, 14, 1, 1, 30],
  T: [31, 4, 4, 4, 4, 4, 4],
  U: [17, 17, 17, 17, 17, 17, 14],
  V: [17, 17, 17, 17, 17, 10, 4],
  W: [17, 17, 17, 21, 21, 27, 17],
  X: [17, 17, 10, 4, 10, 17, 17],
  Y: [17, 17, 10, 4, 4, 4, 4],
  Z: [31, 1, 2, 4, 8, 16, 31],
  "0": [14, 17, 19, 21, 25, 17, 14],
  "1": [4, 12, 4, 4, 4, 4, 14],
  "2": [14, 17, 1, 6, 8, 16, 31],
  "3": [30, 1, 1, 14, 1, 1, 30],
  "4": [2, 6, 10, 18, 31, 2, 2],
  "5": [31, 16, 30, 1, 1, 17, 14],
  "6": [14, 16, 16, 30, 17, 17, 14],
  "7": [31, 1, 2, 4, 8, 8, 8],
  "8": [14, 17, 17, 14, 17, 17, 14],
  "9": [14, 17, 17, 15, 1, 1, 14],
  ":": [0, 4, 4, 0, 4, 4, 0],
  ".": [0, 0, 0, 0, 0, 4, 4],
  "-": [0, 0, 0, 14, 0, 0, 0],
  "–": [0, 0, 0, 14, 0, 0, 0],
  "/": [1, 2, 2, 4, 8, 8, 16],
  "•": [0, 0, 14, 14, 14, 0, 0],
  "→": [0, 4, 2, 31, 2, 4, 0],
};

function encodeMessageColumns(msg: string): number[] {
  const upper = msg.toUpperCase();
  const cols: number[] = [];
  for (let idx = 0; idx < upper.length; idx++) {
    const ch = upper[idx];
    const glyph = GLYPHS_5X7[ch] ?? GLYPHS_5X7[" "];
    for (let col = 0; col < 5; col++) {
      let colBits = 0;
      const mask = 1 << (4 - col);
      for (let row = 0; row < 7; row++) {
        if (glyph[row] & mask) {
          colBits |= 1 << row;
        }
      }
      cols.push(colBits);
    }
    cols.push(0); // 1-column character spacing
  }
  return cols;
}

interface RailwayLedBoardProps {
  message: string;
  active: boolean;
}

export function RailwayLedBoard({ message, active }: RailwayLedBoardProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const colsRef = useRef<number[]>(encodeMessageColumns(message + "   •   "));
  const scrollColRef = useRef(0);
  const inViewRef = useRef(true);
  const activeRef = useRef(active);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    colsRef.current = encodeMessageColumns(`${message}   •   `);
    scrollColRef.current = 0;
  }, [message]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 560;
    let height = 38;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      width = Math.max(240, Math.round(rect.width));
      height = Math.max(30, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };
    resize();

    const drawFrame = (offsetCols: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = "#16130F";
      ctx.fillRect(0, 0, width, height);

      const rows = 7;
      const padY = 5;
      const pitch = (height - padY * 2) / rows;
      const dotR = Math.max(1.25, pitch * 0.36);
      const numCols = Math.ceil(width / pitch);
      const cols = colsRef.current;
      const len = Math.max(1, cols.length);
      const colInt = Math.floor(offsetCols);

      for (let c = 0; c < numCols; c++) {
        const cx = (c + 0.5) * pitch;
        const msgCol = cols[(c + colInt) % len] || 0;
        for (let r = 0; r < rows; r++) {
          const cy = padY + (r + 0.5) * pitch;
          const lit = (msgCol & (1 << r)) !== 0;

          if (lit) {
            // Subtle warm amber phosphor halo
            ctx.fillStyle = "rgba(255, 166, 36, 0.28)";
            ctx.beginPath();
            ctx.arc(cx, cy, dotR * 1.9, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = "#FFBC3B";
            ctx.beginPath();
            ctx.arc(cx, cy, dotR, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = "#2A2218";
            ctx.beginPath();
            ctx.arc(cx, cy, dotR * 0.82, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    };

    drawFrame(0);

    const io = new IntersectionObserver(
      (entries) => {
        inViewRef.current = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.05 }
    );
    io.observe(wrap);

    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    let raf = 0;
    let last = performance.now();

    const loop = (now: number) => {
      const dt = Math.min(0.08, (now - last) / 1000);
      last = now;

      if (!reduced && activeRef.current && inViewRef.current && !document.hidden) {
        // Advance ~13 dot columns per second for crisp Indian Railways LED legibility
        scrollColRef.current =
          (scrollColRef.current + dt * 13) % Math.max(1, colsRef.current.length);
        drawFrame(scrollColRef.current);
      }
      raf = window.requestAnimationFrame(loop);
    };

    if (!reduced) {
      raf = window.requestAnimationFrame(loop);
    }

    return () => {
      window.cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  return (
    <div ref={wrapRef} className="j-led-bezel" role="status" aria-label={message}>
      <canvas ref={canvasRef} className="j-led-canvas" aria-hidden="true" />
      <span className="sr-only">{message}</span>
    </div>
  );
}
