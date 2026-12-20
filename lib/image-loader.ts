// next/image loader (next.config.ts → images.loaderFile). Next's own image optimizer is not used.
// - Cloudinary product photos: Cloudinary resizes them (c_limit = never upscale, q_auto, f_auto
//   = WebP/AVIF when the browser supports it), so a card gets a small image, not the original.
// - Files under /public (hero, models, categories, logo) are served as they are.
// Keep the prefix in sync with cloudinaryBaseUrl in lib/site.ts (not imported: this file is
// bundled into the browser too).

const CLOUDINARY_UPLOAD = "https://res.cloudinary.com/uw678pyp/image/upload/";

type LoaderProps = { src: string; width: number; quality?: number };

export default function imageLoader({ src, width, quality }: LoaderProps): string {
  if (src.startsWith(CLOUDINARY_UPLOAD)) {
    return `${CLOUDINARY_UPLOAD}c_limit,w_${width},q_${quality ?? "auto"},f_auto/${src.slice(CLOUDINARY_UPLOAD.length)}`;
  }
  return src;
}
