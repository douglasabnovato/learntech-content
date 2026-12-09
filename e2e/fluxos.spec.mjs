/* fluxos.spec.mjs — fluxos principais: abrir a home, abrir um card, ver o detalhe e usar a busca ou os filtros. */
import { test, expect } from "./visitante.mjs";
import { SITES } from "./sites.mjs";

const base = (s) => SITES[s].replace(/\/$/, "");

test.describe("learn-tech", () => {
  test("home lista programas e abre um programa", async ({ page }) => {
    await page.goto(base("learn-tech") + "/programs");
    const link = page.locator('a[href^="/program/"]').first();
    await expect(link).toBeVisible();
    await link.click();
    await expect(page).toHaveURL(/\/program\/[^/]+\/\d+/);
    await expect(page.locator("h1, h2").first()).toBeVisible();
  });

  test("programa 1104 publicado pela API", async ({ page }) => {
    await page.goto(base("learn-tech") + "/program/marketing-crm/1104");
    await expect(page.getByText(/Operação Diária de CRM/i).first()).toBeVisible();
  });

  test("artigo novo abre pelo blog", async ({ page }) => {
    await page.goto(base("learn-tech") + "/blog/bastidores-de-um-hackathon-de-comunidade");
    await expect(page.getByText(/Bastidores de um hackathon/i).first()).toBeVisible();
  });

  test("página de áreas mostra Marketing Tech e CRM", async ({ page }) => {
    await page.goto(base("learn-tech") + "/category");
    await expect(page.getByText("Marketing Tech e CRM").first()).toBeVisible();
  });
});

test.describe("bootcamps", () => {
  test("home lista eventos e abre o detalhe", async ({ page }) => {
    await page.goto(base("bootcamps") + "/");
    const card = page.locator('a[href*="/event/"]').first();
    await expect(card).toBeVisible();
    await card.click();
    await expect(page).toHaveURL(/\/event\//);
  });

  /* A home hidrata a grade do prerender sem montar de novo (bootcamps#96, da R19 do #95). Uma diferença entre o HTML
     do build e a 1ª renderização no navegador (typeof window, BrowserRouter, localStorage) faz o React dar o erro #418,
     montar de novo e trocar a capa, com tudo verde no Vitest. O #root chega vazio: um script inline põe nele o
     <template data-casca-home> (só em "/" sem "?"), com o documento ainda em "loading", e a capa prioritária é marcada
     aí. Depois da hidratação, tem de ser o mesmo elemento, agora com o React ligado nele. Limite do método: uma
     diferença só de atributo (um className que muda com typeof window) não gera erro no React 19 nem troca a capa, e
     passa verde. Sem retry: uma falha intermitente de hidratação é o que se quer ver (R19 do Esp QA do lc#90). */
  test.describe(() => {
    test.describe.configure({ retries: 0 });
    test("home hidrata a casca do prerender sem erro e sem trocar a capa", async ({ page }) => {
      const erros = [];
      /* Um recurso que não baixa (o /_vercel/speed-insights fora da Vercel, por exemplo) não é erro de hidratação. */
      page.on("console", (m) => m.type() === "error" && !m.text().startsWith("Failed to load resource") && erros.push(m.text()));
      page.on("pageerror", (e) => erros.push(e.message));
      await page.addInitScript(() => {
        /* Só a capa posta no #root com o documento ainda em "loading" (pelo script inline da casca) conta como do
           prerender: o script do React é um módulo e roda depois do parse. Sem isso, a capa montada do zero também
           seria marcada (falso verde da mutação M3). */
        new globalThis.MutationObserver((_, observador) => {
          if (globalThis.document.readyState !== "loading") return observador.disconnect();
          const capa = globalThis.document.querySelector('#root img[fetchpriority="high"]');
          if (!capa) return;
          capa.__doPrerender = true;
          observador.disconnect();
        }).observe(globalThis.document, { childList: true, subtree: true });
      });
      const resposta = await page.goto(base("bootcamps") + "/");
      await page.waitForLoadState("networkidle");
      /* Guarda (N): sem a capa no HTML do build, o teste não prova nada sobre a hidratação. */
      expect(await resposta.text(), "o HTML da home não traz a casca do prerender").toMatch(/<img\b[^>]*fetchpriority="high"/i);
      const capa = await page.evaluate(() => {
        const atuais = [...globalThis.document.querySelectorAll('#root img[fetchpriority="high"]')];
        const a = atuais[0];
        return {
          quantas: atuais.length,
          doPrerender: Boolean(a?.__doPrerender),
          comReact: Boolean(a && Object.keys(a).some((k) => k.startsWith("__reactFiber"))),
        };
      });
      expect(capa.quantas, "nenhuma capa prioritária no #root").toBe(1);
      expect(capa.doPrerender, "a capa foi trocada: o React montou de novo em vez de hidratar").toBe(true);
      expect(capa.comReact, "o React não se ligou à capa do prerender").toBe(true);
      /* 0 console.error e 0 erro de página: em produção, o React 19 manda o erro recuperável (#418) para o reportError. */
      expect(erros, erros.join(" | ")).toEqual([]);
    });
  });

  test("evento mostra Veja também no ecossistema", async ({ page }) => {
    await page.goto(base("bootcamps") + "/event/hackathon-inovacao-social-jf");
    await expect(page.getByRole("heading", { name: /Veja também no ecossistema/i })).toBeVisible();
  });
});

test.describe("career", () => {
  test("busca filtra o catálogo", async ({ page }) => {
    await page.goto(base("career") + "/");
    const contador = page.locator("#items-counter");
    await expect(contador).toBeVisible();
    const antes = await contador.textContent();
    await page.locator("#search-input").fill("zzzz-sem-resultado");
    await expect(contador).not.toHaveText(antes ?? "");
  });

  test("página de detalhe da empresa", async ({ page }) => {
    await page.goto(base("career") + "/detalhe.html#tipo=empresas&id=abc-da-construcao");
    await expect(page.getByText("ABC da Construção").first()).toBeVisible();
  });

  /* career#30: abrir o detalhe pelo card e voltar ao catálogo, que continua de pé. */
  test("abre o detalhe pelo card e volta ao catálogo", async ({ page }) => {
    await page.goto(base("career") + "/?secao=empresas");
    const card = page.locator('a[href*="detalhe.html?tipo="]').first();
    await expect(card).toBeVisible();
    /* O h1 do detalhe tem de ser o nome do card clicado: "Carregando..." ou "Página não encontrada" não contam (R19). */
    const nome = (await card.locator(".title").textContent())?.trim();
    expect(nome).toBeTruthy();
    await card.click();
    await expect(page).toHaveURL(/detalhe\.html\?tipo=/);
    await expect(page.locator("#detalhe-titulo")).toHaveText(nome);
    await page.goBack();
    await expect(page).toHaveURL(/secao=empresas/);
    await expect(page.locator("#items-counter")).toBeVisible();
    await expect(page.locator('a[href*="detalhe.html?tipo="]').first()).toBeVisible();
  });

  /* career#30: a seção de currículos lista os modelos e o accordion abre um de cada vez. */
  test("currículos: lista os modelos e abre um pelo botão", async ({ page }) => {
    await page.goto(base("career") + "/?secao=curriculos");
    const itens = page.locator(".resume-item");
    await expect(itens.first()).toBeVisible();
    expect(await itens.count()).toBeGreaterThanOrEqual(3);
    const segundo = itens.nth(1).locator(".resume-item__trigger");
    const terceiro = itens.nth(2).locator(".resume-item__trigger");
    await segundo.click();
    await expect(segundo).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator(".resume-item.is-open")).toHaveCount(1);
    /* Um de cada vez: abrir o 3º fecha o 2º (R19). */
    await terceiro.click();
    await expect(terceiro).toHaveAttribute("aria-expanded", "true");
    await expect(segundo).toHaveAttribute("aria-expanded", "false");
    await expect(itens.nth(1)).not.toHaveClass(/is-open/);
    await expect(page.locator(".resume-item.is-open")).toHaveCount(1);
  });

  /* career#29 e #30: ?modelo=<slug> leva aos currículos com aquele modelo aberto, e só ele. */
  test("link direto ?modelo= abre o modelo pedido", async ({ page }) => {
    const slug = "transicao-de-carreira-para-dados";
    await page.goto(base("career") + `/?modelo=${slug}`);
    const item = page.locator(`.resume-item[data-slug="${slug}"]`);
    await expect(item).toHaveClass(/is-open/);
    await expect(item.locator(".resume-item__trigger")).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator(".resume-item.is-open")).toHaveCount(1);
  });
});

test.describe("tools", () => {
  test("busca encontra uma ferramenta", async ({ page }) => {
    await page.goto(base("tools") + "/");
    await expect(page.locator("#catalogo")).toBeVisible();
    await page.locator("#busca").fill("figma");
    await expect(page.locator("#catalogo").getByText(/Figma/i).first()).toBeVisible();
  });

  test("página de detalhe da ferramenta", async ({ page }) => {
    await page.goto(base("tools") + "/detalhe.html#id=figma");
    await expect(page.getByText(/Figma/).first()).toBeVisible();
  });

  /* tools#58: a troca de aba pelo teclado (padrão ARIA de abas, corrigido em 03/11/2026). Só a aba ativa entra no Tab;
     as setas, o Home e o End movem o foco e já trocam a seção. */
  test("abas pelo teclado: setas, Home e End trocam a seção e levam o foco", async ({ page }) => {
    await page.goto(base("tools") + "/");
    const tools = page.locator("#aba-tools");
    const host = page.locator("#aba-host");
    const painel = page.locator('[role="tabpanel"]');
    await expect(tools).toHaveAttribute("aria-selected", "true");
    await expect(painel).toHaveAttribute("aria-labelledby", "aba-tools");
    await expect(host).toHaveAttribute("tabindex", "-1");

    await tools.focus();
    await page.keyboard.press("ArrowRight");
    await expect(host).toBeFocused();
    await expect(host).toHaveAttribute("aria-selected", "true");
    await expect(host).toHaveAttribute("tabindex", "0");
    await expect(tools).toHaveAttribute("aria-selected", "false");
    await expect(tools).toHaveAttribute("tabindex", "-1");
    await expect(painel).toHaveAttribute("aria-labelledby", "aba-host");
    await expect(page).toHaveTitle(/Hospedagens/);

    /* Com 2 abas, a seta para a direita na última volta à primeira. */
    await page.keyboard.press("ArrowRight");
    await expect(tools).toBeFocused();
    await expect(tools).toHaveAttribute("aria-selected", "true");

    await page.keyboard.press("End");
    await expect(host).toBeFocused();
    await expect(host).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("Home");
    await expect(tools).toBeFocused();
    await expect(painel).toHaveAttribute("aria-labelledby", "aba-tools");

    /* A seta para a esquerda na primeira vai para a última, e na última volta à primeira (sev 1 da R19 do #94). */
    await page.keyboard.press("ArrowLeft");
    await expect(host).toBeFocused();
    await expect(host).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("ArrowLeft");
    await expect(tools).toBeFocused();
    await expect(tools).toHaveAttribute("aria-selected", "true");
  });

  /* tools#58: abrir o detalhe a partir do card, e não só pelo endereço. O nome do card é o h1 do detalhe. */
  test("o card da busca abre o detalhe da ferramenta", async ({ page }) => {
    await page.goto(base("tools") + "/");
    await page.locator("#busca").fill("figma");
    const link = page.locator('#catalogo a[href*="detalhe.html"]').first();
    await expect(link).toBeVisible();
    await link.click();
    await expect(page).toHaveURL(/\/detalhe\.html\?id=figma/);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toContainText(/Figma/i);
  });
});
