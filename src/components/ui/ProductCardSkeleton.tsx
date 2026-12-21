export function ProductCardSkeleton() {
  return (
    <div aria-hidden="true" className="flex h-full flex-col rounded-xl border border-line bg-[#fbf7ee] p-3.5 sm:p-4">
      <div className="skeleton-shimmer aspect-[4/3.6] w-full rounded-lg" />
      <div className="mt-4 space-y-2.5">
        <div className="skeleton-shimmer h-3 w-24 rounded-sm" />
        <div className="skeleton-shimmer h-5 w-11/12 rounded-sm" />
        <div className="skeleton-shimmer h-5 w-2/3 rounded-sm" />
      </div>
      <div className="mt-4 flex gap-1.5">
        <div className="skeleton-shimmer h-8 w-14 rounded-sm" />
        <div className="skeleton-shimmer h-8 w-14 rounded-sm" />
        <div className="skeleton-shimmer h-8 w-14 rounded-sm" />
      </div>
      <div className="mt-5 flex items-end justify-between border-t border-line/70 pt-4">
        <div className="space-y-1.5">
          <div className="skeleton-shimmer h-3 w-14 rounded-sm" />
          <div className="skeleton-shimmer h-6 w-20 rounded-sm" />
        </div>
        <div className="skeleton-shimmer h-10 w-28 rounded-sm" />
      </div>
    </div>
  );
}
