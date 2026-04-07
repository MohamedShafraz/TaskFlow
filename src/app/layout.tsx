import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import "@progress/kendo-theme-default/dist/all.css";
import { DynamicHeader } from "@/components/DynamicHeader";
import { ErrorBoundary } from "@/components/ErrorBoundary";

export const metadata: Metadata = {
  title: "Task Management | Modern Task & Project Management",
  description: "A production-ready task management system with modern UI/UX",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ErrorBoundary>
          <div className="min-h-screen flex flex-col">
            {/* Navigation Header */}
            <DynamicHeader />

          {/* Main Content */}
          <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
            {children}
          </main>

          {/* Footer */}
          <footer className="mt-20 border-t border-slate-700 bg-gradient-to-r from-slate-900 to-slate-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                <div>
                  <h3 className="text-white font-semibold mb-4">Product</h3>
                  <ul className="space-y-2 text-slate-400 text-sm">
                    <li>
                      <Link href="/" className="hover:text-white transition-colors">
                        Features
                      </Link>
                    </li>
                    <li>
                      <Link href="/" className="hover:text-white transition-colors">
                        Pricing
                      </Link>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-4">Resources</h3>
                  <ul className="space-y-2 text-slate-400 text-sm">
                    <li>
                      <Link href="/" className="hover:text-white transition-colors">
                        Documentation
                      </Link>
                    </li>
                    <li>
                      <Link href="/" className="hover:text-white transition-colors">
                        API
                      </Link>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-4">Legal</h3>
                  <ul className="space-y-2 text-slate-400 text-sm">
                    <li>
                      <Link href="/" className="hover:text-white transition-colors">
                        Privacy
                      </Link>
                    </li>
                    <li>
                      <Link href="/" className="hover:text-white transition-colors">
                        Terms
                      </Link>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-4">Connect</h3>
                  <ul className="space-y-2 text-slate-400 text-sm">
                    <li>
                      <a href="#" className="hover:text-white transition-colors">
                        Twitter
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover:text-white transition-colors">
                        GitHub
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="border-t border-slate-700 pt-8 flex items-center justify-between">
                <p className="text-slate-400 text-sm">
                  &copy; 2026 TaskFlow. All rights reserved.
                </p>
                <div className="flex items-center space-x-4">
                  <span className="text-slate-500 text-xs">v1.0.0</span>
                </div>
              </div>
            </div>
          </footer>
          </div>
        </ErrorBoundary>
      </body>
    </html>
  );
}
