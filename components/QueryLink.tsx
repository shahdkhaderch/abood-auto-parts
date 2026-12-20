"use client";

/**
 * A link that changes only the URL's query in the browser (history.pushState / replaceState):
 * no request to the server. Next.js keeps useSearchParams in sync, so the list re-filters at
 * once. Used for filter chips, clear links and "عرض المزيد" on the static homepage and /products.
 * Ctrl/⌘-click, middle-click etc. still open the real URL in a new tab.
 */
export default function QueryLink({
  href,
  replace = false,
  className,
  children,
  ...rest
}: { href: string; replace?: boolean; className?: string; children: React.ReactNode } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "onClick">) {
  function onClick(e: React.MouseEvent<HTMLAnchorElement>) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (replace) window.history.replaceState(null, "", href);
    else window.history.pushState(null, "", href);
  }
  return (
    <a href={href} onClick={onClick} className={className} {...rest}>
      {children}
    </a>
  );
}
