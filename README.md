# Janakiram — Portfolio

Personal portfolio of Janakiram, a full-stack software engineer based in Chennai, India.

Built with TanStack Start (React 19, TypeScript), Tailwind CSS 4, Framer Motion, and React Three Fiber.

## Getting started

Requires Node.js 20+.

```sh
npm install
npm run dev        # development server
npm run build      # production build
npm run preview    # preview the production build
npm test           # unit tests (Vitest)
npm run lint
```

## Page structure

1. **Hero**: oversized name, a rotating 3D glass cube, floating icons, and a short introduction. The hero stays pinned while the next section slides over it like a new page.
2. **About**: cut-out portrait with icons around it that scatter as you scroll past.
3. **Selected work**: six project cards that open a case study (challenge, what I did, what changed, how it works).
4. **Results**, **How I work**, **Toolkit**, **AI-assisted development**, **Experience**, a closing statement, and **Contact**.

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

### Profile photo

The About section uses a **cut-out** portrait: a PNG or WebP with a transparent background, so it blends into the page with no frame. The bottom is faded out automatically, so clothing melts into the background in both themes.

1. Remove the background from your photo (remove.bg, Photoshop, Canva, Figma…) and export a transparent PNG/WebP, portrait 4:5, about 800 × 1000 px, ideally under 150 KB.
2. Put it in `public/images/`.
3. In `src/data/profile.ts`, change `src`, `alt`, `width` and `height` (and `objectPosition` if the crop needs adjusting).

`public/images/profile-cutout-placeholder.svg` is only a placeholder.

## Design system

- **Palette** (`src/styles.css`, tokens in `:root` for light and `.dark` for dark): `#0F4953` deep teal, `#F98E6E` coral, `#CBF5EF` mint, `#F9FCFB` off-white, `#FFCFD2` blush. Light uses teal as the primary colour on off-white; dark uses coral on a deep teal background.
- **Themes**: first visit follows the system setting; the toggle in the header saves the choice in `localStorage` (`theme`). An inline script in `src/routes/__root.tsx` applies it before first paint, so there is no flash.
- **Fonts**: Excon (display: name, headings, large numbers; free for commercial use, self-hosted from `public/fonts/`), Viga (card titles, tagline, logo) and Josefin Sans (body text), both from Google Fonts.
- The 3D workspace scene reads the `--scene-*` tokens, so it follows the active theme.

## Motion

- `HeroStage.tsx` moves hero layers by depth with the pointer and on scroll. On screens at least 900 × 700 the hero is `position: sticky` and `.page-sheet` (About onwards) slides over it. The cube starts exploded and its faces join into a whole cube (`--hj`) while the hero icons scatter outward (`--ho`), both over the first half screen of scrolling; the hero then stays pinned for a further stretch (`HOLD_SCREENS` in `HeroStage.tsx`, mirrored by `.hero-track` and `.page-sheet` in `styles.css`) before About begins to slide over it.
- `Loader.tsx` is the opening animation (name slides up, a line fills, then the screen slides away; `INTRO_MS` is mirrored in `.loader` in `styles.css`). It is skipped for reduced motion, and the hero entrance starts after it.
- `SlideText.tsx` is the slide-up text reveal used for the hero name, the tagline and section headings (CSS only; headings start when they scroll into view).
- `useScatter` (`Motion.tsx`) scatters the portrait icons as About scrolls out of view.
- `<Parallax>` (`src/lib/scroll-effects.ts`) gives sections and cards small depth shifts; it is disabled below 900 px.
- Everything respects `prefers-reduced-motion`, and no smooth-scroll library is used.
- The 3D workspace (`HeroScene.tsx`) in the AI section is lazy-loaded and only on wide screens with a mouse and WebGL; everywhere else the static illustration in `WorkspaceVisual.tsx` is shown.

## Notes for contributors

See `AGENTS.md` for the conventions used in this project.
