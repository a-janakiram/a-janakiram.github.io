# Portfolio refinement

## User-facing changes
- Add accessible dark and light themes with system-preference detection, a saved choice, and pre-paint theme initialization.
- Keep the existing compact portfolio navigation, add the theme control on desktop and mobile, and preserve only working section links.
- Make the first screen warmer and clearer about Janakiram, the people-facing value of his work, and the existing work/contact actions.
- Replace the abstract sculpture with an optimized software-workspace visual, including a lightweight mobile/reduced-motion fallback.
- Add a clearly replaceable portrait placeholder to About, without changing the existing fact-checked portfolio projects or metrics.

## Technical details
- Extend semantic CSS variables for both palettes; initialize the root theme before styles paint and synchronize the navigation toggle with local storage and system preference.
- Rework the current R3F scene with a floating code interface and connected service elements; keep lazy loading, visibility/reduced-motion handling, and avoid adding dependencies.
- Store the portrait path in the existing public portfolio configuration; retain its aspect ratio and use a graceful fallback.
- Fix the already-reported TypeScript errors and add focused checks for theme-selection rules; verify the page and interactions in desktop and mobile preview.
