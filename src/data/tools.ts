import {
  Binary,
  Braces,
  Brackets,
  Clock3,
  Diff,
  FileCode2,
  FileJson2,
  Fingerprint,
  Globe2,
  Hash,
  KeyRound,
  Link2,
  ListChecks,
  Palette,
  Regex,
  Ruler,
  SearchCode,
  ServerCog,
  ShieldCheck,
  Shuffle,
  TerminalSquare,
  TextCursorInput,
  TimerReset,
  Type,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type ToolCategoryId =
  | "json-data"
  | "encoding-security"
  | "text-regex"
  | "web-css"
  | "http-api"
  | "devops-time";

export type FaqItem = {
  answer: string;
  question: string;
};

export type GuideSection = {
  bullets?: string[];
  paragraphs?: string[];
  title: string;
};

export type ToolDefinition = {
  applicationCategory: "DeveloperApplication" | "UtilitiesApplication";
  category: ToolCategoryId;
  description: string;
  faqs: FaqItem[];
  guide: GuideSection[];
  icon: LucideIcon;
  id: string;
  keywords: string[];
  navLabel: string;
  path: string;
  privacyNote: string;
  relatedToolIds: string[];
  sitemapPriority: number;
  title: string;
};

export type CategoryDefinition = {
  description: string;
  icon: LucideIcon;
  id: ToolCategoryId;
  name: string;
  path: string;
};

export const categories: CategoryDefinition[] = [
  {
    description: "Format, convert, inspect, compare, and reshape structured data.",
    icon: FileJson2,
    id: "json-data",
    name: "JSON & Data",
    path: "/category/json-data",
  },
  {
    description: "Encode, decode, inspect tokens, generate hashes, and create identifiers.",
    icon: ShieldCheck,
    id: "encoding-security",
    name: "Encoding & Security",
    path: "/category/encoding-security",
  },
  {
    description: "Test patterns, compare text, convert casing, and preview Markdown.",
    icon: Regex,
    id: "text-regex",
    name: "Text & Regex",
    path: "/category/text-regex",
  },
  {
    description: "Check colors, calculate CSS values, and preview browser-facing metadata.",
    icon: Palette,
    id: "web-css",
    name: "Web & CSS",
    path: "/category/web-css",
  },
  {
    description: "Parse headers, build cURL commands, inspect status codes, and debug CORS.",
    icon: ServerCog,
    id: "http-api",
    name: "HTTP & API",
    path: "/category/http-api",
  },
  {
    description: "Convert timestamps, build cron expressions, audit env files, and ship cleaner releases.",
    icon: TimerReset,
    id: "devops-time",
    name: "DevOps & Time",
    path: "/category/devops-time",
  },
];

const localFaq: FaqItem[] = [
  {
    question: "Does this tool send my input to a server?",
    answer:
      "No. This Phase 1 tool runs in your browser and does not call a third-party API for the content you enter.",
  },
  {
    question: "Can I use the result in production?",
    answer:
      "Yes, but review generated output before shipping it. Developer utilities can validate and transform data, but they do not replace code review, tests, or security review.",
  },
];

function tool(input: Omit<ToolDefinition, "path">): ToolDefinition {
  return {
    ...input,
    path: `/${input.id}`,
  };
}

export const tools: ToolDefinition[] = [
  tool({
    applicationCategory: "DeveloperApplication",
    category: "json-data",
    description: "Format, validate, minify, sort, and inspect JSON directly in your browser.",
    faqs: [
      ...localFaq,
      {
        question: "Why does sorted JSON sometimes reorder objects but not arrays?",
        answer:
          "Object keys can be sorted safely for readability. Arrays usually represent ordered data, so this tool keeps array item order intact.",
      },
    ],
    guide: [
      {
        title: "Best uses",
        bullets: [
          "Clean up API responses before debugging.",
          "Minify JSON before placing it into fixtures or config files.",
          "Sort object keys when reviewing large payload changes.",
        ],
      },
      {
        title: "Review checklist",
        bullets: [
          "Confirm the input is valid JSON, not JavaScript object literal syntax.",
          "Avoid pasting production secrets into any website unless you trust the environment.",
          "Use the stats panel to spot unexpectedly large arrays or nested objects.",
        ],
      },
    ],
    icon: Braces,
    id: "json-formatter",
    keywords: ["json formatter", "json validator", "json minifier", "sort json keys"],
    navLabel: "JSON Formatter",
    privacyNote: "JSON parsing and formatting are performed locally in your browser.",
    relatedToolIds: ["json-to-typescript", "json-to-csv", "json-diff", "query-string-parser"],
    sitemapPriority: 0.95,
    title: "JSON Formatter",
  }),
  tool({
    applicationCategory: "DeveloperApplication",
    category: "json-data",
    description: "Infer TypeScript interfaces from JSON samples for API clients, fixtures, and docs.",
    faqs: localFaq,
    guide: [
      {
        title: "Type inference tips",
        bullets: [
          "Use representative sample data with nullable fields included.",
          "Review arrays carefully because mixed object shapes are merged into one item type.",
          "Rename the generated root interface before adding it to your codebase.",
        ],
      },
    ],
    icon: FileCode2,
    id: "json-to-typescript",
    keywords: ["json to typescript", "json to interface", "typescript type generator"],
    navLabel: "JSON to TS",
    privacyNote: "The TypeScript interface is generated from your JSON sample in the browser.",
    relatedToolIds: ["json-formatter", "json-to-csv", "json-diff", "markdown-preview"],
    sitemapPriority: 0.88,
    title: "JSON to TypeScript Interface Generator",
  }),
  tool({
    applicationCategory: "DeveloperApplication",
    category: "json-data",
    description: "Convert flat or nested JSON arrays into CSV with escaped values and stable columns.",
    faqs: localFaq,
    guide: [
      {
        title: "Conversion notes",
        bullets: [
          "Top-level arrays of objects produce the cleanest CSV output.",
          "Nested keys are flattened using dot notation.",
          "Objects and arrays inside cells are preserved as JSON strings.",
        ],
      },
    ],
    icon: Brackets,
    id: "json-to-csv",
    keywords: ["json to csv", "convert json to csv", "json array to csv"],
    navLabel: "JSON to CSV",
    privacyNote: "CSV conversion happens locally and does not upload the JSON.",
    relatedToolIds: ["json-formatter", "json-to-typescript", "query-string-parser", "text-diff-checker"],
    sitemapPriority: 0.86,
    title: "JSON to CSV Converter",
  }),
  tool({
    applicationCategory: "DeveloperApplication",
    category: "json-data",
    description: "Compare two JSON values and list added, removed, and changed paths.",
    faqs: localFaq,
    guide: [
      {
        title: "Diff workflow",
        bullets: [
          "Format both payloads first when reviewing large API responses.",
          "Use path-level changes to identify contract regressions.",
          "Compare fixtures before and after a serializer change.",
        ],
      },
    ],
    icon: Diff,
    id: "json-diff",
    keywords: ["json diff", "compare json", "json comparison tool"],
    navLabel: "JSON Diff",
    privacyNote: "Both JSON values are compared in the browser.",
    relatedToolIds: ["json-formatter", "text-diff-checker", "json-to-typescript", "hash-generator"],
    sitemapPriority: 0.86,
    title: "JSON Diff Checker",
  }),
  tool({
    applicationCategory: "UtilitiesApplication",
    category: "encoding-security",
    description: "Encode and decode Base64 text with Unicode-safe browser processing.",
    faqs: localFaq,
    guide: [
      {
        title: "Common uses",
        bullets: [
          "Decode short config values or API examples.",
          "Encode test strings for fixtures and demos.",
          "Check whether a payload is text before placing it into code.",
        ],
      },
    ],
    icon: Binary,
    id: "base64-encoder-decoder",
    keywords: ["base64 encode", "base64 decode", "base64 converter"],
    navLabel: "Base64",
    privacyNote: "Base64 encoding and decoding runs in the browser.",
    relatedToolIds: ["url-encoder-decoder", "jwt-decoder", "hash-generator", "query-string-parser"],
    sitemapPriority: 0.9,
    title: "Base64 Encoder Decoder",
  }),
  tool({
    applicationCategory: "DeveloperApplication",
    category: "encoding-security",
    description: "Encode, decode, and inspect URL components, query strings, and reserved characters.",
    faqs: localFaq,
    guide: [
      {
        title: "URL safety checks",
        bullets: [
          "Use component encoding for query values, not entire URLs.",
          "Decode once before deciding a value is clean.",
          "Watch for spaces, plus signs, hashes, and percent-encoded slashes.",
        ],
      },
    ],
    icon: Link2,
    id: "url-encoder-decoder",
    keywords: ["url encoder", "url decoder", "encode uri component"],
    navLabel: "URL Encoder",
    privacyNote: "URL encoding and decoding is local to your browser.",
    relatedToolIds: ["base64-encoder-decoder", "query-string-parser", "curl-builder", "meta-tag-preview"],
    sitemapPriority: 0.88,
    title: "URL Encoder Decoder",
  }),
  tool({
    applicationCategory: "DeveloperApplication",
    category: "encoding-security",
    description: "Decode JWT headers and payloads, inspect claims, and check expiration timing.",
    faqs: [
      ...localFaq,
      {
        question: "Does this verify the JWT signature?",
        answer:
          "No. The tool decodes token sections and checks claims, but signature verification requires the correct key and should be done in your application or auth provider.",
      },
    ],
    guide: [
      {
        title: "Claims to review",
        bullets: [
          "Check exp, nbf, and iat timestamps for session timing issues.",
          "Review aud and iss when debugging environment mixups.",
          "Treat decoded tokens as sensitive because they can contain user identifiers.",
        ],
      },
    ],
    icon: KeyRound,
    id: "jwt-decoder",
    keywords: ["jwt decoder", "jwt exp checker", "decode jwt token"],
    navLabel: "JWT Decoder",
    privacyNote: "JWT decoding runs locally and does not verify signatures.",
    relatedToolIds: ["base64-encoder-decoder", "unix-timestamp-converter", "json-formatter", "hash-generator"],
    sitemapPriority: 0.9,
    title: "JWT Decoder and Expiration Checker",
  }),
  tool({
    applicationCategory: "DeveloperApplication",
    category: "encoding-security",
    description: "Generate SHA hashes and checksums for text using the browser Web Crypto API.",
    faqs: localFaq,
    guide: [
      {
        title: "Hashing notes",
        bullets: [
          "Use SHA-256 or stronger for modern checksum workflows.",
          "Hashes are one-way fingerprints, not encryption.",
          "Do not use simple hashes for password storage.",
        ],
      },
    ],
    icon: Hash,
    id: "hash-generator",
    keywords: ["sha256 generator", "hash generator", "checksum calculator"],
    navLabel: "Hash",
    privacyNote: "Hashes are generated locally with Web Crypto.",
    relatedToolIds: ["uuid-ulid-generator", "base64-encoder-decoder", "json-diff", "jwt-decoder"],
    sitemapPriority: 0.86,
    title: "Hash Generator",
  }),
  tool({
    applicationCategory: "DeveloperApplication",
    category: "encoding-security",
    description: "Generate UUID v4, ULID, and NanoID-style identifiers for tests, records, and fixtures.",
    faqs: localFaq,
    guide: [
      {
        title: "Identifier choices",
        bullets: [
          "Use UUID v4 for widely supported random IDs.",
          "Use ULID when roughly sortable identifiers help debugging.",
          "Use NanoID-style strings when shorter random IDs are convenient.",
        ],
      },
    ],
    icon: Fingerprint,
    id: "uuid-ulid-generator",
    keywords: ["uuid generator", "ulid generator", "nanoid generator"],
    navLabel: "IDs",
    privacyNote: "Identifiers are generated locally with browser randomness.",
    relatedToolIds: ["hash-generator", "password-generator", "json-formatter", "env-file-checker"],
    sitemapPriority: 0.86,
    title: "UUID, ULID, and NanoID Generator",
  }),
  tool({
    applicationCategory: "DeveloperApplication",
    category: "encoding-security",
    description: "Generate random passwords and passphrases with adjustable length and character sets.",
    faqs: localFaq,
    guide: [
      {
        title: "Password workflow",
        bullets: [
          "Use a password manager for real account credentials.",
          "Prefer longer passphrases when people need to type the value manually.",
          "Do not reuse generated secrets between environments.",
        ],
      },
    ],
    icon: ShieldCheck,
    id: "password-generator",
    keywords: ["password generator", "passphrase generator", "random password"],
    navLabel: "Passwords",
    privacyNote: "Passwords are generated locally and are not stored.",
    relatedToolIds: ["uuid-ulid-generator", "hash-generator", "env-file-checker", "base64-encoder-decoder"],
    sitemapPriority: 0.86,
    title: "Password and Passphrase Generator",
  }),
  tool({
    applicationCategory: "DeveloperApplication",
    category: "text-regex",
    description: "Test JavaScript regular expressions, flags, matches, groups, and replacements.",
    faqs: localFaq,
    guide: [
      {
        title: "Testing advice",
        bullets: [
          "Test positive and negative examples before copying a pattern into validation code.",
          "Keep validation regexes readable; use code for complex parsing.",
          "Use global matching when reviewing all occurrences in a log or sample.",
        ],
      },
    ],
    icon: Regex,
    id: "regex-tester",
    keywords: ["regex tester", "javascript regex tester", "regular expression tester"],
    navLabel: "Regex",
    privacyNote: "The regular expression runs in your browser.",
    relatedToolIds: ["text-diff-checker", "case-converter", "json-formatter", "url-encoder-decoder"],
    sitemapPriority: 0.9,
    title: "JavaScript Regex Tester",
  }),
  tool({
    applicationCategory: "DeveloperApplication",
    category: "text-regex",
    description: "Compare two blocks of text and review added, removed, and unchanged lines.",
    faqs: localFaq,
    guide: [
      {
        title: "Diff uses",
        bullets: [
          "Compare config files before deploying.",
          "Review generated text output against a known-good sample.",
          "Inspect log snippets without installing a desktop diff tool.",
        ],
      },
    ],
    icon: Diff,
    id: "text-diff-checker",
    keywords: ["text diff", "diff checker", "compare text online"],
    navLabel: "Text Diff",
    privacyNote: "Text comparison happens locally in the browser.",
    relatedToolIds: ["json-diff", "case-converter", "markdown-preview", "regex-tester"],
    sitemapPriority: 0.86,
    title: "Text Diff Checker",
  }),
  tool({
    applicationCategory: "UtilitiesApplication",
    category: "text-regex",
    description: "Convert text between camelCase, PascalCase, snake_case, kebab-case, title case, and slugs.",
    faqs: localFaq,
    guide: [
      {
        title: "Naming uses",
        bullets: [
          "Normalize API field names before writing mapping code.",
          "Create slugs for route drafts and documentation headings.",
          "Convert labels into constant names for fixtures or enums.",
        ],
      },
    ],
    icon: Type,
    id: "case-converter",
    keywords: ["case converter", "slug generator", "camelcase converter"],
    navLabel: "Case Converter",
    privacyNote: "Case conversion runs locally.",
    relatedToolIds: ["regex-tester", "text-diff-checker", "markdown-preview", "url-encoder-decoder"],
    sitemapPriority: 0.84,
    title: "Case Converter and Slug Generator",
  }),
  tool({
    applicationCategory: "DeveloperApplication",
    category: "text-regex",
    description: "Preview common Markdown syntax and generate Markdown tables from rows and columns.",
    faqs: localFaq,
    guide: [
      {
        title: "Markdown checks",
        bullets: [
          "Preview README sections before committing.",
          "Build quick tables for docs, issues, and release notes.",
          "Keep headings hierarchical so documentation is easier to scan.",
        ],
      },
    ],
    icon: TextCursorInput,
    id: "markdown-preview",
    keywords: ["markdown preview", "markdown table generator", "readme preview"],
    navLabel: "Markdown",
    privacyNote: "Markdown is rendered locally with a safe limited renderer.",
    relatedToolIds: ["case-converter", "text-diff-checker", "json-to-typescript", "meta-tag-preview"],
    sitemapPriority: 0.82,
    title: "Markdown Preview and Table Generator",
  }),
  tool({
    applicationCategory: "DeveloperApplication",
    category: "web-css",
    description: "Convert colors and check WCAG contrast ratios for text, UI, and design tokens.",
    faqs: localFaq,
    guide: [
      {
        title: "Contrast targets",
        bullets: [
          "Aim for 4.5:1 or higher for normal body text.",
          "Large text generally needs at least 3:1.",
          "Check disabled and secondary UI states separately.",
        ],
      },
    ],
    icon: Palette,
    id: "color-contrast-checker",
    keywords: ["color contrast checker", "wcag contrast", "hex to rgb"],
    navLabel: "Contrast",
    privacyNote: "Color checks are computed locally.",
    relatedToolIds: ["css-clamp-calculator", "px-rem-converter", "meta-tag-preview", "security-headers-checker"],
    sitemapPriority: 0.88,
    title: "Color Contrast Checker",
  }),
  tool({
    applicationCategory: "DeveloperApplication",
    category: "web-css",
    description: "Generate CSS clamp() values for fluid typography and spacing.",
    faqs: localFaq,
    guide: [
      {
        title: "Fluid sizing tips",
        bullets: [
          "Use clamp for display type and larger spacing systems.",
          "Keep body text stable if readability matters more than fluid scale.",
          "Test generated values at the smallest and largest supported viewports.",
        ],
      },
    ],
    icon: Ruler,
    id: "css-clamp-calculator",
    keywords: ["css clamp calculator", "fluid typography calculator", "clamp generator"],
    navLabel: "CSS Clamp",
    privacyNote: "The clamp formula is calculated locally.",
    relatedToolIds: ["px-rem-converter", "color-contrast-checker", "meta-tag-preview", "accessibility-qa-checklist"],
    sitemapPriority: 0.84,
    title: "CSS Clamp Calculator",
  }),
  tool({
    applicationCategory: "DeveloperApplication",
    category: "web-css",
    description: "Convert pixels to rems and rems to pixels with a configurable root font size.",
    faqs: localFaq,
    guide: [
      {
        title: "Conversion notes",
        bullets: [
          "Use rem for scalable spacing and font sizes.",
          "Document the root size used by your design system.",
          "Avoid converting every tiny border or shadow value if px is clearer.",
        ],
      },
    ],
    icon: Shuffle,
    id: "px-rem-converter",
    keywords: ["px to rem", "rem to px", "pixel rem converter"],
    navLabel: "PX/REM",
    privacyNote: "Unit conversion is calculated locally.",
    relatedToolIds: ["css-clamp-calculator", "color-contrast-checker", "case-converter", "meta-tag-preview"],
    sitemapPriority: 0.82,
    title: "PX to REM Converter",
  }),
  tool({
    applicationCategory: "DeveloperApplication",
    category: "web-css",
    description: "Preview title, description, canonical URL, and Open Graph image metadata before publishing.",
    faqs: localFaq,
    guide: [
      {
        title: "Metadata checklist",
        bullets: [
          "Keep titles specific and readable in search results.",
          "Write descriptions that summarize the page, not the entire site.",
          "Use absolute image URLs for social previews when deploying.",
        ],
      },
    ],
    icon: SearchCode,
    id: "meta-tag-preview",
    keywords: ["meta tag preview", "open graph preview", "seo title checker"],
    navLabel: "Meta Preview",
    privacyNote: "Metadata previews are generated locally.",
    relatedToolIds: ["robots-txt-generator", "url-encoder-decoder", "markdown-preview", "performance-budget-checklist"],
    sitemapPriority: 0.84,
    title: "Meta Tag and Open Graph Preview",
  }),
  tool({
    applicationCategory: "DeveloperApplication",
    category: "http-api",
    description: "Search HTTP status codes and review practical meanings for debugging APIs and websites.",
    faqs: localFaq,
    guide: [
      {
        title: "Status code debugging",
        bullets: [
          "Start with the code class: 2xx success, 3xx redirect, 4xx client issue, 5xx server issue.",
          "Log request IDs with failing API responses.",
          "Do not expose internal failure details in public error messages.",
        ],
      },
    ],
    icon: Globe2,
    id: "http-status-codes",
    keywords: ["http status codes", "404 meaning", "http 500 error"],
    navLabel: "HTTP Codes",
    privacyNote: "The HTTP code directory is static reference data.",
    relatedToolIds: ["curl-builder", "cors-checker", "security-headers-checker", "query-string-parser"],
    sitemapPriority: 0.88,
    title: "HTTP Status Code Lookup",
  }),
  tool({
    applicationCategory: "DeveloperApplication",
    category: "http-api",
    description: "Reason through CORS headers, origins, methods, and credential settings without making network requests.",
    faqs: localFaq,
    guide: [
      {
        title: "CORS checklist",
        bullets: [
          "Use a specific Access-Control-Allow-Origin value when credentials are enabled.",
          "Confirm OPTIONS preflight responses include the method and headers you need.",
          "Keep development and production origins explicit.",
        ],
      },
    ],
    icon: ServerCog,
    id: "cors-checker",
    keywords: ["cors checker", "cors header checker", "access control allow origin"],
    navLabel: "CORS",
    privacyNote: "CORS guidance is generated from your local inputs only.",
    relatedToolIds: ["security-headers-checker", "curl-builder", "http-status-codes", "query-string-parser"],
    sitemapPriority: 0.86,
    title: "CORS Header Checker",
  }),
  tool({
    applicationCategory: "DeveloperApplication",
    category: "http-api",
    description: "Paste response headers and review key browser security header recommendations.",
    faqs: localFaq,
    guide: [
      {
        title: "Headers to prioritize",
        bullets: [
          "Use HSTS on HTTPS production domains.",
          "Add a Content-Security-Policy appropriate for your app.",
          "Set X-Content-Type-Options to nosniff.",
        ],
      },
    ],
    icon: ShieldCheck,
    id: "security-headers-checker",
    keywords: ["security headers checker", "content security policy checker", "hsts checker"],
    navLabel: "Security Headers",
    privacyNote: "Headers are inspected locally and are not sent anywhere.",
    relatedToolIds: ["cors-checker", "http-status-codes", "curl-builder", "env-file-checker"],
    sitemapPriority: 0.88,
    title: "Security Headers Checker",
  }),
  tool({
    applicationCategory: "DeveloperApplication",
    category: "http-api",
    description: "Build cURL commands from method, URL, headers, and body fields.",
    faqs: localFaq,
    guide: [
      {
        title: "Command review",
        bullets: [
          "Redact authorization headers before sharing a cURL command.",
          "Quote JSON bodies carefully in shells.",
          "Keep generated examples environment-specific.",
        ],
      },
    ],
    icon: TerminalSquare,
    id: "curl-builder",
    keywords: ["curl builder", "curl command generator", "api request builder"],
    navLabel: "cURL Builder",
    privacyNote: "The cURL command is generated locally.",
    relatedToolIds: ["query-string-parser", "url-encoder-decoder", "cors-checker", "json-formatter"],
    sitemapPriority: 0.86,
    title: "cURL Command Builder",
  }),
  tool({
    applicationCategory: "DeveloperApplication",
    category: "http-api",
    description: "Parse, edit, and rebuild URL query strings with decoded keys and values.",
    faqs: localFaq,
    guide: [
      {
        title: "Query string tips",
        bullets: [
          "Decode query values before comparing tracking parameters.",
          "Remove empty parameters when debugging canonical URLs.",
          "Use repeated keys intentionally for APIs that support arrays.",
        ],
      },
    ],
    icon: ListChecks,
    id: "query-string-parser",
    keywords: ["query string parser", "url parameter parser", "parse query params"],
    navLabel: "Query Parser",
    privacyNote: "Query parsing is local to your browser.",
    relatedToolIds: ["url-encoder-decoder", "curl-builder", "meta-tag-preview", "json-formatter"],
    sitemapPriority: 0.84,
    title: "Query String Parser",
  }),
  tool({
    applicationCategory: "DeveloperApplication",
    category: "devops-time",
    description: "Convert Unix timestamps to local time, UTC time, ISO strings, seconds, and milliseconds.",
    faqs: localFaq,
    guide: [
      {
        title: "Timestamp checks",
        bullets: [
          "Verify whether the source timestamp is in seconds or milliseconds.",
          "Use UTC when comparing server logs across regions.",
          "Check JWT exp claims by converting them from seconds.",
        ],
      },
    ],
    icon: Clock3,
    id: "unix-timestamp-converter",
    keywords: ["unix timestamp converter", "epoch converter", "timestamp to date"],
    navLabel: "Timestamp",
    privacyNote: "Timestamp conversion happens locally.",
    relatedToolIds: ["jwt-decoder", "cron-expression-builder", "json-formatter", "log-triage-checklist"],
    sitemapPriority: 0.88,
    title: "Unix Timestamp Converter",
  }),
  tool({
    applicationCategory: "DeveloperApplication",
    category: "devops-time",
    description: "Build readable cron expressions for common schedules and review what each field means.",
    faqs: localFaq,
    guide: [
      {
        title: "Cron safety",
        bullets: [
          "Confirm whether your platform uses five-field or six-field cron syntax.",
          "Review timezone behavior before scheduling customer-facing jobs.",
          "Use conservative frequencies for expensive background tasks.",
        ],
      },
    ],
    icon: TimerReset,
    id: "cron-expression-builder",
    keywords: ["cron expression builder", "cron generator", "cron every 5 minutes"],
    navLabel: "Cron",
    privacyNote: "Cron expressions are generated locally.",
    relatedToolIds: ["unix-timestamp-converter", "vercel-deployment-checklist", "env-file-checker", "performance-budget-checklist"],
    sitemapPriority: 0.86,
    title: "Cron Expression Builder",
  }),
  tool({
    applicationCategory: "DeveloperApplication",
    category: "devops-time",
    description: "Generate a simple robots.txt file with sitemap, allow, and disallow rules.",
    faqs: localFaq,
    guide: [
      {
        title: "Robots rules",
        bullets: [
          "Robots.txt is a crawl hint, not access control.",
          "Include your sitemap URL when the site is production-ready.",
          "Do not block pages that need to be reviewed for AdSense or indexed for search.",
        ],
      },
    ],
    icon: FileCode2,
    id: "robots-txt-generator",
    keywords: ["robots txt generator", "robots.txt example", "sitemap robots txt"],
    navLabel: "Robots.txt",
    privacyNote: "Robots.txt output is generated locally.",
    relatedToolIds: ["meta-tag-preview", "vercel-deployment-checklist", "website-launch-checklist", "http-status-codes"],
    sitemapPriority: 0.84,
    title: "Robots.txt Generator",
  }),
  tool({
    applicationCategory: "DeveloperApplication",
    category: "devops-time",
    description: "Check pasted .env content for duplicate keys, empty values, invalid names, and risky formatting.",
    faqs: localFaq,
    guide: [
      {
        title: "Env safety",
        bullets: [
          "Never commit real secrets to a public repository.",
          "Keep example env files realistic but fake.",
          "Rotate secrets if they were accidentally pasted into logs or tickets.",
        ],
      },
    ],
    icon: FileCode2,
    id: "env-file-checker",
    keywords: ["env checker", "dotenv validator", ".env file checker"],
    navLabel: ".env Checker",
    privacyNote: "The env file is checked locally. Do not paste real production secrets unless you control the machine.",
    relatedToolIds: ["password-generator", "security-headers-checker", "vercel-deployment-checklist", "api-launch-checklist"],
    sitemapPriority: 0.86,
    title: ".env File Checker",
  }),
];

export const toolMap = new Map(tools.map((item) => [item.id, item]));

export function getTool(id: string) {
  return toolMap.get(id);
}

export function getRelatedTools(tool: ToolDefinition) {
  return tool.relatedToolIds
    .map((id) => toolMap.get(id))
    .filter((related): related is ToolDefinition => Boolean(related));
}

export function getCategory(id: string) {
  return categories.find((category) => category.id === id);
}

export function getToolsByCategory(categoryId: ToolCategoryId) {
  return tools.filter((item) => item.category === categoryId);
}

export type ChecklistDefinition = {
  description: string;
  faqs: FaqItem[];
  id: string;
  intro: string;
  items: string[];
  keywords: string[];
  relatedToolIds: string[];
  sections: GuideSection[];
  sitemapPriority: number;
  title: string;
};

function checklist(input: ChecklistDefinition): ChecklistDefinition {
  return input;
}

export const checklists = [
  checklist({
    description: "A practical pre-launch checklist for SEO, analytics, content, legal pages, performance, and crawlability.",
    faqs: localFaq,
    id: "website-launch-checklist",
    intro:
      "Use this checklist before publishing a new utility site, documentation hub, SaaS landing page, or content project.",
    items: [
      "Canonical URLs are configured for every indexable page.",
      "Sitemap and robots.txt are available.",
      "About, Contact, Privacy Policy, Terms, and Editorial Standards pages are reachable.",
      "Primary tools work without account creation.",
      "Mobile layout has no overlapping text or controls.",
      "Ad slots do not cover inputs, outputs, or navigation.",
      "Search Console and analytics can be added after deployment.",
    ],
    keywords: ["website launch checklist", "seo launch checklist", "new website checklist"],
    relatedToolIds: ["robots-txt-generator", "meta-tag-preview", "color-contrast-checker", "security-headers-checker"],
    sections: [
      {
        title: "Review order",
        bullets: [
          "Start with crawlability and page metadata.",
          "Verify legal and trust pages before applying for ads.",
          "Run a build and mobile QA pass before pointing a domain.",
        ],
      },
    ],
    sitemapPriority: 0.82,
    title: "Website Launch Checklist",
  }),
  checklist({
    description: "Deploy cleaner Vercel projects with environment, build, routing, and performance checks.",
    faqs: localFaq,
    id: "vercel-deployment-checklist",
    intro: "Use this before connecting a repo to Vercel or promoting a preview deployment to production.",
    items: [
      "Production environment variables are set in Vercel, not committed.",
      "Build command and output framework are detected correctly.",
      "Sitemap, robots.txt, and metadata use the production base URL.",
      "Preview and production deployments render the same core pages.",
      "Image, font, and script usage do not block core content.",
      "404 and error states are present.",
    ],
    keywords: ["vercel deployment checklist", "nextjs deploy checklist", "vercel production checklist"],
    relatedToolIds: ["env-file-checker", "robots-txt-generator", "cron-expression-builder", "meta-tag-preview"],
    sections: [
      {
        title: "Deployment notes",
        bullets: [
          "Keep secrets in project settings.",
          "Use preview URLs for QA before production.",
          "Update NEXT_PUBLIC_SITE_URL when assigning a final domain.",
        ],
      },
    ],
    sitemapPriority: 0.8,
    title: "Vercel Deployment Checklist",
  }),
  checklist({
    description: "Plan API launches with auth, errors, CORS, rate limits, examples, and documentation checks.",
    faqs: localFaq,
    id: "api-launch-checklist",
    intro: "Use this when preparing an API endpoint, webhook, internal service, or public integration.",
    items: [
      "Authentication requirements are documented.",
      "Error responses use consistent status codes and messages.",
      "CORS behavior is explicit for browser clients.",
      "Rate limits and retry behavior are described.",
      "Examples include cURL and realistic JSON payloads.",
      "Sensitive fields are redacted from logs.",
    ],
    keywords: ["api launch checklist", "api release checklist", "rest api checklist"],
    relatedToolIds: ["curl-builder", "cors-checker", "http-status-codes", "json-formatter"],
    sections: [
      {
        title: "Release checks",
        bullets: [
          "Test happy paths and failure paths.",
          "Confirm client-visible errors do not leak internals.",
          "Version breaking changes deliberately.",
        ],
      },
    ],
    sitemapPriority: 0.78,
    title: "API Launch Checklist",
  }),
  checklist({
    description: "Review security headers, CSP, HSTS, referrer policy, framing rules, and browser isolation headers.",
    faqs: localFaq,
    id: "security-headers-checklist",
    intro: "Use this to review a production website or API response before launch.",
    items: [
      "Strict-Transport-Security is present on HTTPS production domains.",
      "Content-Security-Policy is scoped to the scripts, styles, images, and connections the site needs.",
      "X-Content-Type-Options is set to nosniff.",
      "Referrer-Policy is deliberate.",
      "Permissions-Policy disables unneeded browser features.",
      "Frame protection is handled with CSP frame-ancestors or X-Frame-Options.",
    ],
    keywords: ["security headers checklist", "csp checklist", "hsts checklist"],
    relatedToolIds: ["security-headers-checker", "cors-checker", "curl-builder", "http-status-codes"],
    sections: [
      {
        title: "Security reminder",
        paragraphs: [
          "Headers are one layer of defense. They should complement framework security, dependency maintenance, input validation, and server-side authorization.",
        ],
      },
    ],
    sitemapPriority: 0.8,
    title: "Security Headers Checklist",
  }),
  checklist({
    description: "A focused pull request checklist for reviewability, tests, rollout risk, and documentation.",
    faqs: localFaq,
    id: "pull-request-checklist",
    intro: "Use this before asking another developer to review a PR.",
    items: [
      "The PR description explains the user-visible change.",
      "Tests cover the risky behavior.",
      "Screenshots or recordings are attached for UI changes.",
      "Migrations and environment variables are documented.",
      "Unrelated formatting or refactors are excluded.",
      "Rollback considerations are clear.",
    ],
    keywords: ["pull request checklist", "pr checklist", "code review checklist"],
    relatedToolIds: ["text-diff-checker", "json-diff", "markdown-preview", "case-converter"],
    sections: [
      {
        title: "Reviewer empathy",
        bullets: [
          "Make the diff smaller when possible.",
          "Call out known tradeoffs.",
          "Link to the ticket or issue driving the change.",
        ],
      },
    ],
    sitemapPriority: 0.78,
    title: "Pull Request Checklist",
  }),
  checklist({
    description: "A code review checklist for correctness, maintainability, security, accessibility, and release risk.",
    faqs: localFaq,
    id: "code-review-checklist",
    intro: "Use this while reviewing backend, frontend, tooling, or documentation changes.",
    items: [
      "The code solves the stated problem without broad unrelated changes.",
      "Edge cases and empty states are handled.",
      "Inputs are validated at trust boundaries.",
      "Tests are meaningful for the behavior changed.",
      "Names, types, and abstractions match the local codebase.",
      "Deployment and rollback risks are understood.",
    ],
    keywords: ["code review checklist", "software review checklist", "developer checklist"],
    relatedToolIds: ["text-diff-checker", "json-diff", "regex-tester", "security-headers-checker"],
    sections: [
      {
        title: "Review priority",
        bullets: [
          "Correctness first.",
          "Security and data integrity next.",
          "Style comments last unless they affect maintainability.",
        ],
      },
    ],
    sitemapPriority: 0.78,
    title: "Code Review Checklist",
  }),
  checklist({
    description: "Check keyboard access, labels, color contrast, focus, content structure, and responsive layout.",
    faqs: localFaq,
    id: "accessibility-qa-checklist",
    intro: "Use this for frontend UI QA before merging or launching.",
    items: [
      "Interactive controls are keyboard reachable.",
      "Inputs have visible labels or accessible names.",
      "Focus states are visible.",
      "Text contrast meets the target for its size.",
      "Headings follow a logical order.",
      "Mobile text and controls do not overlap.",
    ],
    keywords: ["accessibility qa checklist", "a11y checklist", "wcag checklist"],
    relatedToolIds: ["color-contrast-checker", "css-clamp-calculator", "px-rem-converter", "meta-tag-preview"],
    sections: [
      {
        title: "Practical pass",
        bullets: [
          "Tab through the page.",
          "Zoom the browser.",
          "Test narrow mobile width.",
        ],
      },
    ],
    sitemapPriority: 0.78,
    title: "Accessibility QA Checklist",
  }),
  checklist({
    description: "Set practical budgets for JavaScript, images, fonts, third-party scripts, and rendering delays.",
    faqs: localFaq,
    id: "performance-budget-checklist",
    intro: "Use this before a site accumulates too much JavaScript or third-party weight.",
    items: [
      "Critical pages render useful content without waiting on ads or analytics.",
      "Images are appropriately sized and compressed.",
      "Client components are limited to interactive surfaces.",
      "Third-party scripts are reviewed before launch.",
      "Large dependencies are justified by user value.",
      "Mobile performance is checked separately from desktop.",
    ],
    keywords: ["performance budget checklist", "web performance checklist", "core web vitals checklist"],
    relatedToolIds: ["css-clamp-calculator", "meta-tag-preview", "vercel-deployment-checklist", "website-launch-checklist"],
    sections: [
      {
        title: "Budget examples",
        bullets: [
          "Keep interaction scripts focused.",
          "Prefer static data for evergreen tools.",
          "Load ads in a way that does not block tool use.",
        ],
      },
    ],
    sitemapPriority: 0.78,
    title: "Performance Budget Checklist",
  }),
  checklist({
    description: "Avoid leaking secrets and keep local, preview, and production environment files understandable.",
    faqs: localFaq,
    id: "env-safety-checklist",
    intro: "Use this when adding a new env var or preparing a repository for public hosting.",
    items: [
      ".env files are ignored by git.",
      ".env.example contains fake but useful placeholder values.",
      "Secret names clearly describe their service and environment.",
      "Client-exposed variables are intentionally prefixed.",
      "Old secrets are rotated after accidental exposure.",
      "Production secrets live in the deployment platform.",
    ],
    keywords: ["env safety checklist", "dotenv checklist", "environment variable checklist"],
    relatedToolIds: ["env-file-checker", "password-generator", "vercel-deployment-checklist", "security-headers-checker"],
    sections: [
      {
        title: "Naming tip",
        paragraphs: [
          "A clear variable name is a small maintenance gift. Prefer names that identify the service, permission, and public/private exposure.",
        ],
      },
    ],
    sitemapPriority: 0.78,
    title: ".env Safety Checklist",
  }),
  checklist({
    description: "Evaluate packages before adding dependencies to production projects.",
    faqs: localFaq,
    id: "package-selection-checklist",
    intro: "Use this before installing a dependency that will ship to users or run in production.",
    items: [
      "The package solves enough complexity to justify dependency risk.",
      "License is compatible with the project.",
      "Maintenance history looks active enough for the use case.",
      "Bundle size impact is acceptable.",
      "Security advisories are reviewed.",
      "A native platform or framework API would not be simpler.",
    ],
    keywords: ["package selection checklist", "npm package checklist", "dependency checklist"],
    relatedToolIds: ["hash-generator", "json-formatter", "performance-budget-checklist", "code-review-checklist"],
    sections: [
      {
        title: "Dependency rule",
        paragraphs: [
          "Dependencies are often worth it, but every one becomes part of your maintenance surface. Add them deliberately.",
        ],
      },
    ],
    sitemapPriority: 0.76,
    title: "Package Selection Checklist",
  }),
  checklist({
    description: "A debugging checklist for logs, incidents, stack traces, timestamps, user reports, and request IDs.",
    faqs: localFaq,
    id: "log-triage-checklist",
    intro: "Use this when you need to turn noisy logs into a focused debugging path.",
    items: [
      "Capture the exact timestamp and timezone.",
      "Find the request ID or user/session identifier.",
      "Separate first failure from follow-on errors.",
      "Compare a healthy request to the failing request.",
      "Redact secrets before sharing logs.",
      "Write down the suspected blast radius.",
    ],
    keywords: ["log triage checklist", "debugging checklist", "incident triage checklist"],
    relatedToolIds: ["unix-timestamp-converter", "text-diff-checker", "json-formatter", "regex-tester"],
    sections: [
      {
        title: "Triage habit",
        paragraphs: [
          "Good debugging reduces uncertainty one fact at a time. Preserve the evidence before changing the system.",
        ],
      },
    ],
    sitemapPriority: 0.76,
    title: "Log Triage Checklist",
  }),
] satisfies ChecklistDefinition[];

export const checklistMap = new Map(checklists.map((item) => [item.id, item]));

export function getChecklist(id: string) {
  return checklistMap.get(id);
}
