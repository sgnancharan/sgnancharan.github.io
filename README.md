<div align="center">

<a href="https://sgnancharan.github.io/">
  <img src="public/og-image.png" alt="Gnan Charan — Personal Editorial Portfolio Banner" width="100%" />
</a>

<br />
<br />

# `SGC.OS // V3` — S. Gnan Charan

**Handcrafted editorial portfolio of S. Gnan Charan — AI & ML student at NIAT / NSRIT, Visakhapatnam.**  
Built as an interactive warm-paper workbench, scroll-driven field notebook, WebGL particle morph stage, mechanical keyboard, and animated multi-act travel story.

<p>
  <a href="https://sgnancharan.github.io/"><strong>Open Live Desk ↗</strong></a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#the-nine-chapters"><strong>The 9 Chapters</strong></a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#featured-engineering-builds"><strong>Projects</strong></a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#architecture--repo-layout"><strong>Architecture</strong></a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#local-development--static-build"><strong>Run Locally</strong></a>
</p>

</div>

---

## Inside the Workbench

```bash
# Illustrative desk terminal snapshots rendered directly on the homepage canvas

$ ./arya
✓ Wake-word engine ready
✓ Local Qwen connected
> Listening for "Hey Arya..."

$ ssh root@openwrt
BusyBox / OpenWrt
> MT7981B detected
> Network interfaces ready
✓ Router online

$ docker service ls
> Jellyfin       Running
> Docker Swarm   Active
✓ Infrastructure online
```

---

<h2 id="the-nine-chapters">The Nine Chapters</h2>

Every section uses a distinct physical metaphor and motion language instead of generic cards or repetitive grids:

| # | Section | Component | What Happens Under the Hood |
| :-: | :--- | :--- | :--- |
| **00** | **Startup Curtain** | [`BootScreen.tsx`](src/components/BootScreen.tsx) | Compact `SGC.OS` boot window tracking font readiness and asset progress with an immediate skip button & `Esc` support. |
| **01** | **Spatial Desk** | [`DeskHero.tsx`](src/components/DeskHero.tsx) | Explorable `2600 × 1800` warm-paper desk with collision-aware layout, draggable notes & polaroid PFP, sliced cobalt/ink headline typography, live IST status widget, and three interactive terminal windows (with dedicated stacked mobile consoles). |
| **02** | **Field Notes** | [`AboutSpread.tsx`](src/components/AboutSpread.tsx) | Open two-page notebook featuring a Canvas 2D feathered reading spotlight synchronized to a measured SVG cobalt ink thread and red tracer dot, plus a `Lights on / off` switch. |
| **03** | **Work Exhibition** | [`WorkExhibition.tsx`](src/components/WorkExhibition.tsx) | Horizontal filmstrip showcase spanning **13 curated builds**, live category filters, interactive OpenWrt stock-to-LuCI router switcher, single-screen mobile snap cards, and an inspectable GitHub REST catalog drawer. |
| **04** | **What I Build** | [`HowIBuild.tsx`](src/components/HowIBuild.tsx) | Lazy-loaded Three.js `Points` shader morphing smoothly between **Neural AI & ARYA**, **ESP-WROOM-32 DevKit**, **Docker Whale & Swarm Containers**, and **Interactive Web UI** (with bounded hover ripple and SVG fallback). |
| **05** | **By the Numbers** | [`ByTheNumbers.tsx`](src/components/ByTheNumbers.tsx) | Editorial infographic showing curated project area counts computed straight from `projects.json`, ARYA module status, hardware lab summaries, and dated repository milestones. |
| **06** | **Outside Work** | [`OutsideWork.tsx`](src/components/OutsideWork.tsx) | Tactile shuffled card stack covering tinkering habits, late-night Linux fixes, and game craft. |
| **07** | **Mechanical Stack** | [`ToolsKeyboard.tsx`](src/components/ToolsKeyboard.tsx) | 16-key interactive mechanical switchboard supporting click, touch, physical keyboard keystrokes, auto-walkthrough, and optional synthesized Web Audio key clacks (muted by default). |
| **08** | **The Journey** | [`JourneyTrail.tsx`](src/components/JourneyTrail.tsx) | Scroll-scrubbed multi-act short film following Visakhapatnam → Train to Bihar → Flight home → Kurmannapalem Car → NIAT / NSRIT Bus across **7 illustrated project bus stops** with dot-matrix LED boards, folding doors, curbside passenger boarding, and open-door arrival. |
| **09** | **Say Hi.** | [`ContactPoster.tsx`](src/components/ContactPoster.tsx) | Cobalt editorial postcard poster with click-to-copy email toast, paper-plane Web Animation launch, GitHub, and LinkedIn. |

**Plus global chrome & feedback:**
- [`ClickParticles.tsx`](src/components/ClickParticles.tsx) — Emits 8–13 ink-outlined circles, squares, and 4-point sparkles on intentional clicks/taps (automatically suppressed on drags, scrolls, and `prefers-reduced-motion`).
- [`TopBarAndDock.tsx`](src/components/TopBarAndDock.tsx) & [`NavTransition.tsx`](src/components/NavTransition.tsx) — Sticky status ticker, Liquid Glass bottom navigation dock with elastic lens tracking, shared `ResizeObserver` viewport metrics (`--topbar-h`, `--dock-clear`, `--avail-h`), and scroll-locked multi-band curtain transitions.
- [`CustomCursor.tsx`](src/components/CustomCursor.tsx) — Contextual pill cursor (`MOVE`, `DRAG`, `PAN`, `OPEN`) active only on fine pointers.

---

<h2 id="featured-engineering-builds">Featured Engineering Builds</h2>

| Project | Domain | Summary & Scope | Source |
| :--- | :--- | :--- | :--- |
| **ARYA** | Local AI · Voice | Local voice assistant pairing wake-word detection with local Qwen inference; Home Assistant & OS intent routing in active development. | [Profile README](https://github.com/sgnancharan/sgnancharan/blob/main/README.md) |
| **MediGuide AI** | Local AI · Hackathon | Medicine identification & multilingual explanations powered by local MedGemma *(prototype, non-clinical, no dosage guidance)*. | [`Ai-Agent-For-Drug-Indentification`](https://github.com/sgnancharan/Ai-Agent-For-Drug-Indentification) |
| **Airtel AirFiber — OpenWrt Conversion** | Embedded Linux · Networking | Replaced ISP stock firmware on an owner **AAP4221ZY** (`MediaTek MT7981B`) router with **OpenWrt + LuCI** via an **ESP32 3.3V UART serial bridge**. | [`airtel-airfiber-openwrt`](https://github.com/sgnancharan/airtel-airfiber-openwrt) |
| **ESP32 Marauder** | Hardware · Security | Owner-built **ESP-WROOM-32** setup running upstream firmware strictly for authorized wireless lab testing *(upstream firmware authors credited)*. | Owner hardware build |
| **AI Reality Hackers** | Backend · Systems | Event platform & AI-assisted evaluation backend (`In development`). | Owner project |
| **Debian Homelab & Docker Swarm** | Linux · Infrastructure | Bare-metal Debian administration, MBR boot recovery, Jellyfin media hosting, and multi-service Swarm networking experiments. | [Profile README](https://github.com/sgnancharan/sgnancharan/blob/main/README.md) |
| **Web & Game Builds** | Frontend · 2.5D / 3D | *Ganesh: The Quest* ([repo](https://github.com/sgnancharan/ganesh-the-quest) · [live](https://ganesh-the-quest-game.vercel.app/)), *Little Listen Lab* ([repo](https://github.com/sgnancharan/little-listen-lab)), *MovieStream* ([repo](https://github.com/sgnancharan/moviestream)), *ISRO 3D Launch Engine*, *Onyx Studio Lab*, and *ORV Character Generator*. | Public catalog synced |

---

<h2 id="architecture--repo-layout">Architecture & Repo Layout</h2>

```mermaid
flowchart LR
  Data["public/data/*.json\n(projects, profile, synced repos)"] --> Page["Next.js 16 App Router\nStatic Export (output: 'export')"]
  Sync["scripts/sync-github.mjs\n(GitHub REST API + offline cache)"] --> Data
  Page --> Interactive["Client Experiences\nDeskHero · AboutSpread · WorkExhibition\nHowIBuild (Three.js) · JourneyTrail (GSAP)"]
  TopBar["TopBarAndDock\nResizeObserver Viewport Metrics"] --> Interactive
  Interactive --> Out["out/ Static Bundle\n(.nojekyll + trailingSlash + 404.html)"]
  Out --> GHPages["GitHub Actions -> GitHub Pages\nhttps://sgnancharan.github.io/"]
```

```text
├── .github/workflows/
│   ├── deploy.yml                  # Build static export, hygiene scan & deploy ./out to GitHub Pages
│   ├── ci.yml                      # PR/push ESLint, TypeScript & build verification
│   └── sync-github.yml             # Weekly scheduled GitHub REST catalog refresh
├── public/
│   ├── assets/profile.webp         # Supplied owner portrait artwork
│   ├── data/
│   │   ├── profile.json            # Ground-truth bio, social links & visibility flags
│   │   ├── projects.json           # Curated 13 project definitions
│   │   └── github-repositories.json# Public REST showcase cache (forks/excluded filtered)
│   ├── .nojekyll                   # Preserves _next/ static assets on GitHub Pages
│   ├── og-image.png                # Social share preview card (1200×630)
│   ├── 404.html                    # Root static fallback page
│   ├── robots.txt & sitemap.xml    # Search & canonical indexing for sgnancharan.github.io
│   └── site.webmanifest & icons    # Brand mark, SVG favicon, Apple Touch & PWA icons
├── scripts/
│   └── sync-github.mjs             # Safe GitHub public REST sync with graceful cache fallback
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Fonts, viewport-fit, canonical metadata & JSON-LD schema
│   │   ├── page.tsx                # Static server assembly loading verified JSON datasets
│   │   ├── not-found.tsx           # App Router editorial 404 page
│   │   └── globals.css             # Warm-paper tokens, section layouts & mobile rules
│   ├── components/                 # Modular interactive scenes & Liquid Glass UI chrome
│   └── lib/portfolio-data.ts       # Project taxonomy, blocklist enforcement & date sorting
├── next.config.ts                  # output: "export", trailingSlash: true, images.unoptimized
└── package.json                    # Next.js 16, React 19, GSAP, Three.js, TypeScript 5
```

---

## Palette & Typography

| Token | Value | Role | Typography |
| :--- | :--- | :--- | :--- |
| Warm Paper | `#F7F4EC` | Desk surface & primary canvas | **Display**: `Archivo Black` |
| Ink | `#22211F` | Outlines, drop shadows & primary type | **Body**: `Instrument Sans` |
| Cobalt | `#2949DB` | Focal accents, ink path & links | **Editorial Italic**: `Instrument Serif` |
| Vermilion | `#EC573B` | Annotations, pins & warning details | **Handwritten**: `Caveat` |
| Butter | `#F4D36C` | Sticky notes, badges & ticket stamps | **Mono / Pixel**: `IBM Plex Mono` & `Silkscreen` |

---

<h2 id="local-development--static-build">Local Development & Static Build</h2>

### 1. Run Locally

```bash
npm ci
npm run dev
```

Open [`http://localhost:3000`](http://localhost:3000). To test across devices on the same LAN:

```bash
npm run dev -- --hostname 0.0.0.0 --port 3000
```

### 2. Validate & Build Static Export

```bash
npm run lint
npx tsc --noEmit
npm run build
```

Running `npm run build` automatically executes `prebuild` (`node scripts/sync-github.mjs public`), updating `public/data/github-repositories.json` from the public GitHub REST API (or gracefully retaining cached entries when offline or rate-limited) before exporting the static site into `out/`.

### 3. Deployment Pipeline

Pushes to `main` trigger [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):
1. Installs clean dependencies with `npm ci` on Node 22.
2. Runs `npm run lint`, `npx tsc --noEmit`, `npm run sync:github`, and `npm run build`.
3. Verifies `out/index.html`, `out/.nojekyll`, excluded project boundaries, and secret hygiene.
4. Uploads `./out` via `actions/upload-pages-artifact` and publishes to GitHub Pages via `actions/deploy-pages`.

---

## Accessibility & Credits

- **Accessibility**: Keyboard navigation across dock, project filmstrip arrows, mechanical keys, and boot skip (`Esc`); honors `@media (prefers-reduced-motion: reduce)` and `@media (prefers-reduced-transparency: reduce)`; uses dynamic `ResizeObserver` viewport metrics (`svh` + `env(safe-area-inset-*)`) to avoid iOS Safari toolbar jumps or bottom-dock collisions.
- **Performance**: WebGL particle stages (`three`) load lazily only client-side and pause automatically offscreen (`IntersectionObserver`) and on hidden tabs (`visibilitychange`).
- **Attributions**: All hardware builds credit upstream firmware authors explicitly (e.g., ESP32 Marauder and OpenWrt / LuCI) without claiming authorship of upstream tools. Built with MIT-licensed open-source dependencies.

---

<div align="center">

**[sgnancharan.github.io](https://sgnancharan.github.io/)** &nbsp;·&nbsp; **[GitHub](https://github.com/sgnancharan)** &nbsp;·&nbsp; **[LinkedIn](https://www.linkedin.com/in/s-gnan-charan-994a1b349/)** &nbsp;·&nbsp; **[sgnancharan730@gmail.com](mailto:sgnancharan730@gmail.com)**

</div>
