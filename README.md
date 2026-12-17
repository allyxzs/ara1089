<p align="center"><img src="assets/logo.svg" width="96" alt="ARA 1089 logo"></p>

# ARA 1089 · Public Lighting Lab

**English** · [Português](README.pt-BR.md) · [Español](README.es.md)

> Try the future of the street before buying a single lamp.

![Demo](assets/demo.gif)

## What it does

Simulates public-lighting scenarios and experiments: technology (LED, sodium, halogen), dimming, nightly hours, pole count and tariff project yearly energy, cost and CO₂ — and the saving against a sodium baseline.

- Slider bench hero with instant projections
- Three-technology comparison for the same street
- JSON in, JSON out — CLI and local API

![Screenshot](assets/print.png)

![Chart](assets/grafico.svg)

## Deterministic demo

Fictional, fixed data (reference date 2026-12-17), fully offline — same output every run.

```console
$ ./bin/ara1089 demo
{
  "agent": "ara1089",
  "reference_date": "2026-12-17",
  "scenario": {
    "poles": 1200,
    "technology": "led",
    "dimming": 30,
    "hours": 11.5,
    "tariff": 0.85,
    "effective_watts": 42,
    "kwh_year": 211554,
    "cost_year": 179820.9,
    "co2_kg_year": 21155.4,
    "saving_vs_sodium_pct": 72
  },
  "comparison": [
    {
      "poles": 1200,
      "technology": "led",
      "dimming": 30,
      "hours": 11.5,
      "tariff": 0.85,
      "effective_watts": 42,
      "kwh_year": 211554,
      "cost_year": 179820.9,
      "co2_kg_year": 21155.4,
```

## Run it

```console
./bin/ara1089 serve          # http://127.0.0.1:10890
./bin/ara1089 demo           # deterministic offline demo (JSON)
./bin/ara1089 simulate exemplo/cenario.json
./bin/ara1089 grafico assets/grafico.svg
./bin/ara1089 --version
```

Then open http://127.0.0.1:10890 — interface in English, Português and Español (selector in the header, preference saved; English by default).

## Local API

| Route | Description |
|---|---|
| `GET /` | Trilingual interface (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1089","porta":10890}` |
| `GET /api/demo` | Deterministic demo report (JSON) |
| `POST /api/simulate` | Same report for your JSON input |

## Tests

```console
make check
```

Tests cover the core logic, the three interface dictionaries (identical key sets) and that the three READMEs exist and link to each other.

## Privacy

Runs only on `127.0.0.1:10890`. No external network, no CDN, no telemetry, zero dependencies (TypeScript standard library only). Your data never leaves the machine.

## Honest limits

Back-of-envelope estimates with stated assumptions, not a photometric design, budget quote or emissions inventory. Tariffs, losses and maintenance are outside the model.

## License

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
