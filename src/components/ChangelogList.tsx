import { useMemo, useState } from "react";
import type { Release } from "../lib/types";

function formatTitle(r: Release): string {
  return `v${r.version} · ${r.date} · ${r.type}`;
}

export function ChangelogList(props: { releases: Release[] }) {
  const { releases } = props;
  const [open, setOpen] = useState<Record<string, boolean>>({});

  const items = useMemo(() => releases ?? [], [releases]);

  return (
    <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
      <div className="mb-3 text-sm font-medium text-zinc-200">更新日志</div>
      <div className="space-y-3">
        {items.map((r) => {
          const isOpen = Boolean(open[r.id]);

          return (
            <div key={r.id} className="rounded-xl border border-zinc-800 bg-zinc-950/30">
              <button
                type="button"
                className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left focus-visible:ring-2 focus-visible:ring-zinc-500 focus-visible:outline-none"
                onClick={() => setOpen((s) => ({ ...s, [r.id]: !s[r.id] }))}
                aria-expanded={isOpen}
                aria-controls={`changelog-${r.id}`}
              >
                <div>
                  <span id={`changelog-title-${r.id}`} className="text-sm font-medium text-zinc-100">{formatTitle(r)}</span>
                  <div className="mt-1 text-xs text-zinc-400">点击{isOpen ? "收起" : "展开"}</div>
                </div>
                <div className="text-xs text-zinc-400" aria-hidden="true">{isOpen ? "-" : "+"}</div>
              </button>

              {isOpen ? (
                <div
                  id={`changelog-${r.id}`}
                  role="region"
                  aria-labelledby={`changelog-title-${r.id}`}
                  className="border-t border-zinc-800 px-4 py-3"
                >
                  {r.changes?.length ? (
                    <ul className="space-y-2">
                      {r.changes.map((c, idx) => (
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
              ) : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}
