import { useCallback, useEffect, useRef, useState } from "react";
import type { Release } from "./lib/types";
import { clearCache, getChangelog, getLatest } from "./lib/api";
import { SEO } from "./components/SEO";
import { Header } from "./components/Header";
import { LatestReleaseCard } from "./components/LatestReleaseCard";
import { DownloadButtons } from "./components/DownloadButtons";
import { ChangelogList } from "./components/ChangelogList";
import { ErrorState } from "./components/ErrorState";
import { SkeletonCard } from "./components/SkeletonCard";
import { SkeletonList } from "./components/SkeletonList";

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

  // 使用 ref 跟踪最新的请求 ID，防止乱序写入
  const latestRequestId = useRef(0);
  const changelogRequestId = useRef(0);
  const abortControllerRef = useRef<AbortController | null>(null);

  const loadAll = useCallback(async () => {
    // 取消之前的请求
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    // 清除缓存以强制刷新
    clearCache();

    // 创建新的 AbortController
    const controller = new AbortController();
    abortControllerRef.current = controller;

    // 生成新的请求 ID
    const currentLatestId = ++latestRequestId.current;
    const currentChangelogId = ++changelogRequestId.current;

    setLatest({ status: "loading" });
    setChangelog({ status: "loading" });

    const [a, b] = await Promise.allSettled([getLatest(), getChangelog()]);

    // 只有当请求 ID 匹配时才更新状态，防止旧请求覆盖新请求
    if (currentLatestId === latestRequestId.current && !controller.signal.aborted) {
      if (a.status === "fulfilled") setLatest({ status: "success", data: a.value });
      else setLatest({ status: "error", message: getErrorMessage(a.reason) });
    }

    if (currentChangelogId === changelogRequestId.current && !controller.signal.aborted) {
      if (b.status === "fulfilled") setChangelog({ status: "success", data: b.value });
      else setChangelog({ status: "error", message: getErrorMessage(b.reason) });
    }
  }, []);

  const reloadLatest = useCallback(async () => {
    const currentId = ++latestRequestId.current;
    setLatest({ status: "loading" });
    try {
      const data = await getLatest();
      // 只有当请求 ID 匹配时才更新状态
      if (currentId === latestRequestId.current) {
        setLatest({ status: "success", data });
      }
    } catch (e) {
      if (currentId === latestRequestId.current) {
        setLatest({ status: "error", message: getErrorMessage(e) });
      }
    }
  }, []);

  const reloadChangelog = useCallback(async () => {
    const currentId = ++changelogRequestId.current;
    setChangelog({ status: "loading" });
    try {
      const data = await getChangelog();
      // 只有当请求 ID 匹配时才更新状态
      if (currentId === changelogRequestId.current) {
        setChangelog({ status: "success", data });
      }
    } catch (e) {
      if (currentId === changelogRequestId.current) {
        setChangelog({ status: "error", message: getErrorMessage(e) });
      }
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  return (
    <div className="min-h-screen bg-zinc-950 px-4 py-10 text-zinc-100">
      <div className="mx-auto w-full max-w-4xl">
        <SEO latest={latest.status === "success" ? latest.data : undefined} />
        <Header />

        <div className="grid gap-4">
          {latest.status === "loading" || latest.status === "idle" ? (
            <SkeletonCard />
          ) : latest.status === "error" ? (
            <ErrorState title="最新版本加载失败" message={latest.message} onRetry={reloadLatest} />
          ) : (
            <LatestReleaseCard latest={latest.data} />
          )}

          {latest.status === "success" ? <DownloadButtons latest={latest.data} /> : null}

          {changelog.status === "loading" || changelog.status === "idle" ? (
            <SkeletonList />
          ) : changelog.status === "error" ? (
            <ErrorState title="更新日志加载失败" message={changelog.message} onRetry={reloadChangelog} />
          ) : (
            <ChangelogList releases={changelog.data} />
          )}

          <div className="pt-2">
            <button
              type="button"
              className="text-xs text-zinc-500 hover:text-zinc-300 focus-visible:ring-2 focus-visible:ring-zinc-500 focus-visible:outline-none rounded"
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
