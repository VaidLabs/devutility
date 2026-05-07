import Link from "next/link";

export default function NotFound() {
  return (
    <main className="section-shell">
      <div className="content-panel max-w-2xl">
        <p className="text-sm font-bold uppercase tracking-wide text-emerald-700">404</p>
        <h1 className="mt-3 text-3xl font-bold text-slate-950">Page not found</h1>
        <p className="section-copy mt-3">
          The tool or guide you opened does not exist. The full directory has every available
          browser-based developer utility.
        </p>
        <Link className="tool-button mt-5" href="/tools">
          Open tool directory
        </Link>
      </div>
    </main>
  );
}
