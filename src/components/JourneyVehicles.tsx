"use client";

import React from "react";

const INK = "#22211F";
const PAPER = "#FFFDF6";
const CREAM = "#ECE7DA";
const COBALT = "#2949DB";
const COBALT_DARK = "#1B329B";
const VERMILION = "#EC573B";
const VERMILION_DARK = "#BF3A23";
const BUTTER = "#F4D36C";
const GLASS_TOP = "#D7E8FF";
const GLASS_BOT = "#99B5DC";
const STEEL = "#47443F";
const STEEL_LIGHT = "#888379";

// Deterministic rounding prevents SSR vs Chromium 16th-decimal hydration mismatches
const fx = (n: number) => Number(n.toFixed(2));

function PrecisionWheel({
  cx,
  cy,
  r,
  spokes = 5,
  hubR = 4.5,
  wheelRef,
  caliper = false,
  heavy = false,
}: {
  cx: number;
  cy: number;
  r: number;
  spokes?: number;
  hubR?: number;
  wheelRef?: (el: SVGGElement | null) => void;
  caliper?: boolean;
  heavy?: boolean;
}) {
  const rimR = fx(r * 0.67);
  const dishR = fx(r * 0.54);
  const boltR = fx(hubR * 0.72);

  return (
    <g>
      {caliper && (
        <g aria-hidden="true">
          {/* Static brake rotor + caliper visible behind spinning alloy spokes */}
          <circle cx={cx} cy={cy} r={fx(r * 0.5)} fill="#B7B3A8" stroke={INK} strokeWidth="1" />
          <path
            d={`M${fx(cx + r * 0.25)} ${fx(cy - r * 0.34)} A${fx(r * 0.42)} ${fx(r * 0.42)} 0 0 1 ${fx(cx + r * 0.42)} ${fx(cy + r * 0.1)} L${fx(cx + r * 0.22)} ${fx(cy + r * 0.06)} Z`}
            fill={VERMILION}
            stroke={INK}
            strokeWidth="0.9"
          />
        </g>
      )}
      <g
        ref={wheelRef}
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
      >
        {/* Outer rubber tire with sidewall shoulder */}
        <circle cx={cx} cy={cy} r={r} fill={INK} />
        <circle cx={cx} cy={cy} r={fx(r * 0.86)} fill="none" stroke="#393632" strokeWidth="1.2" />
        {/* Machined outer alloy bead */}
        <circle cx={cx} cy={cy} r={rimR} fill={heavy ? "#DDD8CA" : "#EAE6DA"} stroke={INK} strokeWidth="1.6" />
        {/* Inner wheel barrel recess */}
        <circle
          cx={cx}
          cy={cy}
          r={dishR}
          fill={heavy ? "#6E6A62" : "#2D2B28"}
          stroke={INK}
          strokeWidth="1.2"
        />
        {/* Deterministic fixed-precision spokes / lug holes */}
        {heavy ? (
          <g fill={INK}>
            {Array.from({ length: spokes }).map((_, idx) => {
              const ang = (idx * (360 / spokes) * Math.PI) / 180;
              const bx = fx(cx + dishR * 0.68 * Math.cos(ang));
              const by = fx(cy + dishR * 0.68 * Math.sin(ang));
              return <circle key={idx} cx={bx} cy={by} r={fx(r * 0.095)} />;
            })}
          </g>
        ) : (
          <g stroke="#EAE6DA" strokeWidth={fx(Math.max(1.8, r * 0.12))} strokeLinecap="round">
            {Array.from({ length: spokes }).map((_, idx) => {
              const ang = (idx * (360 / spokes) * Math.PI) / 180;
              const x1 = fx(cx + hubR * 0.85 * Math.cos(ang));
              const y1 = fx(cy + hubR * 0.85 * Math.sin(ang));
              const x2 = fx(cx + rimR * 0.88 * Math.cos(ang));
              const y2 = fx(cy + rimR * 0.88 * Math.sin(ang));
              return <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} />;
            })}
          </g>
        )}
        {/* Protruding center axle hub */}
        <circle cx={cx} cy={cy} r={hubR} fill={STEEL} stroke={INK} strokeWidth="1.2" />
        <circle cx={cx} cy={cy} r={fx(boltR * 0.55)} fill={PAPER} />
      </g>
    </g>
  );
}

/* ============================================================================
 * 1. AUTHENTIC INDIAN RAILWAYS PASSENGER TRAIN (2 LHB Coaches + WAP-7 Loco)
 * ==========================================================================*/
export function TrainIllustration({
  bodyRef,
  wheelRefs,
  pantoRef,
}: {
  bodyRef?: React.RefObject<SVGGElement | null>;
  wheelRefs?: React.MutableRefObject<Array<SVGGElement | null>>;
  pantoRef?: React.RefObject<SVGGElement | null>;
}) {
  const setWheel = (i: number) => (el: SVGGElement | null) => {
    if (wheelRefs) wheelRefs.current[i] = el;
  };

  const renderBogie = (cx: number, startIdx: number, isLoco = false) => (
    <g key={cx}>
      <rect x={cx - 48} y="153" width="96" height="8" rx="2.5" fill="#2E2C28" stroke={INK} strokeWidth="1.6" />
      <path
        d={`M${cx - 52} 159 H${cx + 52} L${cx + 46} 168 H${cx - 46} Z`}
        fill={STEEL}
        stroke={INK}
        strokeWidth="1.8"
      />
      <path
        d={`M${cx - 12} 157 L${cx - 8} 166 L${cx - 4} 157 L${cx} 166 L${cx + 4} 157 L${cx + 8} 166 L${cx + 12} 157`}
        fill="none"
        stroke={CREAM}
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <line x1={cx - 40} y1="163" x2={cx - 18} y2="158" stroke={STEEL_LIGHT} strokeWidth="2.4" strokeLinecap="round" />
      <line x1={cx + 40} y1="163" x2={cx + 18} y2="158" stroke={STEEL_LIGHT} strokeWidth="2.4" strokeLinecap="round" />
      <rect x={cx - 35} y="167" width="12" height="7" rx="2" fill={INK} />
      <rect x={cx + 23} y="167" width="12" height="7" rx="2" fill={INK} />
      <PrecisionWheel cx={cx - 29} cy={173} r={isLoco ? 14.5 : 13.5} spokes={5} hubR={4} wheelRef={setWheel(startIdx)} />
      <PrecisionWheel cx={cx + 29} cy={173} r={isLoco ? 14.5 : 13.5} spokes={5} hubR={4} wheelRef={setWheel(startIdx + 1)} />
    </g>
  );

  const renderLhbCoach = (ox: number, wheelStart: number, clipId: string, boardText: string) => {
    const doors = [ox + 20, ox + 374];
    const wins = [72, 122, 172, 222, 272, 322].map((w) => ox + w);
    return (
      <g key={clipId}>
        <path
          d={`M${ox + 10} 42 Q${ox + 216} 29 ${ox + 422} 42`}
          fill="url(#trainRoofGrad)"
          stroke={INK}
          strokeWidth="2.2"
        />
        {[66, 162, 258, 354].map((rx) => (
          <rect key={rx} x={ox + rx} y="31" width="32" height="7" rx="2.5" fill="#D5D0C3" stroke={INK} strokeWidth="1.6" />
        ))}
        <path
          d={`M${ox} 52 Q${ox} 40 ${ox + 12} 40 H${ox + 422} Q${ox + 432} 40 ${ox + 432} 52 V148 Q${ox + 432} 156 ${ox + 424} 156 H${ox + 6} Q${ox} 156 ${ox} 148 Z`}
          fill="url(#trainSteelFlank)"
        />
        <g clipPath={`url(#${clipId})`}>
          <rect x={ox - 2} y="64" width="438" height="44" fill={COBALT} />
          <rect x={ox - 2} y="108" width="438" height="5" fill={BUTTER} />
          <rect x={ox - 2} y="128" width="438" height="9" fill={VERMILION} />
          <rect x={ox - 2} y="137" width="438" height="20" fill={COBALT_DARK} />
          <line x1={ox - 2} y1="54" x2={ox + 436} y2="54" stroke="#fff" strokeWidth="2.5" opacity="0.7" />
        </g>
        <path
          d={`M${ox} 52 Q${ox} 40 ${ox + 12} 40 H${ox + 422} Q${ox + 432} 40 ${ox + 432} 52 V148 Q${ox + 432} 156 ${ox + 424} 156 H${ox + 6} Q${ox} 156 ${ox} 148 Z`}
          fill="none"
          stroke={INK}
          strokeWidth="2.6"
        />
        {wins.map((wx) => (
          <g key={wx}>
            <rect x={wx} y="70" width="38" height="31" rx="4.5" fill={INK} />
            <rect x={wx + 2} y="72" width="34" height="27" rx="3.2" fill="url(#trainGlass)" />
            <rect x={wx + 6} y="85" width="9" height="14" rx="2" fill="#516891" opacity="0.45" />
            <rect x={wx + 21} y="85" width="9" height="14" rx="2" fill="#516891" opacity="0.45" />
            <line x1={wx + 3} y1="81" x2={wx + 35} y2="81" stroke={INK} strokeWidth="0.9" opacity="0.4" />
            <line x1={wx + 3} y1="89" x2={wx + 35} y2="89" stroke={INK} strokeWidth="0.9" opacity="0.4" />
            <line x1={wx + 8} y1="96" x2={wx + 21} y2="75" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" opacity="0.68" />
          </g>
        ))}
        {doors.map((dx) => (
          <g key={dx}>
            <rect x={dx} y="56" width="32" height="98" rx="2" fill={CREAM} stroke={INK} strokeWidth="2" />
            <rect x={dx + 6} y="65" width="20" height="31" rx="3" fill="url(#trainGlass)" stroke={INK} strokeWidth="1.5" />
            <line x1={dx + 3} y1="96" x2={dx + 3} y2="132" stroke={VERMILION} strokeWidth="2.4" strokeLinecap="round" />
            <rect x={dx + 4} y="147" width="24" height="6" fill={BUTTER} stroke={INK} strokeWidth="1.3" />
          </g>
        ))}
        <rect x={ox + 154} y="114" width="124" height="12" rx="2" fill={PAPER} stroke={INK} strokeWidth="1.2" />
        <text x={ox + 216} y="123" textAnchor="middle" fontFamily="monospace" fontSize="7.6" fontWeight="800" fill={INK}>
          {boardText}
        </text>
        <rect x={ox + 138} y="156" width="152" height="13" rx="2.5" fill="#32302B" stroke={INK} strokeWidth="1.8" />
        <circle cx={ox + 158} cy="162.5" r="4.2" fill={STEEL_LIGHT} stroke={INK} strokeWidth="1.2" />
        <circle cx={ox + 270} cy="162.5" r="4.2" fill={STEEL_LIGHT} stroke={INK} strokeWidth="1.2" />
        <rect x={ox + 432} y="54" width="28" height="92" fill="#282623" stroke={INK} strokeWidth="2" />
        {[ox + 438, ox + 446, ox + 454].map((bx) => (
          <line key={bx} x1={bx} y1="56" x2={bx} y2="144" stroke={STEEL} strokeWidth="1.8" />
        ))}
        <rect x={ox + 430} y="147" width="32" height="7" fill={INK} />
        {renderBogie(ox + 70, wheelStart)}
        {renderBogie(ox + 340, wheelStart + 2)}
      </g>
    );
  };

  const L = 920;

  return (
    <svg viewBox="0 0 1440 202" aria-hidden="true" style={{ width: "100%", height: "auto", overflow: "visible" }}>
      <defs>
        <linearGradient id="trainRoofGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F8F5EC" />
          <stop offset="1" stopColor="#CFC9BA" />
        </linearGradient>
        <linearGradient id="trainSteelFlank" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={PAPER} />
          <stop offset="0.72" stopColor="#EFEBE0" />
          <stop offset="1" stopColor="#CAC3B2" />
        </linearGradient>
        <linearGradient id="trainGlass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={GLASS_TOP} />
          <stop offset="1" stopColor={GLASS_BOT} />
        </linearGradient>
        <linearGradient id="trainBeam" x1="0" x2="1">
          <stop offset="0" stopColor="#FFF5C2" stopOpacity="0.72" />
          <stop offset="1" stopColor="#FFF5C2" stopOpacity="0" />
        </linearGradient>
        <clipPath id="lhbCoach1">
          <path d="M12 52 Q12 40 24 40 H434 Q444 40 444 52 V148 Q444 156 436 156 H18 Q12 156 12 148 Z" />
        </clipPath>
        <clipPath id="lhbCoach2">
          <path d="M472 52 Q472 40 484 40 H894 Q904 40 904 52 V148 Q904 156 896 156 H478 Q472 156 472 148 Z" />
        </clipPath>
        <clipPath id="wapLocoClip">
          <path d={`M${L + 12} 44 H${L + 400} C${L + 424} 44 ${L + 442} 54 ${L + 452} 78 L${L + 468} 132 Q${L + 472} 148 ${L + 466} 156 H${L + 12} Z`} />
        </clipPath>
      </defs>

      <ellipse cx="715" cy="189" rx="695" ry="5.5" fill={INK} opacity="0.18" />
      <path d={`M${L + 456} 96 L${L + 635} 66 V142 L${L + 456} 118 Z`} fill="url(#trainBeam)" />

      <g ref={bodyRef}>
        {renderLhbCoach(12, 0, "lhbCoach1", "SGC EXP · COACH B2")}
        {renderLhbCoach(472, 4, "lhbCoach2", "VIZAG – BIHAR EXP")}

        {/* --- RIGHT UNIT: AUTHENTIC WAP-7 INDIAN RAILWAYS LOCOMOTIVE --- */}
        <path d={`M${L + 22} 44 Q${L + 214} 34 ${L + 406} 44`} fill="url(#trainRoofGrad)" stroke={INK} strokeWidth="2.2" />
        <rect x={L + 62} y="34" width="66" height="8" rx="2" fill="#59554E" stroke={INK} strokeWidth="1.6" />
        <rect x={L + 152} y="33" width="96" height="9" rx="2" fill="#B8B3A6" stroke={INK} strokeWidth="1.6" />
        <path d={`M${L + 384} 39 H${L + 402} L${L + 406} 35 V43 L${L + 402} 39`} fill={STEEL} stroke={INK} strokeWidth="1.5" />

        <g ref={pantoRef}>
          <rect x={L + 290} y="36" width="54" height="6" rx="2" fill={INK} />
          <path d={`M${L + 298} 36 L${L + 336} 20 L${L + 310} 5`} fill="none" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
          <path d={`M${L + 330} 36 L${L + 296} 20 L${L + 314} 5`} fill="none" stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
          <rect x={L + 292} y="2" width="44" height="4.5" rx="2" fill={INK} />
          <line x1={L + 294} y1="4.2" x2={L + 334} y2="4.2" stroke={BUTTER} strokeWidth="1.6" />
        </g>

        <path
          d={`M${L + 12} 44 H${L + 400} C${L + 424} 44 ${L + 442} 54 ${L + 452} 78 L${L + 468} 132 Q${L + 472} 148 ${L + 466} 156 H${L + 12} Z`}
          fill="url(#trainSteelFlank)"
        />
        <g clipPath="url(#wapLocoClip)">
          <rect x={L + 10} y="96" width="470" height="16" fill={VERMILION} />
          <rect x={L + 10} y="112" width="470" height="6" fill={BUTTER} />
          <rect x={L + 10} y="118" width="470" height="40" fill={COBALT} />
          <polygon points={`${L + 402},44 ${L + 472},44 ${L + 476},156 ${L + 376},156 ${L + 426},104`} fill={VERMILION} />
          <polygon points={`${L + 404},118 ${L + 476},118 ${L + 476},156 ${L + 380},156`} fill={VERMILION_DARK} />
          <line x1={L + 12} y1="49" x2={L + 418} y2="49" stroke="#fff" strokeWidth="2.5" opacity="0.65" />
        </g>
        <path
          d={`M${L + 12} 44 H${L + 400} C${L + 424} 44 ${L + 442} 54 ${L + 452} 78 L${L + 468} 132 Q${L + 472} 148 ${L + 466} 156 H${L + 12} Z`}
          fill="none"
          stroke={INK}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />

        {[76, 116, 156, 216, 256, 296].map((lx) => (
          <g key={lx}>
            <rect x={L + lx} y="56" width="28" height="28" rx="2.5" fill={CREAM} stroke={INK} strokeWidth="1.6" />
            <line x1={L + lx + 4} y1="63" x2={L + lx + 24} y2="63" stroke={INK} strokeWidth="1.4" />
            <line x1={L + lx + 4} y1="70" x2={L + lx + 24} y2="70" stroke={INK} strokeWidth="1.4" />
            <line x1={L + lx + 4} y1="77" x2={L + lx + 24} y2="77" stroke={INK} strokeWidth="1.4" />
          </g>
        ))}

        {[28, 342].map((dx) => (
          <g key={dx}>
            <rect x={L + dx} y="52" width="32" height="98" rx="2" fill="none" stroke={INK} strokeWidth="1.8" />
            <rect x={L + dx + 6} y="60" width="20" height="24" rx="3" fill="url(#trainGlass)" stroke={INK} strokeWidth="1.5" />
            <line x1={L + dx - 3} y1="92" x2={L + dx - 3} y2="136" stroke={INK} strokeWidth="2" />
          </g>
        ))}

        <rect x={L + 170} y="124" width="104" height="19" rx="3" fill={VERMILION} stroke={INK} strokeWidth="1.6" />
        <text x={L + 222} y="137" textAnchor="middle" fontFamily="monospace" fontSize="9.2" fontWeight="800" fill={PAPER}>
          WAP-7 · CLASS
        </text>

        <path d={`M${L + 386} 53 H${L + 428} C${L + 440} 55 ${L + 447} 66 ${L + 452} 82 H${L + 386} Z`} fill={INK} />
        <path d={`M${L + 390} 57 H${L + 425} C${L + 435} 59 ${L + 442} 68 ${L + 446} 79 H${L + 390} Z`} fill="url(#trainGlass)" />
        <line x1={L + 408} y1="59" x2={L + 398} y2="77" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity="0.72" />
        <line x1={L + 432} y1="79" x2={L + 438} y2="60" stroke={INK} strokeWidth="2" />
        <rect x={L + 378} y="59" width="6" height="14" rx="2" fill={INK} />

        <circle cx={L + 458} cy="107" r="7" fill="#FFFBE6" stroke={INK} strokeWidth="2" />
        <circle cx={L + 458} cy="107" r="3" fill={BUTTER} />
        <rect x={L + 448} y="128" width="14" height="7" rx="1.5" fill={BUTTER} stroke={INK} strokeWidth="1.5" />
        <rect x={L + 464} y="144" width="16" height="6" rx="1.5" fill={STEEL} stroke={INK} strokeWidth="1.6" />
        <path d={`M${L + 432} 156 H${L + 470} L${L + 482} 174 H${L + 428} Z`} fill={INK} />
        <line x1={L + 440} y1="164" x2={L + 473} y2="164" stroke={BUTTER} strokeWidth="2.2" />

        <rect x={L + 16} y="156" width="446" height="8" fill={INK} />
        <rect x={L + 184} y="156" width="110" height="16" rx="3" fill="#32302B" stroke={INK} strokeWidth="1.8" />

        {renderBogie(L + 86, 8, true)}
        {renderBogie(L + 374, 10, true)}
      </g>
    </svg>
  );
}

/* ============================================================================
 * 2. COMMERCIAL PASSENGER AIRCRAFT (A320neo / 737 MAX Proportions)
 * ==========================================================================*/
export function PlaneIllustration({
  bobRef,
  gearRef,
  trailRef,
  landingLightsRef,
}: {
  bobRef?: React.RefObject<HTMLDivElement | null>;
  gearRef?: React.RefObject<SVGGElement | null>;
  trailRef?: React.RefObject<HTMLDivElement | null>;
  landingLightsRef?: React.RefObject<SVGGElement | null>;
}) {
  return (
    <div ref={bobRef} className="j-plane-bob">
      <div ref={trailRef} className="j-plane-trail" aria-hidden="true" />
      <svg viewBox="0 0 600 202" aria-hidden="true" style={{ width: "100%", height: "auto", overflow: "visible" }}>
        <defs>
          <linearGradient id="fuselageTube" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset="0.58" stopColor={PAPER} />
            <stop offset="1" stopColor="#CFC9BA" />
          </linearGradient>
          <linearGradient id="wingMetal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#F5F1E6" />
            <stop offset="1" stopColor="#C9C3B4" />
          </linearGradient>
          <linearGradient id="nacelleShade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset="0.55" stopColor={CREAM} />
            <stop offset="1" stopColor="#ABA597" />
          </linearGradient>
          <linearGradient id="planeLandingBeam" x1="0" y1="0" x2="1" y2="0.18">
            <stop offset="0" stopColor="#FFF8D2" stopOpacity="0.88" />
            <stop offset="0.45" stopColor="#FFF6C4" stopOpacity="0.34" />
            <stop offset="1" stopColor="#FFF6C4" stopOpacity="0" />
          </linearGradient>
          <clipPath id="airlinerClip">
            <path d="M72 64 H478 C518 64 552 78 566 96 C570 104 562 113 544 114 H172 C132 114 92 102 58 80 L40 66 C40 64.5 52 64 72 64 Z" />
          </clipPath>
        </defs>

        {/* Bright Takeoff / Approach Landing Light Cones */}
        <g ref={landingLightsRef} className="j-landing-lights">
          <path d="M352 104 L670 68 V140 L352 111 Z" fill="url(#planeLandingBeam)" />
          <path d="M510 120 L690 104 V156 L510 128 Z" fill="url(#planeLandingBeam)" />
          <circle cx="352" cy="107" r="4.5" fill="#FFFDF2" />
          <circle cx="511" cy="123" r="4" fill="#FFFDF2" />
        </g>

        {/* Retractable Tricycle Oleo-Pneumatic Landing Gear */}
        <g ref={gearRef}>
          <line x1="510" y1="110" x2="510" y2="142" stroke={INK} strokeWidth="4.2" strokeLinecap="round" />
          <line x1="510" y1="124" x2="496" y2="112" stroke={STEEL} strokeWidth="2.8" />
          <rect x="502" y="110" width="16" height="5" rx="1.5" fill={STEEL} />
          <circle cx="510" cy="146" r="8" fill={INK} />
          <circle cx="510" cy="146" r="3.4" fill={PAPER} />
          <line x1="278" y1="108" x2="278" y2="148" stroke={INK} strokeWidth="5.4" strokeLinecap="round" />
          <line x1="278" y1="132" x2="258" y2="112" stroke={STEEL} strokeWidth="3.2" />
          <rect x="256" y="146" width="44" height="5.5" rx="2.5" fill={STEEL} />
          <circle cx="265" cy="154" r="10.2" fill={INK} />
          <circle cx="290" cy="154" r="10.2" fill={INK} />
          <circle cx="265" cy="154" r="4" fill={PAPER} />
          <circle cx="290" cy="154" r="4" fill={PAPER} />
        </g>

        {/* Starboard Upper-Perspective Wingtip Green Navigation Reference Marker */}
        <g className="j-nav-green">
          <circle cx="203" cy="136" r="6" fill="#22D66A" opacity="0.28" />
          <circle cx="203" cy="136" r="2.6" fill="#22D66A" stroke={INK} strokeWidth="0.8" />
        </g>

        {/* Swept Vertical Tail Stabilizer + Rudder */}
        <path
          d="M78 65 L42 8 C40 4 44 1 50 1 H70 C74 1 78 4 81 9 L148 65 Z"
          fill={COBALT}
          stroke={INK}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path d="M54 10 L90 63 H108 L68 10 Z" fill={BUTTER} />
        <path d="M66 10 L102 63 H114 L75 10 Z" fill={VERMILION} />
        <line x1="52" y1="10" x2="84" y2="62" stroke={INK} strokeWidth="1" opacity="0.35" />

        {/* Cylindrical Shaded Fuselage */}
        <path
          d="M72 64 H478 C518 64 552 78 566 96 C570 104 562 113 544 114 H172 C132 114 92 102 58 80 L40 66 C40 64.5 52 64 72 64 Z"
          fill="url(#fuselageTube)"
        />
        <g clipPath="url(#airlinerClip)">
          <path d="M62 67 H536" stroke="#FFFFFF" strokeWidth="3.5" opacity="0.9" />
          <rect x="34" y="92" width="540" height="5.5" fill={VERMILION} />
          <rect x="34" y="97.5" width="540" height="18" fill={COBALT} />
          <rect x="140" y="109" width="420" height="6" fill={COBALT_DARK} />
        </g>
        <path
          d="M72 64 H478 C518 64 552 78 566 96 C570 104 562 113 544 114 H172 C132 114 92 102 58 80 L40 66 C40 64.5 52 64 72 64 Z"
          fill="none"
          stroke={INK}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />

        {Array.from({ length: 20 }).map((_, idx) => (
          <rect key={idx} x={186 + idx * 14} y="73.5" width="7.8" height="10.8" rx="3.6" fill={INK} />
        ))}

        <rect x="478" y="68" width="14.5" height="29" rx="4" fill="none" stroke={INK} strokeWidth="1.9" />
        <rect x="312" y="70" width="11" height="21" rx="3" fill="none" stroke={INK} strokeWidth="1.4" opacity="0.6" />
        <rect x="156" y="70" width="13" height="25" rx="3.5" fill="none" stroke={INK} strokeWidth="1.8" />

        <path d="M510 71 H527 C540 73 550 79 556 87 L548 89 H510 Z" fill={INK} />
        <line x1="522" y1="71" x2="522" y2="88" stroke={PAPER} strokeWidth="1.5" />
        <line x1="533" y1="74" x2="544" y2="83" stroke={GLASS_TOP} strokeWidth="2.1" strokeLinecap="round" />

        <text
          x="426"
          y="108"
          textAnchor="middle"
          fontFamily="monospace"
          fontSize="8.8"
          fontWeight="800"
          fill={PAPER}
          letterSpacing="1.2"
        >
          VT-SGC
        </text>

        <path
          d="M92 82 L36 100 C31 102 32 106 38 106 H64 L120 88 Z"
          fill="url(#wingMetal)"
          stroke={INK}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />

        <path
          d="M348 100 L214 166 Q207 170 198 170 H185 Q179 170 184 163 L254 104 Z"
          fill="url(#wingMetal)"
          stroke={INK}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path d="M236 146 L220 156" stroke={STEEL} strokeWidth="3.5" strokeLinecap="round" />
        <path d="M268 131 L252 141" stroke={STEEL} strokeWidth="3.5" strokeLinecap="round" />
        <path
          d="M208 166 L195 140 Q194 135 198 136 L215 162"
          fill={COBALT}
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />

        <path d="M318 117 L328 104 H352 L346 117 Z" fill="#CCC7B9" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <rect x="286" y="114" width="88" height="32" rx="16" fill="url(#nacelleShade)" stroke={INK} strokeWidth="2.8" />
        <line x1="336" y1="115.5" x2="336" y2="144.5" stroke={COBALT} strokeWidth="6.5" />
        <ellipse cx="370" cy="130" rx="6" ry="14" fill={INK} />
        <ellipse cx="371.5" cy="130" rx="2.4" ry="4.8" fill={CREAM} />
        <path d="M287 122 L266 130 L287 138 Z" fill={STEEL} stroke={INK} strokeWidth="2" strokeLinejoin="round" />

        {/* 1. Steady White Rear Position Light */}
        <g className="j-nav-tail">
          <circle cx="40" cy="66" r="6" fill="#FFFFFF" opacity="0.4" />
          <circle cx="40" cy="66" r="2.4" fill="#FFFFFF" stroke={INK} strokeWidth="0.9" />
        </g>

        {/* 2. Pulsing Red Dorsal Anti-Collision Beacon */}
        <g className="j-light-beacon">
          <circle cx="306" cy="61" r="10.5" fill="#EC573B" opacity="0.34" />
          <circle cx="306" cy="61" r="3.6" fill="#EC573B" stroke={INK} strokeWidth="1" />
        </g>

        {/* 3. Steady Red Left Wingtip Navigation Light */}
        <g className="j-nav-red">
          <circle cx="185" cy="167" r="7" fill="#EC3B2E" opacity="0.34" />
          <circle cx="185" cy="167" r="2.8" fill="#EC3B2E" stroke={INK} strokeWidth="0.9" />
        </g>

        {/* 4. Periodic White Double-Flash Wingtip Strobe */}
        <g className="j-light-strobe">
          <circle cx="195" cy="169" r="11" fill="#FFFFFF" opacity="0.32" />
          <circle cx="195" cy="169" r="3.4" fill="#FFFFFF" stroke={INK} strokeWidth="1" />
        </g>

        {/* SATCOM fairing */}
        <path d="M240 64 Q256 58 272 64 Z" fill={PAPER} stroke={INK} strokeWidth="1.6" />
      </svg>
    </div>
  );
}

/* ============================================================================
 * 3. MODERN INDIAN PASSENGER CAR (Aerodynamic Compact Hatchback/Fastback)
 * ==========================================================================*/
export function CarIllustration({
  bodyRef,
  wheelRefs,
  speedLinesRef,
}: {
  bodyRef?: React.RefObject<SVGGElement | null>;
  wheelRefs?: React.MutableRefObject<Array<SVGGElement | null>>;
  speedLinesRef?: React.RefObject<HTMLDivElement | null>;
}) {
  const setWheel = (i: number) => (el: SVGGElement | null) => {
    if (wheelRefs) wheelRefs.current[i] = el;
  };

  return (
    <div style={{ position: "relative", width: "100%" }}>
      <div ref={speedLinesRef} className="j-speed-lines" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <svg viewBox="0 0 360 150" aria-hidden="true" style={{ width: "100%", height: "auto", overflow: "visible" }}>
        <defs>
          <linearGradient id="carPaint" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#F56C52" />
            <stop offset="0.52" stopColor={VERMILION} />
            <stop offset="1" stopColor={VERMILION_DARK} />
          </linearGradient>
          <linearGradient id="carGlass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={GLASS_TOP} />
            <stop offset="1" stopColor="#7C98C6" />
          </linearGradient>
          <linearGradient id="carHeadBeam" x1="0" x2="1">
            <stop offset="0" stopColor="#FFF7CA" stopOpacity="0.86" />
            <stop offset="1" stopColor="#FFF7CA" stopOpacity="0" />
          </linearGradient>
          <clipPath id="hatchShellClip">
            <path d="M22 106 C19 92 22 76 32 69 L58 63 L98 37 C110 30 128 28 164 28 C198 28 214 34 236 53 L258 67 L314 75 C332 78 340 87 342 98 L340 112 C338 117 332 119 324 119 H32 C25 119 22 114 22 106 Z" />
          </clipPath>
        </defs>

        {/* Ground contact shadow */}
        <ellipse cx="182" cy="142" rx="152" ry="5.5" fill={INK} opacity="0.24" />

        {/* Warm Headlight Cone */}
        <path d="M338 86 L525 60 V126 Z" fill="url(#carHeadBeam)" />

        <g ref={bodyRef}>
          {/* Shark-fin antenna + Subtle Integrated Hatch Roof Lip */}
          <path d="M108 32 L98 25 L118 28 Z" fill={INK} />

          {/* Sculpted Hatchback Body Shell */}
          <path
            d="M22 106 C19 92 22 76 32 69 L58 63 L98 37 C110 30 128 28 164 28 C198 28 214 34 236 53 L258 67 L314 75 C332 78 340 87 342 98 L340 112 C338 117 332 119 324 119 H32 C25 119 22 114 22 106 Z"
            fill="url(#carPaint)"
          />

          <g clipPath="url(#hatchShellClip)">
            {/* Black floating roof trim & charcoal lower rocker cladding */}
            <path d="M90 36 H226 L204 26 H94 Z" fill={INK} />
            <rect x="0" y="106" width="360" height="18" fill={INK} />
            {/* Metallic waist crease reflection + lower door sculpting */}
            <path d="M30 82 Q180 78 320 84" stroke="#FFA08C" strokeWidth="2.6" fill="none" opacity="0.85" />
            <path d="M92 98 Q182 101 258 97" stroke="#9B2A17" strokeWidth="2.5" fill="none" opacity="0.65" />
          </g>

          {/* Continuous Blacked-Out Modern Greenhouse */}
          <path
            d="M72 64 L106 39 C114 34 128 33 162 33 C192 33 207 38 225 53 L248 67 Z"
            fill={INK}
          />
          {/* Rear Quarter + Passenger Window */}
          <path
            d="M84 62 L111 41 C117 37 128 36 164 36 V63 Z"
            fill="url(#carGlass)"
          />
          {/* Front Driver Window */}
          <path
            d="M172 63 V36 C194 36 207 41 221 53 L239 65 Z"
            fill="url(#carGlass)"
          />
          {/* Headrest silhouettes & glass specular diagonal shine */}
          <rect x="116" y="48" width="12" height="15" rx="4" fill="#465D82" opacity="0.4" />
          <rect x="180" y="47" width="13" height="16" rx="4" fill="#465D82" opacity="0.4" />
          <path d="M118 59 L136 40 M184 61 L202 42" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.78" />

          {/* Contoured Door Shutlines & Flush Body-Colored Handles */}
          <path
            d="M168 64 V105 M100 66 C98 81 98 94 101 105 M246 68 C250 82 250 95 247 105"
            stroke={INK}
            strokeWidth="1.6"
            fill="none"
            opacity="0.72"
          />
          <rect x="134" y="75" width="15" height="4.2" rx="2.1" fill={INK} />
          <rect x="206" y="76" width="15" height="4.2" rx="2.1" fill={INK} />

          {/* Sculpted Aerodynamic ORVM Side Mirror */}
          <path d="M236 62 L249 54 C252 54 254 57 253 63 L238 65 Z" fill={INK} />

          {/* Swept LED Tail Lamp & Multi-Reflector DRL Headlight */}
          <path d="M23 73 L46 72 L40 84 L21 83 Z" fill="#FF3A24" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M306 79 L338 85 L335 96 L300 92 Z" fill="#FFFBE6" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M305 89 L333 93" stroke={BUTTER} strokeWidth="2.4" strokeLinecap="round" />
          {/* Front Bumper Lower Air Intake & Fog Lamp */}
          <path d="M324 101 H341 V112 H321 Z" fill={INK} />
          <circle cx="329" cy="107" r="2.2" fill={BUTTER} />

          {/* Outer Body Silhouette */}
          <path
            d="M22 106 C19 92 22 76 32 69 L58 63 L98 37 C110 30 128 28 164 28 C198 28 214 34 236 53 L258 67 L314 75 C332 78 340 87 342 98 L340 112 C338 117 332 119 324 119 H32 C25 119 22 114 22 106 Z"
            fill="none"
            stroke={INK}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />

          {/* Molded Front & Rear Bumpers + Sculpted Wheel Arch Wells */}
          <rect x="318" y="111" width="26" height="7" rx="3.5" fill={CREAM} stroke={INK} strokeWidth="1.6" />
          <rect x="16" y="109" width="24" height="7" rx="3.5" fill={CREAM} stroke={INK} strokeWidth="1.6" />
          <path d="M56 119 A30 30 0 0 1 116 119 Z M234 119 A30 30 0 0 1 294 119 Z" fill={INK} />
        </g>

        {/* Machined 5-Spoke Alloy Wheels with Brake Calipers */}
        <PrecisionWheel cx={86} cy={120} r={24.5} spokes={5} hubR={5} wheelRef={setWheel(0)} caliper />
        <PrecisionWheel cx={264} cy={120} r={24.5} spokes={5} hubR={5} wheelRef={setWheel(1)} caliper />
      </svg>
    </div>
  );
}

/* ============================================================================
 * 4. AUTHENTIC INDIAN COLLEGE BUS (Tata/Ashok Leyland Institutional Coach)
 * ==========================================================================*/
export function BusIllustration({
  bodyRef,
  wheelRefs,
  doorLeftRef,
  doorRightRef,
  doorGlowRef,
  brakeLightRef,
  turnSignalRef,
}: {
  bodyRef?: React.RefObject<SVGGElement | null>;
  wheelRefs?: React.MutableRefObject<Array<SVGGElement | null>>;
  doorLeftRef?: React.RefObject<SVGGElement | null>;
  doorRightRef?: React.RefObject<SVGGElement | null>;
  doorGlowRef?: React.RefObject<SVGGElement | null>;
  brakeLightRef?: React.RefObject<SVGGElement | null>;
  turnSignalRef?: React.RefObject<SVGGElement | null>;
}) {
  const setWheel = (i: number) => (el: SVGGElement | null) => {
    if (wheelRefs) wheelRefs.current[i] = el;
  };

  const mainBays = [118, 184, 250, 316, 382];

  return (
    <svg viewBox="0 0 580 202" aria-hidden="true" style={{ width: "100%", height: "auto", overflow: "visible" }}>
      <defs>
        <linearGradient id="busBodyShade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.65" stopColor={PAPER} />
          <stop offset="1" stopColor="#D6D1C2" />
        </linearGradient>
        <linearGradient id="busGlass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={GLASS_TOP} />
          <stop offset="1" stopColor={GLASS_BOT} />
        </linearGradient>
        <linearGradient id="busHeadBeam" x1="0" x2="1">
          <stop offset="0" stopColor="#FFF7CA" stopOpacity="0.82" />
          <stop offset="1" stopColor="#FFF7CA" stopOpacity="0" />
        </linearGradient>
        <clipPath id="busCoachClip">
          <path d="M22 44 C22 28 32 22 48 22 H502 C532 22 548 34 553 60 L558 144 C558 154 552 158 540 158 H28 C20 158 18 152 18 144 V44 Z" />
        </clipPath>
      </defs>

      {/* Road contact shadow */}
      <ellipse cx="290" cy="188" rx="272" ry="6" fill={INK} opacity="0.24" />

      {/* Warm Headlight Beam */}
      <path d="M554 128 L720 104 V162 Z" fill="url(#busHeadBeam)" />

      <g ref={bodyRef}>
        {/* Roof Ventilator Cowls + Luggage Frame */}
        <path d="M62 22 V14 H348 V22" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        <line x1="138" y1="14" x2="138" y2="22" stroke={INK} strokeWidth="2" />
        <line x1="244" y1="14" x2="244" y2="22" stroke={INK} strokeWidth="2" />
        <rect x="382" y="13" width="76" height="9" rx="3.5" fill={CREAM} stroke={INK} strokeWidth="1.9" />

        {/* Gently Raked Aerodynamic Bus Shell */}
        <path
          d="M22 44 C22 28 32 22 48 22 H502 C532 22 548 34 553 60 L558 144 C558 154 552 158 540 158 H28 C20 158 18 152 18 144 V44 Z"
          fill="url(#busBodyShade)"
        />

        <g clipPath="url(#busCoachClip)">
          {/* Continuous Dark-Tinted Window Belt Backdrop */}
          <rect x="32" y="40" width="424" height="46" rx="5" fill={INK} />
          {/* Signature Campus Coach Livery: Butter Pinstripe + Cobalt Waist Band + Vermilion Sill */}
          <rect x="16" y="94" width="546" height="6.5" fill={BUTTER} />
          <rect x="16" y="100.5" width="546" height="25" fill={COBALT} />
          <rect x="16" y="142" width="546" height="5" fill={VERMILION} />
          <rect x="16" y="147" width="546" height="14" fill={INK} />
          {/* Roof dome glint */}
          <path d="M40 26 H512" stroke="#FFFFFF" strokeWidth="3.5" opacity="0.85" />
        </g>

        {/* Illuminated Top Destination Board above Windshield */}
        <rect x="466" y="27" width="74" height="14" rx="3" fill={INK} />
        <text
          x="503"
          y="37"
          textAnchor="middle"
          fontFamily="monospace"
          fontSize="8.2"
          fontWeight="800"
          fill={BUTTER}
        >
          NIAT / NSRIT
        </text>

        {/* Bold Side Livery Lettering */}
        <text
          x="284"
          y="117"
          textAnchor="middle"
          fontFamily="monospace"
          fontSize="12"
          fontWeight="800"
          fill={PAPER}
          letterSpacing="1.8"
        >
          NIAT / NSRIT · CAMPUS SHUTTLE
        </text>

        {/* Rear Emergency Bay + 5 Bonded Sliding Passenger Windows */}
        <rect x="36" y="43" width="40" height="40" rx="4" fill="url(#busGlass)" />
        <rect x="82" y="43" width="28" height="40" rx="3.5" fill="url(#busGlass)" />
        {mainBays.map((wx) => (
          <g key={wx}>
            <rect x={wx} y="43" width="58" height="40" rx="4" fill="url(#busGlass)" />
            {/* Interior seat headrests visible inside */}
            <rect x={wx + 8} y="66" width="12" height="17" rx="2.5" fill="#465E84" opacity="0.42" />
            <rect x={wx + 35} y="66" width="12" height="17" rx="2.5" fill="#465E84" opacity="0.42" />
            {/* Sliding upper sash & center mullion */}
            <line x1={wx} y1="54" x2={wx + 58} y2="54" stroke={INK} strokeWidth="1.4" />
            <line x1={wx + 29} y1="54" x2={wx + 29} y2="83" stroke={INK} strokeWidth="1.2" opacity="0.6" />
            {/* Glass glare */}
            <line x1={wx + 10} y1="78" x2={wx + 24} y2="59" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" opacity="0.7" />
          </g>
        ))}

        {/* Pneumatic Double-Leaf Front Entry Door (Animates open at every Bus Stop) */}
        <g>
          <rect x="462" y="42" width="42" height="106" rx="3" fill="#1E1C19" stroke={INK} strokeWidth="2.2" />
          <g ref={doorGlowRef} style={{ opacity: 0 }}>
            {/* Recessed dark cabin interior + warm illuminated yellow entry steps + grab rail */}
            <rect x="464" y="44" width="38" height="72" rx="2" fill="#2A2722" />
            <rect x="468" y="46" width="30" height="5" rx="1.5" fill="#FFF6C4" />
            <path d="M464 116 H502 V143 H464 Z" fill="#F4D36C" opacity="0.92" />
            <line x1="466" y1="125" x2="500" y2="125" stroke={INK} strokeWidth="1.6" />
            <line x1="466" y1="134" x2="500" y2="134" stroke={INK} strokeWidth="1.6" />
            <line x1="471" y1="54" x2="471" y2="134" stroke="#F4D36C" strokeWidth="2.4" strokeLinecap="round" />
          </g>
          <g ref={doorLeftRef} style={{ transformOrigin: "463px 95px" }}>
            <rect x="463.5" y="43" width="19" height="101" rx="1.5" fill={CREAM} stroke={INK} strokeWidth="1.8" />
            <rect x="466.5" y="47" width="13" height="46" rx="2" fill="url(#busGlass)" stroke={INK} strokeWidth="1.4" />
            <rect x="466.5" y="102" width="13" height="34" rx="2" fill="url(#busGlass)" stroke={INK} strokeWidth="1.3" />
          </g>
          <g ref={doorRightRef} style={{ transformOrigin: "502px 95px" }}>
            <rect x="483.5" y="43" width="19" height="101" rx="1.5" fill={CREAM} stroke={INK} strokeWidth="1.8" />
            <rect x="486.5" y="47" width="13" height="46" rx="2" fill="url(#busGlass)" stroke={INK} strokeWidth="1.4" />
            <rect x="486.5" y="102" width="13" height="34" rx="2" fill="url(#busGlass)" stroke={INK} strokeWidth="1.3" />
          </g>
          <rect x="464" y="144" width="38" height="6" fill={BUTTER} stroke={INK} strokeWidth="1.3" />
        </g>

        {/* Deep Wraparound Front Windshield + Wipers */}
        <path
          d="M510 44 H542 C548 44 551 54 553 68 L554 92 H510 Z"
          fill="url(#busGlass)"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <line x1="517" y1="84" x2="536" y2="52" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.75" />
        <line x1="538" y1="92" x2="545" y2="62" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />

        {/* Twin-Arm West-Coast Commercial Convex Wing Mirror */}
        <path d="M549 52 H565 V78 H555" fill="none" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <rect x="560" y="51" width="8" height="22" rx="3" fill={INK} />

        {/* Front Grille, Multi-Reflector Headlamp, Amber Turn Signal & Rear Brake Cluster */}
        <circle cx="548" cy="132" r="6" fill="#FFFBE6" stroke={INK} strokeWidth="1.9" />
        <circle cx="548" cy="132" r="2.6" fill={BUTTER} />
        <rect x="549" y="114" width="6.5" height="10" rx="1.5" fill={BUTTER} stroke={INK} strokeWidth="1.4" />
        <rect x="18" y="110" width="6.5" height="22" rx="1.5" fill="#9E2A1B" stroke={INK} strokeWidth="1.6" />
        <g ref={brakeLightRef} style={{ opacity: 0.16 }}>
          <ellipse cx="14" cy="121" rx="18" ry="20" fill="#FF3A24" opacity="0.48" />
          <rect x="17" y="109" width="8.5" height="24" rx="2" fill="#FF3E29" />
        </g>
        <g ref={turnSignalRef} style={{ opacity: 0 }}>
          <ellipse cx="556" cy="119" rx="13" ry="12" fill="#FFB820" opacity="0.58" />
          <rect x="548" y="113" width="8.5" height="12" rx="2" fill="#FFCA28" stroke={INK} strokeWidth="1.2" />
          <ellipse cx="15" cy="137" rx="11" ry="10" fill="#FFB820" opacity="0.52" />
          <rect x="17" y="132" width="7" height="9" rx="1.5" fill="#FFCA28" stroke={INK} strokeWidth="1.2" />
        </g>

        {/* Side Baggage Hatches */}
        <rect x="188" y="129" width="84" height="12" rx="2" fill="none" stroke={INK} strokeWidth="1.4" />
        <rect x="280" y="129" width="84" height="12" rx="2" fill="none" stroke={INK} strokeWidth="1.4" />

        {/* Outer Bus Contour */}
        <path
          d="M22 44 C22 28 32 22 48 22 H502 C532 22 548 34 553 60 L558 144 C558 154 552 158 540 158 H28 C20 158 18 152 18 144 V44 Z"
          fill="none"
          stroke={INK}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />

        {/* Heavy Molded Front & Rear Bumpers + Mudflaps */}
        <rect x="538" y="149" width="26" height="8" rx="3.5" fill={CREAM} stroke={INK} strokeWidth="1.9" />
        <rect x="12" y="149" width="22" height="8" rx="3.5" fill={CREAM} stroke={INK} strokeWidth="1.9" />
        <path d="M98 158 A36 36 0 0 1 170 158 Z M386 158 A36 36 0 0 1 458 158 Z" fill={INK} />
      </g>

      {/* Heavy 8-Lug Commercial Axles */}
      <PrecisionWheel cx={134} cy={160} r={28} spokes={8} hubR={8.5} wheelRef={setWheel(0)} heavy />
      <PrecisionWheel cx={422} cy={160} r={28} spokes={8} hubR={8.5} wheelRef={setWheel(1)} heavy />
    </svg>
  );
}

/* ============================================================================
 * 5. INDIAN URBAN AUTORICKSHAW & CITY TRANSIT TRAFFIC (Opposing Lane)
 * ==========================================================================*/
export function AutorickshawIllustration() {
  return (
    <svg viewBox="0 0 130 98" aria-hidden="true" style={{ width: "100%", height: "auto" }}>
      <ellipse cx="64" cy="91" rx="50" ry="4" fill={INK} opacity="0.2" />
      <path d="M32 10 H108 C115 10 119 15 119 22 V36 H25 V20 C25 14 28 10 32 10 Z" fill={INK} />
      <path
        d="M12 66 C12 52 18 40 31 38 L42 34 V60 H118 V76 C118 81 115 84 110 84 H18 C14 84 12 81 12 76 Z"
        fill={BUTTER}
        stroke={INK}
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path d="M23 38 L41 34 V58 L18 60 Z" fill={GLASS_TOP} stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <rect x="66" y="36" width="46" height="24" rx="2" fill="#2A2825" />
      <line x1="42" y1="34" x2="42" y2="84" stroke={INK} strokeWidth="2.5" />
      <circle cx="13" cy="64" r="4.5" fill="#FFFBE6" stroke={INK} strokeWidth="1.8" />
      <circle cx="26" cy="84" r="9.5" fill={INK} />
      <circle cx="26" cy="84" r="3.4" fill={CREAM} />
      <circle cx="101" cy="84" r="9.5" fill={INK} />
      <circle cx="101" cy="84" r="3.4" fill={CREAM} />
    </svg>
  );
}

export function CityBusTrafficIllustration() {
  return (
    <svg viewBox="0 0 264 112" aria-hidden="true" style={{ width: "100%", height: "auto" }}>
      <ellipse cx="132" cy="106" rx="118" ry="4" fill={INK} opacity="0.2" />
      <rect x="4" y="8" width="254" height="84" rx="8" fill={VERMILION} stroke={INK} strokeWidth="2.8" />
      <rect x="12" y="14" width="84" height="12" rx="2" fill={INK} />
      <text x="54" y="23" textAnchor="middle" fontFamily="monospace" fontSize="8.5" fontWeight="800" fill={BUTTER}>
        CITY TRANSIT
      </text>
      <rect x="10" y="30" width="26" height="40" rx="3" fill={GLASS_TOP} stroke={INK} strokeWidth="2" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={70 + i * 30} y="30" width="24" height="24" rx="3" fill={GLASS_TOP} stroke={INK} strokeWidth="2" />
      ))}
      <rect x="42" y="30" width="20" height="56" fill={PAPER} stroke={INK} strokeWidth="2" />
      <path d="M4 66 H258" stroke={PAPER} strokeWidth="4.5" />
      <circle cx="56" cy="94" r="13" fill={INK} />
      <circle cx="56" cy="94" r="4.5" fill={CREAM} />
      <circle cx="210" cy="94" r="13" fill={INK} />
      <circle cx="210" cy="94" r="4.5" fill={CREAM} />
    </svg>
  );
}
