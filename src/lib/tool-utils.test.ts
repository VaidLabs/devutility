import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  analyzeEnv,
  contrastRatio,
  convertCases,
  diffJson,
  jsonToCsv,
  jsonToTypeScript,
  sortJsonKeys,
} from "./tool-utils.ts";

describe("tool utilities", () => {
  it("sorts object keys recursively without reordering arrays", () => {
    assert.deepEqual(sortJsonKeys({ z: 1, a: { y: 2, b: 3 }, list: [{ d: 4, c: 5 }] }), {
      a: { b: 3, y: 2 },
      list: [{ c: 5, d: 4 }],
      z: 1,
    });
  });

  it("converts JSON objects to CSV with flattened keys", () => {
    assert.equal(jsonToCsv([{ id: 1, user: { name: "Ada" } }]), "id,user.name\n1,Ada");
  });

  it("generates useful TypeScript from JSON", () => {
    const output = jsonToTypeScript({ id: 1, name: "Ada" }, "User");
    assert.match(output, /export interface User/);
    assert.match(output, /id: number/);
    assert.match(output, /name: string/);
  });

  it("diffs JSON by path", () => {
    assert.deepEqual(diffJson({ a: 1 }, { a: 2, b: true }), [
      { after: 2, before: 1, path: "$.a", type: "changed" },
      { after: true, path: "$.b", type: "added" },
    ]);
  });

  it("converts common cases", () => {
    assert.equal(convertCases("Hello world").snake, "hello_world");
    assert.equal(convertCases("Hello world").pascal, "HelloWorld");
  });

  it("calculates WCAG contrast ratio", () => {
    assert.equal(Math.round(contrastRatio("#000000", "#ffffff")), 21);
  });

  it("flags risky env names", () => {
    const findings = analyzeEnv("NEXT_PUBLIC_SECRET_KEY=test\nAPI_TOKEN=changeme");
    assert.equal(findings.some((finding) => finding.message.includes("Client-exposed")), true);
  });
});
