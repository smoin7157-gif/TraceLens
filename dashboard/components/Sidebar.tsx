import Link from "next/link";

import { SidebarNav } from "@/components/SidebarNav";

export function Sidebar() {
  return (
    <aside className="w-56 shrink-0 border-r border-slate-800 bg-panel p-4">
      <Link href="/" className="mb-6 block text-lg font-semibold text-accent">
        TraceLens
      </Link>
      <SidebarNav />
    </aside>
  );
}