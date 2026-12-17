// Laboratório de Iluminação Pública — núcleo de simulação.
// Premissas declaradas: potência fixa por tecnologia, economia linear da
// dimerização, 0,10 kg CO2/kWh. Estimativa, não projeto luminotécnico.

export type Tecnologia = "led" | "sodium" | "halogen";

export interface Cenario {
  poles: number;
  technology: Tecnologia;
  dimming: number; // 0–80 (%)
  hours: number;   // horas por noite
  tariff: number;  // por kWh
}

export interface Resultado extends Cenario {
  effective_watts: number;
  kwh_year: number;
  cost_year: number;
  co2_kg_year: number;
  saving_vs_sodium_pct: number;
}

export const WATTS: Record<Tecnologia, number> = { led: 60, sodium: 150, halogen: 250 };
export const CO2_KG_POR_KWH = 0.1;

export class ErroCenario extends Error {}

const round2 = (v: number): number => Math.round(v * 100) / 100;

export function validar(c: Cenario): Cenario {
  if (!Number.isFinite(c.poles) || c.poles <= 0) throw new ErroCenario("poles must be > 0");
  if (!(c.technology in WATTS)) throw new ErroCenario("technology must be led|sodium|halogen");
  if (c.dimming < 0 || c.dimming > 80) throw new ErroCenario("dimming must be 0-80");
  if (c.hours <= 0 || c.hours > 24) throw new ErroCenario("hours must be 0-24");
  if (c.tariff < 0) throw new ErroCenario("tariff must be >= 0");
  return c;
}

export function simular(c: Cenario): Resultado {
  validar(c);
  const effective = WATTS[c.technology] * (1 - c.dimming / 100);
  const kwh = (effective / 1000) * c.poles * c.hours * 365;
  const baseline = (WATTS.sodium / 1000) * c.poles * c.hours * 365;
  return {
    ...c,
    effective_watts: round2(effective),
    kwh_year: round2(kwh),
    cost_year: round2(kwh * c.tariff),
    co2_kg_year: round2(kwh * CO2_KG_POR_KWH),
    saving_vs_sodium_pct: baseline > 0 ? round2((1 - kwh / baseline) * 100) : 0,
  };
}

export const DEMO_CENARIO: Cenario = {
  poles: 1200, technology: "led", dimming: 30, hours: 11.5, tariff: 0.85,
};

export function relatorio(c: Cenario): object {
  return {
    agent: "ara1089",
    reference_date: "2026-12-17",
    scenario: simular(c),
    comparison: (["led", "sodium", "halogen"] as Tecnologia[]).map((t) =>
      simular({ ...c, technology: t })),
    assumptions: { watts: WATTS, co2_kg_per_kwh: CO2_KG_POR_KWH },
  };
}

export function demo(): object {
  return relatorio(DEMO_CENARIO);
}
