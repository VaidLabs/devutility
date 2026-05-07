import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact DevUtility for feedback, corrections, advertising questions, or tool suggestions.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <main className="section-shell">
      <article className="content-panel max-w-4xl">
        <p className="text-sm font-bold uppercase tracking-wide text-emerald-700">Contact</p>
        <h1 className="mt-3 text-4xl font-bold text-slate-950">Contact DevUtility</h1>
        <div className="mt-5 space-y-4 text-sm leading-7 text-slate-600">
          <p>
            For corrections, accessibility feedback, tool suggestions, ad questions, or content
            concerns, contact the site team at <a className="font-semibold text-emerald-700" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
          </p>
          <p>
            Please avoid sending secrets, tokens, production payloads, or private customer data in
            support messages. Use redacted examples when reporting a tool issue.
          </p>
        </div>
      </article>
    </main>
  );
}
