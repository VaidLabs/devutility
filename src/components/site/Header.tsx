import Link from "next/link";
import { Code2, Menu, Search } from "lucide-react";
import { categories } from "@/data/tools";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Link className="flex items-center gap-2 font-semibold text-slate-950" href="/">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-950 text-white">
            <Code2 aria-hidden="true" size={20} />
          </span>
          <span>DevUtility</span>
        </Link>
        <nav aria-label="Primary" className="hidden flex-1 items-center gap-1 md:flex">
          <Link className="nav-link" href="/tools">
            Tools
          </Link>
          {categories.slice(0, 4).map((category) => (
            <Link className="nav-link" href={category.path} key={category.id}>
              {category.name}
            </Link>
          ))}
        </nav>
        <Link className="icon-button ml-auto md:ml-0" href="/tools" title="Search tools">
          <Search aria-hidden="true" size={18} />
        </Link>
        <Link className="icon-button md:hidden" href="/tools" title="Open tools">
          <Menu aria-hidden="true" size={18} />
        </Link>
      </div>
    </header>
  );
}
