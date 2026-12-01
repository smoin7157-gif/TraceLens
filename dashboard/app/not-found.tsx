import Link from "next/link";

export default function NotFound() {
  return (
    <div className="space-y-3">
      <h1 className="text-xl font-semibold">Page not found</h1>
      <p className="text-slate-400">This dashboard route does not exist.</p>
      <Link href="/" className="text-accent hover:underline">
        Back to overview
      </Link>
    </div>
  );
}