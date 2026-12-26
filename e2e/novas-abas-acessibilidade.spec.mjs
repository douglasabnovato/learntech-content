/* novas-abas-acessibilidade.spec.mjs — todo link visível que abre em nova aba mostra o ↗ também a quem enxerga
   (learntech-content#70, critério C8 do MVP). Entra no projeto "acessibilidade" (o testMatch pega o fim do nome).
   - O ↗ dos 3 sites é um ::after com máscara SVG (tools#73, bootcamps#89, career#50): content vazio, largura maior
     que 0 e uma máscara com SVG. O aviso ao leitor de tela (sr-only ou aria-label) é outro teste e não é medido aqui.
   - Ficam de fora os links que já mostram o próprio ícone de saída: o .card (o ↗ dele é o .go no tools) e, no
     career, o botão com bx-right-top-arrow-circle ou bx-link-external. As mesmas exceções do CSS de cada site.
   - Guarda de N: cada página tem um mínimo de links com target="_blank" medidos, num teste sem test.fail. Se a
     marcação mudar e a página vier com 0 links, a lista de faltas viria vazia e passaria.
   Contra a produção, o test.fail por site deixa o vermelho esperado anotado enquanto a parte do site não chega à
   main. Quando chegar, o Playwright marca "passou, mas devia falhar": aí é só tirar o site de PENDENTE. */
import { test, expect } from "./visitante.mjs";
import { SITES } from "./sites.mjs";

const PAGINAS = [
  { site: "learn-tech", nome: "conheca", caminho: "/conheca", minimo: 3 },
  { site: "learn-tech", nome: "programa-1104", caminho: "/program/marketing-crm/1104", minimo: 3 },
  { site: "learn-tech", nome: "artigo", caminho: "/blog/bastidores-de-um-hackathon-de-comunidade", minimo: 1 },
  { site: "bootcamps", nome: "home", caminho: "/", minimo: 1 },
  { site: "career", nome: "home", caminho: "/", minimo: 3 },
  { site: "tools", nome: "home", caminho: "/", minimo: 3 },
  { site: "tools", nome: "ferramenta", caminho: "/detalhe.html#id=figma", minimo: 3 },
];

/* Vermelho esperado na produção, por site, até a parte dele chegar à main. Vazio desde a onda 5 (10/12/2026). */
const PENDENTE = {};
/* O sites.mjs testa a produção quando a variável do site não está definida. */
const VARIAVEL = { "learn-tech": "E2E_LEARN_TECH", bootcamps: "E2E_BOOTCAMPS", career: "E2E_CAREER", tools: "E2E_TOOLS" };
const contraProducao = (site) => !process.env[VARIAVEL[site]];

/* Roda na página: os links visíveis com target="_blank", fora as exceções, e se cada um tem o ↗ no ::after. */
const medir = () => {
  const doc = globalThis.document;
  const excecao = (a) => a.matches(".card") || !!a.querySelector(".bx-right-top-arrow-circle, .bx-link-external");
  const visivel = (a) => {
    const r = a.getBoundingClientRect();
    const s = globalThis.getComputedStyle(a);
    return r.width > 1 && r.height > 1 && s.visibility !== "hidden" && !a.closest("[hidden], [aria-hidden='true']");
  };
  const links = [...doc.querySelectorAll('a[target="_blank"]')].filter((a) => visivel(a) && !excecao(a));
  const semSeta = links
    .filter((a) => {
      const d = globalThis.getComputedStyle(a, "::after");
      const mascara = `${d.maskImage || ""} ${d.webkitMaskImage || ""}`;
      /* A largura pintada é a da caixa: width mais o padding. Num ::after inline (learn-tech#222), o width é "auto" e
         o tamanho vem só do padding; num inline-block, vem do width (R19 do Esp QA do #103, sev 2). */
      const largura =
        (Number.isFinite(parseFloat(d.width)) ? parseFloat(d.width) : 0) + parseFloat(d.paddingLeft) + parseFloat(d.paddingRight);
      const transparente = /rgba\(\d+, \d+, \d+, 0\)|transparent/.test(d.backgroundColor);
      return (
        d.content === "none" ||
        d.content === "normal" ||
        d.display === "none" ||
        d.visibility === "hidden" ||
        parseFloat(d.opacity) === 0 ||
        transparente ||
        !(largura > 0) ||
        !mascara.includes("svg")
      );
    })
    .map((a) => `"${a.textContent.trim().replace(/\s+/g, " ").slice(0, 40)}" → ${a.getAttribute("href")}`);
  return { medidos: links.length, semSeta };
};

const abrir = async (page, p, largura) => {
  await page.setViewportSize({ width: largura, height: 900 });
  await page.goto(SITES[p.site].replace(/\/$/, "") + p.caminho, { waitUntil: "networkidle" });
};

/* A guarda de N fora do test.fail: o test.fail aceita qualquer falha, então uma página sem links contaria como a
   falha esperada. Este teste roda também contra a produção. */
for (const p of PAGINAS) {
  test(`${p.site} ${p.nome} — tem ${p.minimo} ou mais links visíveis que abrem em nova aba`, async ({ page }) => {
    await abrir(page, p, 1440);
    const r = await page.evaluate(medir);
    expect(r.medidos, `só ${r.medidos} links com target="_blank" em ${p.site} ${p.nome}: a página carregou?`).toBeGreaterThanOrEqual(
      p.minimo,
    );
  });
}

for (const largura of [360, 1440]) {
  for (const p of PAGINAS) {
    test(`${p.site} ${p.nome} — todo link que abre em nova aba mostra o ↗ a ${largura} px`, async ({ page }) => {
      test.fail(contraProducao(p.site) && !!PENDENTE[p.site], `pendente: ${PENDENTE[p.site]}`);
      await abrir(page, p, largura);
      const r = await page.evaluate(medir);
      expect(r.medidos, `só ${r.medidos} links medidos: a página carregou?`).toBeGreaterThanOrEqual(largura === 1440 ? p.minimo : 1);
      expect(r.semSeta, `links sem o ↗ em ${p.site} ${p.nome}:\n${r.semSeta.join("\n")}`).toEqual([]);
    });
  }
}

/* Fim de novas-abas-acessibilidade.spec.mjs */
