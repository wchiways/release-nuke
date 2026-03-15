import { useCallback, useEffect, useState } from "react";
import type { Release } from "./lib/types";
import { getChangelog, getLatest } from "./lib/api";
import { Header } from "./components/Header";
import { LatestReleaseCard } from "./components/LatestReleaseCard";
import { DownloadButtons } from "./components/DownloadButtons";
import { ChangelogList } from "./components/ChangelogList";
import { LoadingState } from "./components/LoadingState";
import { ErrorState } from "./components/ErrorState";

type LoadState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };

function getErrorMessage(e: unknown): string {
  if (e instanceof Error) return e.message;
  return "未知错误";
}

function App() {
  const [latest, setLatest] = useState<LoadState<Release>>({ status: "idle" });
  const [changelog, setChangelog] = useState<LoadState<Release[]>>({ status: "idle" });

  const loadAll = useCallback(async () => {
    setLatest({ status: "loading" });
    setChangelog({ status: "loading" });

    const [a, b] = await Promise.allSettled([getLatest(), getChangelog()]);

    if (a.status === "fulfilled") setLatest({ status: "success", data: a.value });
    else setLatest({ status: "error", message: getErrorMessage(a.reason) });

    if (b.status === "fulfilled") setChangelog({ status: "success", data: b.value });
    else setChangelog({ status: "error", message: getErrorMessage(b.reason) });
  }, []);

  const reloadLatest = useCallback(async () => {
    setLatest({ status: "loading" });
    try {
      const data = await getLatest();
      setLatest({ status: "success", data });
    } catch (e) {
      setLatest({ status: "error", message: getErrorMessage(e) });
    }
  }, []);

  const reloadChangelog = useCallback(async () => {
    setChangelog({ status: "loading" });
    try {
      const data = await getChangelog();
      setChangelog({ status: "success", data });
    } catch (e) {
      setChangelog({ status: "error", message: getErrorMessage(e) });
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  return (
    <div className="min-h-screen bg-zinc-950 px-4 py-10 text-zinc-100">
      <div className="mx-auto w-full max-w-4xl">
        <Header />

        <div className="grid gap-4">
          {latest.status === "loading" || latest.status === "idle" ? (
            <LoadingState label="加载最新版本…" />
          ) : latest.status === "error" ? (
            <ErrorState title="最新版本加载失败" message={latest.message} onRetry={reloadLatest} />
          ) : (
            <LatestReleaseCard latest={latest.data} />
          )}

          {latest.status === "success" ? <DownloadButtons latest={latest.data} /> : null}

          {changelog.status === "loading" || changelog.status === "idle" ? (
            <LoadingState label="加载更新日志…" />
          ) : changelog.status === "error" ? (
            <ErrorState title="更新日志加载失败" message={changelog.message} onRetry={reloadChangelog} />
          ) : (
            <ChangelogList releases={changelog.data} />
          )}

          <div className="pt-2">
            <button
              type="button"
              className="text-xs text-zinc-500 hover:text-zinc-300"
              onClick={loadAll}
            >
              刷新全部数据
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
