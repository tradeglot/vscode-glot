import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { findGlot } from "../src/server";

const grammar = JSON.parse(
  readFileSync(new URL("../syntaxes/glot.tmLanguage.json", import.meta.url), "utf8"),
);
const { keywords } = JSON.parse(
  readFileSync(new URL("./keywords.json", import.meta.url), "utf8"),
) as {
  keywords: string[];
};
const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));

describe("TextMate grammar", () => {
  it("highlights all 37 keywords of grammar 0.3", () => {
    const patterns: RegExp[] = grammar.repository.keywords.patterns.map(
      (p: { match: string }) => new RegExp(`^(?:${p.match})$`),
    );
    expect(keywords).toHaveLength(37);
    for (const k of keywords)
      expect(
        patterns.some((r) => r.test(k)),
        k,
      ).toBe(true);
  });

  it("is the grammar the manifest registers for .glot", () => {
    expect(pkg.contributes.grammars[0].scopeName).toBe(grammar.scopeName);
    expect(pkg.contributes.languages[0].extensions).toEqual([".glot"]);
  });
});

describe("findGlot", () => {
  const have = new Set(["/s/glot", "/e/glot", "/usr/bin/glot"]);
  const exists = (f: string) => have.has(f);
  it("prefers the setting, then GLOT_BIN, then PATH", () => {
    expect(findGlot("/s/glot", { GLOT_BIN: "/e/glot" }, "linux", exists)).toBe("/s/glot");
    expect(findGlot("", { GLOT_BIN: "/e/glot" }, "linux", exists)).toBe("/e/glot");
    expect(findGlot("", { PATH: "/x:/usr/bin" }, "linux", exists)).toBe("/usr/bin/glot");
    expect(findGlot("/missing", {}, "linux", exists)).toBeNull();
  });
});
