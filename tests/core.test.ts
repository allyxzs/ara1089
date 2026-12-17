import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { simular, demo, DEMO_CENARIO, ErroCenario } from "../src/core.ts";
import { gerarGrafico } from "../src/grafico.ts";

test("demo scenario math: LED 60W dimmed 30%", () => {
  const r = simular(DEMO_CENARIO);
  assert.equal(r.effective_watts, 42);
  assert.equal(r.kwh_year, Math.round(0.042 * 1200 * 11.5 * 365 * 100) / 100);
  assert.ok(r.saving_vs_sodium_pct > 70);
  assert.equal(r.co2_kg_year, Math.round(r.kwh_year * 0.1 * 100) / 100);
});

test("comparison orders led < sodium < halogen", () => {
  const d = demo() as { comparison: { kwh_year: number }[] };
  const [led, sodium, halogen] = d.comparison;
  assert.ok(led.kwh_year < sodium.kwh_year && sodium.kwh_year < halogen.kwh_year);
});

test("validation rejects nonsense", () => {
  assert.throws(() => simular({ ...DEMO_CENARIO, poles: 0 }), ErroCenario);
  assert.throws(() => simular({ ...DEMO_CENARIO, dimming: 95 }), ErroCenario);
  assert.throws(() => simular({ ...DEMO_CENARIO, hours: 30 }), ErroCenario);
});

test("example file simulates; chart deterministic", () => {
  const c = JSON.parse(readFileSync(new URL("../exemplo/cenario.json", import.meta.url), "utf-8"));
  assert.ok(simular(c).kwh_year > 0);
  assert.equal(gerarGrafico(), gerarGrafico());
  assert.ok(gerarGrafico().includes("#b18cff"));
});
