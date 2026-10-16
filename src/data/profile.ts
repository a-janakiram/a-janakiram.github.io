// Personal details shown on the page. To use your own photo:
// 1. Add the image to /public/images (portrait, 4:5 ratio, about 800 × 1000 px, WebP/JPG, ideally under 150 KB).
// 2. Change `photo.src` below to its path, e.g. '/images/janakiram.webp', and update `width`/`height`.
// 3. Update `photo.alt` to describe the photo. `objectPosition` controls which part stays visible when cropping.
export const profile = {
  name: 'Janakiram',
  photo: {
    src: '/images/profile-placeholder.svg',
    alt: 'Portrait of Janakiram, a software engineer based in Chennai',
    width: 800,
    height: 1000,
    objectPosition: '50% 20%',
  },
};
