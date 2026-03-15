import type { Release } from "../lib/types";

export function LatestReleaseCard(props: { latest: Release }) {
  const { latest } = props;

  return (
    <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
      <div className="flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between">
        <div>
          <div className="text-sm text-zinc-400">最新版本</div>
          <div className="mt-1 text-xl font-semibold text-zinc-100">v{latest.version}</div>
        </div>
        <div className="text-sm text-zinc-400">
          <span className="mr-2">{latest.type}</span>
          <span className="text-zinc-500">·</span>
          <span className="ml-2">{latest.date}</span>
        </div>
      </div>

      <div className="mt-4">
        <div className="mb-2 text-sm font-medium text-zinc-200">变更</div>
        {latest.changes?.length ? (
          <ul className="space-y-2">
            {latest.changes.map((c, idx) => (
              <li key={idx} className="text-sm text-zinc-300">
                <span className={`mr-2 ${c.color ?? "text-zinc-400"}`}>●</span>
                <span>{c.text}</span>
              </li>
            ))}
          </ul>
        ) : (
          <div className="text-sm text-zinc-500">暂无变更说明</div>
        )}
      </div>
    </section>
  );
}
