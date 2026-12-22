/* kpis.test.ts — as contas do npm run kpis (learntech-content#57). */
import { describe, expect, it } from "vitest";
// @ts-expect-error módulo .mjs sem tipos
import * as k from "../scripts/lib/kpis.mjs";

describe("JS inicial", () => {
  const BASE = "https://exemplo.test/site/";

  it("lê os scripts e o modulepreload do próprio site, sem comentário nem outro domínio", () => {
    const html = `<!-- <script src="velho.js"></script> -->
      <script src="js/tema.js"></script><script type="module" src='/site/js/main.js'></script>
      <link rel="modulepreload" href="js/render.js"><link rel="stylesheet" href="a.css">
      <script src="https://outro.test/sdk.js"></script><script>inline()</script>`;
    expect(k.scriptsDoHtml(html, BASE)).toEqual([`${BASE}js/tema.js`, `${BASE}js/main.js`, `${BASE}js/render.js`]);
  });

  it("conta o modulepreload que um script do <head> faz na home, e não o das outras rotas", () => {
    const script = (corpo: string) =>
      `<script>(function(){var p=location.pathname;function m(hs){e.rel="modulepreload"}${corpo}})()</script>`;
    const html = script(`if(p==="/"){l.onload=function(){m(["/a/Home.js","/a/Seo.js"])}}else if(/x/.test(p)){m(["/a/Detail.js"])}`);
    expect(k.scriptsDoHtml(html, BASE)).toEqual(["https://exemplo.test/a/Home.js", "https://exemplo.test/a/Seo.js"]);
    expect(() => k.scriptsDoHtml(script("outroFormato()"), BASE)).toThrow(/mudou de formato/);
  });

  it("o chunk inicial é o script module do HTML, e não outro arquivo index-", () => {
    const html = `<script src="/a/index-velho.js"></script><link rel="modulepreload" href="/a/index-2.js"><script type="module" crossorigin src="/a/index-1.js"></script>`;
    expect(k.entradaDoHtml(html, BASE)).toBe("https://exemplo.test/a/index-1.js");
    expect(k.entradaDoHtml("<p></p>", BASE)).toBeNull();
  });

  it("um /* dentro de um texto não esconde o import que vem depois", () => {
    expect(k.importsEstaticos(`const g="a/*";import"./b.js";/* import "./c.js" */`, `${BASE}i.js`)).toEqual([`${BASE}b.js`]);
  });

  it("segue os imports estáticos, normais e minificados, e deixa de fora o import() sob demanda", () => {
    const js = `import { a } from "./a.js";
import "./b.js";
export { c } from "../c.js";
/* import x from "./comentado.js"; */
import React from "react";
const d = () => import("./sob-demanda.js");`;
    expect(k.importsEstaticos(js, `${BASE}js/main.js`)).toEqual([`${BASE}js/a.js`, `${BASE}js/b.js`, `${BASE}c.js`]);
    expect(k.importsEstaticos(`import{a as b}from"./x-1.js";import"./y-2.js";const z=()=>import("./z.js")`, `${BASE}assets/i.js`)).toEqual([
      `${BASE}assets/x-1.js`,
      `${BASE}assets/y-2.js`,
    ]);
  });

  it("na meta exata passa; acima, avisa; sem meta, não julga", () => {
    expect(k.kpiJs({ nome: "x", kb: 18, metaKb: 18 }).ok).toBe(true);
    expect(k.kpiJs({ nome: "x", kb: 18.1, metaKb: 18 })).toMatchObject({ real: "18,1 kB", ok: false });
    expect(k.kpiJs({ nome: "x", kb: 90 })).toMatchObject({ meta: "sem meta", ok: null });
  });
});

describe("LCP", () => {
  const lcp = (data: string) => ({ data, urls: [{ url: "u1", medianaMs: 2500 }, { url: "u2", medianaMs: 2510 }] }); // prettier-ignore

  it("compara a mediana com 2,5 s", () => {
    expect(k.kpisLcp(lcp("2026-12-20"), "2026-12-22").map((x: { ok: boolean }) => x.ok)).toEqual([true, false]);
  });

  it("sem medida, ou com uma de mais de 7 dias, diz o que rodar em vez de um número", () => {
    expect(k.kpisLcp(null, "2026-12-22")[0]).toMatchObject({ ok: null, real: expect.stringContaining("ux:lcp") });
    expect(k.kpisLcp(lcp("2026-12-15"), "2026-12-22")).toHaveLength(2);
    expect(k.kpisLcp(lcp("2026-12-14"), "2026-12-22")[0].real).toContain("sem dado: a última medida é de 2026-12-14");
  });
});

describe("CI", () => {
  const r = (name: string, head_branch: string, conclusion: string | null) => ({ name, head_branch, conclusion });

  it("conta CI e e2e da main e da developer; monitor, branch de trabalho, cancelada e em curso ficam fora", () => {
    const rodadas = [
      r("CI", "developer", "success"),
      r("ci", "developer-mvp-2026-2", "success"),
      r("e2e", "main", "failure"),
      r("disponibilidade", "main", "success"),
      r("CI", "feature/tasks-1", "failure"),
      r("CI", "main", "cancelled"),
      r("CI", "main", null),
    ];
    expect(k.kpiCi(rodadas)).toMatchObject({ real: "67% (2 de 3 rodadas)", ok: false });
    expect(k.kpiCi(rodadas.slice(0, 2)).ok).toBe(true);
    expect(k.kpiCi([]).ok).toBeNull();
  });
});

describe("PRs revisados", () => {
  const prs = [{ repo: "learn-tech", number: 23 }, { repo: "learntech-content", number: 64 }]; // prettier-ignore

  it("acha o arquivo pelo repositório e pelo número exatos, com ou sem pr", () => {
    const arquivos = ["revisao-r19-learn-tech-23-2026-12-11.md", "revisao-r19-learntech-content-pr64-2026-11-23.md"];
    expect(k.kpiRevisados(prs, arquivos)).toMatchObject({ real: "2 de 2", ok: true });
  });

  it("o #234 não vale pelo #23, e o PR sem revisão aparece com o nome", () => {
    const kpi = k.kpiRevisados(prs, ["revisao-r19-learn-tech-234-2026-12-11.md", "revisao-r19-learntech-content-64-2026-11-23.md"]);
    expect(kpi).toMatchObject({ real: "1 de 2; sem revisão: learn-tech#23", ok: false });
  });

  it("sem a pasta ou sem PR na semana, não diz 100%", () => {
    expect(k.kpiRevisados(prs, null)).toMatchObject({ ok: null, real: expect.stringContaining("--revisoes") });
    expect(k.kpiRevisados([], []).ok).toBeNull();
  });
});

describe("MVP, HD e backlog", () => {
  const md = `**Resumo:** 9 de 9
| #  | Critério | Estado | Evidência |
|----|---|---|---|
| 1  | A | Atende | 1 \\| 2 |
| 2  | B | Não atende | Atende depois do deploy |
| 3  | C | Parcial | x |
| 4  | D | Não se aplica | x |

| 1 | Outra tabela | Não atende | x |
| 13 | Fora da régua | Atende | x |`;

  it("conta cada critério uma vez, pela tabela, e não pelo resumo nem por outra tabela", () => {
    expect(k.placarMvp(md)).toEqual({ atendidos: 1, total: 3 });
  });

  it("soma os sites, arredonda para baixo e não esconde um arquivo sem tabela", () => {
    expect(k.kpiMvp([{ atendidos: 1, total: 3 }, { atendidos: 1, total: 3 }]).real).toBe("33% (2 de 6)"); // prettier-ignore
    expect(k.kpiMvp([{ atendidos: 199, total: 200 }])).toMatchObject({ real: "99% (199 de 200)", ok: false });
    expect(k.kpiMvp([{ atendidos: 3, total: 3 }, { atendidos: 0, total: 0 }]).ok).toBeNull(); // prettier-ignore
  });

  it("do HD, conta só o que passou a publicado na semana", () => {
    const i = (id: string, estado: string) => ({ id, estado });
    expect(k.kpiHd([i("1", "publicado"), i("2", "planejado")], [i("1", "publicado"), i("2", "publicado"), i("3", "referencia")]).real).toBe(
      "1",
    );
  });

  it("a idade do backlog deixa de fora os PRs e o painel", () => {
    const agora = Date.parse("2026-12-22T12:00:00Z");
    const issue = (dia: string, extra = {}) => ({ created_at: `${dia}T12:00:00Z`, labels: [], ...extra });
    const issues = [
      issue("2026-12-12"),
      issue("2026-12-02"),
      issue("2020-01-01", { pull_request: {} }),
      issue("2020-01-01", { labels: [{ name: "painel" }] }),
    ];
    expect(k.kpiBacklog(issues, agora).real).toBe("mediana de 15 dias (2 abertas, a mais antiga com 20)");
  });
});

describe("tabela", () => {
  it("mostra o real e a meta com o sinal, e um | no texto não quebra a coluna", () => {
    const md = k.tabela(
      [k.kpiJs({ nome: "a|b", kb: 1, metaKb: 2 }), k.kpiJs({ nome: "c", kb: 3, metaKb: 2 }), k.semDado("d", "—", "falhou")],
      {
        hoje: "2026-12-22",
        desde: "2026-12-15",
      },
    );
    expect(md).toContain("| a\\|b | 1,0 kB | até 2 kB | ✅ |");
    expect(md).toContain("| c | 3,0 kB | até 2 kB | ⚠️ |");
    expect(md).toContain("| d | sem dado: falhou | — | — |");
  });
});
