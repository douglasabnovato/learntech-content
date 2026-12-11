/* chips-estabilidade.spec.mjs — os chips de filtro da home do bootcamps não mudam de altura quando a Raleway chega
   (bootcamps#108). Entra no projeto "estabilidade" (o testMatch pega o fim do nome).
   - Por quê: com o "Raleway Fallback", os chips quebram em menos linhas que com a Raleway em algumas faixas estreitas
     de largura (a 375 px, a 2ª linha pede 344 px com a Raleway e cabem 343). Na troca da fonte, o grupo crescia e
     empurrava a grade: CLS 0,089 a 375 px, 0,137 a 358 e 0,277 a 680. O site reserva a altura final nessas faixas
     (@container no EventFilter). Este teste pega a faixa nova que um rótulo ou uma contagem diferente abrir.
   - Como: a mesma página é varrida de 1 em 1 px, de 320 a 1440, 2 vezes: com a fonte bloqueada (só o fallback) e com
     a Raleway carregada. Em cada largura, a altura dos 2 grupos tem de ser a mesma nas 2 varreduras. As faixas têm
     3 a 9 px, então um passo maior as perderia.
   - Guardas: as 1121 larguras medidas; os 2 grupos presentes; a Raleway de fato ausente na 1ª varredura e carregada
     na 2ª. Sem isso, as 2 varreduras usariam a mesma fonte e o teste passaria sem comparar nada.
   - Limite: o fallback medido é o desta máquina (Arial, se houver). Num celular sem Arial, as faixas podem ser outras.
   Contra a produção, o test.fail deixa o vermelho esperado anotado enquanto a reserva não chega à main. Quando
   chegar, o Playwright marca "passou, mas devia falhar": aí é só tirar o PENDENTE. */
import { test, expect } from "./visitante.mjs";
import { SITES } from "./sites.mjs";

const PENDENTE = true;
const contraProducao = !process.env.E2E_BOOTCAMPS;
const [DE, ATE] = [320, 1440];
const GRUPOS = ["Filtrar por status", "Filtrar por categoria"];

const alturas = (grupos) =>
  grupos.map((rotulo) => {
    const el = globalThis.document.querySelector(`[aria-label="${rotulo}"]`);
    return el ? Math.round(el.getBoundingClientRect().height) : -1;
  });
const raleway = () =>
  [...globalThis.document.fonts].some((f) => f.family.replace(/"/g, "") === "Raleway Variable" && f.status === "loaded");

async function varrer(page) {
  const medidas = [];
  for (let largura = DE; largura <= ATE; largura++) {
    await page.setViewportSize({ width: largura, height: 900 });
    medidas.push(await page.evaluate(alturas, GRUPOS));
  }
  return medidas;
}

test("bootcamps · home: os chips de filtro têm a mesma altura com o fallback e com a Raleway, de 320 a 1440 px", async ({ page }) => {
  test.setTimeout(300_000);
  test.fail(contraProducao && PENDENTE, "a reserva de altura dos chips (bootcamps#108) ainda não está na main");

  await page.route(/\.woff2?(\?|$)/, (r) => r.abort());
  await page.goto(`${SITES.bootcamps}/`);
  await page
    .locator(`[aria-label="${GRUPOS[1]}"]`)
    .waitFor({ timeout: 15_000 }); /* sem os chips, falha em 15 s, e não aos 300 (R19 do Esp QA do #104) */
  await page.evaluate(() => globalThis.document.fonts.ready);
  expect(await page.evaluate(raleway), "na 1ª varredura a Raleway tinha de estar bloqueada").toBe(false);
  const comFallback = await varrer(page);

  await page.unroute(/\.woff2?(\?|$)/);
  await page.reload();
  await page
    .locator(`[aria-label="${GRUPOS[1]}"]`)
    .waitFor({ timeout: 15_000 }); /* sem os chips, falha em 15 s, e não aos 300 (R19 do Esp QA do #104) */
  await page.evaluate(() => globalThis.document.fonts.ready);
  expect(await page.evaluate(raleway), "na 2ª varredura a Raleway tinha de estar carregada").toBe(true);
  const comRaleway = await varrer(page);

  /* Guardas de N: todas as larguras medidas, e os 2 grupos achados em todas. */
  expect(comFallback).toHaveLength(ATE - DE + 1);
  expect(comRaleway).toHaveLength(ATE - DE + 1);
  expect(
    [...comFallback, ...comRaleway].flat().filter((a) => a < 0),
    "um grupo de chips sumiu",
  ).toEqual([]);

  const diferencas = [];
  comFallback.forEach((a, i) => {
    const b = comRaleway[i];
    GRUPOS.forEach((g, j) => {
      if (a[j] !== b[j]) diferencas.push(`${DE + i} px · ${g}: ${a[j]} (fallback) → ${b[j]} (Raleway)`);
    });
  });
  expect(diferencas, "larguras em que a troca da fonte muda a altura dos chips").toEqual([]);
});

/* Fim de chips-estabilidade.spec.mjs */
