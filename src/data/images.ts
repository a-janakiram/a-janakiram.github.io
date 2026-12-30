// Placeholder pictures. Replace the files in /public/images/placeholders (keep the names, or change the paths below)
// with real photos or illustrations; nothing else needs to change. Wide 16:10 images around 2400 px work best.
const scene = (name: string) => `${import.meta.env.BASE_URL}images/placeholders/scene-${name}`;

export const sceneImages = {
  // work: { src: scene('desk'), alt: 'Placeholder image of a desk with a monitor and a lamp' },
  work: {
    src: scene("selected-work.jpg"),
    alt: "Placeholder image of a desk with a monitor and a lamp",
  },
  // results: { src: scene('waves.svg'), alt: 'Placeholder image of flowing waves' },
  results: { src: scene("results.jpg"), alt: "Placeholder image of flowing waves" },
  // toolkit: { src: scene('blocks.svg'), alt: 'Placeholder image of stacked building blocks' },
  toolkit: { src: scene("toolkit.jpg"), alt: "Placeholder image of stacked building blocks" },
  // ai: { src: scene('network.svg'), alt: 'Placeholder image of connected nodes' },
  ai: { src: scene("ai-assisted.jpg"), alt: "Placeholder image of connected nodes" },
  // experience: { src: scene('city.svg'), alt: 'Placeholder image of a city skyline at dusk' },
  experience: { src: scene("experience.jpg"), alt: "Placeholder image of a city skyline at dusk" },
  statement: { src: scene("dawn.svg"), alt: "Placeholder image of layered hills at dawn" },
};

// One illustration per project, shown inside the opened case study (not on the cards). Files live in /public/images,
// named project-<id>.svg. Replace a file (keep the name, or change the path here) to use your own picture.
const project = (id: string) => `${import.meta.env.BASE_URL}images/project-${id}.svg`;

export const projectImages: Record<string, { src: string; alt: string }> = {
  "async-pdf": { src: project("async-pdf"), alt: "Illustration: export jobs queue up, run in the cloud and produce a finished PDF" },
  calculation: { src: project("calculation"), alt: "Illustration: one large batch is split into smaller batches that run side by side and return in order" },
  replacement: { src: project("replacement"), alt: "Illustration: an old product is matched to the right replacement from a set of candidates" },
  assets: { src: project("assets"), alt: "Illustration: company assets are tagged and tracked in one online register" },
  banking: { src: project("banking"), alt: "Illustration: a change request moves from requirement to live in a secure banking application" },
  payments: { src: project("payments"), alt: "Illustration: payment and identity checks are automated, with less manual work and leaner data" },
  plotza: { src: project("plotza"), alt: "Illustration: a map of plots with one selected, its contact details, and an admin panel for plots and users" },
};

export const experienceImages: Record<string, string> = {
  "EBM-Papst India Pvt. Ltd.": scene("ebm-papst.jpg"),
  "Intellect Design Arena Ltd.": scene("intellect.jpg"),
  "Surfboard Payments Pvt. Ltd.": scene("surfboard.jpg"),
  "Amazon Development Center": scene("amazon.jpg"),
};
