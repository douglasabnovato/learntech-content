/* evidencias-mvp.mjs — monta as linhas de evidência dos critérios 3, 6, 7, 8 e 11 do MVP (learntech-content#40) a
   partir dos relatórios que o e2e e o ux:lcp já gravam. Cada linha leva o comando, a data da rodada e o resultado.
   Funções puras: quem lê os arquivos e grava o resumo é scripts/mvp-evidencias.mjs. */
import { hojeLocal } from "./data-local.mjs";

/* Os testes do relatório JSON do Playwright, com o projeto e o status final de cada um. */
export function listarTestes(resultado) {
  const testes = [];
  const andar = (suite) => {
    for (const s of suite.suites ?? []) andar(s);
    for (const spec of suite.specs ?? [])
      for (const t of spec.tests)
        testes.push({ projeto: t.projectName, status: t.results.at(-1)?.status ?? "?", esperado: t.expectedStatus });
  };
  andar(resultado);
  return testes;
}

/* Passou = o resultado bateu com o esperado (um test.fail que falhou conta como passou, como no Playwright). */
export function contar(testes, projetos) {
  const ts = projetos ? testes.filter((t) => projetos.includes(t.projeto)) : testes;
  const pulados = ts.filter((t) => t.status === "skipped").length;
  const ok = ts.filter((t) => t.status !== "skipped" && t.status === t.esperado).length;
  return { total: ts.length, ok, pulados, falhas: ts.length - ok - pulados };
}

const fracao = (c) => (c.total ? `${c.ok} de ${c.total - c.pulados} passaram${c.pulados ? `, ${c.pulados} pulados` : ""}` : null);
const seg = (ms) => (ms / 1000).toFixed(1).replace(".", ",") + " s";

/* As linhas do resumo. Sem o relatório de um critério, a linha diz o que rodar, em vez de inventar um número. */
export function montarEvidencias({ resultado, acessibilidade, lcp, agora = new Date() }) {
  const dataE2e = resultado?.stats?.startTime ? hojeLocal(new Date(resultado.stats.startTime)) : null;
  const testes = resultado ? listarTestes(resultado) : [];
  const e2e = (projetos) => {
    if (!resultado) return "sem relatório: rode `npm run e2e`";
    const c = contar(testes, projetos);
    return c.total
      ? `${fracao(c)}${c.falhas ? ` (**${c.falhas} ${c.falhas === 1 ? "falhou" : "falharam"}**)` : ""}`
      : `nenhum teste dos projetos ${projetos.join(", ")} nesta rodada`;
  };
  const graves = acessibilidade?.reduce?.((s, r) => s + r.violacoes.filter((v) => ["critical", "serious"].includes(v.impacto)).length, 0);
  const linhas = [
    {
      criterio: "3 Fluxo principal completo",
      comando: "`npm run e2e` (projetos fluxos e estabilidade)",
      data: dataE2e,
      resultado: e2e(["fluxos", "estabilidade"]),
    },
    { criterio: "6 Falhas tratadas", comando: "`npm run e2e` (projeto estados)", data: dataE2e, resultado: e2e(["estados"]) },
    {
      criterio: "7 Desempenho aceitável",
      comando: "`npm run ux:lcp -- <url>`",
      data: lcp?.data ?? null,
      resultado: lcp?.urls?.length
        ? lcp.urls.map((u) => `${u.url}: LCP mediana ${seg(u.medianaMs)} (meta 2,5 s), performance ${u.notas.join(" / ")}`).join("; ")
        : "sem relatório: rode `npm run ux:lcp -- <url>`",
    },
    {
      criterio: "8 Acessibilidade básica",
      comando: "`npm run e2e` (projeto acessibilidade, axe-core)",
      data: dataE2e,
      resultado: `${e2e(["acessibilidade"])}${typeof graves === "number" && acessibilidade.length ? `; ${graves} violações critical ou serious em ${acessibilidade.length} páginas` : ""}`,
    },
    {
      criterio: "11 Testes dos fluxos críticos",
      comando: "`npm run e2e` (todos os projetos)",
      data: dataE2e,
      resultado: resultado ? (fracao(contar(testes)) ?? "nenhum teste") : "sem relatório: rode `npm run e2e`",
    },
  ];
  const hoje = hojeLocal(agora);
  return [
    `# Evidências do MVP (critérios 3, 6, 7, 8 e 11), geradas em ${hoje}`,
    "",
    "Gerado por `npm run mvp:evidencias` a partir de `e2e/relatorios/` (learntech-content#40). A data é a da rodada que gerou cada relatório, não a de hoje.",
    "",
    "| Critério | Comando | Data da rodada | Resultado |",
    "|---|---|---|---|",
    ...linhas.map((l) => `| ${l.criterio} | ${l.comando} | ${l.data ?? "—"} | ${l.resultado} |`),
    "",
  ].join("\n");
}

/* Fim de evidencias-mvp.mjs */
