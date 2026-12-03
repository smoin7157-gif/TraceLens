import type { Metadata } from "next";
import type { ReactNode } from "react";

import { ApiStatusBanner } from "@/components/ApiStatusBanner";
import { Sidebar } from "@/components/Sidebar";

import "./globals.css";

export const metadata: Metadata = {
  title: "TraceLens Dashboard",
  description: "Observe LLM traffic, cost, traces, and evals for TraceLens.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-accent focus:px-3 focus:py-2 focus:text-slate-900"
        >
          Skip to content
        </a>
        <div className="flex min-h-screen">
          <Sidebar />
          <main id="main-content" className="flex-1 p-6">
            <ApiStatusBanner />
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}