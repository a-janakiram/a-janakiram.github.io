// Personal details shown on the page.
//
// The portrait appears in the hero and slides down into the About section, sitting on a gradient card. A *cut-out*
// (a PNG or WebP with a transparent background) works best, so the person stands on the card.
//
// To use your own photo:
// 1. Remove the photo's background (for example with remove.bg, Photoshop, Canva, or Figma) and export a
//    transparent PNG/WebP. Portrait, 4:5 ratio, about 800 × 1000 px, ideally under 150 KB.
// 2. Put it in /public/images and change `src` below (and `width`/`height` if they differ).
// 3. Update `alt`. `objectPosition` controls which part stays visible when the image is cropped.
export const profile = {
  name: 'Janakiram',
  about: {
    // One picture per theme (the matching one is shown by CSS). `src` is the default.
    src: `${import.meta.env.BASE_URL}images/my_pic_dark_theme.png`,
    light: `${import.meta.env.BASE_URL}images/my_pic_light_theme.png`,
    dark: `${import.meta.env.BASE_URL}images/my_pic_dark_theme.png`,
    alt: 'Portrait of Janakiram, a software engineer based in Chennai',
    width: 864,
    height: 1152,
    objectPosition: '50% 0%',
  },
};
