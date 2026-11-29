import { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

/**
 * Standard React Class Error Boundary for fault isolation around views.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public override state: ErrorBoundaryState = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  public override componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('Aeris ErrorBoundary caught unhandled error:', error, errorInfo);
  }

  private handleReset = (): void => {
    this.setState({ hasError: false, error: null });
  };

  public override render(): ReactNode {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div
          role="alert"
          className="bg-white rounded-xl border border-terracotta-alert/30 p-8 shadow-xs max-w-xl mx-auto my-12 text-center"
        >
          <div className="w-12 h-12 rounded-full bg-terracotta-bg text-terracotta-alert mx-auto flex items-center justify-center mb-4">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <h2 className="font-display font-bold text-2xl text-gray-900 tracking-tight mb-2">
            View Error Encountered
          </h2>
          <p className="text-xs text-gray-600 mb-6 leading-relaxed">
            {this.state.error?.message ??
              'An unexpected component failure occurred in this section of Aeris.'}
          </p>
          <button
            type="button"
            onClick={this.handleReset}
            className="px-5 py-2.5 bg-forest hover:bg-forest-light text-white rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-2 mx-auto transition-colors shadow-xs"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Reload View</span>
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
