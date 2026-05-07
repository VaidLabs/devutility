import Link from "next/link";
import type { FaqItem, GuideSection, ToolDefinition } from "@/data/tools";
import { getRelatedTools } from "@/data/tools";
import { ToolCard } from "@/components/site/ToolCard";

export function GuideBlock({ description, sections, title }: { description?: string; sections: GuideSection[]; title: string }) {
  return (
    <section className="content-panel">
      <h2>{title}</h2>
      {description ? <p className="section-copy mt-3">{description}</p> : null}
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {sections.map((section) => (
          <div key={section.title}>
            <h3 className="text-base font-semibold text-slate-950">{section.title}</h3>
            {section.paragraphs?.map((paragraph) => (
              <p className="mt-2 text-sm leading-6 text-slate-600" key={paragraph}>
                {paragraph}
              </p>
            ))}
            {section.bullets ? (
              <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
                {section.bullets.map((bullet) => (
                  <li className="flex gap-2" key={bullet}>
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  );
}

export function FaqBlock({ faqs }: { faqs: FaqItem[] }) {
  return (
    <section className="content-panel">
      <h2>FAQ</h2>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {faqs.map((faq) => (
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4" key={faq.question}>
            <h3 className="text-sm font-semibold text-slate-950">{faq.question}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{faq.answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function RelatedTools({ tool }: { tool: ToolDefinition }) {
  const related = getRelatedTools(tool);

  if (!related.length) return null;

  return (
    <section className="content-panel">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2>Related Tools</h2>
          <p className="section-copy mt-2">Keep moving through the same debugging workflow.</p>
        </div>
        <Link className="text-sm font-semibold text-emerald-700 hover:text-emerald-900" href="/tools">
          View all tools
        </Link>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {related.map((relatedTool) => (
          <ToolCard key={relatedTool.id} tool={relatedTool} />
        ))}
      </div>
    </section>
  );
}
