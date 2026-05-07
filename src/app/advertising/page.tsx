import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Advertising",
  description: "Advertising information and ad placement principles for DevUtility.",
  alternates: {
    canonical: "/advertising",
  },
};

export default function AdvertisingPage() {
  return (
    <main className="section-shell">
      <article className="content-panel max-w-4xl">
        <p className="text-sm font-bold uppercase tracking-wide text-emerald-700">Advertising</p>
        <h1 className="mt-3 text-4xl font-bold text-slate-950">Advertising</h1>
        <div className="mt-5 space-y-4 text-sm leading-7 text-slate-600">
          <p>
            DevUtility may display advertising to support free access to developer tools and
            checklists. Ad placements are designed to avoid covering navigation, form inputs, tool
            outputs, or primary actions.
          </p>
          <p>
            The site is prepared for Google AdSense review with clear navigation, original utility
            pages, public privacy and terms pages, contact information, and visible editorial
            standards.
          </p>
          <p>
            If advertising is enabled, third-party ad networks may collect data according to their
            own policies. Users can manage ad personalization through browser, device, and ad
            provider controls.
          </p>
        </div>
      </article>
    </main>
  );
}
