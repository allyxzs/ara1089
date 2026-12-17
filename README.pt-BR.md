<p align="center"><img src="assets/logo.svg" width="96" alt="ARA 1089 logo"></p>

# ARA 1089 · Laboratório de Iluminação Pública

[English](README.md) · **Português** · [Español](README.es.md)

> Teste o futuro da rua antes de comprar uma lâmpada.

![Demo](assets/demo.gif)

## O que faz

Simula cenários e experimentos de iluminação pública: tecnologia (LED, sódio, halógena), dimerização, horas por noite, nº de postes e tarifa projetam energia, custo e CO₂ anuais — e a economia contra a base de sódio.

- Bancada de controles com projeção instantânea
- Comparação das três tecnologias para a mesma rua
- JSON entra, JSON sai — CLI e API local

![Screenshot](assets/print.png)

![Chart](assets/grafico.svg)

## Demo determinística

Dados fictícios e fixos (data de referência 2026-12-17), totalmente offline — mesma saída em toda execução.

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

## Como rodar

```console
./bin/ara1089 serve          # http://127.0.0.1:10890
./bin/ara1089 demo           # deterministic offline demo (JSON)
./bin/ara1089 simulate exemplo/cenario.json
./bin/ara1089 grafico assets/grafico.svg
./bin/ara1089 --version
```

Depois abra http://127.0.0.1:10890 — interface em inglês, português e espanhol (seletor no topo, preferência salva; inglês é o padrão).

## API local

| Route | Description |
|---|---|
| `GET /` | Trilingual interface (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1089","porta":10890}` |
| `GET /api/demo` | Deterministic demo report (JSON) |
| `POST /api/simulate` | Same report for your JSON input |

## Testes

```console
make check
```

Os testes cobrem o núcleo, os três dicionários da interface (mesmo conjunto de chaves) e a existência/link dos três READMEs.

## Privacidade

Roda só em `127.0.0.1:10890`. Sem rede externa, sem CDN, sem telemetria, zero dependências (só biblioteca padrão de TypeScript). Seus dados nunca saem da máquina.

## Limites honestos

Estimativas de envelope com premissas declaradas, não projeto luminotécnico, orçamento nem inventário de emissões. Tarifas reais, perdas e manutenção ficam fora do modelo.

## Licença

MIT © 2026 allyxzs. Veja [LICENSE](LICENSE).
