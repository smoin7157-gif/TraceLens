"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Overview" },
  { href: "/providers", label: "Providers" },
  { href: "/cost", label: "Cost" },
  { href: "/security", label: "Security" },
  { href: "/traces", label: "Traces" },
  { href: "/prompts", label: "Prompts" },
  { href: "/datasets", label: "Datasets" },
  { href: "/alerts", label: "Alerts" },
  { href: "/settings", label: "Settings" },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-2 text-sm text-slate-200">
      {links.map((link) => {
        const active =
          link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={
              active
                ? "rounded bg-slate-800 px-2 py-1 font-medium text-accent"
                : "rounded px-2 py-1 hover:bg-slate-800"
            }
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}