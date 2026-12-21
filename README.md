# S. Gnan Charan | Portfolio

Personal editorial portfolio of S. Gnan Charan, AI & ML student at NIAT / NSRIT in Visakhapatnam. Built around an interactive spatial desk canvas, scroll-driven storytelling scenes, tactile hardware demonstrations, and static export deployment.

- **Live Website**: [https://sgnancharan.github.io/](https://sgnancharan.github.io/)
- **GitHub**: [https://github.com/sgnancharan](https://github.com/sgnancharan)

## Technology Stack

- **Framework**: Next.js 16 (App Router, `output: "export"` static generation), React 19, TypeScript
- **Motion & 3D**: GSAP + ScrollTrigger, Three.js (`Points` shader formations), Canvas 2D spotlight masking
- **Styling & Typography**: Custom CSS architecture (`#F7F4EC`, `#22211F`, `#2949DB`, `#EC573B`, `#F4D36C`), `next/font/google` (`Archivo Black`, `Instrument Sans`, `Instrument Serif`, `Caveat`, `IBM Plex Mono`, `Silkscreen`)

## Highlighted Original Projects

- **ARYA**: Local voice assistant combining wake-word detection, a local Qwen model, and in-progress Home Assistant actions.
- **MediGuide AI**: Hackathon prototype for medicine identification and multilingual explanations using local MedGemma ([repo](https://github.com/sgnancharan/Ai-Agent-For-Drug-Indentification)).
- **ESP32 Marauder Hardware Build**: Owner-built ESP-WROOM-32 setup for authorized Wi-Fi security testing (upstream firmware attribution preserved).
- **Airtel AirFiber — OpenWrt Conversion**: Replaced ISP stock firmware on an Airtel AirFiber AAP4221ZY (`MediaTek MT7981B`) router with OpenWrt and LuCI using an ESP32 UART serial bridge ([repo](https://github.com/sgnancharan/airtel-airfiber-openwrt)).
- **AI Reality Hackers**: Event platform with an AI-assisted evaluation backend and event coordination work.
- **Debian, Docker Swarm & Jellyfin Homelab**: Linux administration, self-hosted services, and boot-recovery experiments.
- **Web & Game Builds**: `Ganesh: The Quest` (`ganesh-the-quest`), `Little Listen Lab` (`little-listen-lab`), `MovieStream` (`moviestream`), `Onyx Studio Lab`, and `ORV Character Generator`.

## Local Development

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
npm run lint
npx tsc --noEmit
npm run build
```

`npm run build` runs `prebuild` (`node scripts/sync-github.mjs public`) to refresh `public/data/github-repositories.json` from the public GitHub REST API (or gracefully retain cached public entries if unavailable) and generates the static export inside `out/`.

## GitHub Pages Deployment

Deployment is automated via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

- Triggers on pushes to `main` or manual `workflow_dispatch`.
- Runs `npm ci`, `npm run lint`, `npx tsc --noEmit`, `npm run sync:github`, and `npm run build` (`trailingSlash: true`, `images.unoptimized: true`, root `basePath`).
- Verifies `out/index.html`, `out/.nojekyll`, and secret/exclusion checks before uploading only `./out` to GitHub Pages via `actions/deploy-pages@v4`.
