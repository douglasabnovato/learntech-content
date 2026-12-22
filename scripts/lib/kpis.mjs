/* kpis.mjs — as contas dos KPIs do LearnTech (learntech-content#57), sem rede nem disco: quem coleta é scripts/kpis.mjs.
   Cada KPI é { nome, real, meta, ok }. `ok` é true (✅), false (⚠️) ou null (—, sem meta ou sem dado). */

const DIA = 24 * 60 * 60 * 1000;
const br = (n, casas = 1) => n.toFixed(casas).replace(".", ",");

export const mediana = (xs) => {
  if (!xs.length) return null;
  const o = [...xs].sort((a, b) => a - b);
  const m = Math.floor(o.length / 2);
  return o.length % 2 ? o[m] : (o[m - 1] + o[m]) / 2;
};

/* Um KPI sem dado diz o que falta, e nunca vira 0. */
export const semDado = (nome, meta, motivo) => ({ nome, real: `sem dado: ${motivo}`, meta, ok: null });

/* As listas que um script do <head> põe em modulepreload quando a rota é "/" (learn-tech e bootcamps): m(["/assets/...", ...]).
   Se o script fala em modulepreload e a lista não aparece, o formato mudou: melhor falhar que contar de menos. */
function preloadsDaHome(html) {
  const inline = [...html.matchAll(/<script\b(?![^>]*\bsrc\s*=)[^>]*>([\s\S]*?)<\/script>/gi)].map(([, c]) => c);
  return inline
    .filter((c) => c.includes("modulepreload"))
    .flatMap((c) => {
      const daHome = c.match(/==="\/"\)\{([\s\S]*?)\}\s*else\b/)?.[1] ?? "";
      const urls = [...daHome.matchAll(/\bm\(\[([^\]]*)\]\)/g)].flatMap(([, l]) => [...l.matchAll(/"([^"]+)"/g)].map(([, u]) => u));
      if (!urls.length) throw new Error("o script de modulepreload do <head> mudou de formato");
      return urls;
    });
}

/* Os endereços que o HTML da home carrega: <script src>, <link rel="modulepreload"> e o modulepreload feito por script. Só do
   próprio site. */
export function scriptsDoHtml(html, base) {
  const atributo = (tag, nome) => tag.match(new RegExp(`\\b${nome}\\s*=\\s*["']([^"']+)["']`, "i"))?.[1];
  const semComentarios = html.replace(/<!--[\s\S]*?-->/g, "");
  const enderecos = [
    ...preloadsDaHome(semComentarios),
    ...[...semComentarios.matchAll(/<script\b[^>]*>/gi)].map(([t]) => atributo(t, "src")),
    ...[...semComentarios.matchAll(/<link\b[^>]*>/gi)]
      .filter(([t]) => /modulepreload/i.test(atributo(t, "rel") ?? ""))
      .map(([t]) => atributo(t, "href")),
  ];
  return [
    ...new Set(
      enderecos
        .filter(Boolean)
        .map((u) => new URL(u, base))
        .filter((u) => u.origin === new URL(base).origin)
        .map((u) => u.href),
    ),
  ];
}

/* O chunk inicial: o <script type="module" src> do HTML. Pelo nome não dá: um pedaço comum também se chama index-*.js. */
export function entradaDoHtml(html, base) {
  const src = html
    .replace(/<!--[\s\S]*?-->/g, "")
    .match(/<script\b(?=[^>]*\btype\s*=\s*["']module["'])[^>]*?\bsrc\s*=\s*["']([^"']+)["']/i)?.[1];
  return src ? new URL(src, base).href : null;
}

/* Os imports estáticos de um módulo, com caminho relativo ou absoluto. O import() sob demanda não conta. */
export function importsEstaticos(js, endereco) {
  /* Um texto como "a/*" não abre comentário: os textos entre aspas são pulados primeiro. */
  const codigo = js.replace(/("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|\/\*[\s\S]*?\*\//g, (_, texto) => texto ?? "");
  const achados = [...codigo.matchAll(/(?:^|[;\n}])\s*(?:import|export)\s*(?:[\w$*{][^;"'()]*?from\s*)?["']([./][^"']*)["']/g)];
  return [...new Set(achados.map(([, u]) => new URL(u, endereco).href))];
}

export function kpiJs({ nome, kb, metaKb = null }) {
  return { nome, real: `${br(kb)} kB`, meta: metaKb === null ? "sem meta" : `até ${metaKb} kB`, ok: metaKb === null ? null : kb <= metaKb };
}

/* O LCP vem do último npm run ux:lcp. Uma medida com mais de 7 dias não diz nada desta semana. */
export function kpisLcp(lcp, hoje) {
  const META = "até 2,5 s";
  if (!lcp?.urls?.length) return [semDado("LCP no celular", META, "rode `npm run ux:lcp -- <url>`")];
  const dias = Math.round((Date.parse(hoje) - Date.parse(lcp.data)) / DIA);
  if (!(dias <= 7)) return [semDado("LCP no celular", META, `a última medida é de ${lcp.data}; rode \`npm run ux:lcp\``)];
  return lcp.urls.map((u) => ({
    nome: `LCP no celular: ${u.url}`,
    real: `${br(u.medianaMs / 1000, 2)} s (${lcp.data})`,
    meta: META,
    ok: u.medianaMs <= 2500,
  }));
}

/* Só os workflows CI e e2e: a "disponibilidade" roda várias vezes por dia e esconderia um vermelho na média.
   Só main e developer*: numa branch de trabalho, o vermelho é parte do caminho. Cancelada e pulada não contam. */
export function kpiCi(rodadas) {
  const validas = rodadas.filter(
    (r) =>
      /^(ci|e2e)$/i.test(r.name ?? "") &&
      /^(main|developer)/.test(r.head_branch ?? "") &&
      /^(success|failure|timed_out)$/.test(r.conclusion ?? ""),
  );
  if (!validas.length) return semDado("CI e e2e verdes (main e developer)", "100%", "nenhuma rodada na semana");
  const verdes = validas.filter((r) => r.conclusion === "success").length;
  return {
    nome: "CI e e2e verdes (main e developer)",
    real: `${Math.round((verdes / validas.length) * 100)}% (${verdes} de ${validas.length} rodadas)`,
    meta: "100%",
    ok: verdes === validas.length,
  };
}

/* `arquivos`: os nomes da pasta das revisões (revisao-r19-<repo>-<nº>-..., ou -pr<nº>- nos antigos); null = pasta não informada. */
export function kpiRevisados(prs, arquivos) {
  const nome = "PRs revisados (R19)";
  if (arquivos === null) return semDado(nome, "100%", "passe `--revisoes <pasta>`");
  if (!prs.length) return semDado(nome, "100%", "nenhum PR integrado na semana");
  const revisado = ({ repo, number }) => arquivos.some((a) => new RegExp(`^revisao-r19-${repo}-(?:pr)?${number}-`).test(a));
  const faltam = prs.filter((p) => !revisado(p));
  const lista = faltam.length ? `; sem revisão: ${faltam.map((p) => `${p.repo}#${p.number}`).join(", ")}` : "";
  return { nome, real: `${prs.length - faltam.length} de ${prs.length}${lista}`, meta: "100%", ok: !faltam.length };
}

/* Conta os critérios 1 a 12 da régua na tabela do MVP.md, e não o "Resumo", que é escrito à mão. Só a 1ª linha de cada número:
   o arquivo do learn-tech tem outra tabela numerada mais abaixo. */
export function placarMvp(md) {
  const porCriterio = new Map();
  for (const [, n, estado] of md.matchAll(/^\|\s*(\d+)\s*\|[^|]*\|\s*([^|]+?)\s*\|/gm))
    if (Number(n) >= 1 && Number(n) <= 12 && !porCriterio.has(n)) porCriterio.set(n, estado);
  const estados = [...porCriterio.values()];
  const aplicaveis = estados.filter((e) => !/^n[ãa]o se aplica/i.test(e));
  return { atendidos: aplicaveis.filter((e) => /^atende$/i.test(e)).length, total: aplicaveis.length };
}

export function kpiMvp(placares) {
  const soma = (campo) => placares.reduce((s, p) => s + p[campo], 0);
  const [a, t] = [soma("atendidos"), soma("total")];
  if (!t || placares.some((p) => !p.total)) return semDado("Critérios do MVP (main)", "100%", "um MVP.md sem a tabela de critérios");
  return { nome: "Critérios do MVP (main)", real: `${Math.floor((a / t) * 100)}% (${a} de ${t})`, meta: "100%", ok: a === t };
}

/* Itens do acervo que passaram a "publicado" entre as duas versões do acervo.json. */
export function kpiHd(antes, agora) {
  const eram = new Set(antes.filter((i) => i.estado === "publicado").map((i) => i.id));
  const novos = agora.filter((i) => i.estado === "publicado" && !eram.has(i.id));
  return { nome: "Itens do HD publicados na semana", real: String(novos.length), meta: "sem meta", ok: null };
}

export function kpiBacklog(issues, agora) {
  const abertas = issues.filter((i) => !i.pull_request && !i.labels?.some((l) => l.name === "painel"));
  if (!abertas.length) return semDado("Idade do backlog", "sem meta", "nenhuma issue aberta");
  const dias = abertas.map((i) => Math.floor((agora - Date.parse(i.created_at)) / DIA));
  return {
    nome: "Idade do backlog",
    real: `mediana de ${Math.round(mediana(dias))} dias (${abertas.length} abertas, a mais antiga com ${Math.max(...dias)})`,
    meta: "sem meta",
    ok: null,
  };
}

export function tabela(kpis, { hoje, desde }) {
  const sinal = (ok) => (ok === null ? "—" : ok ? "✅" : "⚠️");
  const cel = (t) => String(t).replace(/\|/g, "\\|");
  return [
    `# KPIs do LearnTech em ${hoje}`,
    "",
    `Gerado por \`npm run kpis\`, com a semana desde ${desde}. ✅ na meta, ⚠️ fora da meta, — sem meta ou sem dado.`,
    "",
    "| KPI | Real | Meta | |",
    "|---|---|---|---|",
    ...kpis.map((k) => `| ${cel(k.nome)} | ${cel(k.real)} | ${cel(k.meta)} | ${sinal(k.ok)} |`),
    "",
  ].join("\n");
}

/* Fim de kpis.mjs */
