/* tools-graves-acessibilidade.spec.mjs — a home e o detalhe do tools sem violação serious nem critical do axe (tools#58).
   Entra no projeto "acessibilidade" (o testMatch pega o fim do nome). O acessibilidade.spec.mjs geral só falha com
   "critical"; a tools#58 pede também 0 "serious", na home e no detalhe.
   - Larguras 360 e 1440 px, com as regras WCAG 2.0, 2.1 e 2.2 A e AA.
   - Guarda de N, em 2 partes:
     1. Conteúdo: antes do axe, a página tem de ter 1 h1 com texto e o conteúdo dela, que é o que o axe deve medir.
        O mínimo de regras abaixo conta TIPOS de regra, e não conteúdo: sem o #catalogo inteiro, a home seguia com 30
        e passava calada (sev 2 da R19 do Esp QA do #96).
        - Home: pelo menos 6 cards no #catalogo. A 1ª página tem 12, mas 12 exato ficaria vermelho sem defeito se a
          paginação ou o catálogo mudassem (sev 1 da R19 do #97); 6 ainda pega a lista sumida ou cortada à metade.
        - Detalhe: o article#detalhe com 2 h2 (links e fontes) e com o corpo deles.
          Só os h2 deixavam passar as seções sem parágrafos e listas (o M15 da R19 do #97). O corpo é contado por
          seção: 2 seções com link ou item de lista, e não 1 no article inteiro, que deixava passar uma das 2
          vazia (o M19 da R19 do #98).
     2. Regras: o axe tem de ter conferido um mínimo de regras com sucesso, por página, cerca de 90% do medido em 08/12
        (home 30 → 27, detalhe 21 → 19; sev 1 da R19 do #95). Pega a página quase vazia.
   Na produção, em 08/12/2026, às 23h10: 0 graves nas 4 combinações (30 regras na home, 21 no detalhe). */
import AxeBuilder from "@axe-core/playwright";
import { test, expect } from "./visitante.mjs";
import { SITES } from "./sites.mjs";

const PAGINAS = [
  { nome: "home", caminho: "/", minimoDeRegras: 27, conteudo: [["#catalogo > .card", 6]] },
  {
    nome: "detalhe",
    caminho: "/detalhe.html?id=figma",
    minimoDeRegras: 19,
    conteudo: [
      ["article#detalhe h2", 2],
      ["article#detalhe section:has(a[href], li)", 2],
    ],
  },
];
const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

for (const largura of [360, 1440]) {
  for (const p of PAGINAS) {
    test(`tools — ${p.nome} a ${largura} px: 0 violações serious ou critical do axe`, async ({ page }) => {
      await page.setViewportSize({ width: largura, height: 800 });
      await page.goto(SITES.tools.replace(/\/$/, "") + p.caminho);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("h1")).not.toHaveText(/^\s*$/);
      await page.waitForLoadState("networkidle");
      for (const [seletor, minimo] of p.conteudo) {
        await expect
          .poll(() => page.locator(seletor).count(), { message: `o conteúdo (${seletor}) não chegou: o axe mediria a casca` })
          .toBeGreaterThanOrEqual(minimo);
      }

      const r = await new AxeBuilder({ page }).withTags(TAGS).analyze();
      expect(r.passes.length, "o axe conferiu poucas regras: a página renderizou?").toBeGreaterThanOrEqual(p.minimoDeRegras);
      const graves = r.violations
        .filter((v) => ["critical", "serious"].includes(v.impact))
        .map((v) => `${v.impact}: ${v.id} x${v.nodes.length} (${v.nodes[0]?.target?.join(" ") ?? ""})`);
      expect(graves, graves.join("\n")).toEqual([]);
    });
  }
}

/* Fim de tools-graves-acessibilidade.spec.mjs */
