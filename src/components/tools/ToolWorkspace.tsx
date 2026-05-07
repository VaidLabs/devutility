"use client";

import { useMemo, useState } from "react";
import { Check, Copy, RefreshCcw, Wand2 } from "lucide-react";
import {
  analyzeEnv,
  buildCurl,
  checkSecurityHeaders,
  contrastRatio,
  convertCases,
  cssClamp,
  decodeJwt,
  diffJson,
  generateNanoId,
  generateUlid,
  httpStatuses,
  jsonStats,
  jsonToCsv,
  jsonToTypeScript,
  lineDiff,
  normalizeHex,
  rgbString,
  sortJsonKeys,
} from "@/lib/tool-utils";

type ToolWorkspaceProps = {
  toolId: string;
};

const sampleJson = JSON.stringify(
  {
    active: true,
    profile: { id: 42, role: "admin", tags: ["developer", "reviewer"] },
    updatedAt: "2026-05-07T12:00:00Z",
  },
  null,
  2,
);

const sampleArrayJson = JSON.stringify(
  [
    { id: 1, name: "Ada", role: "Engineer", team: { name: "Platform" } },
    { id: 2, name: "Grace", role: "Reviewer", team: { name: "Security" } },
  ],
  null,
  2,
);

function parseJson(value: string) {
  return JSON.parse(value) as unknown;
}

function encodeBase64(value: string) {
  const bytes = new TextEncoder().encode(value);
  let binary = "";
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });
  return btoa(binary);
}

function decodeBase64(value: string) {
  const binary = atob(value.trim());
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function cx(...classes: (false | null | string | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

function ToolButton({
  children,
  onClick,
  variant = "primary",
}: {
  children: React.ReactNode;
  onClick: () => void;
  variant?: "primary" | "secondary";
}) {
  return (
    <button className={cx("tool-button", variant === "secondary" && "tool-button-secondary")} onClick={onClick} type="button">
      {children}
    </button>
  );
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1300);
  }

  return (
    <button className="icon-button" onClick={copy} title={copied ? "Copied" : "Copy"} type="button">
      {copied ? <Check aria-hidden="true" size={18} /> : <Copy aria-hidden="true" size={18} />}
    </button>
  );
}

function FieldLabel({ children }: { children: React.ReactNode }) {
  return <label className="field-label">{children}</label>;
}

function OutputBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="output-box">
      <div className="mb-2 flex items-center justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
        <CopyButton text={value} />
      </div>
      <pre>{value || "Output will appear here."}</pre>
    </div>
  );
}

function ErrorNote({ error }: { error?: string }) {
  if (!error) return null;
  return <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p>;
}

export function ToolWorkspace({ toolId }: ToolWorkspaceProps) {
  switch (toolId) {
    case "json-formatter":
      return <JsonFormatterTool />;
    case "json-to-typescript":
      return <JsonToTypeScriptTool />;
    case "json-to-csv":
      return <JsonToCsvTool />;
    case "json-diff":
      return <JsonDiffTool />;
    case "base64-encoder-decoder":
      return <Base64Tool />;
    case "url-encoder-decoder":
      return <UrlTool />;
    case "jwt-decoder":
      return <JwtTool />;
    case "hash-generator":
      return <HashTool />;
    case "uuid-ulid-generator":
      return <IdTool />;
    case "password-generator":
      return <PasswordTool />;
    case "regex-tester":
      return <RegexTool />;
    case "text-diff-checker":
      return <TextDiffTool />;
    case "case-converter":
      return <CaseTool />;
    case "markdown-preview":
      return <MarkdownTool />;
    case "color-contrast-checker":
      return <ColorTool />;
    case "css-clamp-calculator":
      return <ClampTool />;
    case "px-rem-converter":
      return <PxRemTool />;
    case "meta-tag-preview":
      return <MetaPreviewTool />;
    case "http-status-codes":
      return <HttpStatusTool />;
    case "cors-checker":
      return <CorsTool />;
    case "security-headers-checker":
      return <SecurityHeadersTool />;
    case "curl-builder":
      return <CurlTool />;
    case "query-string-parser":
      return <QueryTool />;
    case "unix-timestamp-converter":
      return <TimestampTool />;
    case "cron-expression-builder":
      return <CronTool />;
    case "robots-txt-generator":
      return <RobotsTool />;
    case "env-file-checker":
      return <EnvTool />;
    default:
      return <div className="tool-panel">Tool not found.</div>;
  }
}

function JsonFormatterTool() {
  const [input, setInput] = useState(sampleJson);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const stats = useMemo(() => {
    try {
      return jsonStats(parseJson(input));
    } catch {
      return null;
    }
  }, [input]);

  function run(mode: "format" | "minify" | "sort") {
    try {
      setError("");
      const parsed = parseJson(input);
      const next = mode === "sort" ? sortJsonKeys(parsed) : parsed;
      setOutput(JSON.stringify(next, null, mode === "minify" ? 0 : 2));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Invalid JSON.");
    }
  }

  return (
    <div className="tool-panel">
      <div className="tool-grid">
        <div>
          <FieldLabel>JSON input</FieldLabel>
          <textarea className="tool-textarea min-h-[360px]" value={input} onChange={(event) => setInput(event.target.value)} />
          <div className="mt-3 flex flex-wrap gap-2">
            <ToolButton onClick={() => run("format")}>Format</ToolButton>
            <ToolButton onClick={() => run("minify")} variant="secondary">Minify</ToolButton>
            <ToolButton onClick={() => run("sort")} variant="secondary">Sort keys</ToolButton>
            <ToolButton onClick={() => setInput(sampleJson)} variant="secondary">
              <RefreshCcw aria-hidden="true" size={16} /> Sample
            </ToolButton>
          </div>
          <ErrorNote error={error} />
          {stats ? (
            <div className="mt-4 grid grid-cols-2 gap-2 text-sm sm:grid-cols-4">
              {Object.entries(stats).map(([key, value]) => (
                <div className="rounded-lg bg-slate-100 p-3" key={key}>
                  <p className="text-xs uppercase text-slate-500">{key}</p>
                  <p className="text-lg font-semibold text-slate-950">{value}</p>
                </div>
              ))}
            </div>
          ) : null}
        </div>
        <OutputBox label="Formatted output" value={output} />
      </div>
    </div>
  );
}

function JsonToTypeScriptTool() {
  const [input, setInput] = useState(sampleJson);
  const [rootName, setRootName] = useState("ApiResponse");
  const result = useMemo(() => {
    try {
      return { error: "", output: jsonToTypeScript(parseJson(input), rootName || "Root") };
    } catch (caught) {
      return { error: caught instanceof Error ? caught.message : "Invalid JSON.", output: "" };
    }
  }, [input, rootName]);

  return (
    <div className="tool-panel">
      <div className="tool-grid">
        <div>
          <FieldLabel>Root interface name</FieldLabel>
          <input className="tool-input" value={rootName} onChange={(event) => setRootName(event.target.value)} />
          <FieldLabel>JSON sample</FieldLabel>
          <textarea className="tool-textarea min-h-[320px]" value={input} onChange={(event) => setInput(event.target.value)} />
          <ErrorNote error={result.error} />
        </div>
        <OutputBox label="TypeScript output" value={result.output} />
      </div>
    </div>
  );
}

function JsonToCsvTool() {
  const [input, setInput] = useState(sampleArrayJson);
  const result = useMemo(() => {
    try {
      return { error: "", output: jsonToCsv(parseJson(input)) };
    } catch (caught) {
      return { error: caught instanceof Error ? caught.message : "Invalid JSON.", output: "" };
    }
  }, [input]);

  return (
    <div className="tool-panel">
      <div className="tool-grid">
        <div>
          <FieldLabel>JSON array or object</FieldLabel>
          <textarea className="tool-textarea min-h-[360px]" value={input} onChange={(event) => setInput(event.target.value)} />
          <ErrorNote error={result.error} />
        </div>
        <OutputBox label="CSV output" value={result.output} />
      </div>
    </div>
  );
}

function JsonDiffTool() {
  const [left, setLeft] = useState(sampleJson);
  const [right, setRight] = useState(JSON.stringify({ active: false, profile: { id: 42, role: "owner" }, createdAt: "2026-05-07" }, null, 2));
  const result = useMemo(() => {
    try {
      return { diff: diffJson(parseJson(left), parseJson(right)), error: "" };
    } catch (caught) {
      return { diff: [], error: caught instanceof Error ? caught.message : "Invalid JSON." };
    }
  }, [left, right]);

  return (
    <div className="tool-panel">
      <div className="grid gap-4 lg:grid-cols-2">
        <div>
          <FieldLabel>Before JSON</FieldLabel>
          <textarea className="tool-textarea min-h-[260px]" value={left} onChange={(event) => setLeft(event.target.value)} />
        </div>
        <div>
          <FieldLabel>After JSON</FieldLabel>
          <textarea className="tool-textarea min-h-[260px]" value={right} onChange={(event) => setRight(event.target.value)} />
        </div>
      </div>
      <ErrorNote error={result.error} />
      <div className="mt-5 rounded-lg border border-slate-200">
        {result.diff.length ? result.diff.map((entry) => (
          <div className="grid gap-2 border-b border-slate-200 p-4 text-sm last:border-b-0 md:grid-cols-[120px_1fr_1fr]" key={`${entry.type}-${entry.path}`}>
            <span className={cx("status-pill", entry.type === "added" && "status-added", entry.type === "removed" && "status-removed")}>{entry.type}</span>
            <code className="text-slate-800">{entry.path}</code>
            <code className="break-all text-slate-600">{JSON.stringify(entry.after ?? entry.before)}</code>
          </div>
        )) : <p className="p-4 text-sm text-slate-600">No differences found.</p>}
      </div>
    </div>
  );
}

function Base64Tool() {
  const [input, setInput] = useState("DevUtility handles Unicode safely.");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  function run(mode: "decode" | "encode") {
    try {
      setError("");
      setOutput(mode === "encode" ? encodeBase64(input) : decodeBase64(input));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to decode Base64.");
    }
  }

  return (
    <div className="tool-panel">
      <div className="tool-grid">
        <div>
          <FieldLabel>Input</FieldLabel>
          <textarea className="tool-textarea min-h-[280px]" value={input} onChange={(event) => setInput(event.target.value)} />
          <div className="mt-3 flex flex-wrap gap-2">
            <ToolButton onClick={() => run("encode")}>Encode</ToolButton>
            <ToolButton onClick={() => run("decode")} variant="secondary">Decode</ToolButton>
          </div>
          <ErrorNote error={error} />
        </div>
        <OutputBox label="Result" value={output} />
      </div>
    </div>
  );
}

function UrlTool() {
  const [input, setInput] = useState("name=DevUtility & mode=private tools");
  const encoded = useMemo(() => encodeURIComponent(input), [input]);
  const decoded = useMemo(() => {
    try {
      return decodeURIComponent(input);
    } catch {
      return "Input is not valid percent-encoded text.";
    }
  }, [input]);

  return (
    <div className="tool-panel">
      <FieldLabel>URL component or encoded value</FieldLabel>
      <textarea className="tool-textarea min-h-[180px]" value={input} onChange={(event) => setInput(event.target.value)} />
      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <OutputBox label="Encoded" value={encoded} />
        <OutputBox label="Decoded" value={decoded} />
      </div>
    </div>
  );
}

function JwtTool() {
  const [token, setToken] = useState("");
  const result = useMemo(() => {
    if (!token.trim()) return null;
    try {
      return { error: "", value: decodeJwt(token) };
    } catch (caught) {
      return { error: caught instanceof Error ? caught.message : "Invalid JWT.", value: null };
    }
  }, [token]);

  return (
    <div className="tool-panel">
      <FieldLabel>JWT token</FieldLabel>
      <textarea className="tool-textarea min-h-[150px]" placeholder="Paste a JWT. Signature is decoded but not verified." value={token} onChange={(event) => setToken(event.target.value)} />
      <ErrorNote error={result?.error} />
      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <OutputBox label="Header" value={result?.value ? JSON.stringify(result.value.header, null, 2) : ""} />
        <OutputBox label="Payload" value={result?.value ? JSON.stringify(result.value.payload, null, 2) : ""} />
      </div>
      {result?.value ? (
        <div className="mt-4 rounded-lg bg-slate-100 p-4 text-sm text-slate-700">
          Expired: <strong>{String(result.value.status.expired)}</strong>
          {" | "}Seconds until expiration: <strong>{result.value.status.secondsUntilExpiration ?? "not provided"}</strong>
        </div>
      ) : null}
    </div>
  );
}

function HashTool() {
  const [input, setInput] = useState("hash this text");
  const [algorithm, setAlgorithm] = useState("SHA-256");
  const [output, setOutput] = useState("");

  async function hash() {
    const digest = await crypto.subtle.digest(algorithm, new TextEncoder().encode(input));
    const hex = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
    setOutput(hex);
  }

  return (
    <div className="tool-panel">
      <div className="tool-grid">
        <div>
          <FieldLabel>Algorithm</FieldLabel>
          <select className="tool-input" value={algorithm} onChange={(event) => setAlgorithm(event.target.value)}>
            {["SHA-1", "SHA-256", "SHA-384", "SHA-512"].map((item) => <option key={item}>{item}</option>)}
          </select>
          <FieldLabel>Text</FieldLabel>
          <textarea className="tool-textarea min-h-[240px]" value={input} onChange={(event) => setInput(event.target.value)} />
          <div className="mt-3">
            <ToolButton onClick={hash}><Wand2 aria-hidden="true" size={16} /> Generate hash</ToolButton>
          </div>
        </div>
        <OutputBox label="Hash" value={output} />
      </div>
    </div>
  );
}

function IdTool() {
  const [count, setCount] = useState(8);
  const [size, setSize] = useState(21);
  const [output, setOutput] = useState("");

  function generate(kind: "nanoid" | "ulid" | "uuid") {
    const ids = Array.from({ length: count }, () => {
      if (kind === "uuid") return crypto.randomUUID();
      if (kind === "ulid") return generateUlid();
      return generateNanoId(size);
    });
    setOutput(ids.join("\n"));
  }

  return (
    <div className="tool-panel">
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <FieldLabel>How many IDs?</FieldLabel>
          <input className="tool-input" min={1} max={100} type="number" value={count} onChange={(event) => setCount(Number(event.target.value))} />
        </div>
        <div>
          <FieldLabel>NanoID length</FieldLabel>
          <input className="tool-input" min={6} max={64} type="number" value={size} onChange={(event) => setSize(Number(event.target.value))} />
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <ToolButton onClick={() => generate("uuid")}>UUID v4</ToolButton>
        <ToolButton onClick={() => generate("ulid")} variant="secondary">ULID</ToolButton>
        <ToolButton onClick={() => generate("nanoid")} variant="secondary">NanoID</ToolButton>
      </div>
      <div className="mt-5">
        <OutputBox label="Generated IDs" value={output} />
      </div>
    </div>
  );
}

function PasswordTool() {
  const [length, setLength] = useState(24);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [output, setOutput] = useState("");

  function generate() {
    const alphabet = `ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789${includeSymbols ? "!@#$%^&*_-+=" : ""}`;
    const random = new Uint8Array(length);
    crypto.getRandomValues(random);
    setOutput(Array.from(random, (byte) => alphabet[byte % alphabet.length]).join(""));
  }

  return (
    <div className="tool-panel">
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <FieldLabel>Length</FieldLabel>
          <input className="tool-input" min={12} max={96} type="number" value={length} onChange={(event) => setLength(Number(event.target.value))} />
        </div>
        <label className="mt-7 flex items-center gap-2 text-sm font-medium text-slate-700">
          <input checked={includeSymbols} onChange={(event) => setIncludeSymbols(event.target.checked)} type="checkbox" />
          Include symbols
        </label>
      </div>
      <div className="mt-4">
        <ToolButton onClick={generate}><Wand2 aria-hidden="true" size={16} /> Generate password</ToolButton>
      </div>
      <div className="mt-5">
        <OutputBox label="Password" value={output} />
      </div>
    </div>
  );
}

function RegexTool() {
  const [pattern, setPattern] = useState("\\b\\w+@\\w+\\.\\w+\\b");
  const [flags, setFlags] = useState("gi");
  const [text, setText] = useState("Contact hello@example.com or support@devutility.dev.");
  const [replacement, setReplacement] = useState("[email]");
  const result = useMemo(() => {
    try {
      const regex = new RegExp(pattern, flags);
      const matches = Array.from(text.matchAll(flags.includes("g") ? regex : new RegExp(pattern, `${flags}g`)));
      return {
        error: "",
        matches,
        replaced: text.replace(regex, replacement),
      };
    } catch (caught) {
      return { error: caught instanceof Error ? caught.message : "Invalid regular expression.", matches: [], replaced: "" };
    }
  }, [flags, pattern, replacement, text]);

  return (
    <div className="tool-panel">
      <div className="grid gap-4 md:grid-cols-[1fr_140px]">
        <div>
          <FieldLabel>Pattern</FieldLabel>
          <input className="tool-input font-mono" value={pattern} onChange={(event) => setPattern(event.target.value)} />
        </div>
        <div>
          <FieldLabel>Flags</FieldLabel>
          <input className="tool-input font-mono" value={flags} onChange={(event) => setFlags(event.target.value)} />
        </div>
      </div>
      <FieldLabel>Test text</FieldLabel>
      <textarea className="tool-textarea min-h-[180px]" value={text} onChange={(event) => setText(event.target.value)} />
      <FieldLabel>Replacement</FieldLabel>
      <input className="tool-input" value={replacement} onChange={(event) => setReplacement(event.target.value)} />
      <ErrorNote error={result.error} />
      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <OutputBox label={`${result.matches.length} matches`} value={result.matches.map((match) => `${match.index}: ${match[0]}`).join("\n")} />
        <OutputBox label="Replacement preview" value={result.replaced} />
      </div>
    </div>
  );
}

function TextDiffTool() {
  const [left, setLeft] = useState("alpha\nbravo\ncharlie");
  const [right, setRight] = useState("alpha\nbravo changed\ncharlie\ndelta");
  const diff = useMemo(() => lineDiff(left, right), [left, right]);

  return (
    <div className="tool-panel">
      <div className="grid gap-4 lg:grid-cols-2">
        <div>
          <FieldLabel>Original text</FieldLabel>
          <textarea className="tool-textarea min-h-[220px]" value={left} onChange={(event) => setLeft(event.target.value)} />
        </div>
        <div>
          <FieldLabel>Changed text</FieldLabel>
          <textarea className="tool-textarea min-h-[220px]" value={right} onChange={(event) => setRight(event.target.value)} />
        </div>
      </div>
      <div className="mt-5 overflow-hidden rounded-lg border border-slate-200 font-mono text-sm">
        {diff.map((line, index) => (
          <div className={cx("px-3 py-2", line.type === "same" && "bg-white", line.type === "added" && "bg-emerald-50 text-emerald-900", line.type === "removed" && "bg-rose-50 text-rose-900")} key={`${index}-${line.type}`}>
            {line.type === "added" ? "+" : line.type === "removed" ? "-" : " "} {line.right ?? line.left}
          </div>
        ))}
      </div>
    </div>
  );
}

function CaseTool() {
  const [input, setInput] = useState("Developer utility site launch checklist");
  const cases = useMemo(() => convertCases(input), [input]);

  return (
    <div className="tool-panel">
      <FieldLabel>Text</FieldLabel>
      <input className="tool-input" value={input} onChange={(event) => setInput(event.target.value)} />
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {Object.entries(cases).map(([label, value]) => (
          <OutputBox key={label} label={label} value={value} />
        ))}
      </div>
    </div>
  );
}

function MarkdownTool() {
  const [markdown, setMarkdown] = useState("# Release Notes\n\n- Added JSON tools\n- Added launch checklist\n\n`pnpm build`");
  const [columns, setColumns] = useState("Tool,Status,Owner");
  const [rows, setRows] = useState("JSON Formatter,Ready,Dev\nCORS Checker,Review,Dev");
  const table = useMemo(() => {
    const heads = columns.split(",").map((item) => item.trim()).filter(Boolean);
    const body = rows.split(/\r?\n/).map((line) => line.split(",").map((item) => item.trim()));
    if (!heads.length) return "";
    return [
      `| ${heads.join(" | ")} |`,
      `| ${heads.map(() => "---").join(" | ")} |`,
      ...body.map((line) => `| ${heads.map((_, index) => line[index] ?? "").join(" | ")} |`),
    ].join("\n");
  }, [columns, rows]);

  return (
    <div className="tool-panel">
      <div className="tool-grid">
        <div>
          <FieldLabel>Markdown</FieldLabel>
          <textarea className="tool-textarea min-h-[280px]" value={markdown} onChange={(event) => setMarkdown(event.target.value)} />
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">Safe preview</p>
          <MarkdownPreview value={markdown} />
        </div>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div>
          <FieldLabel>Table columns</FieldLabel>
          <input className="tool-input" value={columns} onChange={(event) => setColumns(event.target.value)} />
          <FieldLabel>Rows, comma separated</FieldLabel>
          <textarea className="tool-textarea min-h-[130px]" value={rows} onChange={(event) => setRows(event.target.value)} />
        </div>
        <OutputBox label="Markdown table" value={table} />
      </div>
    </div>
  );
}

function MarkdownPreview({ value }: { value: string }) {
  return (
    <div className="prose-lite">
      {value.split(/\r?\n/).map((line, index) => {
        if (line.startsWith("# ")) return <h1 key={index}>{line.slice(2)}</h1>;
        if (line.startsWith("## ")) return <h2 key={index}>{line.slice(3)}</h2>;
        if (line.startsWith("- ")) return <p className="pl-4" key={index}>- {line.slice(2)}</p>;
        if (line.startsWith("`") && line.endsWith("`")) return <code key={index}>{line.slice(1, -1)}</code>;
        if (!line.trim()) return <div className="h-3" key={index} />;
        return <p key={index}>{line}</p>;
      })}
    </div>
  );
}

function ColorTool() {
  const [foreground, setForeground] = useState("#111827");
  const [background, setBackground] = useState("#ffffff");
  const result = useMemo(() => {
    try {
      const fg = normalizeHex(foreground);
      const bg = normalizeHex(background);
      const ratio = contrastRatio(fg, bg);
      return { bg, error: "", fg, ratio };
    } catch (caught) {
      return { bg: "", error: caught instanceof Error ? caught.message : "Invalid color.", fg: "", ratio: 0 };
    }
  }, [background, foreground]);

  return (
    <div className="tool-panel">
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <FieldLabel>Foreground</FieldLabel>
          <input className="tool-input font-mono" value={foreground} onChange={(event) => setForeground(event.target.value)} />
        </div>
        <div>
          <FieldLabel>Background</FieldLabel>
          <input className="tool-input font-mono" value={background} onChange={(event) => setBackground(event.target.value)} />
        </div>
      </div>
      <ErrorNote error={result.error} />
      {result.fg ? (
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          <div className="rounded-lg border border-slate-200 p-6" style={{ backgroundColor: result.bg, color: result.fg }}>
            <p className="text-2xl font-semibold">Readable sample text</p>
            <p className="mt-2 text-base">This preview uses the colors entered above.</p>
          </div>
          <div className="rounded-lg bg-slate-100 p-5">
            <p className="text-sm text-slate-600">Contrast ratio</p>
            <p className="mt-1 text-4xl font-semibold text-slate-950">{result.ratio.toFixed(2)}:1</p>
            <p className="mt-3 text-sm text-slate-700">
              Normal text: <strong>{result.ratio >= 4.5 ? "Pass" : "Fail"}</strong> | Large text:{" "}
              <strong>{result.ratio >= 3 ? "Pass" : "Fail"}</strong>
            </p>
            <p className="mt-3 font-mono text-sm text-slate-700">{result.fg} | {rgbString(result.fg)}</p>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function ClampTool() {
  const [minPx, setMinPx] = useState(18);
  const [maxPx, setMaxPx] = useState(42);
  const [minViewport, setMinViewport] = useState(360);
  const [maxViewport, setMaxViewport] = useState(1280);
  const [rootPx, setRootPx] = useState(16);
  const output = cssClamp({ maxPx, maxViewport, minPx, minViewport, rootPx });

  return (
    <div className="tool-panel">
      <div className="grid gap-4 md:grid-cols-5">
        {[
          ["Min px", minPx, setMinPx],
          ["Max px", maxPx, setMaxPx],
          ["Min viewport", minViewport, setMinViewport],
          ["Max viewport", maxViewport, setMaxViewport],
          ["Root px", rootPx, setRootPx],
        ].map(([label, value, setter]) => (
          <div key={String(label)}>
            <FieldLabel>{label as string}</FieldLabel>
            <input className="tool-input" type="number" value={value as number} onChange={(event) => (setter as (value: number) => void)(Number(event.target.value))} />
          </div>
        ))}
      </div>
      <div className="mt-5">
        <OutputBox label="CSS clamp" value={`font-size: ${output};`} />
      </div>
    </div>
  );
}

function PxRemTool() {
  const [px, setPx] = useState(24);
  const [rem, setRem] = useState(1.5);
  const [root, setRoot] = useState(16);

  return (
    <div className="tool-panel">
      <div className="grid gap-4 md:grid-cols-3">
        <div>
          <FieldLabel>Root px</FieldLabel>
          <input className="tool-input" type="number" value={root} onChange={(event) => setRoot(Number(event.target.value))} />
        </div>
        <div>
          <FieldLabel>Pixels</FieldLabel>
          <input className="tool-input" type="number" value={px} onChange={(event) => setPx(Number(event.target.value))} />
          <p className="mt-2 text-sm text-slate-600">{(px / root).toFixed(4)}rem</p>
        </div>
        <div>
          <FieldLabel>REMs</FieldLabel>
          <input className="tool-input" type="number" value={rem} onChange={(event) => setRem(Number(event.target.value))} />
          <p className="mt-2 text-sm text-slate-600">{(rem * root).toFixed(2)}px</p>
        </div>
      </div>
    </div>
  );
}

function MetaPreviewTool() {
  const [title, setTitle] = useState("JSON Formatter - DevUtility");
  const [description, setDescription] = useState("Format, validate, minify, and sort JSON locally in your browser.");
  const [url, setUrl] = useState("https://devutility.vercel.app/json-formatter");
  const [image, setImage] = useState("https://devutility.vercel.app/brand/og.png");
  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
  ].join("\n");

  return (
    <div className="tool-panel">
      <div className="tool-grid">
        <div>
          <FieldLabel>Title</FieldLabel>
          <input className="tool-input" value={title} onChange={(event) => setTitle(event.target.value)} />
          <FieldLabel>Description</FieldLabel>
          <textarea className="tool-textarea min-h-[110px]" value={description} onChange={(event) => setDescription(event.target.value)} />
          <FieldLabel>Canonical URL</FieldLabel>
          <input className="tool-input" value={url} onChange={(event) => setUrl(event.target.value)} />
          <FieldLabel>Image URL</FieldLabel>
          <input className="tool-input" value={image} onChange={(event) => setImage(event.target.value)} />
        </div>
        <div>
          <div className="rounded-lg border border-slate-200 bg-white p-5">
            <p className="text-xs uppercase text-slate-500">Search preview</p>
            <p className="mt-2 text-lg text-blue-700">{title}</p>
            <p className="text-sm text-emerald-700">{url}</p>
            <p className="mt-1 text-sm leading-6 text-slate-600">{description}</p>
          </div>
          <div className="mt-4">
            <OutputBox label="Meta tags" value={tags} />
          </div>
        </div>
      </div>
    </div>
  );
}

function HttpStatusTool() {
  const [query, setQuery] = useState("");
  const rows = httpStatuses.filter(([code, title, summary]) => `${code} ${title} ${summary}`.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="tool-panel">
      <FieldLabel>Search by code or phrase</FieldLabel>
      <input className="tool-input" placeholder="404, redirect, gateway..." value={query} onChange={(event) => setQuery(event.target.value)} />
      <div className="mt-5 grid gap-3">
        {rows.map(([code, title, summary]) => (
          <div className="rounded-lg border border-slate-200 bg-white p-4" key={code}>
            <p className="font-mono text-sm font-semibold text-emerald-700">{code}</p>
            <h3 className="mt-1 text-base font-semibold text-slate-950">{title}</h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">{summary}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function CorsTool() {
  const [requestOrigin, setRequestOrigin] = useState("https://app.example.com");
  const [allowedOrigin, setAllowedOrigin] = useState("https://app.example.com");
  const [credentials, setCredentials] = useState(true);
  const [method, setMethod] = useState("POST");
  const wildcardWithCredentials = credentials && allowedOrigin.trim() === "*";
  const allowed = allowedOrigin.trim() === "*" || allowedOrigin.trim() === requestOrigin.trim();

  return (
    <div className="tool-panel">
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <FieldLabel>Request Origin</FieldLabel>
          <input className="tool-input" value={requestOrigin} onChange={(event) => setRequestOrigin(event.target.value)} />
        </div>
        <div>
          <FieldLabel>Access-Control-Allow-Origin</FieldLabel>
          <input className="tool-input" value={allowedOrigin} onChange={(event) => setAllowedOrigin(event.target.value)} />
        </div>
        <div>
          <FieldLabel>Method</FieldLabel>
          <select className="tool-input" value={method} onChange={(event) => setMethod(event.target.value)}>
            {["GET", "POST", "PUT", "PATCH", "DELETE"].map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>
        <label className="mt-7 flex items-center gap-2 text-sm font-medium text-slate-700">
          <input checked={credentials} onChange={(event) => setCredentials(event.target.checked)} type="checkbox" />
          Request includes credentials
        </label>
      </div>
      <div className={cx("mt-5 rounded-lg border p-4", wildcardWithCredentials || !allowed ? "border-rose-200 bg-rose-50" : "border-emerald-200 bg-emerald-50")}>
        <p className="font-semibold">{wildcardWithCredentials ? "Invalid credentialed CORS response" : allowed ? "Origin looks allowed" : "Origin will be blocked"}</p>
        <p className="mt-2 text-sm leading-6">
          {wildcardWithCredentials
            ? "Browsers reject wildcard Access-Control-Allow-Origin when credentials are included."
            : allowed
              ? `The browser can proceed if the preflight allows ${method} and requested headers.`
              : "The allowed origin does not match the requesting origin."}
        </p>
      </div>
      <OutputBox
        label="Suggested headers"
        value={[
          `Access-Control-Allow-Origin: ${credentials ? requestOrigin : allowedOrigin}`,
          `Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS`,
          "Access-Control-Allow-Headers: Content-Type, Authorization",
          credentials ? "Access-Control-Allow-Credentials: true" : "",
        ].filter(Boolean).join("\n")}
      />
    </div>
  );
}

function SecurityHeadersTool() {
  const [headers, setHeaders] = useState("content-type: text/html; charset=utf-8\nx-content-type-options: nosniff\nreferrer-policy: strict-origin-when-cross-origin");
  const checks = useMemo(() => checkSecurityHeaders(headers), [headers]);

  return (
    <div className="tool-panel">
      <FieldLabel>Response headers</FieldLabel>
      <textarea className="tool-textarea min-h-[190px]" value={headers} onChange={(event) => setHeaders(event.target.value)} />
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {checks.map((check) => (
          <div className={cx("rounded-lg border p-4", check.present ? "border-emerald-200 bg-emerald-50" : "border-amber-200 bg-amber-50")} key={check.key}>
            <p className="font-semibold text-slate-950">{check.label}</p>
            <p className="mt-1 text-sm text-slate-700">{check.present ? check.value : check.recommendation}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function CurlTool() {
  const [method, setMethod] = useState("POST");
  const [url, setUrl] = useState("https://api.example.com/users");
  const [headers, setHeaders] = useState("Content-Type: application/json\nAuthorization: Bearer REDACTED");
  const [body, setBody] = useState('{"name":"Ada"}');
  const command = buildCurl({ body, headers, method, url });

  return (
    <div className="tool-panel">
      <div className="grid gap-4 md:grid-cols-[160px_1fr]">
        <div>
          <FieldLabel>Method</FieldLabel>
          <select className="tool-input" value={method} onChange={(event) => setMethod(event.target.value)}>
            {["GET", "POST", "PUT", "PATCH", "DELETE"].map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>
        <div>
          <FieldLabel>URL</FieldLabel>
          <input className="tool-input" value={url} onChange={(event) => setUrl(event.target.value)} />
        </div>
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <div>
          <FieldLabel>Headers</FieldLabel>
          <textarea className="tool-textarea min-h-[150px]" value={headers} onChange={(event) => setHeaders(event.target.value)} />
        </div>
        <div>
          <FieldLabel>Body</FieldLabel>
          <textarea className="tool-textarea min-h-[150px]" value={body} onChange={(event) => setBody(event.target.value)} />
        </div>
      </div>
      <div className="mt-5">
        <OutputBox label="cURL command" value={command} />
      </div>
    </div>
  );
}

function QueryTool() {
  const [input, setInput] = useState("https://example.com/search?q=dev%20tools&page=1&utm_source=test");
  const result = useMemo(() => {
    try {
      const query = input.includes("?") ? input.slice(input.indexOf("?") + 1) : input;
      const params = new URLSearchParams(query);
      return { error: "", params: Array.from(params.entries()) };
    } catch (caught) {
      return { error: caught instanceof Error ? caught.message : "Invalid query string.", params: [] };
    }
  }, [input]);
  const rebuilt = new URLSearchParams(result.params).toString();

  return (
    <div className="tool-panel">
      <FieldLabel>URL or query string</FieldLabel>
      <textarea className="tool-textarea min-h-[120px]" value={input} onChange={(event) => setInput(event.target.value)} />
      <ErrorNote error={result.error} />
      <div className="mt-5 overflow-hidden rounded-lg border border-slate-200">
        {result.params.map(([key, value], index) => (
          <div className="grid gap-2 border-b border-slate-200 p-3 text-sm last:border-b-0 md:grid-cols-[1fr_2fr]" key={`${key}-${index}`}>
            <code>{key}</code>
            <span className="break-all">{value}</span>
          </div>
        ))}
      </div>
      <div className="mt-5">
        <OutputBox label="Rebuilt query string" value={rebuilt} />
      </div>
    </div>
  );
}

function TimestampTool() {
  const [timestamp, setTimestamp] = useState("1778155200");
  const [dateInput, setDateInput] = useState("2026-05-07T12:00");
  const numeric = Number(timestamp);
  const date = new Date(String(timestamp).length > 10 ? numeric : numeric * 1000);
  const fromDate = new Date(dateInput);

  return (
    <div className="tool-panel">
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <FieldLabel>Unix timestamp</FieldLabel>
          <input className="tool-input" value={timestamp} onChange={(event) => setTimestamp(event.target.value)} />
        </div>
        <div>
          <FieldLabel>Date to timestamp</FieldLabel>
          <input className="tool-input" type="datetime-local" value={dateInput} onChange={(event) => setDateInput(event.target.value)} />
        </div>
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <OutputBox label="Timestamp to date" value={Number.isFinite(date.getTime()) ? `UTC: ${date.toISOString()}\nLocal: ${date.toLocaleString()}` : "Invalid timestamp"} />
        <OutputBox label="Date to timestamp" value={Number.isFinite(fromDate.getTime()) ? `Seconds: ${Math.floor(fromDate.getTime() / 1000)}\nMilliseconds: ${fromDate.getTime()}` : "Invalid date"} />
      </div>
    </div>
  );
}

function CronTool() {
  const [mode, setMode] = useState("minutes");
  const [minuteInterval, setMinuteInterval] = useState(15);
  const [hour, setHour] = useState(9);
  const [minute, setMinute] = useState(0);
  const expression = mode === "minutes" ? `*/${minuteInterval} * * * *` : `${minute} ${hour} * * *`;
  const description = mode === "minutes" ? `Every ${minuteInterval} minutes` : `Every day at ${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;

  return (
    <div className="tool-panel">
      <div className="grid gap-4 md:grid-cols-4">
        <div>
          <FieldLabel>Schedule type</FieldLabel>
          <select className="tool-input" value={mode} onChange={(event) => setMode(event.target.value)}>
            <option value="minutes">Every N minutes</option>
            <option value="daily">Daily time</option>
          </select>
        </div>
        {mode === "minutes" ? (
          <div>
            <FieldLabel>Minute interval</FieldLabel>
            <input className="tool-input" min={1} max={59} type="number" value={minuteInterval} onChange={(event) => setMinuteInterval(Number(event.target.value))} />
          </div>
        ) : (
          <>
            <div>
              <FieldLabel>Hour</FieldLabel>
              <input className="tool-input" min={0} max={23} type="number" value={hour} onChange={(event) => setHour(Number(event.target.value))} />
            </div>
            <div>
              <FieldLabel>Minute</FieldLabel>
              <input className="tool-input" min={0} max={59} type="number" value={minute} onChange={(event) => setMinute(Number(event.target.value))} />
            </div>
          </>
        )}
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <OutputBox label="Cron expression" value={expression} />
        <OutputBox label="Description" value={description} />
      </div>
    </div>
  );
}

function RobotsTool() {
  const [host, setHost] = useState("https://devutility.vercel.app");
  const [disallow, setDisallow] = useState("/admin\n/api/private");
  const [allowAll, setAllowAll] = useState(true);
  const output = [
    "User-agent: *",
    allowAll ? "Allow: /" : "",
    ...disallow.split(/\r?\n/).map((line) => line.trim()).filter(Boolean).map((line) => `Disallow: ${line}`),
    "",
    `Sitemap: ${host.replace(/\/$/, "")}/sitemap.xml`,
  ].filter((line, index, array) => line !== "" || array[index - 1] !== "").join("\n");

  return (
    <div className="tool-panel">
      <div className="tool-grid">
        <div>
          <FieldLabel>Site URL</FieldLabel>
          <input className="tool-input" value={host} onChange={(event) => setHost(event.target.value)} />
          <label className="mt-4 flex items-center gap-2 text-sm font-medium text-slate-700">
            <input checked={allowAll} onChange={(event) => setAllowAll(event.target.checked)} type="checkbox" />
            Include Allow: /
          </label>
          <FieldLabel>Disallow paths</FieldLabel>
          <textarea className="tool-textarea min-h-[160px]" value={disallow} onChange={(event) => setDisallow(event.target.value)} />
        </div>
        <OutputBox label="robots.txt" value={output} />
      </div>
    </div>
  );
}

function EnvTool() {
  const [input, setInput] = useState("NEXT_PUBLIC_SITE_URL=https://example.com\nDATABASE_URL=\nNEXT_PUBLIC_SECRET_KEY=test\nAPI_TOKEN=changeme");
  const findings = useMemo(() => analyzeEnv(input), [input]);

  return (
    <div className="tool-panel">
      <div className="tool-grid">
        <div>
          <FieldLabel>.env content</FieldLabel>
          <textarea className="tool-textarea min-h-[300px]" value={input} onChange={(event) => setInput(event.target.value)} />
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Findings</p>
          <div className="mt-4 grid gap-3">
            {findings.length ? findings.map((finding) => (
              <div className={cx("rounded-lg border p-3 text-sm", finding.severity === "warning" ? "border-amber-200 bg-amber-50" : "border-slate-200 bg-slate-50")} key={`${finding.line}-${finding.message}`}>
                <strong>Line {finding.line}:</strong> {finding.message}
              </div>
            )) : <p className="text-sm text-slate-600">No issues found in the pasted content.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
