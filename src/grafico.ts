// grafico.svg determinístico: energia anual das 3 tecnologias no cenário demo.
import { DEMO_CENARIO, simular } from "./core.ts";
import type { Tecnologia } from "./core.ts";

export function gerarGrafico(): string {
  const linhas = (["led", "sodium", "halogen"] as Tecnologia[]).map((t) =>
    simular({ ...DEMO_CENARIO, technology: t }));
  const max = Math.max(...linhas.map((l) => l.kwh_year));
  const cores: Record<Tecnologia, string> = { led: "#b18cff", sodium: "#ffb35c", halogen: "#ff6b6b" };
  const rotulos: Record<Tecnologia, string> = { led: "LED 60 W", sodium: "Sodium 150 W", halogen: "Halogen 250 W" };
  let s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 380" font-family="sans-serif">\n';
  s += '<rect width="900" height="380" fill="#070b16"/>\n';
  s += '<text x="40" y="48" font-size="24" font-weight="bold" fill="#eef2ff">ARA 1089 · Public Lighting Lab</text>\n';
  s += '<text x="40" y="76" font-size="14" fill="#9aa7c7">Energy per year (kWh), same street, dimming 30% — demo scenario</text>\n';
  linhas.forEach((l, i) => {
    const y = 120 + i * 72;
    const cor = cores[l.technology];
    s += `<text x="40" y="${y + 20}" font-size="16" fill="#eef2ff">${rotulos[l.technology]}</text>\n`;
    s += `<rect x="230" y="${y}" width="500" height="26" rx="13" fill="#ffffff" opacity="0.08"/>\n`;
    s += `<rect x="230" y="${y}" width="${(500 * l.kwh_year / max).toFixed(1)}" height="26" rx="13" fill="${cor}"/>\n`;
    s += `<text x="746" y="${y + 20}" font-size="15" font-weight="bold" fill="${cor}">${Math.round(l.kwh_year).toLocaleString("en-US")}</text>\n`;
  });
  s += "</svg>\n";
  return s;
}
