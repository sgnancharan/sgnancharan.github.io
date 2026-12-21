"use client";

import React, { useState } from "react";

interface DeckCard {
  id: string;
  tag: string;
  title: string;
  body: string;
  bg: string;
  fg: string;
  icon: React.ReactNode;
}

const DECK_CARDS: readonly DeckCard[] = [
  {
    id: "debian",
    tag: "SYSTEMS · HOMELAB",
    title: "Debian 13 Trixie & MBR",
    body: "Nothing teaches you how a machine actually boots faster than recovering an MBR table host-side.",
    bg: "#2949DB",
    fg: "#FFFDF6",
    icon: (
      <svg width="54" height="54" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.8" aria-hidden="true">
        <rect x="10" y="10" width="44" height="44" rx="4" />
        <rect x="20" y="10" width="24" height="16" fill="#F4D36C" stroke="currentColor" />
        <rect x="18" y="34" width="28" height="20" />
      </svg>
    ),
  },
  {
    id: "jellyfin",
    tag: "SELF-HOSTING",
    title: "Jellyfin on real hardware",
    body: "Operating local media infrastructure, library organization, and service isolation on machines I run.",
    bg: "#F4D36C",
    fg: "#22211F",
    icon: (
      <svg width="54" height="54" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.8" aria-hidden="true">
        <rect x="10" y="14" width="44" height="36" rx="4" />
        <polygon points="27,24 43,32 27,40" fill="#EC573B" stroke="currentColor" />
      </svg>
    ),
  },
  {
    id: "space",
    tag: "HORIZON",
    title: "Space tech & astronomy",
    body: "The longer direction behind my previous ISRO 3D launch scene — simulation, computing, and orbital systems.",
    bg: "#22211F",
    fg: "#FFFDF6",
    icon: (
      <svg width="54" height="54" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.8" aria-hidden="true">
        <circle cx="32" cy="32" r="10" fill="#EC573B" stroke="currentColor" />
        <ellipse cx="32" cy="32" rx="26" ry="11" transform="rotate(-24 32 32)" />
      </svg>
    ),
  },
  {
    id: "esp32",
    tag: "BENCH",
    title: "ESP-WROOM-32 experiments",
    body: "Microcontrollers, serial monitors, and small authorized Wi-Fi lab builds.",
    bg: "#EC573B",
    fg: "#22211F",
    icon: (
      <svg width="54" height="54" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.8" aria-hidden="true">
        <rect x="16" y="12" width="32" height="40" rx="3" />
        <rect x="24" y="20" width="16" height="16" fill="#F4D36C" stroke="currentColor" />
        <path d="M10 20h6M10 32h6M10 44h6M48 20h6M48 32h6M48 44h6" />
      </svg>
    ),
  },
];

export function OutsideWork() {
  const [order, setOrder] = useState<number[]>([0, 1, 2, 3]);
  const [tossing, setTossing] = useState(false);

  const shuffleNext = () => {
    if (tossing) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setOrder((prev) => [...prev.slice(1), prev[0]]);
      return;
    }
    setTossing(true);
    window.setTimeout(() => {
      setOrder((prev) => [...prev.slice(1), prev[0]]);
      setTossing(false);
    }, 300);
  };

  return (
    <section id="outside" className="sec outside-sec">
      <div className="sec-head">
        <div>
          <h2>outside work →</h2>
          <p>The side quests and bench habits. Tap the top card to shuffle the deck.</p>
        </div>
      </div>

      <div className="deckwrap">
        <div className="decktext">
          <p>
            Outside main builds I maintain a <em>Debian homelab</em>, tinker with
            microcontrollers, and keep learning how low-level systems stay reachable.
          </p>
          <button type="button" className="action-btn" onClick={shuffleNext}>
            Shuffle the deck →
          </button>
        </div>

        <div className="deck" aria-label="Outside work deck" data-cur="flip">
          {order.map((cardIdx, pos) => {
            const card = DECK_CARDS[cardIdx];
            const isTop = pos === 0;
            const transform =
              isTop && tossing
                ? "translate(125%, -10%) rotate(22deg)"
                : `translate(${pos * 10}px, ${pos * 12}px) rotate(${
                    pos === 0 ? -2 : pos % 2 ? 4 : -5
                  }deg) scale(${1 - pos * 0.04})`;

            return (
              <button
                key={card.id}
                type="button"
                className="dc"
                onClick={isTop ? shuffleNext : undefined}
                tabIndex={isTop ? 0 : -1}
                aria-hidden={!isTop}
                data-cur={isTop ? "shuffle" : undefined}
                style={
                  {
                    "--bgc": card.bg,
                    "--fgc": card.fg,
                    zIndex: DECK_CARDS.length - pos,
                    transform,
                    opacity: pos > 3 ? 0 : 1,
                    pointerEvents: isTop ? "auto" : "none",
                  } as React.CSSProperties
                }
              >
                <div className="dk-k">{card.tag}</div>
                {card.icon}
                <div>
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
