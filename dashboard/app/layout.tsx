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
        <div className="flex min-h-screen">
          <Sidebar />
          <main className="flex-1 p-6">
            <ApiStatusBanner />
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}