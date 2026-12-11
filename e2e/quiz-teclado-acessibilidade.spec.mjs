/* quiz-teclado-acessibilidade.spec.mjs — o quiz de um programa do learn-tech se faz pelo teclado, e o resultado chega ao
   leitor de tela (learn-tech#229, #231; PRs #230, #232 e o do quadro velho).
   Entra no projeto "acessibilidade" (o testMatch pega o fim do nome).
   - O que guarda, a 360 e 1440 px:
     1. as setas só escolhem: depois de ↓ ↓ e 1,5 s, não há resultado e os rádios seguem ativos (antes, a 1ª marcação
        respondia sozinha 1 s depois);
     2. o "Responder" fica no Tab com aria-disabled sem escolha, e o clique nele não faz nada;
     3. o Enter no Responder responde, e o foco vai a um bloco com "Resposta certa." ou "Resposta errada." em texto;
     4. na "Próxima", nenhum quadro mostra a pergunta nova com o resultado da anterior (um globalThis.MutationObserver anota cada
        estado do DOM entre o clique e o fim da troca).
   - Por que aqui e não no vitest: o learn-tech testa no servidor, sem DOM (sem jsdom, por decisão de não trazer pilha
     nova). O clique, as setas, o foco e a ordem dos quadros só existem no navegador (R19 da QA no #232, sev 1).
   - Guardas: o quiz com 2 perguntas ou mais e 3 opções ou mais; o rádio focado de fato depois do Tab.
   Contra a produção, o test.fail anota o vermelho esperado enquanto a developer-mvp-2026 não chega à main. Quando
   chegar, o Playwright marca "passou, mas devia falhar": aí é só tirar o PENDENTE. */
import { test, expect } from "./visitante.mjs";
import { SITES } from "./sites.mjs";

const PENDENTE = true;
const contraProducao = !process.env.E2E_LEARN_TECH;
const CAMINHO = "/program/web/1/enroll"; // programa da cópia local: o quiz não depende da API
const RESULTADO = /^Resposta (certa|errada)\.$/;

for (const largura of [360, 1440]) {
  test.describe(`learn-tech · quiz pelo teclado a ${largura} px`, () => {
    test.use({ viewport: { width: largura, height: 900 } });
    test.fail(contraProducao && PENDENTE, "a developer-mvp-2026 com o #232 ainda não está na main");

    test.beforeEach(async ({ page }) => {
      await page.goto(SITES["learn-tech"] + CAMINHO);
      await page.evaluate(() =>
        Object.keys(globalThis.localStorage)
          .filter((k) => k.startsWith("quiz"))
          .forEach((k) => globalThis.localStorage.removeItem(k)),
      );
      await page.reload();
      await expect(page.getByRole("radiogroup")).toBeVisible({ timeout: 15000 });
      expect(await page.getByRole("radio").count(), "o quiz precisa de 3 opções ou mais").toBeGreaterThanOrEqual(3);
    });

    test("as setas escolhem sem responder; o Responder responde e leva o foco ao resultado em texto", async ({ page }) => {
      const responder = page.getByRole("button", { name: "Responder" });
      const resultado = page.getByText(RESULTADO);

      await expect(responder).toHaveAttribute("aria-disabled", "true");
      await responder.dispatchEvent("click");
      await expect(resultado, "o Responder sem escolha não responde").toHaveCount(0);

      const titulo = await page.getByRole("radiogroup").getAttribute("aria-labelledby");
      await page.locator(`[id="${titulo}"]`).evaluate((h) => {
        h.setAttribute("tabindex", "-1");
        h.focus();
      });
      await page.keyboard.press("Tab");
      await expect(page.locator("input[name=answer]:focus"), "o Tab depois da pergunta cai num rádio").toHaveCount(1);
      await page.keyboard.press("Space");
      await page.keyboard.press("ArrowDown");
      await page.keyboard.press("ArrowDown");
      await page.waitForTimeout(1500); // mais que o antigo setTimeout de 1 s
      await expect(resultado, "as setas não respondem").toHaveCount(0);
      await expect(page.locator("input[name=answer]:disabled"), "os rádios seguem ativos depois das setas").toHaveCount(0);
      await expect(page.locator("input[name=answer]:checked")).toHaveAttribute("id", "option-2");

      await expect(responder).toHaveAttribute("aria-disabled", "false");
      await page.keyboard.press("Tab");
      await expect(responder, "o Tab depois das opções chega ao Responder").toBeFocused();
      await page.keyboard.press("Enter");
      await expect(resultado, "o Enter no Responder responde, em texto").toHaveCount(1);
      const focado = await page.evaluate(() => globalThis.document.activeElement?.textContent ?? "");
      expect(focado, "o foco vai ao bloco do resultado").toMatch(/^Resposta (certa|errada)\./);
    });

    test("na Próxima, a pergunta nova nunca aparece com o resultado da anterior", async ({ page }) => {
      await page.locator("label[for='option-0']").click();
      // Se escolher já respondesse, o Responder sumiria aqui: falha com mensagem, e não por timeout (R19 da QA no #106).
      const responder = page.getByRole("button", { name: "Responder" });
      await expect(responder, "o Responder sumiu depois de escolher: a escolha já respondeu").toBeVisible({ timeout: 3000 });
      await responder.click();
      await expect(page.getByText(RESULTADO)).toHaveCount(1);

      /* Âncoras pelo papel e pelo nome (R19 da QA no #106): o título é o que o aria-labelledby do radiogroup aponta, e a
         Próxima é o botão com esse nome. O MutationObserver olha a página inteira, e não uma classe de layout. */
      const quadrosVelhos = await page.evaluate(async () => {
        const doc = globalThis.document;
        const idTitulo = doc.querySelector("[role=radiogroup]").getAttribute("aria-labelledby");
        const vistos = [];
        const anotar = () => {
          const pergunta = doc.getElementById(idTitulo)?.textContent?.trim() ?? "";
          const comResultado = /Resposta (certa|errada)\./.test(doc.body.textContent);
          const marcada = doc.querySelector("input[name=answer]:checked")?.id ?? null;
          if (pergunta.startsWith("2") && (comResultado || marcada))
            vistos.push({ pergunta: pergunta.slice(0, 30), comResultado, marcada });
        };
        const obs = new globalThis.MutationObserver(anotar);
        obs.observe(doc.body, { subtree: true, childList: true, characterData: true, attributes: true });
        const proxima = [...doc.querySelectorAll("button")].find((b) => b.textContent.trim().startsWith("Próxima"));
        if (!proxima) return "sem o botão Próxima";
        proxima.click();
        anotar();
        await new Promise((r) => globalThis.requestAnimationFrame(() => globalThis.requestAnimationFrame(r)));
        obs.disconnect();
        return vistos;
      });
      expect(quadrosVelhos, "um quadro mostrou a pergunta 2 com o estado da 1").toEqual([]);
      const titulo = await page.getByRole("radiogroup").getAttribute("aria-labelledby");
      await expect(page.locator(`[id="${titulo}"]`), "a troca chegou à pergunta 2").toHaveText(/^2/);
    });
  });
}

/* Fim de quiz-teclado-acessibilidade.spec.mjs */
