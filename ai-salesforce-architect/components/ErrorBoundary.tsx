import React, { ErrorInfo, ReactNode } from 'react';
import { ShieldExclamationIcon } from './icons';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: undefined,
    };
  }

  static getDerivedStateFromError(error: Error): State {
    // Update state so the next render will show the fallback UI.
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error in component:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-4 sm:p-6 bg-red-50 border border-red-200 rounded-xl">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 pt-1">
              <ShieldExclamationIcon className="h-6 w-6 text-red-500" aria-hidden="true" />
            </div>
            <div className="flex-grow">
              <h3 className="text-md font-semibold text-red-800">Something went wrong</h3>
              <p className="text-sm text-slate-600 mt-1">This part of the application encountered an error. Please try refreshing the page or starting a new plan.</p>
              {this.state.error && (
                <details className="mt-3 text-xs text-red-700">
                  <summary className="cursor-pointer font-medium">Error details</summary>
                  <pre className="font-mono whitespace-pre-wrap mt-1 p-2 bg-red-100 rounded">
                    {this.state.error.toString()}
                  </pre>
                </details>
              )}
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;