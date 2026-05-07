import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { FaqBlock, GuideBlock } from "@/components/site/ContentSections";
import { JsonLd } from "@/components/site/JsonLd";
import { ToolCard } from "@/components/site/ToolCard";
import { checklistMap, checklists, getChecklist, toolMap } from "@/data/tools";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/structured-data";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return checklists.map((guide) => ({ slug: guide.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getChecklist(slug);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.description,
    alternates: {
      canonical: `/guides/${guide.id}`,
    },
    keywords: guide.keywords,
  };
}

export default async function GuidePage({ params }: PageProps) {
  const { slug } = await params;
  const guide = checklistMap.get(slug);
  if (!guide) notFound();
  const relatedTools = guide.relatedToolIds.map((id) => toolMap.get(id)).filter(Boolean);

  return (
    <main>
      <JsonLd data={faqJsonLd(guide.faqs)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Guides", path: "/tools" },
          { name: guide.title, path: `/guides/${guide.id}` },
        ])}
      />
      <section className="workspace-band">
        <div className="hero-shell py-8">
          <p className="text-sm font-bold uppercase tracking-wide text-emerald-700">Checklist</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-bold leading-tight text-slate-950">{guide.title}</h1>
          <p className="section-copy mt-4">{guide.intro}</p>
        </div>
      </section>
      <div className="section-shell grid gap-8">
        <section className="content-panel">
          <h2>Checklist</h2>
          <div className="mt-5 grid gap-3">
            {guide.items.map((item) => (
              <div className="flex gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm leading-6 text-slate-700" key={item}>
                <CheckCircle2 aria-hidden="true" className="mt-0.5 shrink-0 text-emerald-600" size={18} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>
        <GuideBlock sections={guide.sections} title={`${guide.title} Notes`} />
        <FaqBlock faqs={guide.faqs} />
        {relatedTools.length ? (
          <section className="content-panel">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2>Related Tools</h2>
                <p className="section-copy mt-2">Open tools that support this checklist.</p>
              </div>
              <Link className="text-sm font-semibold text-emerald-700 hover:text-emerald-900" href="/tools">
                Tool directory
              </Link>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {relatedTools.map((tool) => tool ? <ToolCard key={tool.id} tool={tool} /> : null)}
            </div>
          </section>
        ) : null}
      </div>
    </main>
  );
}
