<p align="center"><img src="assets/logo.svg" width="96" alt="ARA 1089 logo"></p>

# ARA 1089 · Laboratorio de Alumbrado Público

[English](README.md) · [Português](README.pt-BR.md) · **Español**

> Prueba el futuro de la calle antes de comprar una lámpara.

![Demo](assets/demo.gif)

## Qué hace

Simula escenarios y experimentos de alumbrado público: tecnología (LED, sodio, halógena), atenuación, horas por noche, nº de postes y tarifa proyectan energía, costo y CO₂ anuales — y el ahorro frente a la base de sodio.

- Banco de controles con proyección instantánea
- Comparación de las tres tecnologías para la misma calle
- JSON entra, JSON sale — CLI y API local

![Screenshot](assets/print.png)

![Chart](assets/grafico.svg)

## Demo determinista

Datos ficticios y fijos (fecha de referencia 2026-12-17), totalmente sin conexión — misma salida en cada ejecución.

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

## Cómo ejecutarlo

```console
./bin/ara1089 serve          # http://127.0.0.1:10890
./bin/ara1089 demo           # deterministic offline demo (JSON)
./bin/ara1089 simulate exemplo/cenario.json
./bin/ara1089 grafico assets/grafico.svg
./bin/ara1089 --version
```

Luego abre http://127.0.0.1:10890 — interfaz en inglés, portugués y español (selector arriba, preferencia guardada; inglés por defecto).

## API local

| Route | Description |
|---|---|
| `GET /` | Trilingual interface (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1089","porta":10890}` |
| `GET /api/demo` | Deterministic demo report (JSON) |
| `POST /api/simulate` | Same report for your JSON input |

## Pruebas

```console
make check
```

Las pruebas cubren el núcleo, los tres diccionarios de la interfaz (mismo conjunto de claves) y que los tres README existen y se enlazan.

## Privacidad

Corre solo en `127.0.0.1:10890`. Sin red externa, sin CDN, sin telemetría, cero dependencias (solo biblioteca estándar de TypeScript). Tus datos nunca salen de la máquina.

## Límites honestos

Estimaciones de sobre con supuestos declarados, no proyecto luminotécnico, presupuesto ni inventario de emisiones. Tarifas reales, pérdidas y mantenimiento quedan fuera del modelo.

## Licencia

MIT © 2026 allyxzs. Ver [LICENSE](LICENSE).
