import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ToolCard } from "@/components/site/ToolCard";
import { seoLandingPages } from "@/data/seo-pages";
import { categories, getCategory, getToolsByCategory } from "@/data/tools";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  return {
    title: `${category.name} Tools`,
    description: category.description,
    alternates: {
      canonical: category.path,
    },
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();
  const categoryTools = getToolsByCategory(category.id);
  const categoryToolIds = new Set(categoryTools.map((tool) => tool.id));
  const categoryWorkflows = seoLandingPages.filter((page) => categoryToolIds.has(page.parentToolId));

  return (
    <main className="section-shell">
      <p className="text-sm font-bold uppercase tracking-wide text-emerald-700">Category</p>
      <h1 className="mt-3 text-4xl font-bold text-slate-950">{category.name} Tools</h1>
      <p className="section-copy mt-4">{category.description}</p>
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {categoryTools.map((tool) => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </div>
      {categoryWorkflows.length ? (
        <section className="mt-12 content-panel">
          <h2>{category.name} Workflows</h2>
          <p className="section-copy mt-2">
            Focused pages for specific search intents inside this tool category.
          </p>
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {categoryWorkflows.map((workflow) => (
              <Link className="rounded-lg border border-slate-200 bg-slate-50 p-4 hover:border-emerald-300 hover:bg-emerald-50" href={workflow.path} key={workflow.slug}>
                <span className="block text-sm font-semibold text-slate-950">{workflow.title}</span>
                <span className="mt-1 line-clamp-2 block text-sm leading-6 text-slate-600">{workflow.description}</span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
