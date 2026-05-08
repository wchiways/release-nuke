export function SkeletonList() {
  return (
    <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
      <div className="mb-3 h-5 w-20 motion-safe:animate-pulse rounded bg-zinc-800" />
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="rounded-xl border border-zinc-800 bg-zinc-950/30 px-4 py-3">
            <div className="flex items-center justify-between gap-3">
              <div className="flex-1 space-y-2">
                <div className="h-5 w-48 motion-safe:animate-pulse rounded bg-zinc-800" />
                <div className="h-4 w-24 motion-safe:animate-pulse rounded bg-zinc-800" />
              </div>
              <div className="h-4 w-4 motion-safe:animate-pulse rounded bg-zinc-800" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
