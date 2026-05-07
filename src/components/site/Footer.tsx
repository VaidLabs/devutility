import Link from "next/link";
import { categories, checklists, tools } from "@/data/tools";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.2fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <p className="text-base font-semibold text-slate-950">DevUtility</p>
          <p className="mt-3 max-w-sm text-sm leading-6 text-slate-600">
            Private, API-free developer tools for everyday debugging, formatting, launch checks,
            and production review.
          </p>
        </div>
        <div>
          <p className="footer-title">Tool Categories</p>
          <div className="mt-3 grid gap-2">
            {categories.map((category) => (
              <Link className="footer-link" href={category.path} key={category.id}>
                {category.name}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="footer-title">Popular Tools</p>
          <div className="mt-3 grid gap-2">
            {tools.slice(0, 6).map((tool) => (
              <Link className="footer-link" href={tool.path} key={tool.id}>
                {tool.navLabel}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="footer-title">Site</p>
          <div className="mt-3 grid gap-2">
            <Link className="footer-link" href="/about">About</Link>
            <Link className="footer-link" href="/contact">Contact</Link>
            <Link className="footer-link" href="/privacy">Privacy</Link>
            <Link className="footer-link" href="/terms">Terms</Link>
            <Link className="footer-link" href="/editorial-standards">Editorial Standards</Link>
            <Link className="footer-link" href="/advertising">Advertising</Link>
            <Link className="footer-link" href={`/guides/${checklists[0].id}`}>Launch Checklist</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-200 px-4 py-5 text-center text-xs text-slate-500">
        Copyright {new Date().getFullYear()} DevUtility. Tools are provided for informational and developer workflow use.
      </div>
    </footer>
  );
}
