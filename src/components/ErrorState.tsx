export function ErrorState(props: { title?: string; message: string; onRetry?: () => void }) {
  return (
    <div className="rounded-xl border border-red-900/40 bg-zinc-900/60 p-4 text-sm text-zinc-200">
      <div className="mb-2 font-medium text-red-200">{props.title ?? "加载失败"}</div>
      <div className="text-zinc-300">{props.message}</div>
      {props.onRetry ? (
        <div className="mt-3">
          <button
            className="rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-1.5 text-sm text-zinc-200 hover:bg-zinc-900 focus-visible:ring-2 focus-visible:ring-zinc-500 focus-visible:outline-none"
            onClick={props.onRetry}
            type="button"
          >
            重试
          </button>
        </div>
      ) : null}
    </div>
  );
}
