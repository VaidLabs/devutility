export type JsonDiffEntry = {
  path: string;
  type: "added" | "changed" | "removed";
  before?: unknown;
  after?: unknown;
};

export function sortJsonKeys(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(sortJsonKeys);
  }

  if (value && typeof value === "object") {
    return Object.keys(value as Record<string, unknown>)
      .sort((a, b) => a.localeCompare(b))
      .reduce<Record<string, unknown>>((sorted, key) => {
        sorted[key] = sortJsonKeys((value as Record<string, unknown>)[key]);
        return sorted;
      }, {});
  }

  return value;
}

export function jsonStats(value: unknown) {
  const stats = {
    arrays: 0,
    booleans: 0,
    keys: 0,
    nulls: 0,
    numbers: 0,
    objects: 0,
    strings: 0,
  };

  function visit(node: unknown) {
    if (node === null) {
      stats.nulls += 1;
      return;
    }

    if (Array.isArray(node)) {
      stats.arrays += 1;
      node.forEach(visit);
      return;
    }

    if (typeof node === "object") {
      stats.objects += 1;
      const record = node as Record<string, unknown>;
      stats.keys += Object.keys(record).length;
      Object.values(record).forEach(visit);
      return;
    }

    if (typeof node === "string") stats.strings += 1;
    if (typeof node === "number") stats.numbers += 1;
    if (typeof node === "boolean") stats.booleans += 1;
  }

  visit(value);
  return stats;
}

function typeNameFromKey(key: string) {
  const cleaned = key
    .replace(/^[^A-Za-z]+/, "")
    .replace(/[^A-Za-z0-9]+(.)/g, (_, next: string) => next.toUpperCase())
    .replace(/[^A-Za-z0-9]/g, "");
  const pascal = `${cleaned.charAt(0).toUpperCase()}${cleaned.slice(1)}`;
  return pascal || "Generated";
}

function isIdentifier(key: string) {
  return /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(key);
}

function inferType(value: unknown, name: string, interfaces: string[]): string {
  if (value === null) return "null";
  if (Array.isArray(value)) {
    if (value.length === 0) return "unknown[]";
    const types = Array.from(new Set(value.map((item, index) => inferType(item, `${name}Item${index + 1}`, interfaces))));
    return `(${types.join(" | ")})[]`;
  }
  if (typeof value === "object") {
    const interfaceName = typeNameFromKey(name);
    const record = value as Record<string, unknown>;
    const lines = Object.entries(record).map(([key, child]) => {
      const optional = child === null ? "?" : "";
      const property = isIdentifier(key) ? key : JSON.stringify(key);
      return `  ${property}${optional}: ${inferType(child, key, interfaces)};`;
    });
    interfaces.push(`export interface ${interfaceName} {\n${lines.join("\n")}\n}`);
    return interfaceName;
  }
  if (typeof value === "string") return "string";
  if (typeof value === "number") return "number";
  if (typeof value === "boolean") return "boolean";
  return "unknown";
}

export function jsonToTypeScript(value: unknown, rootName = "Root") {
  const interfaces: string[] = [];
  const rootType = inferType(value, rootName, interfaces);
  if (rootType !== typeNameFromKey(rootName)) {
    interfaces.push(`export type ${typeNameFromKey(rootName)} = ${rootType};`);
  }
  return interfaces.reverse().join("\n\n");
}

function flattenObject(value: unknown, prefix = "", output: Record<string, string> = {}) {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    Object.entries(value as Record<string, unknown>).forEach(([key, child]) => {
      const nextKey = prefix ? `${prefix}.${key}` : key;
      if (child && typeof child === "object" && !Array.isArray(child)) {
        flattenObject(child, nextKey, output);
      } else {
        output[nextKey] = Array.isArray(child) || (child && typeof child === "object")
          ? JSON.stringify(child)
          : String(child ?? "");
      }
    });
  } else {
    output[prefix || "value"] = String(value ?? "");
  }

  return output;
}

function csvEscape(value: string) {
  if (/[",\n\r]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

export function jsonToCsv(value: unknown) {
  const rows = Array.isArray(value) ? value : [value];
  const flatRows = rows.map((row) => flattenObject(row));
  const headers = Array.from(new Set(flatRows.flatMap((row) => Object.keys(row)))).sort((a, b) => a.localeCompare(b));
  const csvRows = [
    headers.map(csvEscape).join(","),
    ...flatRows.map((row) => headers.map((header) => csvEscape(row[header] ?? "")).join(",")),
  ];
  return csvRows.join("\n");
}

function valueEqual(left: unknown, right: unknown) {
  return JSON.stringify(sortJsonKeys(left)) === JSON.stringify(sortJsonKeys(right));
}

export function diffJson(left: unknown, right: unknown, path = "$"): JsonDiffEntry[] {
  if (valueEqual(left, right)) return [];

  const leftIsObject = left && typeof left === "object";
  const rightIsObject = right && typeof right === "object";

  if (!leftIsObject || !rightIsObject || Array.isArray(left) !== Array.isArray(right)) {
    return [{ after: right, before: left, path, type: "changed" }];
  }

  if (Array.isArray(left) && Array.isArray(right)) {
    const max = Math.max(left.length, right.length);
    return Array.from({ length: max }).flatMap((_, index) => {
      const childPath = `${path}[${index}]`;
      if (index >= left.length) return [{ after: right[index], path: childPath, type: "added" as const }];
      if (index >= right.length) return [{ before: left[index], path: childPath, type: "removed" as const }];
      return diffJson(left[index], right[index], childPath);
    });
  }

  const leftRecord = left as Record<string, unknown>;
  const rightRecord = right as Record<string, unknown>;
  const keys = Array.from(new Set([...Object.keys(leftRecord), ...Object.keys(rightRecord)])).sort((a, b) => a.localeCompare(b));

  return keys.flatMap((key) => {
    const childPath = `${path}.${key}`;
    if (!(key in leftRecord)) return [{ after: rightRecord[key], path: childPath, type: "added" as const }];
    if (!(key in rightRecord)) return [{ before: leftRecord[key], path: childPath, type: "removed" as const }];
    return diffJson(leftRecord[key], rightRecord[key], childPath);
  });
}

export type TextDiffLine = {
  left?: string;
  right?: string;
  type: "added" | "removed" | "same";
};

export function lineDiff(left: string, right: string): TextDiffLine[] {
  const a = left.split(/\r?\n/);
  const b = right.split(/\r?\n/);
  const dp = Array.from({ length: a.length + 1 }, () => Array<number>(b.length + 1).fill(0));

  for (let i = a.length - 1; i >= 0; i -= 1) {
    for (let j = b.length - 1; j >= 0; j -= 1) {
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }

  const output: TextDiffLine[] = [];
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      output.push({ left: a[i], right: b[j], type: "same" });
      i += 1;
      j += 1;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      output.push({ left: a[i], type: "removed" });
      i += 1;
    } else {
      output.push({ right: b[j], type: "added" });
      j += 1;
    }
  }
  while (i < a.length) {
    output.push({ left: a[i], type: "removed" });
    i += 1;
  }
  while (j < b.length) {
    output.push({ right: b[j], type: "added" });
    j += 1;
  }
  return output;
}

export function splitWords(value: string) {
  return value
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .toLowerCase()
    .match(/[a-z0-9]+/g) ?? [];
}

export function convertCases(value: string) {
  const words = splitWords(value);
  const capitalize = (word: string) => `${word.charAt(0).toUpperCase()}${word.slice(1)}`;
  const sentenceTail = words.slice(1).join(" ");
  return {
    camel: words.map((word, index) => (index === 0 ? word : capitalize(word))).join(""),
    constant: words.map((word) => word.toUpperCase()).join("_"),
    kebab: words.join("-"),
    pascal: words.map(capitalize).join(""),
    sentence: words[0] ? `${capitalize(words[0])}${sentenceTail ? ` ${sentenceTail}` : ""}` : "",
    slug: words.join("-"),
    snake: words.join("_"),
    title: words.map(capitalize).join(" "),
  };
}

export function base64UrlDecode(value: string) {
  const padded = value.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(value.length / 4) * 4, "=");
  return atob(padded);
}

export function decodeJwt(token: string) {
  const parts = token.trim().split(".");
  if (parts.length < 2) {
    throw new Error("A JWT should contain at least header and payload sections.");
  }

  const header = JSON.parse(base64UrlDecode(parts[0]));
  const payload = JSON.parse(base64UrlDecode(parts[1]));
  const nowSeconds = Math.floor(Date.now() / 1000);
  const exp = typeof payload.exp === "number" ? payload.exp : null;
  const nbf = typeof payload.nbf === "number" ? payload.nbf : null;

  return {
    header,
    payload,
    status: {
      expired: exp !== null ? exp <= nowSeconds : null,
      notBeforeActive: nbf !== null ? nbf <= nowSeconds : null,
      secondsUntilExpiration: exp !== null ? exp - nowSeconds : null,
    },
  };
}

export function normalizeHex(value: string) {
  const raw = value.trim().replace(/^#/, "");
  if (/^[0-9a-fA-F]{3}$/.test(raw)) {
    return `#${raw.split("").map((char) => `${char}${char}`).join("").toLowerCase()}`;
  }
  if (/^[0-9a-fA-F]{6}$/.test(raw)) {
    return `#${raw.toLowerCase()}`;
  }
  throw new Error("Use a 3 or 6 digit hex color.");
}

export function hexToRgb(value: string) {
  const hex = normalizeHex(value).slice(1);
  return {
    b: Number.parseInt(hex.slice(4, 6), 16),
    g: Number.parseInt(hex.slice(2, 4), 16),
    r: Number.parseInt(hex.slice(0, 2), 16),
  };
}

function channelToLinear(channel: number) {
  const normalized = channel / 255;
  return normalized <= 0.03928 ? normalized / 12.92 : ((normalized + 0.055) / 1.055) ** 2.4;
}

export function relativeLuminance(hex: string) {
  const rgb = hexToRgb(hex);
  return 0.2126 * channelToLinear(rgb.r) + 0.7152 * channelToLinear(rgb.g) + 0.0722 * channelToLinear(rgb.b);
}

export function contrastRatio(foreground: string, background: string) {
  const lighter = Math.max(relativeLuminance(foreground), relativeLuminance(background));
  const darker = Math.min(relativeLuminance(foreground), relativeLuminance(background));
  return (lighter + 0.05) / (darker + 0.05);
}

export function rgbString(hex: string) {
  const rgb = hexToRgb(hex);
  return `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
}

export function cssClamp(input: {
  maxPx: number;
  maxViewport: number;
  minPx: number;
  minViewport: number;
  rootPx: number;
}) {
  const slope = (input.maxPx - input.minPx) / (input.maxViewport - input.minViewport);
  const yIntercept = input.minPx - slope * input.minViewport;
  const preferred = `${(slope * 100).toFixed(4)}vw ${yIntercept >= 0 ? "+" : "-"} ${Math.abs(yIntercept / input.rootPx).toFixed(4)}rem`;
  return `clamp(${(input.minPx / input.rootPx).toFixed(4)}rem, calc(${preferred}), ${(input.maxPx / input.rootPx).toFixed(4)}rem)`;
}

export function generateUlid() {
  const alphabet = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
  let time = Date.now();
  let timePart = "";
  for (let i = 0; i < 10; i += 1) {
    timePart = alphabet[time % 32] + timePart;
    time = Math.floor(time / 32);
  }
  const randomValues = new Uint8Array(16);
  crypto.getRandomValues(randomValues);
  const randomPart = Array.from(randomValues, (value) => alphabet[value % 32]).join("").slice(0, 16);
  return `${timePart}${randomPart}`;
}

export function generateNanoId(size = 21) {
  const alphabet = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz-";
  const randomValues = new Uint8Array(size);
  crypto.getRandomValues(randomValues);
  return Array.from(randomValues, (value) => alphabet[value % alphabet.length]).join("");
}

export const httpStatuses = [
  [100, "Continue", "The initial part of the request was received and the client can continue."],
  [101, "Switching Protocols", "The server is switching protocols as requested."],
  [200, "OK", "The request succeeded."],
  [201, "Created", "The request succeeded and a new resource was created."],
  [202, "Accepted", "The request was accepted for processing but is not complete."],
  [204, "No Content", "The request succeeded and there is no response body."],
  [301, "Moved Permanently", "The resource has a new permanent URL."],
  [302, "Found", "The resource is temporarily available at another URL."],
  [304, "Not Modified", "Cached content can be reused."],
  [400, "Bad Request", "The server could not understand the request."],
  [401, "Unauthorized", "Authentication is missing or invalid."],
  [403, "Forbidden", "The client is authenticated but not allowed to access the resource."],
  [404, "Not Found", "The requested resource was not found."],
  [405, "Method Not Allowed", "The HTTP method is not supported for the resource."],
  [409, "Conflict", "The request conflicts with the current resource state."],
  [410, "Gone", "The resource is intentionally no longer available."],
  [422, "Unprocessable Content", "The request is syntactically valid but semantically invalid."],
  [429, "Too Many Requests", "The client has sent too many requests in a given time."],
  [500, "Internal Server Error", "The server hit an unexpected condition."],
  [502, "Bad Gateway", "An upstream server returned an invalid response."],
  [503, "Service Unavailable", "The server is temporarily unavailable."],
  [504, "Gateway Timeout", "An upstream server did not respond in time."],
] as const;

export function parseHeaders(value: string) {
  return value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .reduce<Record<string, string>>((headers, line) => {
      const separator = line.indexOf(":");
      if (separator > 0) {
        headers[line.slice(0, separator).trim().toLowerCase()] = line.slice(separator + 1).trim();
      }
      return headers;
    }, {});
}

export function checkSecurityHeaders(value: string) {
  const headers = parseHeaders(value);
  const checks = [
    {
      key: "strict-transport-security",
      label: "Strict-Transport-Security",
      recommendation: "Add HSTS on HTTPS production domains.",
    },
    {
      key: "content-security-policy",
      label: "Content-Security-Policy",
      recommendation: "Add a CSP that matches the scripts, styles, images, frames, and connections the site needs.",
    },
    {
      key: "x-content-type-options",
      label: "X-Content-Type-Options",
      recommendation: "Set to nosniff to reduce MIME sniffing risk.",
    },
    {
      key: "referrer-policy",
      label: "Referrer-Policy",
      recommendation: "Set a deliberate policy such as strict-origin-when-cross-origin.",
    },
    {
      key: "permissions-policy",
      label: "Permissions-Policy",
      recommendation: "Disable browser features the site does not use.",
    },
    {
      key: "x-frame-options",
      label: "X-Frame-Options",
      recommendation: "Use DENY/SAMEORIGIN or CSP frame-ancestors where appropriate.",
    },
  ];

  return checks.map((check) => ({
    ...check,
    present: Boolean(headers[check.key]),
    value: headers[check.key],
  }));
}

export function analyzeEnv(value: string) {
  const lines = value.split(/\r?\n/);
  const seen = new Map<string, number>();
  const findings: { line: number; message: string; severity: "info" | "warning" }[] = [];

  lines.forEach((line, index) => {
    const lineNumber = index + 1;
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) return;
    const equalsIndex = trimmed.indexOf("=");
    if (equalsIndex <= 0) {
      findings.push({ line: lineNumber, message: "Line is not a KEY=value pair.", severity: "warning" });
      return;
    }
    const key = trimmed.slice(0, equalsIndex);
    const valuePart = trimmed.slice(equalsIndex + 1);
    if (!/^[A-Z0-9_]+$/.test(key)) {
      findings.push({ line: lineNumber, message: "Key should use uppercase letters, numbers, and underscores.", severity: "warning" });
    }
    if (seen.has(key)) {
      findings.push({ line: lineNumber, message: `Duplicate key also appears on line ${seen.get(key)}.`, severity: "warning" });
    }
    seen.set(key, lineNumber);
    if (!valuePart) {
      findings.push({ line: lineNumber, message: "Value is empty.", severity: "info" });
    }
    if (/SECRET|TOKEN|PASSWORD|PRIVATE|KEY/.test(key) && /^("|')?(changeme|password|secret|test|example)("|')?$/i.test(valuePart)) {
      findings.push({ line: lineNumber, message: "Secret-looking key has a placeholder value.", severity: "info" });
    }
    if (/^NEXT_PUBLIC_/.test(key) && /SECRET|TOKEN|PASSWORD|PRIVATE|KEY/.test(key)) {
      findings.push({ line: lineNumber, message: "Client-exposed variable name looks sensitive.", severity: "warning" });
    }
  });

  return findings;
}

export function buildCurl(input: {
  body: string;
  headers: string;
  method: string;
  url: string;
}) {
  const parts = ["curl", "-X", input.method.toUpperCase(), shellQuote(input.url || "https://api.example.com/resource")];
  input.headers
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .forEach((header) => {
      parts.push("-H", shellQuote(header));
    });
  if (input.body.trim()) {
    parts.push("--data", shellQuote(input.body.trim()));
  }
  return parts.join(" ");
}

function shellQuote(value: string) {
  return `'${value.replace(/'/g, "'\\''")}'`;
}
