// Lifestyle images in /public used by the homepage sections (not product photos).
// Pure data: no Next.js imports. Replace a file under the same name to change an image.

import type { Category } from "./catalog";

/** Category card images, matched to our categories by meaning. */
export const CATEGORY_PHOTOS: Record<Category, string> = {
  lights: "/categories/headlights.webp", // أضوية (complete lights)
  emblems: "/categories/turn-signals.webp", // إشارات (indicators / small lights)
  "light-parts": "/categories/headlight-parts.webp", // قطع الأضوية (light repair parts)
  parts: "/categories/body-parts.webp", // قطع بودي وغيار
  exterior: "/categories/exterior-accessories.webp", // كماليات خارجية
  interior: "/categories/interior-accessories.webp", // كماليات داخلية
};

/** Model card images, keyed by model slug (modelToSlug of the الموديل value: "M/ML Class" → "m-ml-class").
 * All are shown object-cover / centred in the 4:3 card (clk.webp and vito.webp are portrait and get cropped the same way). */
export const MODEL_PHOTOS: Record<string, string> = {
  "a-class": "/models/a-class.webp",
  "c-class": "/models/c-class.webp",
  "e-class": "/models/e-class.webp",
  "g-class": "/models/g-class.webp",
  "m-ml-class": "/models/m-class.webp",
  "s-class": "/models/s-class.webp",
  cla: "/models/cla.webp",
  clk: "/models/clk.webp",
  cls: "/models/cls.webp",
  gla: "/models/gla.webp",
  glc: "/models/glc.webp",
  gle: "/models/gle.webp",
  glk: "/models/glk.webp",
  vito: "/models/vito.webp",
};

/** Other homepage images. */
export const SECTION_PHOTOS = {
  why: "/models/s-class.webp", // "لماذا تختارنا؟" side image
  banner: "/categories/body-parts.webp", // bottom banner
} as const;
