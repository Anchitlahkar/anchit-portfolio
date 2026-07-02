# Anchit Lahkar — Portfolio

A cinematic, immersive portfolio built with Next.js 15, Motion, and Tailwind CSS v4.

## Stack

- **Next.js 15** — App Router, Turbopack
- **TypeScript** — Strict mode
- **Tailwind CSS v4** — Custom design tokens
- **Motion (motion/react)** — Scroll-driven animations, cursor, stagger reveals
- **Google Fonts** — Space Grotesk · Inter · JetBrains Mono

## Build & Pipeline

For full details about the build pipeline, compilation details, and troubleshooting notes (such as fixing React 19 dynamic component type issues), see [portfolio-working.md](file:///C:/dev/anchit-portfolio/portfolio-working.md).

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with fonts + metadata
│   ├── page.tsx            # Home page (assembles all sections)
│   └── globals.css         # Design tokens, base styles, Tailwind v4
├── components/
│   ├── layout/
│   │   └── Nav.tsx         # Fixed nav with scroll-aware opacity
│   ├── sections/
│   │   ├── EntrySection.tsx      # Cinematic hero
│   │   ├── AboutSection.tsx      # Photo + bio + skills
│   │   ├── DomainsSection.tsx    # 4 research domains
│   │   ├── ProjectsSection.tsx   # All projects (live + upcoming)
│   │   ├── ResearchSection.tsx   # Research + achievements
│   │   ├── EducationSection.tsx  # Education history
│   │   └── TransmissionSection.tsx  # Contact
│   └── ui/
│       ├── Cursor.tsx        # Custom cursor with Motion
│       ├── ParticleField.tsx # Canvas particle field
│       ├── Reveal.tsx        # Scroll reveal + stagger components
│       └── SectionLabel.tsx  # Eyebrow label component
├── hooks/
│   └── useScrollReveal.ts  # Scroll reveal hook (Motion)
├── lib/
│   ├── data.ts             # ALL site content — edit here
│   └── utils.ts            # cn() utility
└── types/                  # Shared TypeScript types
```

## Adding Your Photo

1. Add your photo to `public/images/anchit.jpg`
2. The About section will automatically use it (recommended: 3:4 portrait, min 800×1067px)

## Customising Content

All text, projects, skills, and links live in **`src/lib/data.ts`**. Edit that file — nothing else needs to change.

### Project Status

Projects in `data.ts` use a `status` field:
- `"live"` — shipped, shown in the main grid
- `"upcoming"` — in progress, shown in a separate "Coming Soon" section with a pulsing indicator
- `"research"` — research prototype

## Deploy to Vercel

```bash
npm i -g vercel
vercel
```

Or connect your GitHub repo to Vercel for automatic deploys on every push.

## Design System

Colors, fonts, and spacing are defined as CSS custom properties in `globals.css` under `@theme`. Override anything there.

Key tokens:
```css
--color-void: #050709
--color-lavender: #c4b5fd
--color-bio: #34d399
--color-signal: #60a5fa
--color-amber: #f59e0b
--font-display: 'Space Grotesk'
--font-mono: 'JetBrains Mono'
```
