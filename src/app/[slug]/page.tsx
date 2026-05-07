import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/site/AdSlot";
import { FaqBlock, GuideBlock, RelatedTools } from "@/components/site/ContentSections";
import { JsonLd } from "@/components/site/JsonLd";
import { ToolWorkspace } from "@/components/tools/ToolWorkspace";
import { getSeoLandingPage, seoLandingPageMap, seoLandingPages } from "@/data/seo-pages";
import { categories, checklistMap, getTool, toolMap, tools } from "@/data/tools";
import { breadcrumbJsonLd, faqJsonLd, softwareApplicationJsonLd } from "@/lib/structured-data";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return [
    ...tools.map((tool) => ({ slug: tool.id })),
    ...seoLandingPages.map((page) => ({ slug: page.slug })),
  ];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getTool(slug);
  const seoPage = getSeoLandingPage(slug);
  if (!tool && !seoPage) return {};
  if (seoPage) {
    return {
      title: seoPage.title,
      description: seoPage.description,
      alternates: {
        canonical: seoPage.path,
      },
      keywords: seoPage.keywords,
      openGraph: {
        description: seoPage.description,
        title: seoPage.title,
        type: "website",
        url: seoPage.path,
      },
    };
  }
  if (!tool) return {};
  return {
    title: tool.title,
    description: tool.description,
    alternates: {
      canonical: tool.path,
    },
    keywords: tool.keywords,
    openGraph: {
      description: tool.description,
      title: tool.title,
      type: "website",
      url: tool.path,
    },
  };
}

export default async function ToolPage({ params }: PageProps) {
  const { slug } = await params;
  const tool = getTool(slug);
  const seoPage = getSeoLandingPage(slug);
  if (!tool && !seoPage) notFound();

  if (seoPage) {
    const parentTool = toolMap.get(seoPage.parentToolId);
    if (!parentTool) notFound();
    const category = categories.find((item) => item.id === parentTool.category);
    const relatedLinks = seoPage.relatedToolIds
      .map((id) => {
        const relatedTool = toolMap.get(id);
        if (relatedTool) {
          return {
            description: relatedTool.description,
            label: "Tool",
            path: relatedTool.path,
            title: relatedTool.title,
          };
        }
        const relatedSeoPage = seoLandingPageMap.get(id);
        if (relatedSeoPage) {
          return {
            description: relatedSeoPage.description,
            label: "Workflow",
            path: relatedSeoPage.path,
            title: relatedSeoPage.title,
          };
        }
        const relatedGuide = checklistMap.get(id);
        if (relatedGuide) {
          return {
            description: relatedGuide.description,
            label: "Checklist",
            path: `/guides/${relatedGuide.id}`,
            title: relatedGuide.title,
          };
        }
        return null;
      })
      .filter((item): item is { description: string; label: string; path: string; title: string } => Boolean(item));

    return (
      <main>
        <JsonLd
          data={softwareApplicationJsonLd({
            applicationCategory: parentTool.applicationCategory,
            description: seoPage.description,
            name: seoPage.title,
            path: seoPage.path,
          })}
        />
        <JsonLd data={faqJsonLd(seoPage.faqs)} />
        <JsonLd
          data={breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: category?.name ?? "Tools", path: category?.path ?? "/tools" },
            { name: seoPage.title, path: seoPage.path },
          ])}
        />
        <section className="workspace-band">
          <div className="hero-shell py-8">
            <p className="text-sm font-bold uppercase tracking-wide text-emerald-700">
              {category?.name ?? "Developer Workflow"}
            </p>
            <h1 className="mt-3 max-w-4xl text-4xl font-bold leading-tight text-slate-950">{seoPage.title}</h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">{seoPage.description}</p>
            <p className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900">
              {seoPage.intent}
            </p>
          </div>
        </section>
        <div className="section-shell grid gap-8">
          <AdSlot placement={`${seoPage.slug}-top`} />
          <ToolWorkspace toolId={parentTool.id} />
          <GuideBlock
            description={`This page uses the ${parentTool.title} and narrows the guidance to one specific developer task.`}
            sections={seoPage.sections}
            title={`${seoPage.title} Workflow`}
          />
          <FaqBlock faqs={seoPage.faqs} />
          {relatedLinks.length ? (
            <section className="content-panel">
              <h2>Related Workflows</h2>
              <p className="section-copy mt-2">Continue with tools and guides that support this task.</p>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {relatedLinks.map((link) => (
                  <a className="tool-card group" href={link.path} key={link.path}>
                    <span className="min-w-0">
                      <span className="text-xs font-bold uppercase tracking-wide text-emerald-700">{link.label}</span>
                      <span className="mt-1 block text-sm font-semibold text-slate-950 group-hover:text-emerald-700">
                        {link.title}
                      </span>
                      <span className="mt-1 line-clamp-2 block text-sm leading-6 text-slate-600">
                        {link.description}
                      </span>
                    </span>
                  </a>
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </main>
    );
  }

  if (!tool) notFound();
  const category = categories.find((item) => item.id === tool.category);

  return (
    <main>
      <JsonLd
        data={softwareApplicationJsonLd({
          applicationCategory: tool.applicationCategory,
          description: tool.description,
          name: tool.title,
          path: tool.path,
        })}
      />
      <JsonLd data={faqJsonLd(tool.faqs)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: category?.name ?? "Tools", path: category?.path ?? "/tools" },
          { name: tool.title, path: tool.path },
        ])}
      />
      <section className="workspace-band">
        <div className="hero-shell py-8">
          <p className="text-sm font-bold uppercase tracking-wide text-emerald-700">{category?.name ?? "Developer Tool"}</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-bold leading-tight text-slate-950">{tool.title}</h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">{tool.description}</p>
          <p className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900">
            {tool.privacyNote}
          </p>
        </div>
      </section>
      <div className="section-shell grid gap-8">
        <AdSlot placement={`${tool.id}-top`} />
        <ToolWorkspace toolId={tool.id} />
        <GuideBlock description="Use the tool as a practical workflow helper, then review the guidance before shipping generated output." sections={tool.guide} title={`${tool.title} Guide`} />
        <FaqBlock faqs={tool.faqs} />
        <RelatedTools tool={tool} />
      </div>
    </main>
  );
}
