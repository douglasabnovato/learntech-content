/* evidencias-mvp.test.ts — as linhas de evidência do MVP saem dos relatórios, com a data da rodada (learntech-content#40). */
import { describe, expect, it } from "vitest";
// @ts-expect-error módulo .mjs sem tipos
import { contar, listarTestes, montarEvidencias } from "../scripts/lib/evidencias-mvp.mjs";

const teste = (projectName: string, status: string, expectedStatus = "passed") => ({ projectName, expectedStatus, results: [{ status }] });
const resultado = {
  stats: { startTime: "2026-12-12T02:30:00.000Z" } /* 23h30 de 11/12 em Brasília */,
  suites: [
    {
      title: "",
      specs: [
        { title: "a", tests: [teste("fluxos", "passed"), teste("estados", "passed"), teste("estados", "failed", "failed")] },
        {
          title: "b",
          tests: [teste("acessibilidade", "passed"), teste("acessibilidade", "skipped", "skipped"), teste("fluxos", "failed")],
        },
      ],
    },
  ],
};

describe("evidências do MVP", () => {
  it("conta o test.fail que falhou como passou, e separa os pulados e as falhas", () => {
    const ts = listarTestes(resultado);
    expect(contar(ts)).toEqual({ total: 6, ok: 4, pulados: 1, falhas: 1, repetidos: 0 });
    expect(contar(ts, ["estados"])).toEqual({ total: 2, ok: 2, pulados: 0, falhas: 0, repetidos: 0 });
  });

  it("usa a data da rodada em Brasília, não a UTC nem a de hoje", () => {
    const md = montarEvidencias({ resultado, acessibilidade: null, lcp: null, agora: new Date("2026-12-20T12:00:00Z") });
    expect(md).toContain("geradas em 2026-12-20");
    expect(md).toMatch(/\| 6 Falhas tratadas \| [^|]+ \| 2026-12-11 \| 2 de 2 passaram \|/);
    expect(md).toMatch(/\| 3 Fluxo principal completo \| [^|]+ \| 2026-12-11 \| 1 de 2 passaram \(\*\*1 falhou\*\*\) \|/);
  });

  it("sem relatório, a linha diz o que rodar em vez de inventar um número", () => {
    const md = montarEvidencias({ resultado: null, acessibilidade: null, lcp: null });
    expect(md.match(/sem relatório: rode `npm run e2e`/g)?.length).toBe(4);
    expect(md).toContain("sem relatório: rode `npm run ux:lcp -- <url>`");
  });

  it("traz a mediana do LCP e as violações graves de acessibilidade", () => {
    const md = montarEvidencias({
      resultado,
      acessibilidade: [{ violacoes: [{ impacto: "serious" }, { impacto: "minor" }] }, { violacoes: [] }],
      lcp: { data: "2026-12-12", urls: [{ url: "https://x.test/", medianaMs: 2340, notas: [91, 93, 92] }] },
    });
    expect(md).toContain("| 2026-12-12 | https://x.test/: LCP mediana 2,3 s (meta 2,5 s), performance 91 / 93 / 92 |");
    expect(md).toContain("1 violações critical ou serious em 2 páginas");
  });

  it("o critério 11 destaca as falhas e diz os projetos da rodada", () => {
    const md = montarEvidencias({ resultado, acessibilidade: null, lcp: null });
    expect(md).toContain("| 11 Testes dos fluxos críticos | `npm run e2e` (projetos da rodada: acessibilidade, estados, fluxos) |");
    expect(md).toContain("| 4 de 5 passaram, 1 pulados (**1 falhou**) |");
  });

  it("marca o teste que só passou ao repetir, e não o que falhou nas 2 vezes", () => {
    const rodou = (...status: string[]) => ({
      projectName: "fluxos",
      expectedStatus: "passed",
      results: status.map((s) => ({ status: s })),
    });
    const r = {
      stats: resultado.stats,
      suites: [{ specs: [{ tests: [rodou("passed"), rodou("timedOut", "passed"), rodou("failed", "failed")] }] }],
    };
    expect(contar(listarTestes(r))).toEqual({ total: 3, ok: 2, pulados: 0, falhas: 1, repetidos: 1 });
    expect(montarEvidencias({ resultado: r, acessibilidade: null, lcp: null })).toContain(
      "| 2 de 3 passaram (**1 só ao repetir**) (**1 falhou**) |",
    );
    expect(montarEvidencias({ resultado, acessibilidade: null, lcp: null })).not.toContain("ao repetir");
  });

  it("avisa quando o acessibilidade.json ou o lcp.json é de outra rodada", () => {
    const md = montarEvidencias({
      resultado,
      acessibilidade: null,
      lcp: null,
      datasArquivos: { "acessibilidade.json": "2026-12-07", "lcp.json": "2026-12-11" },
    });
    expect(md).toContain("Atenção: `acessibilidade.json` é de 2026-12-07, e o `resultado.json` é de 2026-12-11.");
    expect(md).not.toContain("`lcp.json` é de");
  });
});

/* Fim de evidencias-mvp.test.ts */
