export function SkeletonCard() {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        {/* 左侧内容骨架 */}
        <div className="flex-1 space-y-3">
          {/* 版本号骨架 */}
          <div className="h-8 w-32 motion-safe:animate-pulse rounded-lg bg-zinc-800" />

          {/* 日期和类型骨架 */}
          <div className="flex gap-3">
            <div className="h-5 w-24 motion-safe:animate-pulse rounded bg-zinc-800" />
            <div className="h-5 w-20 motion-safe:animate-pulse rounded bg-zinc-800" />
          </div>

          {/* 变更列表骨架 */}
          <div className="space-y-2 pt-2">
            <div className="h-4 w-full motion-safe:animate-pulse rounded bg-zinc-800" />
            <div className="h-4 w-5/6 motion-safe:animate-pulse rounded bg-zinc-800" />
            <div className="h-4 w-4/6 motion-safe:animate-pulse rounded bg-zinc-800" />
          </div>
        </div>

        {/* 右侧下载统计骨架 */}
        <div className="flex gap-4 md:flex-col md:items-end">
          <div className="h-6 w-24 motion-safe:animate-pulse rounded bg-zinc-800" />
          <div className="h-5 w-32 motion-safe:animate-pulse rounded bg-zinc-800" />
        </div>
      </div>
    </div>
  );
}
