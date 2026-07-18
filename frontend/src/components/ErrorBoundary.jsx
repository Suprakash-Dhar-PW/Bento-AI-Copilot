import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('React Error Boundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-black p-4">
          <div className="max-w-md w-full premium-card p-8 flex flex-col items-center text-center border border-rose-500/20 bg-rose-500/5 shadow-2xl">
            <AlertTriangle className="w-16 h-16 text-rose-500 mb-6" />
            <h1 className="text-2xl font-bold text-white mb-2">Something went wrong</h1>
            <p className="text-slate-400 text-sm mb-8">
              We encountered an unexpected error rendering this component. Our team has been notified.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="flex items-center px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-all font-medium border border-white/10 hover:border-white/20"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Reload Application
            </button>
            {process.env.NODE_ENV === 'development' && (
              <div className="mt-8 p-4 bg-black/50 rounded-lg text-left w-full overflow-auto max-h-48 border border-white/5">
                <p className="text-xs text-rose-400 font-mono break-words">
                  {this.state.error?.toString()}
                </p>
              </div>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
