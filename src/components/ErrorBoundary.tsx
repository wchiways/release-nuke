import { Component, type ReactNode } from "react";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: { componentStack: string }) {
    console.error("[ErrorBoundary]", error, info.componentStack);
  }

  handleRetry = () => {
    this.setState({ error: null });
  };

  render() {
    if (this.state.error) {
      if (this.props.fallback) return this.props.fallback;

      return (
        <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4">
          <div className="rounded-2xl border border-red-900/40 bg-zinc-900/60 p-6 max-w-md w-full text-center">
            <div className="text-lg font-semibold text-red-200 mb-2">
              页面发生错误
            </div>
            <div className="text-sm text-zinc-400 mb-4 break-all">
              {this.state.error.message}
            </div>
            <button
              type="button"
              onClick={this.handleRetry}
              className="rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2 text-sm text-zinc-200 hover:bg-zinc-900 transition focus-visible:ring-2 focus-visible:ring-zinc-500 focus-visible:outline-none"
            >
              重试
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
