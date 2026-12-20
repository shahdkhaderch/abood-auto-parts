// Cloudflare Workers build (OpenNext). Not used by Vercel. See wrangler.jsonc.
// - incrementalCache: R2 stores pages and the cached sheet fetch, so a page is rendered at most
//   once per 300 s and most visits are served from the cache without running page code.
// - queue: memory queue = background revalidation through the WORKER_SELF_REFERENCE binding
//   (no Durable Objects needed). Without a queue, cached pages would never refresh.
// - No tag cache: the site never calls revalidateTag/revalidatePath (time-based refresh only).
import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";
import memoryQueue from "@opennextjs/cloudflare/overrides/queue/memory-queue";

export default defineCloudflareConfig({
  incrementalCache: r2IncrementalCache,
  queue: memoryQueue,
});
