/* biblioteca.test.ts — os textos da Biblioteca viram página sem perder palavra, sem link quebrado e sem sobra de rascunho. */
import fs from "node:fs";
import path from "node:path";
import { describe, it, expect } from "vitest";
import { textoDe } from "../scripts/lib/markdown-guia.mjs";
import {
  BASE,
  carregarBiblioteca,
  enderecosDaBiblioteca,
  montarTexto,
  paginasDaBiblioteca,
  resumoDaBiblioteca,
} from "../scripts/lib/biblioteca.mjs";

const CONTENT = path.resolve(__dirname, "../content");
const PASTA = path.join(CONTENT, "learn-tech/biblioteca");
const b = carregarBiblioteca(CONTENT)!;
const menu = JSON.parse(fs.readFileSync(path.join(CONTENT, "learn-tech/paginas/navegacao.json"), "utf8")).itens;
const paginas = paginasDaBiblioteca(b, menu);
const porArquivo = new Map(paginas.map((p) => [p.arquivo, p.texto]));
const palavras = (s: string) => s.match(/[\p{L}\p{N}]+/gu) ?? [];
const lerMd = (slug: string) => fs.readFileSync(path.join(PASTA, `${slug}.md`), "utf8").replace(/\r\n/g, "\n");

/* Só letras e números, na ordem: tira a marcação sem depender do conversor. */
const doMarkdown = (md: string) =>
  md.split(/^```/m).flatMap((trecho, i) =>
    i % 2
      ? palavras(trecho.replace(/^\w*\s*$/m, ""))
      : palavras(
          trecho
            .replace(/^<\/?details>$/gm, "")
            .replace(/<summary>.*<\/summary>/g, "")
            .replace(/^\s*\d+\.\s/gm, " ")
            .replace(/^- \[[ x]\]/gm, " ")
            .replace(/\]\((https:|#|\/)[^)]*\)/g, "]"),
        ),
  );

describe("Biblioteca", () => {
  it("tem 60 leituras e 10 projetos, em 7 temas, cada um com exercícios respondidos e algo para fazer hoje", () => {
    expect(b.temas.map((t) => t.textos.length)).toEqual([12, 7, 5, 3, 18, 15, 10]);
    for (const t of b.textos) {
      expect(t.respostas, t.slug).toBeGreaterThanOrEqual(8);
      expect(t.titulos.filter((x) => /^\d+\. /.test(x.texto) && x.n === 3).length, t.slug).toBe(t.respostas);
      expect(t.titulos.at(-1)!.id, t.slug).toBe("para-fazer-hoje");
      expect(t.corpo, t.slug).toContain('<ul class="guia-marcar">');
    }
  });

  it("os exercícios vão em ordem, cada um com a sua resposta, e nenhuma resposta fica vazia", () => {
    for (const t of b.textos) {
      const numeros = [...t.corpo.matchAll(/<h3 id="[^"]+">(\d+)\. |<summary>Resposta do exercício (\d+)<\/summary><div>\s*(.{0,30})/g)];
      expect(
        numeros.map((m) => Number(m[1] ?? m[2])),
        t.slug,
      ).toEqual(Array.from({ length: t.respostas }, (_, i) => [i + 1, i + 1]).flat());
      for (const m of numeros) if (m[2]) expect(m[3], `${t.slug} ${m[2]}`).not.toMatch(/^<\/div>|^$/);
    }
  });

  it("nenhuma palavra do texto se perde nem troca de lugar", () => {
    for (const t of b.textos) expect(palavras(`${t.titulo} ${textoDe(t.corpo)}`), t.slug).toEqual(doMarkdown(lerMd(t.slug)));
  });

  it("não sobra código de rascunho, nome a confirmar nem fala sobre o acervo", () => {
    for (const p of paginas)
      expect(p.texto, p.arquivo).not.toMatch(/HC-?\d|da pasta inteiro|arquivo de senhas|ABC da Constru|foto da pasta/i);
  });

  it("ids e nomes de tabela são únicos, e os títulos não pulam nível", () => {
    for (const { arquivo, texto } of paginas) {
      const ids = [...texto.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
      expect(new Set(ids).size, arquivo).toBe(ids.length);
      const tabelas = [...texto.matchAll(/aria-label="(Tabela: [^"]+)"/g)].map((m) => m[1]);
      expect(new Set(tabelas).size, arquivo).toBe(tabelas.length);
      const niveis = [...texto.matchAll(/<h([1-6])[ >]/g)].map((m) => Number(m[1]));
      expect(niveis.filter((n) => n === 1).length, arquivo).toBe(1);
      niveis.forEach((n, i) => expect(n - (niveis[i - 1] ?? 0), `${arquivo}: título ${i + 1}`).toBeLessThanOrEqual(1));
    }
  });

  it("todo link interno chega a uma página ou a um título que existe", () => {
    const artigos = (JSON.parse(fs.readFileSync(path.join(CONTENT, "learn-tech/paginas/blog.json"), "utf8")) as { itens: { id: string }[] })
      .itens;
    const doSite = new Set([
      "/",
      "/programs",
      "/trilhas",
      "/conheca",
      "/terms",
      "/privacy",
      ...menu.map((m: { path: string }) => m.path),
      ...artigos.map((a) => `/blog/${a.id}`),
    ]);
    let internos = 0;
    for (const { arquivo, texto } of paginas)
      for (const [, alvo] of texto.matchAll(/ (?:href|src)="([^"]+)"/g)) {
        if (/^https:/.test(alvo!)) continue;
        const [caminho, ancora] = alvo!.split("#");
        const capitulo = /^\/disciplinas\/([\w-]+\/[\w-]+)$/.exec(caminho!)?.[1];
        if (capitulo) {
          expect(fs.existsSync(path.join(CONTENT, "learn-tech/disciplinas-paginas", capitulo, "resumo.md")), `${arquivo}: ${alvo}`).toBe(
            true,
          );
          continue;
        }
        if (caminho && !caminho.startsWith(BASE)) {
          expect(doSite.has(caminho) || caminho.startsWith("/trilha/") || /^\/[\w-]+\.png$/.test(caminho), `${arquivo}: ${alvo}`).toBe(
            true,
          );
          continue;
        }
        internos++;
        const destino = caminho ? porArquivo.get(`${caminho}/index.html`.slice(BASE.length + 1)) : texto;
        expect(destino, `${arquivo}: ${alvo}`).toBeDefined();
        if (ancora) expect(destino, `${arquivo}: ${alvo}`).toContain(` id="${ancora}"`);
      }
    expect(internos).toBeGreaterThan(300);
    const indice = /<nav class="temas"[\s\S]*?<\/nav>/.exec(porArquivo.get("index.html")!)![0];
    expect([...indice.matchAll(/href="#([^"]+)"/g)].map((m) => m[1])).toEqual(b.temas.map((t) => t.id));
    for (const t of resumoDaBiblioteca(b).temas) expect(porArquivo.get("index.html")).toContain(` id="${t.caminho.split("#")[1]}"`);
  });

  it("os endereços do sitemap são os das páginas", () => {
    const enderecos = enderecosDaBiblioteca(b);
    expect(enderecos).toHaveLength(71);
    expect(paginas.map((p) => `${BASE}/${p.arquivo}`.replace(/\/index\.html$/, ""))).toEqual(enderecos);
    for (const e of enderecos)
      expect(porArquivo.get(`${e}/index.html`.slice(BASE.length + 1))).toContain(`href="https://learn-tech-pied.vercel.app${e}" />`);
  });

  it("recusa texto sem título, com dois títulos ou com slug inválido", () => {
    const meta = { slug: "x", nome: "x", resumo: "x" };
    expect(() => montarTexto(meta, "Oi.")).toThrow("sem título");
    expect(() => montarTexto(meta, "# A\n\n# B")).toThrow("só um título");
    expect(() => montarTexto({ ...meta, slug: "../x" }, "# A")).toThrow("slug inválido");
  });
});

/* Fim de biblioteca.test.ts */
