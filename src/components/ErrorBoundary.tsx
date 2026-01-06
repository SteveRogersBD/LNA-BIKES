import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';
import { Button } from './ui';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
    });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="min-h-screen bg-primary flex items-center justify-center px-4">
          <div className="max-w-2xl w-full text-center">
            <div className="mb-8">
              <div className="inline-block px-4 py-2 bg-panel border border-accent-primary/30 rounded mb-4">
                <span className="mission-label text-accent-primary">
                  SYSTEM ERROR DETECTED
                </span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-accent-primary mb-4">
                MISSION COMPROMISED
              </h1>
              <p className="text-text-muted text-lg mb-8">
                An unexpected error occurred during the operation.
                <br />
                Our field agents have been notified.
              </p>
            </div>

            <div className="bg-panel border border-accent-primary/20 rounded-lg p-8 mb-8">
              <div className="text-left mb-6">
                <p className="text-accent-secondary font-mono text-sm mb-2">
                  [ERROR DETAILS]
                </p>
                <div className="bg-primary/50 p-4 rounded border border-accent-primary/10">
                  <code className="text-text-muted text-xs break-all">
                    {this.state.error?.message || 'Unknown error'}
                  </code>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="primary" size="lg" onClick={this.handleReset}>
                  RETRY MISSION
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => (window.location.href = '/')}
                >
                  RETURN TO BASE
                </Button>
              </div>
            </div>

            <p className="text-text-muted text-sm">
              If this error persists, please contact our{' '}
              <a
                href="/contact"
                className="text-accent-primary hover:text-accent-primary/80 transition-colors"
              >
                Command Center
              </a>
            </p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
