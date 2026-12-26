/* trilha-web.test.ts — a trilha "Fundamentos da web" vira página sem perder texto, sem link quebrado e sem sobra de rascunho. */
import fs from "node:fs";
import path from "node:path";
import { describe, it, expect } from "vitest";
import { paraHtml, textoDe } from "../scripts/lib/markdown-guia.mjs";
import { BASE, carregarTrilha, enderecosDaTrilha, lerDemonstracao, paginasDaTrilha, resumoDaTrilha } from "../scripts/lib/trilha-web.mjs";

const CONTENT = path.resolve(__dirname, "../content");
const PASTA = path.join(CONTENT, "learn-tech/fundamentos-da-web");
const trilha = carregarTrilha(CONTENT)!;
const menu = JSON.parse(fs.readFileSync(path.join(CONTENT, "learn-tech/paginas/navegacao.json"), "utf8")).itens;
const saidas = paginasDaTrilha(trilha, menu);
const porArquivo = new Map(saidas.map((s) => [s.arquivo, s.texto]));
const paginas = saidas.filter((s) => s.arquivo.endsWith("index.html") && !s.arquivo.includes("/exemplo/"));

/* Só letras e números, na ordem: tira a marcação dos dois lados sem depender do conversor. */
const palavras = (s: string) => s.match(/[\p{L}\p{N}]+/gu) ?? [];
const doMarkdown = (md: string) =>
  md.split(/^```/m).flatMap((trecho, i) =>
    i % 2
      ? palavras(trecho.replace(/^\w*\s*$/m, ""))
      : palavras(
          trecho
            .replace(/^<\/?details>$/gm, "")
            /* O rótulo da resposta não entra na comparação: textoDe também o tira. */
            .replace(/<summary>.*<\/summary>/g, "")
            .replace(/^\s*\d+\.\s/gm, " ")
            .replace(/\]\((https:|#|\/)[^)]*\)/g, "]"),
        ),
  );

describe("trilha Fundamentos da web", () => {
  it("tem 15 aulas, cada uma com texto, demonstração, usos e exercícios", () => {
    expect(trilha.aulas).toHaveLength(15);
    for (const a of trilha.aulas) {
      const partes = a.partes.map((p) => p.rotulo).filter((r) => r !== "Exemplo");
      expect(partes, a.slug).toEqual(["A aula", "Usos práticos e fontes", "Exercícios resolvidos"]);
      expect(a.partes.at(-1)!.respostas, a.slug).toBeGreaterThan(4);
    }
  });

  it("nenhuma palavra do texto se perde nem troca de lugar", () => {
    for (const a of trilha.aulas)
      for (const p of a.partes) {
        const md = fs.readFileSync(path.join(PASTA, a.slug, p.arquivo), "utf8");
        const primeiro = /^# (.*)$/m.exec(md)![1]!;
        expect(palavras(`${primeiro} ${textoDe(p.corpo)}`), `${a.slug}/${p.arquivo}`).toEqual(doMarkdown(md));
      }
  });

  it("não sobra código de rascunho em nenhum arquivo", () => {
    for (const s of saidas) expect(s.texto, s.arquivo).not.toMatch(/HC-?\d|rascunho local|testes\.test|da-epoca|_comum|\bvisual\//i);
  });

  it("ids e nomes de tabela são únicos, e os títulos não pulam nível", () => {
    for (const { arquivo, texto } of paginas) {
      const html = texto.replace(/<script[\s\S]*?<\/script>|<template[\s\S]*?<\/template>|<style[\s\S]*?<\/style>/g, "");
      const ids = [...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
      expect(new Set(ids).size, arquivo).toBe(ids.length);
      const tabelas = [...html.matchAll(/aria-label="(Tabela: [^"]+)"/g)].map((m) => m[1]);
      expect(new Set(tabelas).size, arquivo).toBe(tabelas.length);
      const niveis = [...html.matchAll(/<h([1-6])[ >]/g)].map((m) => Number(m[1]));
      expect(
        niveis.filter((n) => n === 1),
        arquivo,
      ).toHaveLength(1);
      niveis.forEach((n, i) => expect(n - (niveis[i - 1] ?? 0), `${arquivo}: título ${i + 1}`).toBeLessThanOrEqual(1));
    }
  });

  it("todo link da trilha chega a uma página, a um arquivo ou a um título que existe", () => {
    const doSite = new Set(["/", "/programs", "/trilhas", "/conheca", "/terms", "/privacy", ...menu.map((m: { path: string }) => m.path)]);
    let internos = 0;
    for (const { arquivo, texto } of paginas) {
      const html = texto.replace(/<script>[\s\S]*?<\/script>|<template[\s\S]*?<\/template>|<textarea[\s\S]*?<\/textarea>/g, "");
      for (const [, alvo] of html.matchAll(/ (?:href|src)="([^"]+)"/g)) {
        const [caminho, ancora] = alvo!.split("#");
        if (/^https:/.test(caminho!)) continue;
        if (caminho && !caminho.startsWith(BASE)) {
          expect(doSite.has(caminho) || caminho.startsWith("/trilha/") || /^\/[\w-]+\.png$/.test(caminho), `${arquivo}: ${alvo}`).toBe(
            true,
          );
          continue;
        }
        internos++;
        const relativo = (caminho ?? "").slice(BASE.length + 1);
        const destino = !caminho ? texto : (porArquivo.get(relativo) ?? porArquivo.get(relativo ? `${relativo}/index.html` : "index.html"));
        expect(destino, `${arquivo}: ${alvo}`).toBeDefined();
        if (ancora) expect(destino, `${arquivo}: ${alvo}`).toContain(` id="${ancora}"`);
      }
    }
    expect(internos).toBeGreaterThan(500);
  });

  it("cada demonstração guarda o que tinha: scripts, estilos e o miolo", () => {
    for (const a of trilha.aulas) {
      const origem = fs.readFileSync(path.join(PASTA, a.slug, "demonstracao/index.html"), "utf8");
      const pagina = porArquivo.get(`${a.slug}/demonstracao/index.html`)!;
      const nomes = (h: string) =>
        [...h.matchAll(/<(?:script src|link rel="stylesheet" href)="([^"]+)"/g)].map((m) => m[1]!.split("/").at(-1)!);
      expect(
        nomes(pagina)
          .filter((n) => !["pagina.css"].includes(n))
          .slice(0, -1),
        a.slug,
      ).toEqual(nomes(origem));
      expect(pagina, `${a.slug}: endereço relativo quebra sem a barra no fim`).not.toMatch(/["'`]\.\.\//);
      const main = textoDe(/<main>([\s\S]*?)<\/main>/.exec(origem)![1]!.replace(/<nav class="aulas"[\s\S]*?<\/nav>/, ""));
      expect(textoDe(pagina).replace(/\s+/g, " "), a.slug).toContain(main.replace(/\s+/g, " ").trim());
    }
    expect(() => lerDemonstracao("<body>\n</body>", "x")).toThrow("esperava 1 <main>");
  });

  it("anterior e próxima seguem a ordem da trilha, e os endereços do sitemap são os das páginas", () => {
    trilha.aulas.forEach((a, i) => {
      for (const fim of ["", "/demonstracao"]) {
        const html = porArquivo.get(`${a.slug}${fim}/index.html`)!;
        const depois = trilha.aulas[i + 1];
        expect(html).toContain(`<a class="passar__depois" href="${BASE}${depois ? `/${depois.slug}${fim}` : ""}">`);
        expect(html.includes('class="passar__antes"')).toBe(i > 0);
      }
    });
    const enderecos = enderecosDaTrilha(trilha);
    expect(enderecos).toHaveLength(31);
    expect(paginas.map((p) => `${BASE}/${p.arquivo}`.replace(/\/index\.html$/, "")).sort()).toEqual([...enderecos].sort());
    for (const p of paginas)
      expect(p.texto).toContain(
        `<link rel="canonical" href="https://learn-tech-pied.vercel.app${`${BASE}/${p.arquivo}`.replace(/\/index\.html$/, "")}" />`,
      );
    expect(resumoDaTrilha(trilha).aulas.every((a) => enderecos.includes(a.caminho))).toBe(true);
  });
});

describe("o que a trilha pediu ao conversor", () => {
  it("<details> com <summary> vira resposta recolhida, e etiqueta solta é recusada", () => {
    const html = paraHtml("<details>\n<summary>Respostas</summary>\n\n1. sim\n\n</details>\n\nDepois.");
    expect(html).toMatch(
      /<details class="guia-resposta"><summary>Respostas<\/summary><div>[\s\S]*sim[\s\S]*<\/div><\/details>\s*<p>Depois\.<\/p>/,
    );
    expect(() => paraHtml("</details>")).toThrow("sem <details>");
  });

  it("aceita endereço do próprio site, e recusa o de fora disfarçado", () => {
    expect(paraHtml("[a](/fundamentos-da-web/css)")).toContain('<a href="/fundamentos-da-web/css">a</a>');
    for (const ruim of ["//outro.com/x", "/../x", "/a//b", "/a/../b", "javascript:alert(1)"]) {
      let html = "";
      try {
        html = paraHtml(`[a](${ruim})`);
      } catch {
        continue;
      }
      expect(html, ruim).not.toContain("<a ");
    }
  });
});

/* Fim de trilha-web.test.ts */
