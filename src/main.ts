// CLI: demo | simulate <cenario.json> | grafico [file] | serve | --version [--lang en|pt|es]
import { readFileSync, writeFileSync } from "node:fs";
import { demo, relatorio } from "./core.ts";
import type { Cenario } from "./core.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, VERSAO } from "./servidor.ts";

const TITULOS: Record<string, string> = {
  en: "Public Lighting Lab",
  pt: "Laboratório de Iluminação Pública",
  es: "Laboratorio de Alumbrado Público",
};

const args = process.argv.slice(2);
let lang = "en";
const pos: string[] = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--lang" && i + 1 < args.length) lang = args[++i];
  else pos.push(args[i]);
}
const cmd = pos[0];

try {
  if (cmd === "--version" || cmd === "version") {
    console.log(`ara1089 ${VERSAO}`);
  } else if (cmd === "demo") {
    console.error(`ARA 1089 · ${TITULOS[lang] ?? TITULOS.en}`);
    console.log(JSON.stringify(demo()));
  } else if (cmd === "simulate") {
    if (!pos[1]) throw new Error("usage: ara1089 simulate <cenario.json>");
    const cenario = JSON.parse(readFileSync(pos[1], "utf-8")) as Cenario;
    console.log(JSON.stringify(relatorio(cenario)));
  } else if (cmd === "grafico") {
    const destino = pos[1] ?? "assets/grafico.svg";
    writeFileSync(destino, gerarGrafico());
    console.log(`grafico: ${destino}`);
  } else if (cmd === "serve") {
    servir();
  } else {
    console.log(`ARA 1089 · ${TITULOS[lang] ?? TITULOS.en} ${VERSAO}\n` +
      "usage: ara1089 <demo|simulate <file>|grafico [file]|serve|--version> [--lang en|pt|es]");
  }
} catch (e) {
  console.error("error:", e instanceof Error ? e.message : e);
  process.exit(1);
}
