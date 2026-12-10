# Loid (Ankush Das) — Developer & CTO Portfolio

Official developer portfolio of **Ankush Das (Loid / Løid)**, Co-Founder & Chief Technology Officer at **Sednium Technologies**, based in Burdwan, West Bengal, India.

- **Live:** [https://loid.sednium.com/](https://loid.sednium.com/)
- **GitHub:** [github.com/AnkushDas4](https://github.com/AnkushDas4)
- **Organization:** [sednium.com](https://sednium.com)

---

## Overview

Single-page developer portfolio built with **React 19, TypeScript, Vite, and Tailwind CSS**.

- **Interactive Sections** — Hero with ASCII wordmark and role ticker, Live Node Status (IST clock and edge RTT), Experience Timeline, Shipped Software cards, interactive Skills & Stack proficiency chips, About Me, and Contact form.
- **Architecture & Dependency Inspection** — Per-project architecture modals, interactive live site previews, and a full-stack dependency graph explorer.
- **Motion & Audio FX** — Framer Motion + Anime.js micro-interactions, optional Web Audio synthesizer sound effects, dark/light theme toggle, and a desktop custom cursor.
- **SEO & Discovery Layer** — Canonical tags, Open Graph & Twitter Cards, Schema.org JSON-LD (`Person`, `WebSite`, `ProfilePage`, `FAQPage`, `ItemList`), `<noscript>` fallback, `robots.txt`, `sitemap.xml`, `ai.txt`, `llms.txt`, and `llms-full.txt`.

---

## Shipped Software

| Project | Summary | Link |
| --- | --- | --- |
| **OnyxChat** | Offline-first encrypted P2P & mobile messenger with zero phone-number signups. | [onyxchat.sednium.com](https://onyxchat.sednium.com) |
| **Blade Launcher** | Open-source Minecraft: Java Edition launcher for Android with portrait controls and Java 8–26 runtimes. | [blade-launcher.sednium.com](https://blade-launcher.sednium.com/) |
| **S.H.I.E.L.D. Protocol** | Six-layer privacy architecture with post-quantum ML-KEM-768 encryption and per-message key rotation. | [onyxchat.sednium.com](https://onyxchat.sednium.com) |
| **Kryptonide** | Native Android code editor powered by Kotlin, Jetpack Compose, Sora Editor, built-in shell, and local AI. | [kryptonide.sednium.com](https://kryptonide.sednium.com) |
| **Sednium CoWork** | Live mobile coordination dashboard and file-lock relay connecting AI coding assistants. | [cowork.sednium.com](https://cowork.sednium.com) |
| **Sednicon** | Instant SVG icon and brand logo service delivering 200,000+ icons by URL. | [sednicon.sednium.com](https://sednicon.sednium.com) |

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 6, Tailwind CSS, Framer Motion, Anime.js, Lucide React
- **Audio & Fonts:** Web Audio API (`src/utils/audio.ts`), Plus Jakarta Sans, JetBrains Mono, JetBrains Box Drawing
- **SEO & AI Discovery:** JSON-LD, Open Graph, Twitter Cards, `robots.txt`, `sitemap.xml`, `ai.txt`, `llms.txt`, `llms-full.txt`

---

## Project Structure

```text
.
├── public/
│   ├── fonts/                        # Self-hosted JetBrains Box Drawing font
│   ├── robots.txt                    # Search & AI crawler directives
│   ├── sitemap.xml                   # Canonical XML sitemap
│   ├── ai.txt                        # AI agent policy manifest
│   ├── llms.txt                      # Summary map for language models
│   ├── llms-full.txt                 # Extended context document for LLMs
│   ├── og-image.png                  # 1200x630 Open Graph preview image
│   └── sednium-logo.png              # Organization emblem
├── src/
│   ├── components/                   # Sections, navbar, footer, modals, cards, audio/theme controls
│   ├── data/
│   │   ├── portfolioData.ts          # Portfolio bio, experience, projects, skills, and about copy
│   │   └── dependencyGraphData.ts    # Nodes and edges for the tech dependency graph modal
│   ├── utils/
│   │   ├── audio.ts                  # Web Audio API micro-interaction synthesizer
│   │   ├── projectLinks.ts           # Safe external link & URL validation helpers
│   │   ├── skillProficiency.ts       # Skill proficiency levels & details
│   │   └── portfolioInteractions.test.ts
│   ├── App.tsx                       # Main application layout & theme persistence
│   ├── main.tsx                      # React entry point
│   └── index.css                     # Tailwind directives & custom utilities
├── index.html                        # Head metadata, JSON-LD graphs, and noscript fallback
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## Getting Started

### Prerequisites

- Node.js 20+
- npm 10+

### Local Development

```bash
git clone https://github.com/AnkushDas4/Loid.git
cd Loid
npm install
npm run dev
```

Runs Vite on `http://localhost:3000`.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start development server on port `3000` |
| `npm run build` | Build production bundle to `dist/` |
| `npm run lint` | Run TypeScript type checks (`tsc --noEmit`) |
| `npm run preview` | Preview the production build locally |

---

## Contact

- **Email:** loid@sednium.com
- **Telegram:** [@ankushdas4](https://t.me/ankushdas4)
- **GitHub:** [github.com/AnkushDas4](https://github.com/AnkushDas4)
- **Sednium Technologies:** [sednium.com](https://sednium.com) · [github.com/Sednium-Technologies](https://github.com/Sednium-Technologies)

---

## License

All rights reserved. © 2026 Ankush Das (Loid). Distributed for portfolio and informational purposes only.
