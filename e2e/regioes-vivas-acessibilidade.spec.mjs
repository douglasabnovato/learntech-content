/* regioes-vivas-acessibilidade.spec.mjs — nas listas com busca dos quatro sites, só a contagem é anunciada.
   Entra no projeto "acessibilidade" (o testMatch pega o fim do nome).
   - Uma região viva (aria-live diferente de off, ou os papéis status, log e alert) que envolve a grade faz o leitor de
     tela ler os cards todos a cada filtro ou busca. O certo é uma região só, no contador ("12 vagas encontradas").
     É a guarda da career#47 (career#48 e #52), do learn-tech#175 e dos outros 2 sites (item 15 da fila local).
   - Em cada lista: exatamente 1 região viva (o <output> conta: é status implícito), sem link nenhum dentro, com até
     3 elementos e com a contagem (um número, ou "nenhum").
     Depois de uma busca sem resultado, continua 1 região, o texto muda, e ela segue sem links e com até 3 elementos
     (R19 do Esp QA do #93: K3 e K4).
   - Guarda de N: o "exatamente 1" falha também com 0 regiões, e a busca é achada pelo seletor dela. Se a marcação
     mudar, o teste fica vermelho em vez de passar com uma lista vazia.
   Na produção de 08/12/2026, às 20h55, os 4 sites já passavam (learn-tech "49 programas", bootcamps "27 eventos
   encontrados", career "Mostrando 8 de 43 empresas", tools "Exibindo 12 de 97 ferramentas"), então não há PENDENTE. */
import { test, expect } from "./visitante.mjs";
import { SITES } from "./sites.mjs";

const LISTAS = [
  { site: "learn-tech", caminho: "/programs", busca: 'input[type="search"], input[placeholder*="Buscar"]' },
  { site: "bootcamps", caminho: "/", busca: 'input[type="search"], input[placeholder*="Buscar"]' },
  { site: "career", caminho: "/", busca: "#search-input" },
  { site: "tools", caminho: "/", busca: "#busca" },
];

const VIVA = '[aria-live]:not([aria-live="off"]), [role="status"], [role="log"], [role="alert"], output';
/* Um termo que nenhum card tem. */
const SEM_RESULTADO = "zzqxwv";
const CONTAGEM = /\d|nenhum/i;

/* As regiões vivas da página, com o texto e quantos links e elementos cada uma envolve. */
const lerRegioes = (page) =>
  page.evaluate(
    (seletor) =>
      [...globalThis.document.querySelectorAll(seletor)].map((e) => ({
        onde: e.tagName.toLowerCase() + (e.id ? `#${e.id}` : ""),
        texto: e.textContent.trim().replace(/\s+/g, " "),
        links: e.querySelectorAll("a").length,
        elementos: e.querySelectorAll("*").length,
      })),
    VIVA,
  );

for (const l of LISTAS) {
  test(`${l.site} — na lista ${l.caminho}, a única região viva é a contagem, também depois da busca`, async ({ page }) => {
    await page.goto(SITES[l.site].replace(/\/$/, "") + l.caminho);
    const busca = page.locator(l.busca).first();
    await expect(busca, `a busca (${l.busca}) não está na página`).toBeVisible();
    await expect
      .poll(async () => (await lerRegioes(page)).find((r) => CONTAGEM.test(r.texto))?.texto ?? "", { message: "a contagem não apareceu" })
      .toMatch(CONTAGEM);

    const antes = await lerRegioes(page);
    expect(antes, `regiões vivas: ${JSON.stringify(antes)}`).toHaveLength(1);
    expect(antes[0].links, `a região viva ${antes[0].onde} envolve links (os cards?)`).toBe(0);
    expect(antes[0].elementos, `a região viva ${antes[0].onde} envolve ${antes[0].elementos} elementos`).toBeLessThanOrEqual(3);

    await busca.fill(SEM_RESULTADO);
    await expect
      .poll(async () => (await lerRegioes(page)).map((r) => r.texto).join(" | "), { message: "a contagem não mudou com a busca" })
      .not.toBe(antes[0].texto);

    const depois = await lerRegioes(page);
    expect(depois, `regiões vivas depois da busca: ${JSON.stringify(depois)}`).toHaveLength(1);
    expect(depois[0].links, `depois da busca, a região viva ${depois[0].onde} envolve links`).toBe(0);
    expect(
      depois[0].elementos,
      `depois da busca, a região viva ${depois[0].onde} envolve ${depois[0].elementos} elementos`,
    ).toBeLessThanOrEqual(3);
    expect(depois[0].texto, "depois da busca, a região viva não diz a contagem").toMatch(CONTAGEM);
  });
}

/* Fim de regioes-vivas-acessibilidade.spec.mjs */
