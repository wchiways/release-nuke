import type { Release } from "../lib/types";
import { getDownloadLatestUrl } from "../lib/api";

type Platform = "windows" | "mac" | "linux";

const platforms: Array<{ key: Platform; label: string }>
  = [
    { key: "windows", label: "Windows" },
    { key: "mac", label: "macOS" },
    { key: "linux", label: "Linux" },
  ];

export function DownloadButtons(props: { latest: Release }) {
  const { latest } = props;

  return (
    <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
      <div className="mb-3 text-sm font-medium text-zinc-200">下载</div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {platforms.map((p) => {
          const available = Boolean(latest.downloads?.[p.key]?.url);
          const href = getDownloadLatestUrl(p.key);

          return (
            <a
              key={p.key}
              href={available ? href : undefined}
              className={
                "flex items-center justify-center rounded-xl border px-4 py-3 text-sm font-medium transition " +
                (available
                  ? "border-zinc-700 bg-zinc-950 text-zinc-100 hover:bg-zinc-900"
                  : "cursor-not-allowed border-zinc-800 bg-zinc-950/30 text-zinc-500")
              }
              aria-disabled={!available}
              onClick={(e) => {
                if (!available) e.preventDefault();
              }}
            >
              {p.label}
              {!available ? <span className="ml-2 text-xs">暂无</span> : null}
            </a>
          );
        })}
      </div>
      <div className="mt-3 text-xs text-zinc-500">点击将跳转到公开下载接口并触发下载</div>
    </section>
  );
}
