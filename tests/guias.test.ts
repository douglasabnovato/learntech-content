/* guias.test.ts — os guias de carreira viram página sem perder texto, e o molde do career não sai torto. */
import fs from "node:fs";
import path from "node:path";
import { describe, it, expect } from "vitest";
import { linha, paraHtml, textoDe } from "../scripts/lib/markdown-guia.mjs";
import { carregarGuias, montarGuia, paginasDosGuias } from "../scripts/lib/guias.mjs";
import { montarRecursos, carregarConteudo } from "../scripts/lib/conteudo";

const CONTENT = path.resolve(__dirname, "../content");
const PASTA = path.join(CONTENT, "career/guias");
const guias = carregarGuias(CONTENT);

/* Só letras e números, na ordem: tira a marcação dos dois lados sem depender do conversor. */
const palavras = (s: string) => s.match(/[\p{L}\p{N}]+/gu) ?? [];
const doMarkdown = (md: string) =>
  palavras(
    md
      .replace(/^```\w*\s*$/gm, "")
      .replace(/^(\s*)- \[[ x]\] /gm, "$1")
      .replace(/^\s*\d+\.\s/gm, (m, i, t) => (/^#/.test(t.slice(t.lastIndexOf("\n", i) + 1)) ? m : " "))
      .replace(/\]\((https:|#|[a-z0-9-]+\.(html|csv))[^)]*\)/g, "]"),
  );

describe("texto dos guias", () => {
  it.each(guias.flatMap((g) => g.partes.map((p, i) => [`${g.slug}/${g.arquivos[i]}`, g, i] as const)))(
    "%s: nenhuma palavra se perde nem troca de lugar",
    (_nome, g, i) => {
      const md = fs.readFileSync(path.join(PASTA, g.slug, g.arquivos[i]!), "utf8");
      const primeiro = /^# (.*)$/m.exec(md)![1]!;
      expect(palavras(`${primeiro} ${textoDe(g.partes[i]!.corpo)}`)).toEqual(doMarkdown(md));
    },
  );

  it("cada exercício tem a resposta recolhida, e cada título tem id único", () => {
    expect(guias.length).toBeGreaterThan(0);
    for (const g of guias) {
      const exercicios = g.partes.find((p) => p.id === "exercicios-resolvidos")!;
      const numerados = exercicios.titulos.filter((t) => /^\d+\./.test(t.texto));
      expect(numerados.length).toBeGreaterThan(0);
      for (const t of numerados) {
        const trecho = exercicios.corpo.split(`id="${t.id}"`)[1]!.split(/<h[3-6] id=/)[0];
        expect(trecho, `${g.slug}: ${t.texto}`).toContain('<details class="guia-resposta">');
      }
      const ids = g.partes.flatMap((p) => [p.id, ...p.titulos.map((t) => t.id)]);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it("nota interna do rascunho não entra", () => {
    for (const g of guias) {
      const tudo = g.partes.map((p) => p.corpo).join("\n");
      expect(tudo).not.toMatch(/HC-\d|Rascunho local|Perguntas? para o autor|hd-codes|\w+\.(md|mjs)\b/i);
    }
  });
});

describe("conversor", () => {
  it("HTML do texto aparece como texto, e link perigoso derruba a geração", () => {
    expect(linha("<img src=x onerror=alert(1)> `<b>`")).toBe("&lt;img src=x onerror=alert(1)&gt; <code>&lt;b&gt;</code>");
    expect(() => linha("[x](javascript:alert)")).toThrow(/não aceito/);
    expect(linha("[x](https://a.dev)")).toContain('rel="noopener noreferrer"');
  });

  it("listas, tabela e código", () => {
    expect(paraHtml("1. um\n   - dentro\n2. dois")).toBe("<ol>\n<li>um\n<ul>\n<li>dentro</li>\n</ul></li>\n<li>dois</li>\n</ol>");
    expect(paraHtml("| a | b |\n|---|---|\n| `x|y` | 2 |")).toContain("<td><code>x|y</code></td>");
    expect(paraHtml("1.\n2.")).toBe("<ol>\n<li></li>\n<li></li>\n</ol>");
    expect(() => paraHtml("| a | b |\n|---|---|\n| 1 |")).toThrow(/tamanho diferente/);
    expect(() => paraHtml("```\nsem fim")).toThrow(/sem fim/);
    expect(paraHtml("```js\na < b\n```")).toContain("a &lt; b");
    expect(linha("**a** e *b*, 2 * 3 * 4")).toBe("<strong>a</strong> e <em>b</em>, 2 * 3 * 4");
  });
});

describe("páginas", () => {
  const molde = fs.readFileSync(path.resolve(__dirname, "apoio/detalhe-molde.html"), "utf8");

  it("gera a área, uma página por guia e o índice, com endereço próprio", () => {
    const paginas = paginasDosGuias(guias, molde);
    expect(paginas.map((p) => p.arquivo)).toEqual(["guias/index.html", ...guias.map((g) => `guias/${g.slug}.html`), "guias/busca.json"]);
    for (const g of guias) {
      const html = paginas.find((p) => p.arquivo === `guias/${g.slug}.html`)!.texto;
      expect(html).toContain(`<link rel="canonical" href="https://douglasabnovato.github.io/career/guias/${g.slug}.html" />`);
      expect(html).not.toMatch(/(href|src)="\.\/(js|css|assets|public)\//);
      expect(html).not.toContain("preload-detalhe");
    }
  });

  it("para se o detalhe.html mudar de forma", () => {
    expect(() => paginasDosGuias(guias, molde.replace("<title>", "<titulo>"))).toThrow(/esperava 1 "title"/);
  });

  it("os guias não criam recurso na API", () => {
    const caminhos = montarRecursos(carregarConteudo(CONTENT).conteudo).map((r) => r.caminho);
    expect(caminhos.filter((c) => c.includes("guia"))).toEqual([]);
  });

  it("recusa slug inválido", () => {
    expect(() => montarGuia({ slug: "Não", partes: [], atualizadoEm: "2026-12-26" }, () => "")).toThrow(/slug/);
  });
});
