import { test } from "node:test";
import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";
import type { AddressInfo } from "node:net";

test("health, demo and simulate over local HTTP", async () => {
  const server = criarServidor();
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  const porta = (server.address() as AddressInfo).port;
  try {
    const health = await (await fetch(`http://127.0.0.1:${porta}/api/health`)).json() as any;
    assert.deepEqual(health, { ok: true, agente: "ara1089", porta: 10890 });
    const demo = await (await fetch(`http://127.0.0.1:${porta}/api/demo`)).json() as any;
    assert.equal(demo.scenario.technology, "led");
    const sim = await (await fetch(`http://127.0.0.1:${porta}/api/simulate`, {
      method: "POST",
      body: JSON.stringify({ poles: 100, technology: "sodium", dimming: 0, hours: 12, tariff: 1 }),
    })).json() as any;
    assert.equal(sim.scenario.saving_vs_sodium_pct, 0);
    const page = await (await fetch(`http://127.0.0.1:${porta}/`)).text();
    assert.ok(page.includes('data-lang="es"'));
  } finally {
    server.close();
  }
});
