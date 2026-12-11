/* chips-estabilidade.spec.mjs — a home do bootcamps não se mexe quando a Raleway chega: os chips de filtro, o h1 e o
   subtítulo têm a mesma altura com o fallback e com a Raleway, e a grade fica no mesmo lugar (bootcamps#108 e #115).
   Entra no projeto "estabilidade" (o testMatch pega o fim do nome).
   - Por quê: com o "Raleway Fallback", alguns textos quebram em outro número de linhas que com a Raleway, em faixas
     estreitas de largura. A 375 px, a 2ª linha de chips pede 344 px com a Raleway e cabem 343; a 348 px, o h1 cabe em
     1 linha com a Raleway e não com o fallback. Na troca da fonte, a grade pulava: CLS 0,089 a 375 px, 0,137 a 358 e
     0,277 a 680. O site reserva a altura nessas faixas (@container no EventFilter, #112, e no cabeçalho da Home,
     #115). Este teste pega a faixa nova que um rótulo, um texto ou uma contagem diferente abrir.
   - Como: a mesma página é varrida de 1 em 1 px, de 320 a 1440, 2 vezes: com a fonte bloqueada (só o fallback) e com
     a Raleway carregada. Em cada largura, cada medida tem de ser a mesma nas 2 varreduras. As faixas têm de 1 a 9 px,
     então um passo maior as perderia.
   - Guardas: as 1121 larguras medidas; todos os elementos presentes; a Raleway de fato ausente na 1ª varredura e
     carregada na 2ª. Sem isso, as 2 varreduras usariam a mesma fonte e o teste passaria sem comparar nada.
   - Limite: o fallback medido é o desta máquina (Arial, se houver). Num celular sem Arial, as faixas podem ser outras
     (bootcamps#116).
   Contra a produção, o test.fail deixa o vermelho esperado anotado enquanto a reserva não chega à main. Quando
   chegar, o Playwright marca "passou, mas devia falhar": aí é só tirar o PENDENTE. */
import { test, expect } from "./visitante.mjs";
import { SITES } from "./sites.mjs";

const PENDENTE = true;
const contraProducao = !process.env.E2E_BOOTCAMPS;
const [DE, ATE] = [320, 1440];
/* altura: a do elemento; y: o topo na página (o 1º h2 é o começo da grade). */
const MEDIDAS = [
  { nome: "chips de status", seletor: '[aria-label="Filtrar por status"]', tipo: "altura" },
  { nome: "chips de categoria", seletor: '[aria-label="Filtrar por categoria"]', tipo: "altura" },
  { nome: "h1", seletor: "main header h1", tipo: "altura" },
  { nome: "subtítulo", seletor: "main header p", tipo: "altura" },
  { nome: "grade (1º h2)", seletor: "main h2", tipo: "y" },
];

const medir = (medidas) =>
  medidas.map(({ seletor, tipo }) => {
    const el = globalThis.document.querySelector(seletor);
    if (!el) return -1;
    const r = el.getBoundingClientRect();
    return Math.round(tipo === "y" ? r.top + globalThis.scrollY : r.height);
  });
const raleway = () =>
  [...globalThis.document.fonts].some((f) => f.family.replace(/"/g, "") === "Raleway Variable" && f.status === "loaded");

async function varrer(page) {
  const leituras = [];
  for (let largura = DE; largura <= ATE; largura++) {
    await page.setViewportSize({ width: largura, height: 900 });
    leituras.push(await page.evaluate(medir, MEDIDAS));
  }
  return leituras;
}

/* Sem os chips, falha em 15 s, e não aos 300 (R19 do Esp QA do #104). */
const esperarAHome = (page) => page.locator(MEDIDAS[1].seletor).waitFor({ timeout: 15_000 });

test("bootcamps · home: chips, h1, subtítulo e grade iguais com o fallback e com a Raleway, de 320 a 1440 px", async ({ page }) => {
  test.setTimeout(300_000);
  test.fail(contraProducao && PENDENTE, "a reserva de altura da home (bootcamps#112 e #115) ainda não está na main");

  await page.route(/\.woff2?(\?|$)/, (r) => r.abort());
  await page.goto(`${SITES.bootcamps}/`);
  await esperarAHome(page);
  await page.evaluate(() => globalThis.document.fonts.ready);
  expect(await page.evaluate(raleway), "na 1ª varredura a Raleway tinha de estar bloqueada").toBe(false);
  const comFallback = await varrer(page);

  await page.unroute(/\.woff2?(\?|$)/);
  await page.reload();
  await esperarAHome(page);
  await page.evaluate(() => globalThis.document.fonts.ready);
  expect(await page.evaluate(raleway), "na 2ª varredura a Raleway tinha de estar carregada").toBe(true);
  const comRaleway = await varrer(page);

  /* Guardas de N: todas as larguras medidas, e todos os elementos achados em todas. */
  expect(comFallback).toHaveLength(ATE - DE + 1);
  expect(comRaleway).toHaveLength(ATE - DE + 1);
  expect(
    [...comFallback, ...comRaleway].flat().filter((v) => v < 0),
    "um elemento medido sumiu",
  ).toEqual([]);

  const diferencas = [];
  comFallback.forEach((a, i) => {
    const b = comRaleway[i];
    MEDIDAS.forEach(({ nome, tipo }, j) => {
      if (a[j] !== b[j]) diferencas.push(`${DE + i} px · ${nome} (${tipo}): ${a[j]} (fallback) → ${b[j]} (Raleway)`);
    });
  });
  expect(diferencas, "larguras em que a troca da fonte mexe na home").toEqual([]);
});

/* Fim de chips-estabilidade.spec.mjs */
