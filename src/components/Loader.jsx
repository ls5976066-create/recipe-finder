export function Spinner({ size = 40 }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16" role="status" aria-label="Loading">
      <div
        style={{ width: size, height: size }}
        className="rounded-full border-[3px] border-saffron-500/25 border-t-saffron-500 animate-spin"
      />
      <span className="text-sm font-medium text-char-900/60 dark:text-cream-100/60">Simmering things up…</span>
    </div>
  );
}

export function CardSkeleton() {
  return (
    <div className="rounded-3xl overflow-hidden bg-white/60 dark:bg-char-800/60 shadow-plate">
      <div className="skeleton aspect-[4/3] w-full" />
      <div className="p-4 space-y-2">
        <div className="skeleton h-4 w-3/4 rounded-full" />
        <div className="skeleton h-3 w-1/2 rounded-full" />
        <div className="flex gap-2 pt-2">
          <div className="skeleton h-6 w-16 rounded-full" />
          <div className="skeleton h-6 w-16 rounded-full" />
        </div>
      </div>
    </div>
  );
}

export function GridSkeleton({ count = 8 }) {
  return (
    <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
      {Array.from({ length: count }).map((_, i) => (
        <CardSkeleton key={i} />
      ))}
    </div>
  );
}
