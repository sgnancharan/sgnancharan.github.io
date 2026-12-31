# S. Gnan Charan | Developer Portfolio
### *AI & ML student · Systems developer · Embedded, Linux & web engineering*

[![Live Portfolio](https://img.shields.io/badge/Portfolio-charan.coded.in.net-2949DB?style=for-the-badge&logo=googlechrome&logoColor=white)](https://charan.coded.in.net/)\n[![GitHub](https://img.shields.io/badge/GitHub-sgnancharan-181717?style=for-the-badge&logo=github)](https://github.com/sgnancharan)\n[![LinkedIn](https://img.shields.io/badge/LinkedIn-S.%20Gnan%20Charan-0A66C2?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/s-gnan-charan-994a1b349/)
[![Next.js](https://img.shields.io/badge/Next.js%2016-Static%20Export-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-149eca?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict%205.x-3178c6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![GSAP](https://img.shields.io/badge/Motion-GSAP%20ScrollTrigger-88CE02?style=for-the-badge&logo=greensock&logoColor=black)](https://gsap.com/)
[![Three.js](https://img.shields.io/badge/WebGL-Three.js%20Particles-black?style=for-the-badge&logo=three.js)](https://threejs.org/)
[![GitHub Actions](https://img.shields.io/badge/Deploy-GitHub%20Pages-22211F?style=for-the-badge&logo=githubactions&logoColor=white)](.github/workflows/deploy.yml)

---

> [!IMPORTANT]
> **Static-First & Grounded Craft**: Built as an editorial, warm-paper workbench (`#F7F4EC`) with zero SaaS templates, zero decorative background grids, and zero fake telemetry. All simulation panels, flight metrics, and desk terminal snapshots are explicitly labeled illustrative while linking directly to verified repositories and owner builds.

---

## 🌟 What is this Portfolio?

**S. Gnan Charan | Portfolio** is an interactive creative-developer website built around tactile desk props, synchronized Canvas 2D lighting, lazy-loaded WebGL shaders, and scroll-choreographed SVG short-film storytelling — compiled cleanly into a static Next.js export (`output: "export"`) hosted at **[https://charan.coded.in.net/](https://charan.coded.in.net/)**.

```
 ┌──────────────────────┐      ┌─────────────────────────┐      ┌─────────────────────────┐
 │  public/data/*.json  │ ───► │   scripts/sync-github   │ ───► │  Next.js 16 Static SSG  │
 │  (Profile & Builds)  │      │  (Filtered REST Cache)  │      │   (trailingSlash: true) │
 └──────────────────────┘      └─────────────────────────┘      └─────────────────────────┘
                                                                             │
                                                                             ▼
 ┌──────────────────────┐      ┌─────────────────────────┐      ┌─────────────────────────┐
 │   GitHub Pages CDN   │ ◄─── │  Security & Link Audit  │ ◄─── │  GSAP + Three.js + DOM  │
 │  charan.coded.in.net │      │  (deploy.yml CI Check)  │      │  (9 Interactive Scenes) │
 └──────────────────────┘      └─────────────────────────┘      └─────────────────────────┘
```

<p align="center">
  <a href="https://charan.coded.in.net/">
    <img src="public/og-image.png" alt="S. Gnan Charan — Personal Portfolio Preview Banner" width="88%" />
  </a>
</p>

---

## ✨ Key Interactive Chapters

### 🖥️ 1. Spatial Workbench Desk & Interactive Terminals (`DeskHero`)
- Explorable **`2600 × 1800`** warm-paper desk with collision-avoidance placement around oversized cobalt/ink `S. Gnan Charan.` typography.
- **Draggable objects & inertia canvas panning** on desktop with clean native vertical touch scrolling on mobile.
- **Three floating charcoal terminal windows** with staggered command typing, syntax tokens, blinking cursors, tap-to-focus z-layering, and direct jump links into `#work`:
  - **`./arya`** — Illustrative wake-word + local Qwen voice output.
  - **`ssh root@openwrt`** — Illustrative MediaTek `MT7981B` OpenWrt console output.
  - **`docker service ls`** — Illustrative Debian 13 homelab Swarm & Jellyfin snapshot.
- **Dedicated mobile console deck** rendered at crisp readable scale on viewports `< 700px`.

### ✨ 2. Tactile Click Particle Bursts & Contextual Cursor (`ClickParticles`, `CustomCursor`)
- Every intentional click or tap emits **8–13 SVG particles** (ink-outlined circles, squares, and 4-point sparkles in cobalt, butter yellow, vermilion, mint, and cream) with outward velocity and gravity fading over `480–680ms`.
- Automatically suppressed during drags, page scrolls, navigation curtain locks, and `prefers-reduced-motion`.
- Contextual pill cursor (`MOVE`, `DRAG`, `PAN`, `OPEN`) active only on hover-capable fine-pointer devices.

### 📓 3. Illuminated Field Notes Spread (`AboutSpread`)
- Two-page open notebook featuring interactive **`Lights on / Lights off`** illumination.
- Dynamically measures responsive wrapped text bounds across fonts/viewports to route a **cobalt SVG ink path** and **red tracer dot** cleanly beside reading lines.
- Feathered **Canvas 2D lighting mask** reveals active and previously visited sections without obscuring dark-ink legibility.

### 🎞️ 4. Horizontal Project Filmstrip & Router Switcher (`WorkExhibition`)
- Scroll-snapping horizontal showcase covering **15 curated builds** with category filter pills (`All`, `Local AI & Backend`, `Systems & Hardware`, `Web & Games`).
- Interactive **Airtel AirFiber `AAP4221ZY`** router artwork toggling visually between Stock ISP firmware and **OpenWrt + LuCI** access-point mode.
- Mobile viewports lock each card inside `--avail-h` (`WorkExhibition` + `.pcard-body`) with proportional illustrations so every tile and footer fits on a single screen above the dock.
- Expandable **Public GitHub Catalog Drawer** powered by `scripts/sync-github.mjs` with offline cache resilience and permanent exclusion rules.

### 🧬 5. Four-Stage WebGL Particle Simulation (`HowIBuild`)
- Lazily loads Three.js on intersection or nav jump and morphs deterministic seeded `Points` formations through:
  1. **Local AI & ARYA** — Neural network cortex with traveling vermilion signal pulses.
  2. **ESP32 & Hardware** — Detailed `ESP-WROOM-32` DevKit outline, RF shield, GPIO pins, and meander Wi-Fi antenna.
  3. **Systems & Docker** — Docker whale contour loaded with 7 containers and service topology links.
  4. **Interactive Web** — Responsive browser window layout with navigation chrome and panel blocks.
- Pauses WebGL frames automatically when offscreen (`IntersectionObserver`) or hidden (`visibilitychange`), includes bounded cursor ripple, and falls back gracefully to SVG when WebGL is disabled.

### 📊 6. By the Numbers, Outside Work & Mechanical Stack
- **By the Numbers (`ByTheNumbers`)**: Donut breakdown calculated straight from `projects.json`, ARYA subsystem progress, hardware lab switcher (`ESP32 Marauder`, `OpenWrt`, `Debian 13`, `Docker Swarm`), and dated milestone explorer.
- **Outside Work (`OutsideWork`)**: Interactive stacked card deck highlighting side tinkering habits and game art contributions.
- **Mechanical Switchboard (`ToolsKeyboard`)**: 16 tactile keys supporting clicks, taps, physical keyboard keystrokes, auto-walkthrough playback, and optional Web Audio switch click synthesis.

### 🚂 7. Illustrated Multi-Act Journey Film (`JourneyTrail`, `JourneyVehicles`)
- Scroll-scrubbed chronological travel story built with deterministic fixed-precision SVG illustrations:
  - **Visakhapatnam Coast → Indian Railways Train (`Classes 1–10 · Bihar`)** with interactive railway ticket & scrolling amber dot-matrix **LED Passenger Information Board** (`RailwayLedBoard`).
  - **Flight Back (`Bihar → Visakhapatnam`)** with boarding pass interaction, takeoff pitch, retractable gear, layered clouds, blinking aviation strobes, and an illustrative route/altitude panel.
  - **Car to Sri Chaitanya (`Kurmannapalem · Classes 11–12`) → NIAT / NSRIT College Bus**: Unified GSAP timeline stopping at **7 project milestone stops**, illuminating brake/turn lights, folding doors open, walking passengers off the curb into the masked doorway, holding the parked open-door campus arrival, and cleanly crossfading `.j-ms-card` into `"Destination reached — the journey continues."` (fully reversible on upward scroll).

### 📱 8. Liquid Glass Navigation & Dynamic Viewport System (`TopBarAndDock`, `NavTransition`)
- Translucent **Liquid Glass floating bottom dock** with elastic active-lens glide and automatic contrast adaptation over dark sections (`AboutSpread`).
- Full-screen 5-band paper-and-ink curtain transition that locks user scroll momentarily, synchronizes ScrollTrigger state, and releases safely even during rapid clicks.
- Shared **`ResizeObserver`** & **`visualViewport`** measurement loop writing exact CSS metrics (`--topbar-h`, `--dock-clear`, `--svh`, `--avail-h`) without double-counting `env(safe-area-inset-*)` or triggering iOS Safari toolbar resize jumps.

---

## 🛠️ Featured Original Projects

| Project | Stack / Platform | Scope & Notes | Link |
| :--- | :--- | :--- | :--- |
| **ARYA** | Local Qwen · Wake Word · Home Assistant | Offline-first local voice assistant routing PC & smart-home intents *(active development)*. | [Profile README](https://github.com/sgnancharan/sgnancharan/blob/main/README.md) |
| **SUBMITSAFE** | Next.js 16.5 · React 19 · TypeScript · Supabase · Gemini | AI-assisted document verification & application readiness scorer (40/30/30 checks) with interactive preview. | [`SubmitSafe`](https://github.com/sgnancharan/SubmitSafe) |
| **MediGuide AI** | Next.js 16 · MedGemma 4B IT · TypeScript | Air-gapped multilingual medicine identification prototype across 6 Indian & English scripts *(non-clinical)*. | [`Ai-Agent-For-Drug-Indentification`](https://github.com/sgnancharan/Ai-Agent-For-Drug-Indentification) |
| **Airtel AirFiber — OpenWrt Conversion** | MediaTek MT7981B · ESP32 UART · OpenWrt · LuCI | Investigated serial boot logs & bootloader to flash OpenWrt onto owner's AAP4221ZY router. | [`airtel-airfiber-openwrt`](https://github.com/sgnancharan/airtel-airfiber-openwrt) |
| **ESP32 Marauder** | ESP-WROOM-32 · 2.4 GHz Bench | Owner-built hardware bench for authorized wireless security testing *(upstream firmware credited)*. | Owner lab build |
| **AI Reality Hackers** | Backend API · Event Coordination | Event platform featuring an AI-assisted evaluation backend pipeline *(in development)*. | Owner build |
| **Debian Homelab & Docker Swarm** | Debian 13 · Docker Swarm · Jellyfin | Bare-metal Linux host recovery (MBR), media self-hosting, and multi-service Swarm networking. | [Profile README](https://github.com/sgnancharan/sgnancharan/blob/main/README.md) |
| **Paid by Pixels** | React 19 · TypeScript · Vite · GSAP · Three.js | Brutalist agency showcase with 6 interactive studio demos, A4 downloadable resume PDFs, and pre-filled quote requests. | [`paid-by-pixels`](https://github.com/sgnancharan/paid-by-pixels) |
| **Web & Game Builds** | Next.js · Three.js · Canvas 2.5D | *Ganesh: The Quest*, *Little Listen Lab*, *MovieStream*, *ISRO 3D Launch Engine*, *Onyx Studio Lab*, *ORV Character Generator*. | [GitHub Profile](https://github.com/sgnancharan) |

---

## 🏗️ Architecture & Project Structure

```text
sgnancharan.github.io/
├── .github/workflows/
│   ├── deploy.yml                     # Lint, typecheck, build, secret/exclusion hygiene & Pages deploy
│   ├── ci.yml                         # Continuous verification on main & pull requests
│   └── sync-github.yml                # Weekly automated public repository catalog refresh
├── public/
│   ├── assets/profile.webp            # Owner-supplied portrait image
│   ├── data/
│   │   ├── profile.json               # Personal links, bio, location & section visibility flags
│   │   ├── projects.json              # Curated 15-project exhibition dataset
│   │   └── github-repositories.json   # Filtered public GitHub REST cache
│   ├── .nojekyll                      # Ensures _next/ static bundles deploy cleanly on Pages
│   ├── 404.html                       # Editorial static fallback page
│   ├── og-image.png                   # 1200×630 Open Graph preview image
│   ├── robots.txt & sitemap.xml       # Canonical sitemap & indexing metadata
│   └── site.webmanifest & icons       # Brand mark SVG, Apple Touch & PWA icons
├── scripts/
│   └── sync-github.mjs                # Public GitHub API fetcher with graceful offline cache fallback
├── src/
│   ├── app/
│   │   ├── globals.css                # Warm-paper design tokens, desktop & mobile compositions
│   │   ├── layout.tsx                 # 6 Google Font families, viewport-fit & JSON-LD schema
│   │   ├── not-found.tsx              # Static 404 route
│   │   └── page.tsx                   # Server entry assembling JSON datasets & 9 scenes
│   ├── components/
│   │   ├── AboutSpread.tsx            # Canvas 2D spotlight & dynamic SVG ink thread notebook
│   │   ├── BootScreen.tsx             # SGC.OS startup window with progress bar & skip controls
│   │   ├── ByTheNumbers.tsx           # Curated counts chart, hardware showcase & milestone line
│   │   ├── ClickParticles.tsx         # Shared rAF click/tap SVG confetti emitter
│   │   ├── ContactPoster.tsx          # Copyable email postcard & Web Animations paper plane
│   │   ├── CustomCursor.tsx           # Hardware-pointer contextual label cursor
│   │   ├── DeskHero.tsx               # 2600×1800 draggable spatial desk & terminal windows
│   │   ├── HowIBuild.tsx              # Lazy Three.js 4-stage particle morph shader
│   │   ├── JourneyScenery.tsx         # Hand-crafted parallax SVG clouds, coastlines & cityscapes
│   │   ├── JourneyTrail.tsx           # ScrollTrigger multi-act film & synchronized bus stops
│   │   ├── JourneyVehicles.tsx        # Precision-rounded train, airliner, car, auto & shuttle SVGs
│   │   ├── NavTransition.tsx          # Scroll-locking section wipe transition controller
│   │   ├── OutsideWork.tsx            # Tactile shuffled deck stack
│   │   ├── RailwayLedBoard.tsx        # Animated amber dot-matrix station/route LED simulator
│   │   ├── ToolsKeyboard.tsx          # 16-key interactive mechanical keyboard + audio clack synth
│   │   ├── TopBarAndDock.tsx          # Ticker bar, Liquid Glass dock & ResizeObserver metrics
│   │   └── WorkExhibition.tsx         # 15-card exhibition filmstrip, OpenWrt art & GitHub drawer
│   └── lib/
│       └── portfolio-data.ts          # Project categorization, sorting & blocklist guards
├── next.config.ts                     # output: "export", trailingSlash: true, images.unoptimized
└── package.json                       # Next.js 16, React 19, GSAP 3, Three.js, TypeScript 5
```

---

## 🎨 Visual Identity System

| Element | Token / Family | Purpose |
| :--- | :--- | :--- |
| **Warm Paper Canvas** | `#F7F4EC` | Desk background & editorial base |
| **Ink Black** | `#22211F` | Outlines, tactile offset shadows & primary typography |
| **Cobalt Accent** | `#2949DB` | Headline emphasis, interactive states & ink path |
| **Vermilion** | `#EC573B` | Annotations, pins & transit accents |
| **Butter Yellow** | `#F4D36C` | Sticky notes, ticket stubs & terminal accents |
| **Typography** | `Archivo Black` · `Instrument Serif` · `Instrument Sans` · `Caveat` · `IBM Plex Mono` · `Silkscreen` | Expressive display headlines paired with serif italics, handwritten notes & console monospace |

---

## 🚀 Quick Start & Deployment

### Prerequisites
- **Node.js `22+`** and **npm**

### Local Development

```bash
# 1. Clone the repository
git clone https://github.com/sgnancharan/sgnancharan.github.io.git
cd sgnancharan.github.io

# 2. Install clean dependencies
npm ci

# 3. Start local development server
npm run dev
```

Open [`http://localhost:3000`](http://localhost:3000). To inspect across devices on your local network:

```bash
npm run dev -- --hostname 0.0.0.0 --port 3000
```

### Validate & Build Static Production Export

```bash
npm run lint
npx tsc --noEmit
npm run build
```

> `npm run build` automatically executes `prebuild` (`node scripts/sync-github.mjs public`), updating `public/data/github-repositories.json` from GitHub's public REST API (or falling back safely to the cached snapshot) before emitting the static site into `out/`.

### Automated GitHub Pages Pipeline

Every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):
1. Installs dependencies (`npm ci`) on `ubuntu-latest` with Node `22`.
2. Enforces `npm run lint` and `npx tsc --noEmit`.
3. Refreshes `public/data/github-repositories.json` via `npm run sync:github` and compiles the static export via `npm run build`.
4. Verifies `out/index.html`, `out/.nojekyll`, excluded repository filters, and zero secret patterns in `out/`.
5. Deploys only the verified `./out` artifact to **[https://charan.coded.in.net/](https://charan.coded.in.net/)**.

---

## 🛡️ Privacy, Scope & Attribution

> [!CAUTION]
> **Educational Hardware Context & Honest Scope**
>
> - **ESP32 Marauder** & **Airtel AirFiber OpenWrt** entries document owner hardware learning and authorized wireless lab experiments only. Upstream firmware authors (ESP32 Marauder, OpenWrt, LuCI) are credited explicitly without claiming authorship.
> - **No private IPs, credentials, API tokens, or private source code** are committed or served in client bundles.
> - **Reduced motion & transparency** preferences (`prefers-reduced-motion`, `prefers-reduced-transparency`) are honored across shaders, curtains, cursors, and dock glass surfaces.

---

## 👨‍💻 Author & Links

- **Author:** S. Gnan Charan (NIAT / NSRIT — Visakhapatnam, India)
- **Live Portfolio:** [https://charan.coded.in.net/](https://charan.coded.in.net/)
- **GitHub:** [https://github.com/sgnancharan](https://github.com/sgnancharan)
- **LinkedIn:** [https://www.linkedin.com/in/s-gnan-charan-994a1b349/](https://www.linkedin.com/in/s-gnan-charan-994a1b349/)
- **Email:** [sgnancharan730@gmail.com](mailto:sgnancharan730@gmail.com)

⭐ *If you enjoy the workbench or any of the builds inside it, consider giving this repository a star on GitHub!*
