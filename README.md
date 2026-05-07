# DevUtility

DevUtility is an API-free developer utility site built for evergreen search traffic, repeat use, and Google AdSense review readiness.

The first production phase focuses on browser-local tools for JSON, encoding, tokens, text, regex, colors, CSS, HTTP, time, and launch checklists. No user input is sent to an external API.

## Scripts

```bash
pnpm install
pnpm dev
pnpm build
pnpm test
pnpm lint
```

## Production Notes

- Built with Next.js App Router and TypeScript.
- Designed for Vercel deployment.
- Tool pages include canonical metadata, structured data, FAQ/guide sections, related tools, privacy notes, and ad-safe placement areas.
- Phase 2 search pages add focused workflow URLs for high-intent queries without introducing API dependencies.
- Legal and review pages are included: About, Contact, Privacy Policy, Terms, Editorial Standards, and Advertising.
- AdSense script loading is gated by `NEXT_PUBLIC_ADSENSE_CLIENT`. The site works without ads configured.

## API Policy

Phase 1 intentionally uses no third-party APIs. Optional future API-backed tools are documented in `docs/api-validation.md`.
