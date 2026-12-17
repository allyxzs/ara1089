import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { DICIONARIOS, paginaHtml } from "../src/pagina.ts";

test("en/pt/es dictionaries share the exact same key set, all non-empty", () => {
  const en = Object.keys(DICIONARIOS.en).sort();
  assert.deepEqual(Object.keys(DICIONARIOS.pt).sort(), en);
  assert.deepEqual(Object.keys(DICIONARIOS.es).sort(), en);
  assert.ok(en.length >= 20);
  for (const lang of ["en", "pt", "es"] as const) {
    for (const [k, v] of Object.entries(DICIONARIOS[lang])) {
      assert.ok(typeof v === "string" && v.trim().length > 0, `${lang}.${k} empty`);
    }
  }
});

test("served HTML embeds dictionaries, selector, EN default, localStorage", () => {
  const html = paginaHtml();
  for (const s of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"',
                   "localStorage", "ara1089-lang", 'lang="en"']) {
    assert.ok(html.includes(s), `missing ${s}`);
  }
});

test("three READMEs exist and link to each other", () => {
  const root = new URL("..", import.meta.url);
  const readme = readFileSync(new URL("README.md", root), "utf-8");
  assert.ok(readme.includes("README.pt-BR.md") && readme.includes("README.es.md"));
  assert.ok(existsSync(new URL("README.pt-BR.md", root)));
  assert.ok(existsSync(new URL("README.es.md", root)));
});
