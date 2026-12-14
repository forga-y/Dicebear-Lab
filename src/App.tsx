import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AppShell } from './app/AppShell';
import { RouterProvider } from './app/RouterProvider';

interface ErrorBoundaryState {
  hasError: boolean;
}

class AppErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('DiceBear Atelier render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F8F7F4] text-[#121210] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-[#FFFFFF] border border-[#E4E2DC] rounded-2xl p-8 space-y-4 text-center">
            <h1 className="font-editorial text-2xl font-medium">画面渲染遇到异常</h1>
            <p className="text-sm text-[#57544F] leading-relaxed">
              可能是本地缓存状态与新版配置不兼容。点击下方按钮重置本地预览状态即可恢复。
            </p>
            <button
              type="button"
              onClick={() => {
                window.location.hash = '#/';
                this.setState({ hasError: false });
              }}
              className="px-5 py-2.5 text-sm font-medium text-white bg-[#121210] hover:bg-[#1D4ED8] rounded-xl transition-colors cursor-pointer"
            >
              返回展陈画廊
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default function App() {
  return (
    <AppErrorBoundary>
      <RouterProvider>
        <AppShell />
      </RouterProvider>
    </AppErrorBoundary>
  );
}
