import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use for DevUtility.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <main className="section-shell">
      <article className="content-panel max-w-4xl">
        <p className="text-sm font-bold uppercase tracking-wide text-emerald-700">Terms</p>
        <h1 className="mt-3 text-4xl font-bold text-slate-950">Terms of Use</h1>
        <div className="mt-5 space-y-4 text-sm leading-7 text-slate-600">
          <p>
            DevUtility provides developer tools, references, guides, and checklists for
            informational and workflow support. The site does not provide legal, security,
            compliance, or professional engineering guarantees.
          </p>
          <p>
            You are responsible for reviewing generated output before using it in production. Tool
            results can contain mistakes if the input is incomplete, malformed, or not representative
            of your real system.
          </p>
          <p>
            The site is provided as-is without warranties. Use of the tools is at your own risk.
          </p>
        </div>
      </article>
    </main>
  );
}
