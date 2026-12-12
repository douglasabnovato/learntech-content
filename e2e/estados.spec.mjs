/* estados.spec.mjs — estados de carregamento, vazio e falha da API nos quatro sites (critério 6 do MVP: falhas tratadas).
   A API é interceptada pelo Playwright: "lenta" atrasa as respostas em 6 s e "fora" derruba as conexões.
   As listas têm a cópia de reserva gerada por `npm run copias`, então devem mostrar o conteúdo sem esperar a API.
   Os detalhes do career e do tools buscam na API: mostram "carregando" e, sem API, uma mensagem honesta com "Tentar novamente". */
import { test, expect } from "./visitante.mjs";
import { SITES } from "./sites.mjs";

const API = /learntech-content\.douglasabnovato\.workers\.dev\/(v1|media)\//;
const base = (s) => SITES[s].replace(/\/$/, "");

async function api(page, modo) {
  await page.route(API, async (rota) => {
    if (modo === "fora") return rota.abort();
    await new Promise((ok) => setTimeout(ok, 6_000));
    return rota.continue().catch(() => {});
  });
}

/* A contagem de /programs: "49 treinamentos" na produção até o deploy do learn-tech#175, e "49 programas" depois.
   As duas valem, para o e2e não ficar vermelho no meio da troca. Com \b nas 2 pontas e sem o i (R19 do Esp QA do #72):
   "149 programas" e "49 programasX" não passam. Depois do deploy do learn-tech#175, fixar só 'programas' (issue #73). */
const CONTAGEM_PROGRAMAS = /\b49 (treinamentos|programas)\b/;

/* O teste negativo do padrão: ele não depende de página, e falha se alguém tirar as âncoras. */
test("a contagem de /programs: o padrão aceita só 49 e a palavra inteira", () => {
  for (const certo of ["49 treinamentos", "49 programas", "Programas 49 programas"])
    expect(CONTAGEM_PROGRAMAS.test(certo), certo).toBe(true);
  for (const errado of ["149 programas", "49 programasX", "490 treinamentos", "49 Programa"])
    expect(CONTAGEM_PROGRAMAS.test(errado), errado).toBe(false);
});

/* Listas: com a API lenta ou fora, o conteúdo vem da cópia de reserva. */
const LISTAS = [
  { site: "learn-tech", caminho: "/programs", texto: CONTAGEM_PROGRAMAS },
  { site: "bootcamps", caminho: "/", texto: /Concluídos/i },
  { site: "career", caminho: "/", texto: /Empresas Legais/i },
  { site: "tools", caminho: "/", texto: /Ferramentas que valeram o tempo/i },
];

for (const modo of ["lenta", "fora"]) {
  for (const l of LISTAS) {
    test(`${l.site} — lista com a API ${modo} mostra a cópia de reserva`, async ({ page }) => {
      await api(page, modo);
      await page.goto(base(l.site) + l.caminho);
      await expect(page.getByText(l.texto).first()).toBeVisible({ timeout: 4_000 });
    });
  }
}

/* Detalhes que dependem da API. */
const DETALHES = [
  {
    site: "career",
    caminho: "/detalhe.html#tipo=empresas&id=abc-da-construcao",
    carregando: /Carregando/i,
    falha: /Não foi possível carregar/i,
  },
  { site: "tools", caminho: "/detalhe.html#id=figma", carregando: /Carregando detalhes/i, falha: /Detalhes indisponíveis/i },
];

for (const d of DETALHES) {
  test(`${d.site} — detalhe com a API lenta mostra o carregamento`, async ({ page }) => {
    await api(page, "lenta");
    await page.goto(base(d.site) + d.caminho);
    await expect(page.getByText(d.carregando).first()).toBeVisible({ timeout: 4_000 });
  });

  test(`${d.site} — detalhe com a API fora mostra a falha e o Tentar novamente`, async ({ page }) => {
    await api(page, "fora");
    await page.goto(base(d.site) + d.caminho);
    await expect(page.getByText(d.falha).first()).toBeVisible();
    await expect(page.getByRole("button", { name: /Tentar novamente/i })).toBeVisible();
  });
}

/* Detalhes que vêm da cópia: com a API fora, a página abre igual. */
const DETALHES_COPIA = [
  { site: "learn-tech", caminho: "/program/marketing-crm/1104", texto: /Operação Diária de CRM/i },
  { site: "bootcamps", caminho: "/event/hackathon-inovacao-social-jf", texto: /Hackathon de Inovação Social/i },
];

for (const d of DETALHES_COPIA) {
  test(`${d.site} — detalhe com a API fora abre pela cópia de reserva`, async ({ page }) => {
    await api(page, "fora");
    await page.goto(base(d.site) + d.caminho);
    await expect(page.getByText(d.texto).first()).toBeVisible();
  });
}

/* Vazio: uma busca sem resultado mostra a mensagem e o caminho de volta. */
const BUSCAS = [
  { site: "bootcamps", caminho: "/", campo: 'input[type="search"], input[placeholder*="Buscar"]', pronto: /Concluídos/i },
  { site: "career", caminho: "/", campo: "#search-input", pronto: /Empresas Legais/i },
  { site: "tools", caminho: "/", campo: "#busca", pronto: /Exibindo \d+ de/i },
];

for (const b of BUSCAS) {
  test(`${b.site} — busca sem resultado mostra o estado vazio`, async ({ page }) => {
    await page.goto(base(b.site) + b.caminho);
    await expect(page.getByText(b.pronto).first()).toBeVisible();
    await page.locator(b.campo).first().fill("zzzz-sem-resultado");
    await expect(page.getByText(/nenhum|nada encontrado|sem resultado/i).first()).toBeVisible();
  });
}

/* Falha de carga de um pedaço no learn-tech (learn-tech#157-4, cenário B da revisão R19 do #156): o arquivo da Home
   não chega (rede instável, ou uma aba aberta antes de um deploy). Em vez de tela branca, aparece "Algo não carregou"
   com "Recarregar"; o menu continua funcionando, e navegar para outra página tira o erro.
   Desde que a produção tem o LimiteDeErro (conferido em 12/12/2026), o teste não é mais pulado: se o limite não
   aparecer, ele FALHA (learntech-content#65, ressalva 2 da R19 do Esp QA do #64). O pulo sai também porque ele lia a
   frase no JS da entrada e ficaria "pulado" para sempre se a frase mudasse, se o LimiteDeErro saísse da entrada ou se
   o pedido da entrada falhasse. Só E2E_SEM_LIMITE=1 pula, para rodar contra um endereço antigo, sem o learn-tech#156.
   O teste conta os pedaços da Home bloqueados e falha se nenhum for: sem isso, passaria calado num endereço sem eles. */
/* Nas 2 larguras (a 360 px pelo menu do celular: sugestão 4 da R19 do Esp QA do #64, learntech-content#65). */
for (const { largura, altura, celular } of [
  { largura: 1440, altura: 900, celular: false },
  { largura: 360, altura: 800, celular: true },
]) {
  test.describe(`learn-tech — falha de carga de uma página (${largura} px)`, () => {
    test.use({ viewport: { width: largura, height: altura } });

    test("a página que não carrega mostra 'Recarregar', e o menu recupera a navegação", async ({ page }) => {
      test.skip(process.env.E2E_SEM_LIMITE === "1", "E2E_SEM_LIMITE=1: endereço sem o LimiteDeErro (learn-tech#156)");

      let bloqueados = 0;
      await page.route(/\/assets\/Home-[^/]+\.js$/, (rota) => {
        bloqueados++;
        return rota.abort();
      });
      await page.goto(base("learn-tech") + "/");
      await expect.poll(() => bloqueados, { message: "nenhum pedaço da Home foi bloqueado: o teste não provaria nada" }).toBeGreaterThan(0);
      await expect(page.getByRole("heading", { name: "Algo não carregou" })).toBeVisible();
      await expect(page.getByRole("alert")).toBeVisible();
      const recarregar = page.getByRole("button", { name: "Recarregar" });
      await expect(recarregar).toBeVisible();
      expect((await recarregar.boundingBox())?.height ?? 0).toBeGreaterThanOrEqual(40);

      if (celular) {
        await page.getByRole("button", { name: "Abrir menu" }).click();
        await expect(page.getByRole("button", { name: "Fechar menu" }), "o menu do celular abre por cima do erro").toBeVisible();
      }
      await page.getByRole("link", { name: "Programas", exact: true }).locator("visible=true").first().click();
      await expect(page).toHaveURL(/\/programs$/);
      await expect(page.getByRole("heading", { name: "Algo não carregou" })).toHaveCount(0);
      await expect(page.getByText(CONTAGEM_PROGRAMAS).first()).toBeVisible();
    });
  });
}

/* O pedaço do "Voltar ao topo" (ScrollToTop, sob demanda desde o learn-tech#170) não baixa: só o botão some, e a
   página continua (sem LimiteDeErro em volta dele, o erro desmontava o app inteiro: R19 do #170, nota 3).
   O teste conta os bloqueios e FALHA se nenhum pedaço for bloqueado (R19 do Esp QA do #67): sem isso, passaria calado
   num endereço sem o pedaço. Por isso ele só vale contra o learn-tech com o #170 (a developer-mvp-2026, ou a produção
   depois do deploy de quinta); o e2e.yml roda segunda às 09h23 UTC, depois que a developer daqui chegar à main. */
test("learn-tech — sem o pedaço do 'Voltar ao topo', a página continua", async ({ page }) => {
  const erros = [];
  page.on("pageerror", (e) => erros.push(e.message));
  let bloqueados = 0;
  await page.route(/\/assets\/ScrollToTop-[^/]+\.js$/, (rota) => {
    bloqueados += 1;
    return rota.abort();
  });
  await page.goto(base("learn-tech") + "/");
  await expect(page.locator("h1").first()).toBeVisible();
  await expect(page.locator("#navbar")).toBeVisible();
  await page.mouse.wheel(0, 1500);
  await expect(page.locator("h1").first()).toBeAttached();
  expect(erros, erros.join(" | ")).toEqual([]);
  expect(bloqueados, "nenhum pedaço ScrollToTop-*.js foi bloqueado: o endereço testado não tem o learn-tech#170").toBeGreaterThan(0);
});

/* Guarda do cabeçalho do tools com fonte grande (tools#71, reduzida pela medida de 24/11/2026, refeita com a escala de
   verdade): a 320 e 360 px, com o texto a 125% aplicado antes da 1ª pintura por adoptedStyleSheets (o documentElement
   ainda é null no init script; um style nele não pegava, R19 do Esp QA do #69), confere que a fonte raiz é 20 px, que
   o CLS fica em 0,1 ou menos (medido: 0,007 a 320 px e 0,064 a 360 px) e que a marca, as abas e o tema do cabeçalho
   têm 44 px. */
for (const largura of [320, 360]) {
  test(`tools — cabeçalho estável a ${largura} px com o texto a 125%`, async ({ page }) => {
    await page.setViewportSize({ width: largura, height: 800 });
    await page.addInitScript(() => {
      globalThis.__cls = 0;
      new globalThis.PerformanceObserver((lista) => {
        for (const e of lista.getEntries()) if (!e.hadRecentInput) globalThis.__cls += e.value;
      }).observe({ type: "layout-shift", buffered: true });
      const folha = new globalThis.CSSStyleSheet();
      folha.replaceSync("html { font-size: 125%; }");
      globalThis.document.adoptedStyleSheets = [...globalThis.document.adoptedStyleSheets, folha];
    });
    await page.goto(base("tools") + "/");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(1500);
    const r = await page.evaluate(() => {
      const doc = globalThis.document;
      const cabecalho = doc.querySelector("header, .site-header");
      const alvos = cabecalho ? [".brand", ".tab", "#alternar-tema"].flatMap((s) => [...cabecalho.querySelectorAll(s)]) : [];
      const pequenos = alvos
        .map((e) => ({ nome: e.getAttribute("aria-label") || e.textContent.trim(), c: e.getBoundingClientRect() }))
        .filter((a) => a.c.width < 44 || a.c.height < 44)
        .map((a) => `${a.nome} ${a.c.width.toFixed(1)}x${a.c.height.toFixed(1)}`);
      return {
        fonte: globalThis.getComputedStyle(doc.documentElement).fontSize,
        cls: globalThis.__cls,
        alvos: alvos.length,
        pequenos,
      };
    });
    expect(r.fonte, "a escala de 125% não foi aplicada").toBe("20px");
    expect(r.alvos, "a marca, as abas e o tema do cabeçalho não foram achados").toBeGreaterThanOrEqual(4);
    expect(r.cls, `CLS do tools a ${largura} px com 125%: ${r.cls.toFixed(3)}`).toBeLessThanOrEqual(0.1);
    expect(r.pequenos, r.pequenos.join(" | ")).toEqual([]);
  });
}

/* O corpo de um artigo do learn-tech não chega (learn-tech#173): a API não responde e o pedaço local do corpo também
   não baixa (rede instável, ou uma aba aberta antes de um deploy). No lugar do corpo aparece "Uma parte do artigo não
   chegou" com "Recarregar"; o título continua, e "em preparação" fica só para o artigo que de fato não tem corpo.
   Bloqueia as 2 fontes: só com a API fora, o pedaço local traz o corpo e o erro não aparece. Guarda (N): os 2 bloqueios
   têm de acontecer, senão o teste passaria calado num endereço que mudou o nome do pedaço ou a rota da API. */
test("learn-tech — artigo sem o corpo mostra 'Recarregar', não 'em preparação'", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  const slug = "tecnicas-de-lideranca-e-equipes-produtivas";
  const bloqueados = { api: 0, pedaco: 0 };
  await page.route(
    (u) => /\/v1\/learn-tech\/paginas\/blog\.json$/.test(u.pathname),
    (rota) => {
      bloqueados.api += 1;
      return rota.abort();
    },
  );
  await page.route(new RegExp(`/assets/${slug}-[^/]+\\.js$`), (rota) => {
    bloqueados.pedaco += 1;
    return rota.abort();
  });
  await page.goto(base("learn-tech") + "/blog/" + slug);
  await expect(page.locator("h1")).toBeVisible();
  /* A guarda vem antes da espera longa e falha rápido com o motivo (R19 do Esp QA do #87): sem um dos bloqueios, o
     corpo chega, e a espera pelo "Recarregar" só daria tempo limite sem dizer por quê. */
  const guarda = { timeout: 5_000 };
  await expect.poll(() => bloqueados.api, { ...guarda, message: "a API do blog não foi bloqueada (a rota mudou?)" }).toBeGreaterThan(0);
  await expect
    .poll(() => bloqueados.pedaco, { ...guarda, message: "o pedaço do corpo não foi bloqueado (o nome mudou?)" })
    .toBeGreaterThan(0);
  const recarregar = page.getByRole("button", { name: "Recarregar" });
  await expect(recarregar).toBeVisible({ timeout: 15_000 });
  await expect(page.getByText("Uma parte do artigo não chegou")).toBeVisible();
  await expect(page.getByText(/em preparação/i)).toHaveCount(0);
  expect((await recarregar.boundingBox())?.height ?? 0, "altura do Recarregar").toBeGreaterThanOrEqual(44);
});

/* Fim de estados.spec.mjs */
