import { card, panel } from "@/components/ui";

/**
 * Placeholder product card with the same box model as components/ProductCard.tsx:
 * padding, square photo area, the fixed-height three-line details block and the buttons row.
 * Keep the two in sync so the grid doesn't jump when the real cards arrive.
 */
function SkeletonCard() {
  return (
    <div className={`flex h-full flex-col p-1.5 sm:p-3 ${card}`} aria-hidden="true">
      <div className="skeleton skeleton-photo aspect-square w-full rounded-photo" />
      <div className="flex min-h-[4.75rem] items-start gap-2 px-1 pt-3 sm:min-h-[5.25rem] sm:px-1.5">
        <div className="min-w-0 flex-1 space-y-2 pt-1">
          <div className="skeleton h-4 w-2/3 rounded-full sm:h-5" />
          <div className="skeleton h-3.5 w-5/6 rounded-full sm:h-4" />
          <div className="skeleton h-3 w-1/2 rounded-full" />
        </div>
        <div className="skeleton mt-0.5 h-7 w-7 shrink-0 rounded-full" />
      </div>
      <div className="mt-auto flex items-center gap-1.5 pt-3 sm:gap-2 sm:pt-4">
        <div className="skeleton h-10 min-w-0 flex-1 rounded-full sm:h-11" />
        <div className="skeleton h-10 w-9 shrink-0 rounded-ui max-[374px]:w-8 sm:h-11 sm:w-11" />
      </div>
    </div>
  );
}

/** Same grid as the product lists (2 / 3 / 4 columns). */
export function ProductGridSkeleton({ count = 12 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-6">
      {Array.from({ length: count }, (_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}

function ChipRow({ widths }: { widths: string[] }) {
  return (
    <div className="flex gap-2 overflow-hidden">
      {widths.map((w, i) => (
        <div key={i} className={`skeleton h-10 shrink-0 rounded-full ${w}`} />
      ))}
    </div>
  );
}

/** Filter panel placeholder: two model rows + one category row, like the real panel. */
export function FilterPanelSkeleton({ children }: { children?: React.ReactNode }) {
  const models = ["w-[5.5rem]", "w-[5.5rem]", "w-[5.5rem]", "w-[5.5rem]", "w-[5.5rem]", "w-[5.5rem]", "w-[5.5rem]", "w-[5.5rem]"];
  return (
    <div className={`${panel} mb-8 flex flex-col gap-4 p-4 sm:p-5`} aria-hidden="true">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-4">
        <div className="skeleton h-5 w-16 shrink-0 rounded-full sm:mt-2 sm:w-20" />
        {/* pb-1: the real chip rows scroll sideways and keep 4px for that. */}
        <div className="flex min-w-0 flex-1 flex-col gap-2 pb-1">
          <ChipRow widths={models} />
          <ChipRow widths={models} />
        </div>
      </div>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-4">
        <div className="skeleton h-5 w-16 shrink-0 rounded-full sm:mt-2 sm:w-20" />
        <div className="min-w-0 pb-1">
          <ChipRow widths={["w-14", "w-28", "w-32", "w-20", "w-28", "w-32", "w-28"]} />
        </div>
      </div>
      {children}
    </div>
  );
}
