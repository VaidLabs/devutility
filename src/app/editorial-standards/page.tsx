import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Editorial Standards",
  description: "Editorial standards for DevUtility tools, guides, references, and checklists.",
  alternates: {
    canonical: "/editorial-standards",
  },
};

export default function EditorialStandardsPage() {
  return (
    <main className="section-shell">
      <article className="content-panel max-w-4xl">
        <p className="text-sm font-bold uppercase tracking-wide text-emerald-700">Standards</p>
        <h1 className="mt-3 text-4xl font-bold text-slate-950">Editorial Standards</h1>
        <div className="mt-5 space-y-4 text-sm leading-7 text-slate-600">
          <p>
            DevUtility content is written to be practical, concise, and reviewable. Tool pages
            should explain what the tool does, where processing happens, and what users should
            verify before relying on the result.
          </p>
          <p>
            Checklists prioritize repeatable engineering habits: correctness, privacy, security,
            accessibility, performance, deployment readiness, and maintainability.
          </p>
          <p>
            When a tool would benefit from live external data, the API provider, required endpoint,
            and user benefit must be documented before integration. The current production phase
            avoids runtime APIs.
          </p>
          <p>
            Corrections should be made promptly when a tool, guide, or reference is found to be
            inaccurate or unclear.
          </p>
        </div>
      </article>
    </main>
  );
}
