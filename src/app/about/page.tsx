import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about DevUtility, an API-free developer utility site built for private browser-based workflows.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <main className="section-shell">
      <article className="content-panel max-w-4xl">
        <p className="text-sm font-bold uppercase tracking-wide text-emerald-700">About</p>
        <h1 className="mt-3 text-4xl font-bold text-slate-950">About DevUtility</h1>
        <div className="mt-5 space-y-4 text-sm leading-7 text-slate-600">
          <p>
            DevUtility is a collection of practical developer tools for formatting, validating,
            converting, checking, and documenting everyday technical work.
          </p>
          <p>
            The first production phase is intentionally API-free. Tool inputs are processed in the
            browser wherever possible, which keeps common workflows fast and reduces unnecessary
            data sharing.
          </p>
          <p>
            The site is designed as an evergreen reference and utility library: useful for quick
            debugging sessions, documentation cleanup, launch preparation, and lightweight code
            review support.
          </p>
        </div>
      </article>
    </main>
  );
}
