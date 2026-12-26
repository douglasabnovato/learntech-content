/* mvp-evidencias.mjs — grava docs/engenharia/relatorios/mvp-evidencias-AAAA-MM-DD.md com as linhas de evidência dos
   critérios 3, 6, 7, 8 e 11 (learntech-content#40), a partir de e2e/relatorios/ (resultado.json, acessibilidade.json e
   lcp.json). Uso: npm run e2e; npm run ux:lcp -- <url>; npm run mvp:evidencias */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { hojeLocal } from "./lib/data-local.mjs";
import { montarEvidencias } from "./lib/evidencias-mvp.mjs";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const REL = path.join(RAIZ, "e2e", "relatorios");
const ler = (f) => (fs.existsSync(path.join(REL, f)) ? JSON.parse(fs.readFileSync(path.join(REL, f), "utf8")) : null);

const dataDe = (f) => (fs.existsSync(path.join(REL, f)) ? hojeLocal(fs.statSync(path.join(REL, f)).mtime) : null);
const lcp = ler("lcp.json");
const texto = montarEvidencias({
  resultado: ler("resultado.json"),
  acessibilidade: ler("acessibilidade.json"),
  lcp,
  datasArquivos: { "acessibilidade.json": dataDe("acessibilidade.json"), "lcp.json": lcp?.data ?? null },
});
const destino = path.join(RAIZ, "docs", "engenharia", "relatorios", `mvp-evidencias-${hojeLocal()}.md`);
fs.mkdirSync(path.dirname(destino), { recursive: true });
fs.writeFileSync(destino, texto);
console.log(`Evidências: ${path.relative(RAIZ, destino)}`);

/* Fim de mvp-evidencias.mjs */
