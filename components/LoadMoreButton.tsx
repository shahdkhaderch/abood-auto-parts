"use client";

import QueryLink from "@/components/QueryLink";
import { btnPrimary } from "@/components/ui";

/**
 * "عرض المزيد": raises ?show= by one batch in the browser (no server request; the list is
 * already on the page). It replaces the history entry (so Back leaves the list instead of
 * un-loading it) and keeps the scroll position. The loaded amount stays in the URL, so opening a
 * product and coming back keeps the place. The caller places it (centred row under the grid).
 */
export default function LoadMoreButton({ href }: { href: string }) {
  return (
    <QueryLink href={href} replace className={`${btnPrimary} min-w-48`}>
      عرض المزيد
    </QueryLink>
  );
}
