"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { categories, getToolsByCategory, tools } from "@/data/tools";
import { ToolCard } from "@/components/site/ToolCard";

export function ToolDirectoryBrowser() {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const filteredTools = useMemo(() => {
    if (!normalizedQuery) return tools;
    return tools.filter((tool) =>
      [tool.title, tool.description, tool.category, ...tool.keywords]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery),
    );
  }, [normalizedQuery]);

  if (normalizedQuery) {
    return (
      <section className="mt-8">
        <div className="relative">
          <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-3 text-slate-400" size={20} />
          <input
            aria-label="Search developer tools"
            className="tool-input pl-10"
            placeholder="Search JSON, JWT, regex, CORS, cron..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <p className="mt-4 text-sm text-slate-600">{filteredTools.length} matching tools</p>
        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="mt-8">
      <div className="relative">
        <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-3 text-slate-400" size={20} />
        <input
          aria-label="Search developer tools"
          className="tool-input pl-10"
          placeholder="Search JSON, JWT, regex, CORS, cron..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>
      <div className="mt-8 grid gap-10">
        {categories.map((category) => (
          <section key={category.id}>
            <h2 className="text-2xl font-bold text-slate-950">{category.name}</h2>
            <p className="section-copy mt-2">{category.description}</p>
            <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {getToolsByCategory(category.id).map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
