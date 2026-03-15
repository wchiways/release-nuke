export function LoadingState(props: { label?: string }) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4 text-sm text-zinc-300">
      {props.label ?? "加载中…"}
    </div>
  );
}
