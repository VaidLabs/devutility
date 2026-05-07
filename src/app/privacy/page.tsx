import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for DevUtility browser-based developer tools.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <main className="section-shell">
      <article className="content-panel max-w-4xl">
        <p className="text-sm font-bold uppercase tracking-wide text-emerald-700">Privacy</p>
        <h1 className="mt-3 text-4xl font-bold text-slate-950">Privacy Policy</h1>
        <div className="mt-5 space-y-4 text-sm leading-7 text-slate-600">
          <p>
            DevUtility is built around browser-based tools. In Phase 1, the tools do not require
            third-party API calls to process the values you enter.
          </p>
          <p>
            The site may use standard hosting logs, analytics, and advertising technologies after
            deployment. These can include IP address, browser information, pages viewed, referral
            information, and approximate device data.
          </p>
          <p>
            If advertising is enabled, ad partners such as Google may use cookies or similar
            technologies to serve, measure, and personalize ads subject to their own policies and
            user controls.
          </p>
          <p>
            Do not paste production secrets, private customer data, access tokens, or credentials
            into any website unless you control and trust the environment. DevUtility is designed to
            reduce external processing, but you remain responsible for safe handling of sensitive
            data.
          </p>
        </div>
      </article>
    </main>
  );
}
