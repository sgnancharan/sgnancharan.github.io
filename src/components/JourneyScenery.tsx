"use client";

import React from "react";

const INK = "#22211F";
const PAPER = "#FFFDF6";
const CREAM = "#EFECE1";
const COBALT = "#2949DB";
const VERMILION = "#EC573B";
const BUTTER = "#F4D36C";
const SAGE_DARK = "#5E7F5A";
const SAGE_MID = "#8BAE84";
const SAGE_LIGHT = "#C3D7BE";
const SEA_DEEP = "#6CA2D6";
const SEA_MID = "#93BCE3";
const TERRACOTTA = "#CF7053";

/* ============================================================================
 * PAINTERLY CUMULUS CLOUD CLUSTERS (3 organic bespoke silhouettes — never pills)
 * ==========================================================================*/
export function PaintedCloud({
  x,
  y,
  scale = 1,
  tone = "cream",
  variant = 0,
}: {
  x: number;
  y: number;
  scale?: number;
  tone?: "cream" | "warm" | "dawn";
  variant?: 0 | 1 | 2;
}) {
  const topFill = tone === "dawn" ? "#FFF7EA" : tone === "warm" ? "#FFFDF7" : "#FFFFFF";
  const underFill = tone === "dawn" ? "#E8C5B0" : tone === "warm" ? "#DFDACB" : "#C9DCF0";

  if (variant === 1) {
    // High swept altocumulus plume with tapering wispy tail
    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`}>
        <path
          d="M8 52 C24 54 52 54 78 52 C110 50 156 54 196 52 C214 50 222 40 212 32 C198 22 178 24 166 28 C154 12 126 6 102 14 C82 20 66 32 48 36 C28 40 12 45 8 52 Z"
          fill={underFill}
          opacity="0.68"
        />
        <path
          d="M4 46 C22 42 42 35 60 32 C76 14 106 3 132 9 C150 13 160 22 168 30 C184 24 204 28 210 38 C212 44 196 46 176 46 H26 C12 46 4 46 4 46 Z"
          fill={topFill}
        />
        <path
          d="M66 28 C82 12 112 7 136 14"
          fill="none"
          stroke={INK}
          strokeWidth="1.15"
          strokeOpacity="0.16"
          strokeLinecap="round"
        />
      </g>
    );
  }

  if (variant === 2) {
    // Towering painterly coastal thunderhead billow
    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`}>
        <path
          d="M20 76 C6 76 0 66 8 56 C14 48 24 44 36 46 C42 28 60 18 82 20 C94 6 120 4 136 16 C150 26 154 40 164 46 C180 46 190 58 184 68 C178 76 162 78 144 78 H30 C24 78 20 77 20 76 Z"
          fill={underFill}
          opacity="0.72"
        />
        <path
          d="M14 68 C4 66 2 54 11 46 C19 40 30 39 38 42 C46 22 64 14 84 18 C96 4 122 2 138 15 C148 24 152 36 162 42 C176 42 186 52 182 62 C178 68 164 68 148 68 H24 C18 68 15 68 14 68 Z"
          fill={topFill}
        />
        <path
          d="M86 15 C98 4 124 4 136 16 M42 38 C50 24 64 17 78 18"
          fill="none"
          stroke={INK}
          strokeWidth="1.2"
          strokeOpacity="0.15"
          strokeLinecap="round"
        />
      </g>
    );
  }

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <path
        d="M18 68 C4 68 0 58 6 48 C10 38 22 34 34 36 C42 18 62 10 86 14 C106 16 122 28 130 42 C146 38 164 46 168 58 C172 68 162 74 146 74 H28 C22 74 18 71 18 68 Z"
        fill={underFill}
        opacity="0.7"
      />
      <path
        d="M14 62 C2 60 0 49 9 40 C17 32 30 31 38 35 C46 14 70 5 94 12 C112 17 124 29 130 41 C146 37 162 45 166 56 C168 62 158 64 144 64 H26 C18 64 15 63 14 62 Z"
        fill={topFill}
      />
      <path
        d="M40 31 C50 13 72 8 93 14 C110 19 120 28 127 39"
        fill="none"
        stroke={INK}
        strokeWidth="1.2"
        strokeOpacity="0.16"
        strokeLinecap="round"
      />
    </g>
  );
}

/* ============================================================================
 * ACT 1 SCENERY: VISAKHAPATNAM COASTAL HARBOR -> INDIAN RAILWAYS BIHAR TRUNK
 * Seamless 4600px panorama with zero vertical cuts or abrupt boundaries
 * ==========================================================================*/
export function RailPanoramaFar() {
  return (
    <svg
      viewBox="0 0 3200 440"
      width="3200"
      height="440"
      preserveAspectRatio="none"
      aria-hidden="true"
      style={{ width: "3200px", height: "100%", display: "block" }}
    >
      <defs>
        <linearGradient id="farRidgeGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#D6D3C7" stopOpacity="0.72" />
          <stop offset="1" stopColor="#ECE7DA" stopOpacity="0.96" />
        </linearGradient>
      </defs>

      <PaintedCloud x={120} y={42} scale={1.15} tone="warm" variant={1} />
      <PaintedCloud x={640} y={24} scale={0.95} tone="warm" variant={2} />
      <PaintedCloud x={1180} y={60} scale={1.25} tone="cream" variant={0} />
      <PaintedCloud x={1760} y={28} scale={1.08} tone="cream" variant={1} />
      <PaintedCloud x={2380} y={50} scale={1.2} tone="warm" variant={2} />

      <path
        d="M0 440 L0 258 C85 212 168 178 270 172 C375 166 448 210 540 238 C650 270 790 222 920 214 C1050 206 1190 264 1340 272 C1510 280 1660 218 1820 210 C1980 202 2120 258 2290 270 C2480 282 2660 226 2860 222 C3010 220 3120 246 3200 264 L3200 440 Z"
        fill="url(#farRidgeGrad)"
      />
    </svg>
  );
}

export function RailPanoramaMid() {
  return (
    <svg
      viewBox="0 0 4600 460"
      width="4600"
      height="460"
      preserveAspectRatio="xMinYMax meet"
      aria-hidden="true"
      style={{ width: "4600px", height: "100%", display: "block" }}
    >
      <defs>
        <linearGradient id="bayWaterGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={SEA_MID} />
          <stop offset="1" stopColor={SEA_DEEP} />
        </linearGradient>
        <linearGradient id="coastalHeadland" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#86A781" />
          <stop offset="1" stopColor="#5D7D58" />
        </linearGradient>
        <linearGradient id="paddyFieldGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#CEDFBE" />
          <stop offset="0.5" stopColor="#EAE0AE" />
          <stop offset="1" stopColor="#BDD2B0" />
        </linearGradient>
      </defs>

      {/* --- CHAPTER 1 (0..1360): VISAKHAPATNAM HARBOR & DOLPHIN'S NOSE --- */}
      {/* Eastern Ghats Kailasagiri + Dolphin's Nose Promontory */}
      <path
        d="M0 368 L0 198 C55 140 138 112 228 118 C316 124 390 178 465 234 C542 292 660 314 820 330 L1240 374 L1240 460 H0 Z"
        fill="url(#coastalHeadland)"
        stroke={INK}
        strokeWidth="2"
        strokeOpacity="0.28"
      />

      {/* Dolphin's Nose Lighthouse (subtle luminous beacon, no harsh yellow wedge) */}
      <g transform="translate(132, 54)">
        <path d="M18 120 L24 34 H44 L50 120 Z" fill={PAPER} stroke={INK} strokeWidth="2.2" />
        <rect x="23" y="54" width="22" height="15" fill={VERMILION} />
        <rect x="22" y="79" width="24" height="14" fill={VERMILION} />
        <rect x="21" y="22" width="26" height="12" rx="2" fill={BUTTER} stroke={INK} strokeWidth="1.8" />
        <path d="M19 22 L34 11 L49 22 Z" fill={INK} />
      </g>

      {/* Bay of Bengal Sea & Shimmering Crest Ripples */}
      <path
        d="M0 326 Q260 314 540 328 T1060 338 L1260 460 H0 Z"
        fill="url(#bayWaterGrad)"
      />
      <path
        d="M30 356 Q90 348 150 356 T270 356 T390 356 M480 374 Q540 366 600 374 T720 374 T840 374"
        fill="none"
        stroke={PAPER}
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.72"
      />

      {/* Coastal Fishing Sailboats */}
      {[
        [240, 338],
        [640, 352],
      ].map(([bx, by]) => (
        <g key={bx} transform={`translate(${bx}, ${by})`}>
          <path d="M0 10 L36 10 L30 16 H6 Z" fill={INK} />
          <path d="M16 10 L16 -8 L30 7 Z" fill={PAPER} stroke={INK} strokeWidth="1.4" />
        </g>
      ))}

      {/* RK Beach Esplanade Wall + Palm Groves */}
      <rect x="0" y="394" width="1180" height="66" fill="#E8DFCA" stroke={INK} strokeWidth="2" />
      {[62, 118, 360, 424, 840].map((px, idx) => (
        <g key={px} transform={`translate(${px}, ${262 + (idx % 2) * 14})`}>
          <path d="M18 132 Q23 70 14 22" stroke="#5A4535" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path
            d="M14 22 C-8 14 -20 22 -24 32 M14 22 C32 10 46 18 52 28 M14 22 C2 2 -14 2 -22 10 M14 22 C26 2 38 4 46 12 M14 22 C10 34 -4 38 -12 44"
            stroke={SAGE_DARK}
            strokeWidth="4.8"
            fill="none"
            strokeLinecap="round"
          />
        </g>
      ))}

      {/* --- CHAPTER 2 (1160..4600): CONTINUOUS PADDY & MUSTARD PLAINS (sits behind station!) --- */}
      <path
        d="M1140 460 L1140 356 C1380 342 1620 278 1960 292 C2320 308 2640 338 3020 276 C3420 256 3820 298 4180 326 L4600 292 V460 Z"
        fill="url(#paddyFieldGrad)"
      />
      <path
        d="M1260 374 Q2100 340 2840 368 T4600 356"
        fill="none"
        stroke={SAGE_MID}
        strokeWidth="3"
        opacity="0.58"
      />

      {/* Heritage Port & Visakhapatnam Railway Junction Concourse (painted over slope transition so no seam shows!) */}
      <g transform="translate(880, 212)">
        <polygon points="-24,78 240,34 504,78" fill={TERRACOTTA} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <rect x="0" y="78" width="480" height="114" fill={PAPER} stroke={INK} strokeWidth="2.4" />
        {/* Colonial Station Verandah Arches */}
        {[36, 128, 220, 312, 404].map((ax) => (
          <path
            key={ax}
            d={`M${ax} 192 V132 A22 22 0 0 1 ${ax + 44} 132 V192 Z`}
            fill={CREAM}
            stroke={INK}
            strokeWidth="2"
          />
        ))}
        {/* Clock Tower Turret */}
        <rect x="208" y="-12" width="64" height="58" fill={PAPER} stroke={INK} strokeWidth="2.2" />
        <polygon points="200,-12 240,-38 280,-12" fill={COBALT} stroke={INK} strokeWidth="2.2" />
        <circle cx="240" cy="14" r="13" fill={BUTTER} stroke={INK} strokeWidth="1.8" />
        <path d="M240 14 V7 M240 14 L246 17" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        {/* Authentic Yellow Indian Railways Station Nameboard */}
        <rect x="130" y="88" width="220" height="32" rx="4" fill={BUTTER} stroke={INK} strokeWidth="2.2" />
        <text x="240" y="109" textAnchor="middle" fontFamily="monospace" fontSize="13.5" fontWeight="800" fill={INK}>
          VISAKHAPATNAM JN
        </text>
      </g>

      {/* Organic Banyan & Peepal Groves */}
      {[1680, 2120, 2940, 3480, 4120].map((tx, idx) => (
        <g key={tx} transform={`translate(${tx}, ${246 + (idx % 2) * 18})`}>
          <path
            d="M42 150 C44 126 38 106 32 90 M46 150 C48 122 56 104 64 88 M44 150 L44 96"
            stroke="#594333"
            strokeWidth="7"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M10 92 C-4 82 -2 58 14 50 C16 30 36 20 56 26 C74 18 96 28 100 48 C114 54 116 76 102 88 C92 98 68 96 54 94 C36 98 20 98 10 92 Z"
            fill={idx % 2 === 0 ? SAGE_DARK : "#6F8E67"}
            stroke={INK}
            strokeWidth="2"
          />
          <path
            d="M22 56 C32 42 54 40 68 48"
            fill="none"
            stroke={SAGE_LIGHT}
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.6"
          />
        </g>
      ))}

      {/* Arched Masonry Railway Culvert Bridge + River Waters (2280..2720) */}
      <g transform="translate(2280, 340)">
        <path d="M0 36 Q110 28 220 38 T440 34 V120 H0 Z" fill="#89B6DF" />
        <path d="M24 54 Q90 48 160 56 M260 66 Q340 58 416 66" fill="none" stroke={PAPER} strokeWidth="2.5" opacity="0.65" strokeLinecap="round" />
        <path d="M0 0 H440 V48 H380 A46 46 0 0 0 288 48 H260 A46 46 0 0 0 168 48 H140 A46 46 0 0 0 48 48 H0 Z" fill="#C97E62" stroke={INK} strokeWidth="2.2" />
        <path d="M0 10 H440" stroke={CREAM} strokeWidth="4" />
      </g>

      {/* Railway Signal Gantries */}
      {[1880, 3260].map((sx) => (
        <g key={sx} transform={`translate(${sx}, 168)`}>
          <rect x="0" y="0" width="8" height="236" fill="#4B4742" stroke={INK} strokeWidth="1.6" />
          <line x1="8" y1="36" x2="72" y2="36" stroke={INK} strokeWidth="3.5" />
          <rect x="52" y="16" width="18" height="44" rx="8" fill={INK} />
          <circle cx="61" cy="28" r="4" fill="#46D17D" />
          <circle cx="61" cy="40" r="4" fill="#4D4842" />
          <circle cx="61" cy="51" r="4" fill="#4D4842" />
        </g>
      ))}

      {/* Destination Bihar Junction Platform Canopy (3640..4220) */}
      <g transform="translate(3660, 240)">
        <polygon points="-16,58 210,20 436,58" fill={COBALT} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <rect x="20" y="58" width="380" height="104" fill={PAPER} stroke={INK} strokeWidth="2.2" />
        <rect x="115" y="74" width="190" height="32" rx="4" fill={BUTTER} stroke={INK} strokeWidth="2.2" />
        <text x="210" y="95" textAnchor="middle" fontFamily="monospace" fontSize="13.5" fontWeight="800" fill={INK}>
          BIHAR · CLASSES 1–10
        </text>
        <rect x="165" y="122" width="90" height="40" fill={CREAM} stroke={INK} strokeWidth="1.8" />
      </g>
    </svg>
  );
}

/* ============================================================================
 * ACT 2 SCENERY: ATMOSPHERIC COASTAL HILLS & SEAMLESS RUNWAY APPROACH
 * Zero flat square runway edges; full landscape continuity across 4600px
 * ==========================================================================*/
export function FlightGroundStrip() {
  return (
    <svg
      viewBox="0 0 4600 260"
      width="4600"
      height="260"
      preserveAspectRatio="xMinYMax slice"
      aria-hidden="true"
      style={{ width: "4600px", height: "100%", display: "block" }}
    >
      <defs>
        <linearGradient id="coastalSeaFly" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8DBCE2" />
          <stop offset="1" stopColor="#5D92C6" />
        </linearGradient>
      </defs>

      {/* Distant Rolling Horizon Hills behind the plains so no horizontal stripe cuts sky */}
      <path
        d="M0 90 C320 44 680 62 1040 82 C1420 104 1860 54 2280 76 C2680 96 3120 48 3560 72 C3980 94 4320 58 4600 74 V260 H0 Z"
        fill="#D6DFC8"
        opacity="0.7"
      />

      {/* Green Agricultural Countryside & River Delta */}
      <path
        d="M0 112 Q580 74 1260 118 T2680 102 T4100 120 L4600 112 V260 H0 Z"
        fill="#B6CFAA"
      />
      <path
        d="M0 138 Q640 104 1340 144 T2880 128 T4600 142 V260 H0 Z"
        fill="#CBE0BD"
      />
      <path d="M1640 260 C1760 176 1860 146 2010 104 H2120 C1970 148 1880 182 1760 260 Z" fill="#8DBCE2" />

      {/* Bay of Bengal Shoreline Sweep rising organically from Delta */}
      <path d="M2920 112 C3180 134 3360 162 3560 260 H4600 V112 Z" fill="url(#coastalSeaFly)" />
      <path d="M2920 112 C3180 134 3360 162 3560 260" fill="none" stroke={PAPER} strokeWidth="6" />

      {/* Visakhapatnam Airfield Peninsula */}
      <path d="M3280 260 C3360 162 3460 132 3620 128 H4600 V260 Z" fill="#DFD8C4" stroke={INK} strokeWidth="2" />

      {/* Bihar Departure Tarmac Apron & Tapered Taxiway Turnoff (no hard boxy end!) */}
      <path
        d="M0 154 H1080 C1140 154 1190 178 1240 210 H1080 L1020 194 H0 Z"
        fill="#413F3A"
      />
      <path d="M30 174 H1050" stroke={PAPER} strokeWidth="4" strokeDasharray="44 28" />
      <line x1="0" y1="156" x2="1080" y2="156" stroke={BUTTER} strokeWidth="2" />
      <rect x="64" y="120" width="176" height="24" rx="4" fill={PAPER} stroke={INK} strokeWidth="1.6" />
      <text x="152" y="136" textAnchor="middle" fontFamily="monospace" fontSize="11.5" fontWeight="800" fill={INK}>
        DEPARTURE · BIHAR
      </text>

      {/* Visakhapatnam Coastal Arrival Tarmac */}
      <rect x="3360" y="154" width="1240" height="44" fill="#413F3A" />
      <path d="M3390 176 H4570" stroke={PAPER} strokeWidth="4" strokeDasharray="44 28" />
      <line x1="3360" y1="156" x2="4600" y2="156" stroke={BUTTER} strokeWidth="2" />
      <rect x="3480" y="120" width="212" height="24" rx="4" fill={BUTTER} stroke={INK} strokeWidth="1.8" />
      <text x="3586" y="136" textAnchor="middle" fontFamily="monospace" fontSize="11.5" fontWeight="800" fill={INK}>
        ARRIVAL · VISAKHAPATNAM
      </text>
    </svg>
  );
}

/* ============================================================================
 * ACT 3 SCENERY: KURMANNAPALEM URBAN ROAD -> NIAT / NSRIT CAMPUS PROMENADE
 * ==========================================================================*/
export function RoadPanoramaCity() {
  return (
    <svg
      viewBox="0 0 5400 220"
      width="5400"
      height="220"
      preserveAspectRatio="xMinYMax meet"
      aria-hidden="true"
      style={{ width: "5400px", height: "100%", display: "block" }}
    >
      <path
        d="M0 220 L0 132 C160 88 380 82 580 126 C820 172 1100 108 1380 102 C1680 96 1960 150 2280 112 C2580 78 2920 118 3200 138 C3540 156 3880 108 4240 126 C4600 144 4980 102 5400 130 L5400 220 Z"
        fill="#E0DDD1"
        opacity="0.72"
      />
      {/* Elevated NH-16 Urban Viaduct */}
      <rect x="140" y="148" width="2180" height="12" fill="#D4CFC1" />
      {[200, 380, 560, 740, 920, 1100, 1280, 1460, 1640, 1820, 2000, 2180].map((px) => (
        <rect key={px} x={px} y="160" width="18" height="60" fill="#C9C3B4" />
      ))}
    </svg>
  );
}

export function RoadPanoramaMid() {
  return (
    <svg
      viewBox="0 0 9200 320"
      width="9200"
      height="320"
      preserveAspectRatio="xMinYMax meet"
      aria-hidden="true"
      style={{ width: "9200px", height: "100%", display: "block" }}
    >
      {/* Kurmannapalem Multi-story Sunlit Town Frontage & Verandah Awnings */}
      {[120, 580, 1180, 2660, 4580, 6500].map((bx, idx) => (
        <g key={bx} transform={`translate(${bx}, ${134 + (idx % 2) * 16})`}>
          <rect x="0" y="0" width="230" height={idx % 2 === 0 ? 186 : 170} fill={idx % 2 === 1 ? "#F5EDE0" : PAPER} stroke={INK} strokeWidth="2.2" />
          <rect x="-8" y="-10" width="246" height="14" fill={TERRACOTTA} stroke={INK} strokeWidth="2" />
          <rect x="16" y="-22" width="52" height="12" fill={CREAM} stroke={INK} strokeWidth="1.6" />
          <polygon points="-6,96 236,96 246,120 -16,120" fill={idx % 2 === 0 ? COBALT : VERMILION} stroke={INK} strokeWidth="2" />
          {[22, 92, 162].map((wx) => (
            <g key={wx}>
              <rect x={wx} y="24" width="44" height="50" rx="2" fill="#BDD2EB" stroke={INK} strokeWidth="1.8" />
              <line x1={wx + 22} y1="24" x2={wx + 22} y2="74" stroke={INK} strokeWidth="1.4" />
            </g>
          ))}
        </g>
      ))}

      {/* Streetlight Masts spaced cleanly in open gaps between Bus Stops */}
      {[390, 960, 1860, 2760, 3720, 4680, 5640, 6600, 7560, 8680].map((lx) => (
        <g key={lx} transform={`translate(${lx}, 98)`}>
          <path d="M12 222 V28 Q12 8 36 8 H48" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
          <rect x="34" y="8" width="20" height="7" rx="3" fill={BUTTER} stroke={INK} strokeWidth="1.6" />
        </g>
      ))}

      {/* Layered Organic Botanical Trees between stops */}
      {[440, 1020, 1940, 3620, 5540, 7460].map((tx, idx) => (
        <g key={tx} transform={`translate(${tx}, 126)`}>
          <path d="M36 194 L42 120 L22 92 M42 120 L62 94" stroke="#5A4535" strokeWidth="6.5" fill="none" strokeLinecap="round" />
          <path
            d="M4 98 C-8 80 6 50 32 48 C48 34 78 38 86 58 C102 68 96 98 74 102 C54 106 16 106 4 98 Z"
            fill={idx % 2 === 0 ? SAGE_DARK : "#5A7D56"}
            stroke={INK}
            strokeWidth="2"
          />
          <path
            d="M18 68 C26 52 46 46 62 54 C74 58 80 72 72 82"
            fill={idx % 2 === 0 ? "#7EA376" : SAGE_MID}
            opacity="0.72"
          />
          {idx % 2 === 0 && (
            <g fill={VERMILION} opacity="0.92">
              <circle cx="30" cy="64" r="4.5" />
              <circle cx="42" cy="56" r="5" />
              <circle cx="56" cy="62" r="4" />
            </g>
          )}
        </g>
      ))}

      {/* Sri Chaitanya, Kurmannapalem Archway (Ch 4 Car destination) */}
      <g transform="translate(1360, 128)">
        <rect x="0" y="54" width="28" height="138" fill={PAPER} stroke={INK} strokeWidth="2.2" />
        <rect x="212" y="54" width="28" height="138" fill={PAPER} stroke={INK} strokeWidth="2.2" />
        <rect x="-12" y="8" width="264" height="52" rx="6" fill="#147649" stroke={INK} strokeWidth="2.4" />
        <rect x="-4" y="16" width="248" height="36" rx="3" fill="none" stroke={PAPER} strokeWidth="1.6" />
        <text x="120" y="32" textAnchor="middle" fontFamily="monospace" fontSize="9.5" fontWeight="700" fill={BUTTER}>
          CLASSES 11–12
        </text>
        <text x="120" y="47" textAnchor="middle" fontFamily="sans-serif" fontSize="13.5" fontWeight="800" fill={PAPER}>
          Sri Chaitanya · Kurmannapalem
        </text>
      </g>

      {/* NIAT / NSRIT Coconut Palm Avenue */}
      {[2920, 3860, 4880, 5800, 6760, 7700, 8620].map((px) => (
        <g key={px} transform={`translate(${px}, 102)`}>
          <path d="M18 218 Q24 120 14 34" stroke="#5A4535" strokeWidth="6.5" fill="none" strokeLinecap="round" />
          <path
            d="M14 34 C-12 24 -26 36 -30 48 M14 34 C38 20 52 28 58 40 M14 34 C2 10 -16 10 -24 20 M14 34 C28 10 42 12 52 22"
            stroke={SAGE_DARK}
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
          />
        </g>
      ))}

      {/* FINAL DESTINATION: NIAT / NSRIT Academic Campus Gate (aligned cleanly right beside Stop 07) */}
      <g transform="translate(8080, 114)">
        <rect x="44" y="48" width="380" height="158" fill={PAPER} stroke={INK} strokeWidth="2.4" />
        <rect x="34" y="32" width="400" height="18" fill={COBALT} stroke={INK} strokeWidth="2.2" />
        {[72, 108, 144, 324, 360, 396].map((fx) => (
          <rect key={fx} x={fx} y="62" width="14" height="130" fill="#BDD2EB" stroke={INK} strokeWidth="1.6" />
        ))}
        <rect x="172" y="80" width="124" height="126" fill={CREAM} stroke={INK} strokeWidth="2.2" />
        <rect x="126" y="60" width="216" height="44" rx="5" fill={COBALT} stroke={INK} strokeWidth="2.4" />
        <text x="234" y="77" textAnchor="middle" fontFamily="monospace" fontSize="9.5" fontWeight="700" fill={BUTTER}>
          FINAL DESTINATION
        </text>
        <text x="234" y="95" textAnchor="middle" fontFamily="sans-serif" fontSize="14.5" fontWeight="900" fill={PAPER}>
          NIAT / NSRIT
        </text>
      </g>
    </svg>
  );
}
