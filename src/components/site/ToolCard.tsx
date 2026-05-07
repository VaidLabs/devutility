import Link from "next/link";
import type { ToolDefinition } from "@/data/tools";

type ToolCardProps = {
  tool: ToolDefinition;
};

export function ToolCard({ tool }: ToolCardProps) {
  const Icon = tool.icon;

  return (
    <Link className="tool-card group" href={tool.path}>
      <span className="tool-card-icon">
        <Icon aria-hidden="true" size={20} />
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-semibold text-slate-950 group-hover:text-emerald-700">
          {tool.title}
        </span>
        <span className="mt-1 line-clamp-2 block text-sm leading-6 text-slate-600">
          {tool.description}
        </span>
      </span>
    </Link>
  );
}
