// Personal details shown on the page.
//
// The About section uses a *cut-out* portrait: a PNG or WebP with a transparent background, so the person
// blends into the page instead of sitting inside a frame. The bottom of the image is faded out automatically,
// which lets clothing melt into the background in both light and dark themes.
//
// To use your own photo:
// 1. Remove the photo's background (for example with remove.bg, Photoshop, Canva, or Figma) and export a
//    transparent PNG/WebP. Portrait, 4:5 ratio, about 800 × 1000 px, ideally under 150 KB.
// 2. Put it in /public/images and change `src` below (and `width`/`height` if they differ).
// 3. Update `alt`. `objectPosition` controls which part stays visible when the image is cropped.
export const profile = {
  name: 'Janakiram',
  about: {
    src: '/images/profile-cutout-placeholder.svg',
    alt: 'Portrait of Janakiram, a software engineer based in Chennai',
    width: 800,
    height: 1000,
    objectPosition: '50% 0%',
  },
};
