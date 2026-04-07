"use client";

import React from "react";

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("Error caught by boundary:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      const isNetworkError =
        this.state.error?.message.includes("fetch") ||
        this.state.error?.message.includes("network") ||
        this.state.error?.message.includes("Failed to connect");

      return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center px-4">
          <div className="max-w-md w-full">
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-8 text-center">
              <div className="mb-4">
                {isNetworkError ? (
                  <svg
                    className="w-16 h-16 text-yellow-400 mx-auto"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M8.111 16.332a7 7 0 0110.472 1.945m2.839-12.064A9 9 0 5.904 19.836m11.068-7.752a1 1 0 10-1.414-1.414M15.66 11.66a1 1 0 10-1.414-1.414m7.07-7.071a1 1 0 10-1.414-1.414"
                    />
                  </svg>
                ) : (
                  <svg
                    className="w-16 h-16 text-red-400 mx-auto"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4m0 4v.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                )}
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">
                {isNetworkError ? "Connection Error" : "Something went wrong"}
              </h2>
              <p className="text-slate-400 mb-6">
                {isNetworkError
                  ? "Unable to connect to the server. Please check your internet connection or try again later."
                  : "An unexpected error occurred. Please try refreshing the page."}
              </p>
              <button
                onClick={() => window.location.reload()}
                className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-lg transition-all"
              >
                Refresh Page
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
