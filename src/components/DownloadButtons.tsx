import { useState } from "react";
import type { Release } from "../lib/types";
import { getDownloadLatestUrl } from "../lib/api";

type Platform = "windows" | "mac" | "linux";

const platforms: Array<{ key: Platform; label: string }> = [
  { key: "windows", label: "Windows" },
  { key: "mac", label: "macOS" },
  { key: "linux", label: "Linux" },
];

function detectOS(): Platform | null {
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes("win") || ua.includes("windows")) return "windows";
  if (ua.includes("mac") || ua.includes("darwin")) return "mac";
  if (ua.includes("linux")) return "linux";
  return null;
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

function CopyButton(props: { hash: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(props.hash);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback: ignore
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="ml-2 text-xs text-zinc-400 hover:text-zinc-300 transition-colors focus-visible:ring-2 focus-visible:ring-zinc-500 focus-visible:outline-none rounded"
      title="复制 SHA-256 哈希"
    >
      {copied ? "已复制 ✓" : "复制 Hash"}
    </button>
  );
}

export function DownloadButtons(props: { latest: Release }) {
  const { latest } = props;
  const [currentOS] = useState(detectOS);

  return (
    <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
      <div className="mb-3 text-sm font-medium text-zinc-200">下载</div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {platforms.map((p) => {
          const dl = latest.downloads?.[p.key];
          const available = Boolean(dl?.url);
          const href = getDownloadLatestUrl(p.key);
          const isCurrent = currentOS === p.key;

          return (
            <div key={p.key} className="relative">
              {isCurrent && available && (
                <div className="absolute -top-2 left-2 rounded bg-emerald-600 px-1.5 py-0.5 text-xs font-medium text-white">
                  当前系统
                </div>
              )}
              <a
                key={p.key}
                href={available ? href : undefined}
                className={
                  "flex flex-col items-center gap-1 rounded-xl border px-4 py-3 text-sm font-medium transition focus-visible:ring-2 focus-visible:ring-zinc-500 focus-visible:outline-none " +
                  (available
                    ? "border-zinc-700 bg-zinc-950 text-zinc-100 hover:bg-zinc-900"
                    : "cursor-not-allowed border-zinc-800 bg-zinc-950/30 text-zinc-500")
                }
                aria-disabled={!available}
                tabIndex={available ? undefined : -1}
                onClick={(e) => {
                  if (!available) e.preventDefault();
                }}
              >
                <span>{p.label}</span>
                {dl?.size ? (
                  <span className="text-xs text-zinc-400">{formatSize(dl.size)}</span>
                ) : !available ? (
                  <span className="text-xs text-zinc-400">暂无</span>
                ) : null}
              </a>
            </div>
          );
        })}
      </div>

      {/* SHA-256 hash row */}
      {latest.downloadStats?.total ? (
        <div className="mt-3 flex items-center text-xs text-zinc-400">
          <span>SHA-256:</span>
          <code className="ml-2 font-mono text-zinc-400">{latest.hash.slice(0, 16)}...</code>
          <CopyButton hash={latest.hash} />
        </div>
      ) : null}

      <div className="mt-2 text-xs text-zinc-400">点击将跳转到公开下载接口并触发下载</div>
    </section>
  );
}
