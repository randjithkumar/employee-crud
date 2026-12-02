
import { Component } from "react";

import type {
  ErrorInfo,
  ReactNode,
} from "react";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export default class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {

  state: ErrorBoundaryState = {
    hasError: false,
  };

  static getDerivedStateFromError(
    _error: Error
  ): ErrorBoundaryState {

    return {
      hasError: true,
    };
  }

  componentDidCatch(
    error: Error,
    errorInfo: ErrorInfo
  ): void {

    console.error(
      "Application component error:",
      error,
      errorInfo
    );
  }

  render(): ReactNode {

    if (this.state.hasError) {

      return (
        <section
          className="error-boundary"
          role="alert"
        >

          <h2>Something went wrong</h2>

          <p>
            The requested page could not be loaded.
            Please reload the application.
          </p>

          <button
            type="button"
            onClick={() => window.location.reload()}
          >
            Reload Application
          </button>

        </section>
      );
    }

    return this.props.children;
  }
}