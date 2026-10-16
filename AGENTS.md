<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep portfolio content in typed data modules (`src/data/`, including `profile.ts` for the photo) and contact/resume destinations in a public JSON configuration so updates do not require layout changes.
- Lazy-load the R3F developer-workspace scene (`HeroScene`) behind `HeroVisual`, which gates it on viewport, pointer, reduced-motion and WebGL support and keeps a static SVG fallback; lower content loads behind intersection observation to keep initial rendering lightweight.
- Use global semantic CSS tokens (light in `:root`, dark in `.dark`) for all presentation and read the same tokens (`--scene-*`) into the 3D palette to maintain a coherent visual system.
- Use `<Parallax>` (transform-only, disabled on small screens and for reduced motion) for scroll depth; do not add scroll-jacking or smooth-scroll libraries.
