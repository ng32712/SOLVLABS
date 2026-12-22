import React from 'react';
import { AlertCircle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.error('Application ErrorBoundary caught:', error.message);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#F8F9FC] p-6 text-[#101A2C]">
          <div className="max-w-md w-full rounded-3xl bg-white border border-[#D8DFEC] p-8 text-center shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-[#FEF2F2] text-[#DC2626] flex items-center justify-center mx-auto mb-5">
              <AlertCircle className="w-6 h-6" aria-hidden="true" />
            </div>
            <h1 className="font-display font-bold text-2xl tracking-[-0.02em] mb-2">
              Something went wrong
            </h1>
            <p className="text-sm text-[#475467] leading-[1.6] mb-6">
              We hit an unexpected issue while loading this view. Reloading the
              page usually resolves it.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#101A2C] hover:bg-[#20B486] hover:text-[#101A2C] text-white text-sm font-semibold px-6 py-3 min-h-[44px] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              Reload page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
