import type { Metadata } from "next";
import Link from "next/link";
import { ToolDirectoryBrowser } from "@/components/site/ToolDirectoryBrowser";
import { seoLandingPages } from "@/data/seo-pages";

export const metadata: Metadata = {
  title: "Developer Tools Directory",
  description: "Browse private, browser-based developer tools for JSON, encoding, regex, CSS, HTTP, and launch workflows.",
  alternates: {
    canonical: "/tools",
  },
};

export default function ToolsPage() {
  return (
    <main className="section-shell">
      <div className="max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-wide text-emerald-700">Tool directory</p>
        <h1 className="mt-3 text-4xl font-bold text-slate-950">Developer Tools Directory</h1>
        <p className="section-copy mt-4">
          API-free tools grouped by workflow. Choose a category, open a tool, and keep the result
          local to your browser.
        </p>
      </div>
      <ToolDirectoryBrowser />
      <section className="mt-12 content-panel">
        <h2>Focused Developer Workflows</h2>
        <p className="section-copy mt-2">
          Search-focused pages for common tasks, each backed by a working browser tool and a
          focused review checklist.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {seoLandingPages.map((page) => (
            <Link className="rounded-lg border border-slate-200 bg-slate-50 p-4 hover:border-emerald-300 hover:bg-emerald-50" href={page.path} key={page.slug}>
              <span className="block text-sm font-semibold text-slate-950">{page.title}</span>
              <span className="mt-1 line-clamp-2 block text-sm leading-6 text-slate-600">{page.description}</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
