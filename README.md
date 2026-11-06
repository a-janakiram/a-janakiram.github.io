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

1. **Hero**: oversized name, an intro paragraph beside the portrait, and floating icons that scatter as the hero scrolls out.
2. **About**: the same portrait, which glides from the hero into this section as you scroll.
3. **Selected work**: six project cards that open a case study (challenge, what I did, what changed, how it works):
   - Resumable PDF Exports, Bulk Product Calculations, Finding the Right Replacement Product and Company Asset Tracking (EBM-Papst)
   - Enterprise Banking Features (Intellect Design Arena)
   - Payment Operations Dashboard (Surfboard Payments)
4. **Results**, **How I work**, **Toolkit**, **AI-assisted development**, **Experience**, a closing statement, and **Contact**. Lower sections load once they are near the viewport.

## Where to edit things

| What | Where |
| --- | --- |
| Projects, results | `src/data/projects.ts` |
| Experience | `src/data/experience.ts` |
| Education and languages | `src/data/education.ts` |
| Skill groups, working principles | `src/data/skills.ts` |
| AI-assisted development section | `src/data/ai.ts` |
| Email, LinkedIn, GitHub, resume links | `public/portfolio-config.json` (leave a value `null` to show a "coming soon" message) |
| Profile photo | `src/data/profile.ts` |
| Colours, fonts, layout | `src/styles.css` |
| Page title, description, favicon | `src/routes/__root.tsx`, `src/routes/index.tsx`, `public/favicon.svg` |

### Profile photo

The portrait appears in the hero and slides down into the About section, so it sits on a warm gradient card (`--portrait-a` / `--portrait-b` in `src/styles.css`). A **cut-out** (PNG or WebP with a transparent background) works best because the person then stands on the card; a normal photo also works, because it is fitted to the card.

1. Remove the background from your photo (remove.bg, Photoshop, Canva, Figma…) and export a transparent PNG/WebP, portrait 4:5, about 800 × 1000 px, ideally under 150 KB.
2. Put it in `public/images/`.
3. In `src/data/profile.ts`, change `src`, `alt`, `width` and `height` (and `objectPosition` if the crop needs adjusting).

`public/images/profile-cutout-placeholder.svg` is only a placeholder.

## Design system

- **Palette** (`src/styles.css`, tokens in `:root` for light and `.dark` for dark): both themes share one lime accent (`#C6F35F`). Dark uses lime actions (with aqua `#8FE3D6`) on a deep teal background (`#072B32`). Light uses near-black ink (`#161912`) for text and buttons on warm paper (`#F7F5EF`), with lime as a highlighter for marks, dots and the star, since lime cannot carry text on a light background.
- **Themes**: first visit follows the system setting; the toggle in the header saves the choice in `localStorage` (`theme`). An inline script in `src/routes/__root.tsx` applies it before first paint, so there is no flash.
- **Fonts**: Excon (display: name, headings, large numbers; free for commercial use, self-hosted from `public/fonts/`), Viga (card titles, tagline, logo) and Josefin Sans (body text), both from Google Fonts.
- The 3D workspace scene reads the `--scene-*` tokens, so it follows the active theme.

## Motion

- `HeroPortrait.tsx` is the one portrait image. It is `position: fixed` and follows two empty slots, `[data-portrait-slot="hero"]` (hero) and `[data-portrait-slot="about"]` (About), blending their position and size as you scroll until it lands in About. Only transform, width and height are written; with reduced motion it simply swaps slots. The hero is otherwise static layout, with no pinned or sliding sections.
- `Loader.tsx` is the opening animation (name slides up, a line fills, then the screen slides away; `INTRO_MS` is mirrored in `.loader` in `styles.css`). It is skipped for reduced motion, and the hero entrance starts after it.
- `SlideText.tsx` is the slide-up text reveal used for the hero name, the tagline and section headings (CSS only; headings start when they scroll into view).
- `<Parallax>` (`src/components/portfolio/Motion.tsx`) gives sections and cards small depth shifts; it is disabled below 900 px.
- Everything respects `prefers-reduced-motion`, and no smooth-scroll library is used.
- The 3D workspace (`HeroScene.tsx`) in the AI section is lazy-loaded and only on wide screens with a mouse and WebGL; everywhere else the static illustration in `WorkspaceVisual.tsx` is shown.

## Notes for contributors

See `AGENTS.md` for the conventions used in this project.
