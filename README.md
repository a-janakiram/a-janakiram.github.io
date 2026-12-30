# Janakiram — Portfolio

Personal portfolio of Janakiram, a full-stack software engineer based in Chennai, India. It presents the enterprise applications and workflows he has built at EBM-Papst, Intellect Design Arena and Surfboard Payments, with case studies, skills, and a section on how he works with AI.

## Tech stack

- [TanStack Start](https://tanstack.com/start) (React 19, TypeScript, file-based routing with TanStack Router, SSR)
- Tailwind CSS 4 with semantic CSS tokens, plus shadcn/ui (Radix) primitives in `src/components/ui/`
- Framer Motion for motion, React Three Fiber and drei for the optional 3D workspace
- Vite 8, Nitro (server build and deploy target), Vitest and Testing Library

## Getting started

Requires Node.js 20+.

```sh
npm install
npm run dev        # development server
npm run build      # production build (output in .output/)
npm run preview    # preview the production build
npm test           # unit tests (Vitest)
npm run lint
```

Nitro picks the deploy target automatically (for example Netlify when built there) and builds a Node server otherwise.

## Page structure

A single page (`src/routes/index.tsx`) with a sticky header whose links highlight the current section (About, Work, Toolkit, AI, Experience).

1. **Hero**: oversized name with the intro paragraph and actions stacked directly above it, the portrait on the left (it ripples when hovered), and floating icons that scatter as the hero scrolls out.
2. **About**: the same portrait, which glides from the hero into this section as you scroll.
3. **Selected work**: seven project cards that open a case study (an illustration, then challenge, what I did, what changed, how it works):
   - Resumable PDF Exports, Bulk Product Calculations, Finding the Right Replacement Product and Company Asset Tracking (EBM-Papst)
   - Enterprise Banking Features (Intellect Design Arena)
   - Payment Operations Dashboard (Surfboard Payments)
   - Plotza, a plot listings platform for a client (React, Express.js)
4. **Results**, **How I work**, **Toolkit**, **AI-assisted development**, **Experience**, a closing statement, and **Contact**. Lower sections load once they are near the viewport.

Between sections, full-bleed pictures ("scenes") open from a rounded card to the full page width, and the next section rises over them like a curtain. The scenes before Selected work and AI-assisted development, and the closing statement, are pinned for a moment; the others are lighter strips. All pictures are placeholders.

## Where to edit things

| What | Where |
| --- | --- |
| Projects, results | `src/data/projects.ts` |
| Project illustrations (shown in the opened case study) | `public/images/project-<id>.svg`, mapped in `src/data/images.ts` |
| Experience | `src/data/experience.ts` |
| Skill groups, working principles | `src/data/skills.ts` |
| AI-assisted development section | `src/data/ai.ts` |
| Email, LinkedIn, GitHub, resume links | `public/portfolio-config.json` (leave a value `null` to show a "coming soon" message) |
| Profile photo | `src/data/profile.ts` |
| Scene, project and experience pictures | `src/data/images.ts` (placeholders live in `public/images/placeholders/`) |
| Colours, fonts, layout | `src/styles.css` |
| Page title, description, favicon | `src/routes/__root.tsx`, `src/routes/index.tsx`, `public/favicon.svg` |

### Placeholder pictures

Every scene, project card and experience row uses a placeholder SVG from `public/images/placeholders/`. Replace a file (keep the name) or point the entry in `src/data/images.ts` at your own photo; wide 16:10 images around 2400 px work best. Pictures are decorative and decoded lazily.

### Profile photo

The portrait appears in the hero and slides down into the About section as a transparent **cut-out** (PNG or WebP). The `--portrait-blend-mask` token in `src/styles.css` fades the lower torso into the page in both themes, leaving the face and collar intact without editing the source photos. The portrait has no shadow at rest; a deeper shadow appears during its scroll-driven flight.

1. Remove the background from your photo (remove.bg, Photoshop, Canva, Figma…) and export a transparent PNG/WebP, portrait 4:5, about 800 × 1000 px, ideally under 150 KB.
2. Put it in `public/images/`.
3. In `src/data/profile.ts`, set `light` and `dark` to the theme-specific photo paths and update `src`, `alt`, `width` and `height`. The portrait fits each photo without cropping.

`public/images/profile-cutout-placeholder.svg` is only a placeholder.

## Build and deploy

- `npm run build` creates a static, prerendered site in **`dist/`** (an `index.html` plus `assets/`, `fonts/`, `images/` and the rest of `public/`). Upload the contents of `dist/` to any static host (Netlify, Cloudflare Pages, S3, GitHub Pages, shared hosting). `npm run preview` serves it locally. The site must be served from the domain root.
- `npm run build:server` builds the Nitro server bundle into `.output/` instead (a Node server, or the preset of the host it detects, such as Netlify functions). Use it only if you deploy that way.

## Design system

- **Palette** (`src/styles.css`, tokens in `:root` for light and `.dark` for dark): light uses deep ink (`#1A1626`) on light ivory-grey (`#EEEDE9`), with stone-grey accents (`#8B8982`), soft stone highlights (`#C6C3BA`) and neutral ambient light instead of coloured glows. The portrait's lower-torso fade keeps the shirt blended into the lighter surface. Dark uses purple actions (`#9147FF`) and cyan accents on pure black (`#000000`). The scene statement accent is theme-aware: pale stone in light mode and the existing peach in dark mode.
- **Themes**: the site opens in dark mode; the toggle in the header saves a visitor's choice in `localStorage` (`theme`), which then wins on later visits. An inline script in `src/routes/__root.tsx` applies it before first paint, so there is no flash.
- **Fonts**: Excon (display: name, headings, large numbers; free for commercial use, self-hosted from `public/fonts/`), Viga (card titles, tagline, logo) and Josefin Sans (body text), both from Google Fonts.
- The 3D workspace scene reads the `--scene-*` tokens, so it follows the active theme.

## Motion

- `HeroPortrait.tsx` is the one portrait image. It is `position: fixed` and follows two empty slots, `[data-portrait-slot="hero"]` (hero) and `[data-portrait-slot="about"]` (About), blending their position and size as you scroll until it lands in About. Only transform, width and height are written; with reduced motion it simply swaps slots. Hovering the portrait (fine pointers only, not with reduced motion) ripples it with an SVG turbulence/displacement filter that is applied only while the effect is visible. The hero itself is static layout.
- `Scene.tsx` renders the full-bleed pictures between sections. Scroll progress is written as CSS variables (`--p` open, `--q` travel, `--c` caption) that drive a clip-path, a parallax/zoom and the chapter caption. Pinned scenes (wide screens, no reduced motion) hold the picture while the next `.sheet` section slides over it; small screens and reduced motion get a plain picture.
- `Loader.tsx` is the opening animation (name slides up, a line fills, then the screen slides away; `INTRO_MS` is mirrored in `.loader` in `styles.css`). It is skipped for reduced motion, and the hero entrance starts after it.
- `SlideText.tsx` is the slide-up text reveal used for the hero name, the tagline and section headings (CSS only; headings start when they scroll into view).
- `<Parallax>` (`src/components/portfolio/Motion.tsx`) gives sections and cards small depth shifts; it is disabled below 900 px.
- Everything respects `prefers-reduced-motion`, and no smooth-scroll library is used.
- The 3D workspace (`HeroScene.tsx`) in the AI section is lazy-loaded and only on wide screens with a mouse and WebGL; everywhere else the static illustration in `WorkspaceVisual.tsx` is shown.

## Notes for contributors

See `AGENTS.md` for the conventions used in this project.
