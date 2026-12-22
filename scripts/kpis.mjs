/* kpis.mjs — os KPIs da semana do LearnTech numa tabela só, com o real e a meta (learntech-content#57).
   Uso: npm run kpis -- [--revisoes <pasta>]
   - JS: baixa a home publicada de cada site e soma os scripts e os imports estáticos. O learn-tech também mostra o chunk
     inicial em kB sem gzip, o número do `npm run orcamento` dele.
   - LCP: o último `npm run ux:lcp` (e2e/relatorios/lcp.json).
   - CI, PRs, issues e MVP.md da main: `gh`, só leitura.
   - PRs revisados: --revisoes aponta a pasta com os arquivos revisao-r19-<repo>-<nº>-*.md, que fica fora do repositório.
   Grava docs/engenharia/relatorios/kpis-AAAA-MM-DD.md e, na CI, o resumo da run (GITHUB_STEP_SUMMARY). */
import { execFile } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { gzipSync } from "node:zlib";
import { hojeLocal } from "./lib/data-local.mjs";
import * as k from "./lib/kpis.mjs";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DONO = "douglasabnovato";
const REPOS = ["learn-tech", "bootcamps", "career", "tools", "learntech-content"];
/* metaKb: career, a da career#57. Os outros não têm meta para esta conta. */
const SITES = [
  { site: "learn-tech", url: "https://learn-tech-pied.vercel.app/", metaChunkKb: 270 },
  { site: "bootcamps", url: "https://bootcamps-dun.vercel.app/" },
  { site: "career", url: "https://douglasabnovato.github.io/career/", metaKb: 18 },
  { site: "tools", url: "https://douglasabnovato.github.io/tools/" },
];

const rodar = promisify(execFile);
const comando = async (cmd, args) => (await rodar(cmd, args, { cwd: RAIZ, maxBuffer: 64 * 1024 * 1024 })).stdout;
const gh = async (caminho, jq) =>
  JSON.parse(
    `[${(await comando("gh", ["api", "--paginate", caminho, "--jq", `${jq} | @json`])).trim().split(/\r?\n/).filter(Boolean).join(",")}]`,
  );

const agora = new Date();
const hoje = hojeLocal(agora);
const desde = hojeLocal(new Date(agora.getTime() - 7 * 24 * 60 * 60 * 1000));

const i = process.argv.indexOf("--revisoes");
const pasta = i > 0 ? process.argv[i + 1] : null;
if (i > 0 && !(pasta && fs.existsSync(pasta))) {
  console.error(`--revisoes: a pasta não existe (${pasta ?? "faltou o caminho"})`);
  process.exit(1);
}

const baixar = async (url) => {
  const r = await fetch(url, { signal: AbortSignal.timeout(15000) });
  if (!r.ok) throw new Error(`${r.status} em ${url}`);
  return Buffer.from(await r.arrayBuffer());
};

async function js({ site, url, metaKb, metaChunkKb }) {
  const fila = k.scriptsDoHtml((await baixar(url)).toString("utf8"), url);
  if (!fila.length) throw new Error("nenhum script no HTML");
  const pesos = new Map();
  while (fila.length) {
    const lote = [...new Set(fila.splice(0))].filter((u) => !pesos.has(u));
    const corpos = await Promise.all(lote.map(baixar));
    lote.forEach((u, n) => {
      pesos.set(u, corpos[n]);
      fila.push(...k.importsEstaticos(corpos[n].toString("utf8"), u));
    });
  }
  const gzip = [...pesos.values()].reduce((s, b) => s + gzipSync(b, { level: 9 }).length, 0) / 1000;
  const linhas = [k.kpiJs({ nome: `JS inicial da home, gzip: ${site}`, kb: gzip, metaKb })];
  if (metaChunkKb) {
    const entrada = [...pesos].find(([u]) => /\/assets\/index-[^/]+\.js$/.test(u));
    if (!entrada) throw new Error("o chunk inicial não está no HTML");
    linhas.unshift(k.kpiJs({ nome: `Chunk inicial, sem gzip: ${site}`, kb: entrada[1].length / 1000, metaKb: metaChunkKb }));
  }
  return linhas;
}

const porRepo = async (f) => (await Promise.all(REPOS.map(f))).flat();
const acervoEm = async (ref) => JSON.parse(await comando("git", ["show", `${ref}:content/acervo.json`])).itens;

const coletas = [
  ...SITES.map((s) => [`JS inicial da home: ${s.site}`, () => js(s)]),
  [
    "LCP no celular",
    () => {
      const arquivo = path.join(RAIZ, "e2e", "relatorios", "lcp.json");
      return k.kpisLcp(fs.existsSync(arquivo) ? JSON.parse(fs.readFileSync(arquivo, "utf8")) : null, hoje);
    },
  ],
  [
    "CI e e2e verdes (main e developer)",
    async () =>
      k.kpiCi(
        await porRepo((r) =>
          gh(`repos/${DONO}/${r}/actions/runs?created=%3E%3D${desde}&per_page=100`, ".workflow_runs[] | {name, head_branch, conclusion}"),
        ),
      ),
  ],
  [
    "PRs revisados (R19)",
    async () => {
      /* Os PRs para a main são a janela do autor: a revisão é a de cada PR que entrou na developer. */
      const prs = await porRepo(async (r) =>
        (
          await gh(
            `repos/${DONO}/${r}/pulls?state=closed&sort=updated&direction=desc&per_page=100`,
            ".[] | {number, merged_at, base: .base.ref}",
          )
        )
          .filter((p) => p.merged_at && hojeLocal(new Date(p.merged_at)) >= desde && p.base !== "main")
          .map((p) => ({ ...p, repo: r })),
      );
      return k.kpiRevisados(prs, pasta && fs.readdirSync(pasta, { recursive: true }).map((a) => path.basename(String(a))));
    },
  ],
  [
    "Critérios do MVP (main)",
    async () =>
      k.kpiMvp(
        await Promise.all(
          REPOS.map(async (r) =>
            k.placarMvp(
              await comando("gh", ["api", `repos/${DONO}/${r}/contents/docs/MVP.md?ref=main`, "-H", "Accept: application/vnd.github.raw"]),
            ),
          ),
        ),
      ),
  ],
  [
    "Itens do HD publicados na semana",
    async () => {
      const antes = (await comando("git", ["rev-list", "-1", `--before=${desde}T00:00:00-03:00`, "origin/developer"])).trim();
      if (!antes) throw new Error("o histórico local não chega a uma semana atrás");
      return k.kpiHd(await acervoEm(antes), await acervoEm("origin/developer"));
    },
  ],
  [
    "Idade do backlog",
    async () =>
      k.kpiBacklog(
        await porRepo((r) =>
          gh(`repos/${DONO}/${r}/issues?state=open&per_page=100`, ".[] | {created_at, pull_request, labels: [.labels[] | {name}]}"),
        ),
        agora.getTime(),
      ),
  ],
];

/* Uma coleta que falha vira "sem dado" na linha dela, e as outras seguem. */
const kpis = (
  await Promise.all(
    coletas.map(async ([nome, coletar]) => {
      try {
        return await coletar();
      } catch (e) {
        return k.semDado(nome, "—", String(e.message).split("\n")[0]);
      }
    }),
  )
).flat();

const texto = k.tabela(kpis, { hoje, desde });
const destino = path.join(RAIZ, "docs", "engenharia", "relatorios", `kpis-${hoje}.md`);
fs.mkdirSync(path.dirname(destino), { recursive: true });
fs.writeFileSync(destino, texto);
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, texto);
console.log(texto);
console.log(`Gravado em ${path.relative(RAIZ, destino)}`);

/* Fim de kpis.mjs */
