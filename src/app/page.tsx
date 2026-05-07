import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { AdSlot } from "@/components/site/AdSlot";
import { ToolCard } from "@/components/site/ToolCard";
import { categories, checklists, tools } from "@/data/tools";

export default function HomePage() {
  const featuredTools = tools.slice(0, 12);

  return (
    <main>
      <section className="workspace-band">
        <div className="hero-shell grid gap-8 py-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-emerald-700">Private developer utilities</p>
            <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight text-slate-950 sm:text-5xl">
              Browser tools for the work developers repeat every day.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
              Format JSON, decode tokens, test regex, inspect headers, build cURL commands, convert
              timestamps, and run launch checklists without sending inputs to an API.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link className="tool-button" href="/tools">
                <Search aria-hidden="true" size={16} /> Browse tools
              </Link>
              <Link className="tool-button tool-button-secondary" href="/guides/website-launch-checklist">
                Launch checklist <ArrowRight aria-hidden="true" size={16} />
              </Link>
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-950 p-4 shadow-xl">
            <div className="mb-3 flex gap-1.5">
              <span className="h-3 w-3 rounded-full bg-rose-400" />
              <span className="h-3 w-3 rounded-full bg-amber-400" />
              <span className="h-3 w-3 rounded-full bg-emerald-400" />
            </div>
            <pre className="min-h-[270px] overflow-hidden rounded bg-slate-900 p-5 text-sm leading-7 text-emerald-100">
{`{
  "tool": "json-formatter",
  "privacy": "runs in browser",
  "adsenseReady": true,
  "apis": []
}`}
            </pre>
          </div>
        </div>
      </section>

      <section className="section-shell">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-950">Popular Tools</h2>
            <p className="section-copy mt-2">High-intent developer utilities built for repeat use and evergreen search.</p>
          </div>
          <Link className="text-sm font-semibold text-emerald-700 hover:text-emerald-900" href="/tools">
            View directory
          </Link>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {featuredTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      <div className="section-shell py-0">
        <AdSlot placement="home-mid-content" />
      </div>

      <section className="section-shell">
        <h2 className="text-2xl font-bold text-slate-950">Tool Categories</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Link className="tool-card" href={category.path} key={category.id}>
                <span className="tool-card-icon"><Icon aria-hidden="true" size={20} /></span>
                <span>
                  <span className="block text-sm font-semibold text-slate-950">{category.name}</span>
                  <span className="mt-1 block text-sm leading-6 text-slate-600">{category.description}</span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="section-shell pt-0">
        <h2 className="text-2xl font-bold text-slate-950">Launch and Review Guides</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {checklists.slice(0, 6).map((guide) => (
            <Link className="tool-card" href={`/guides/${guide.id}`} key={guide.id}>
              <span>
                <span className="block text-sm font-semibold text-slate-950">{guide.title}</span>
                <span className="mt-1 line-clamp-3 block text-sm leading-6 text-slate-600">{guide.description}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
