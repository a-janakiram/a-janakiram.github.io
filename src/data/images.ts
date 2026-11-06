// Placeholder pictures. Replace the files in /public/images/placeholders (keep the names, or change the paths below)
// with real photos or illustrations; nothing else needs to change. Wide 16:10 images around 2400 px work best.
const scene = (name: string) => `/images/placeholders/scene-${name}.svg`;

export const sceneImages = {
  work: { src: scene('desk'), alt: 'Placeholder image of a desk with a monitor and a lamp' },
  results: { src: scene('waves'), alt: 'Placeholder image of flowing waves' },
  toolkit: { src: scene('blocks'), alt: 'Placeholder image of stacked building blocks' },
  ai: { src: scene('network'), alt: 'Placeholder image of connected nodes' },
  experience: { src: scene('city'), alt: 'Placeholder image of a city skyline at dusk' },
  statement: { src: scene('dawn'), alt: 'Placeholder image of layered hills at dawn' },
};

export const projectImages: Record<string, string> = {
  'async-pdf': scene('network'),
  calculation: scene('waves'),
  replacement: scene('desk'),
  assets: scene('blocks'),
  banking: scene('city'),
  payments: scene('dawn'),
};

export const experienceImages: Record<string, string> = {
  'EBM-Papst India Pvt. Ltd.': scene('desk'),
  'Intellect Design Arena Ltd.': scene('city'),
  'Surfboard Payments Pvt. Ltd.': scene('network'),
  'Amazon Development Center': scene('dawn'),
};
