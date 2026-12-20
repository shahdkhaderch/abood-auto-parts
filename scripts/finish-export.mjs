// Runs after `next build` (postbuild). The static export is in out/.
// 1. Moves out/redirects.txt (from app/redirects.txt/route.ts) to out/_redirects, which
//    Cloudflare static assets read (and never serve).
// 2. Windows only: Next.js writes the router's prefetch files with backslash paths, so
//    "__next.products.$d$slug.__PAGE__.txt" ends up as folders (__next.products/$d$slug/__PAGE__.txt)
//    and the browser's prefetches get 404. Flatten them to the dotted names Linux builds produce.
import { existsSync, readdirSync, renameSync, rmSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const out = join(process.cwd(), "out");

const src = join(out, "redirects.txt");
if (existsSync(src)) {
  renameSync(src, join(out, "_redirects"));
  console.log("[export] out/_redirects written");
} else {
  console.warn("[export] out/redirects.txt not found; no _redirects");
}

let flattened = 0;
function files(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? files(p) : [p];
  });
}
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (!statSync(p).isDirectory()) continue;
    if (name.startsWith("__next.")) {
      for (const f of files(p)) {
        renameSync(f, join(dir, `${name}.${relative(p, f).split(sep).join(".")}`));
        flattened++;
      }
      rmSync(p, { recursive: true });
    } else if (name !== "_next") {
      walk(p);
    }
  }
}
if (existsSync(out)) walk(out);
if (flattened) console.log(`[export] ${flattened} prefetch file(s) renamed (Windows path fix)`);
