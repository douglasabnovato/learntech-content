/* disciplinas-paginas.test.ts — os capítulos viram página sem perder palavra, com toda resposta recolhida e sem link quebrado. */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, it, expect } from "vitest";
import { carregarBiblioteca, enderecosDaBiblioteca } from "../scripts/lib/biblioteca.mjs";
import { carregarLaboratorio } from "../scripts/lib/laboratorio.mjs";
import { textoDe } from "../scripts/lib/markdown-guia.mjs";
import { carregarTrilha, enderecosDaTrilha } from "../scripts/lib/trilha-web.mjs";
import {
  BASE,
  carregarDisciplinas,
  enderecosDasDisciplinas,
  montarCapitulo,
  paginasDasDisciplinas,
  resumoDasDisciplinas,
} from "../scripts/lib/disciplinas.mjs";

const CONTENT = path.resolve(__dirname, "../content");
const PASTA = path.join(CONTENT, "learn-tech/disciplinas-paginas");
const l = carregarDisciplinas(CONTENT)!;
const lab = carregarLaboratorio(CONTENT)!;
const menu = JSON.parse(fs.readFileSync(path.join(CONTENT, "learn-tech/paginas/navegacao.json"), "utf8")).itens;
const paginas = paginasDasDisciplinas(l, menu);
const porArquivo = new Map(paginas.map((p) => [p.arquivo, p.texto]));
const capitulos = l.disciplinas.flatMap((d) => d.capitulos.map((c) => ({ d, c, onde: `${d.slug}/${c.slug}` })));
const ler = (onde: string, arquivo: string) => fs.readFileSync(path.join(PASTA, onde, arquivo), "utf8").replace(/\r\n/g, "\n");
const palavras = (s: string) => s.match(/[\p{L}\p{N}]+/gu) ?? [];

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
            .replace(/\]\{(en|fr)\}/g, "]")
            .replace(/\]\((https:|tel:|#|\/)[^)]*\)/g, "]"),
        ),
  );

describe("Disciplinas em páginas", () => {
  it("Algoritmos tem os 7 capítulos na ordem, com todos os exercícios", () => {
    const [algoritmos] = l.disciplinas;
    expect(algoritmos!.capitulos.map((c) => [c.slug, c.respostas])).toEqual([
      ["dados-entrada-e-saida", 15],
      ["funcoes", 11],
      ["decidir-e-repetir", 17],
      ["vetores", 12],
      ["strings", 12],
      ["matrizes", 12],
      ["estruturas", 12],
    ]);
  });

  it("Algoritmos: as contas dos exercícios de caixas, semanas, campeonato e alfabeto fecham", () => {
    const exercicio = (slug: string, n: number) => {
      const texto = fs.readFileSync(`${CONTENT}/learn-tech/disciplinas-paginas/algoritmos/${slug}/exercicios.md`, "utf8");
      return texto.split(`### ${n}. `)[1]!.split(/^##+ /m)[0]!;
    };
    const ovos = exercicio("dados-entrada-e-saida", 8);
    let resto = 388;
    for (const caixa of [30, 12, 6]) {
      expect(ovos).toContain(`| ${caixa} | ${resto} / ${caixa} = ${Math.floor(resto / caixa)} | ${resto} % ${caixa} = ${resto % caixa} |`);
      resto %= caixa;
    }
    expect(12 * 30 + 2 * 12 + resto).toBe(388);

    const guardar = (meta: number, valor = 10) => {
      const totais = [0];
      for (; totais.at(-1)! <= meta; valor += 5) totais.push(totais.at(-1)! + valor);
      return totais;
    };
    const semanas = exercicio("decidir-e-repetir", 17);
    expect(semanas).toContain(`${guardar(200).length - 1} semanas, total ${guardar(200).at(-1)}\n`);
    expect(semanas).toContain(`Na 7ª semana, o total ainda é ${guardar(200)[7]}.`);
    expect(semanas).toContain(`São ${guardar(1000).length - 1} semanas.`);
    expect(semanas).toContain(`valeria 15, e a conta daria ${guardar(200, 15).length - 1} semanas.`);

    const campeonato = exercicio("matrizes", 7);
    const jogou = JSON.parse(
      campeonato
        .match(/= (\{\{.*\}\});/)![1]!
        .replaceAll("{", "[")
        .replaceAll("}", "]"),
    ) as number[][];
    const erros = jogou.flatMap((linha, i) => linha.slice(0, i).flatMap((v, j) => (v === jogou[j]![i] ? [] : [`${i} e ${j}`])));
    expect(campeonato).toContain(`\`\`\`tela\n${erros.join("\n")}\n${erros.length} erro\n`);

    const avesso = (s: string) => [...s].map((c) => String.fromCharCode(219 - c.charCodeAt(0))).join("");
    expect(exercicio("strings", 11)).toContain(`\`mar\` vira \`${avesso("mar")}\``);
    expect(avesso(avesso("mar"))).toBe("mar");
  });

  it("Laboratório de Programação II: a seleção, a fila da impressora e a pilha terminam como o exercício diz", () => {
    const exercicio = (slug: string, n: number) => {
      const texto = fs.readFileSync(`${PASTA}/laboratorio-de-programacao-2/${slug}/exercicios.md`, "utf8");
      return texto.split(`### ${n}. `)[1]!.split(/^##+ /m)[0]!;
    };
    const selecao = exercicio("listas-partir-e-ordenar", 8);
    const v = [6, 2, 9, 4];
    let [trocas, comparacoes] = [0, 0];
    v.forEach((_, i) => {
      const resto = v.slice(i);
      const menor = Math.min(...resto);
      comparacoes += resto.length - 1;
      if (menor === v[i]) return;
      const sai = v[i]!;
      v[v.indexOf(menor)] = sai;
      v[i] = menor;
      trocas += 1;
      expect(selecao).toContain(`| ${trocas} | ${menor} | ${sai} | ${v.join(", ")} |`);
    });
    expect(selecao).toContain(`**${trocas}** trocas. As comparações são ${comparacoes},`);

    const impressora = exercicio("pilhas-e-filas-em-uso", 8);
    const chegada = [...impressora.split("**Resolução.**")[0]!.matchAll(/([A-E]) com (?:grau )?(\d)/g)].map(([, nome, grau]) => ({
      nome,
      grau: Number(grau),
    }));
    expect(chegada).toHaveLength(5);
    const saida = [...chegada].sort((a, b) => b.grau - a.grau).map((x) => x.nome);
    expect(impressora).toContain(`**Resposta:** ${saida.join(", ")}.`);

    const base = exercicio("pilhas-e-filas-em-uso", 10);
    const pilha = base
      .match(/a pilha é ([\d, ]+)\./)![1]!
      .split(", ")
      .map(Number);
    expect(base).toContain(`fica **${[1, ...pilha.filter((x) => x !== 1)].join(", ")}**`);
  });

  it("Estrutura de Dados I tem os 11 capítulos na ordem, com todos os exercícios", () => {
    expect(l.disciplinas.find((d) => d.slug === "estrutura-de-dados-1")!.capitulos.map((c) => [c.slug, c.respostas])).toEqual([
      ["introducao-e-complexidade", 15],
      ["recursividade", 11],
      ["ponteiros", 24],
      ["tipos-abstratos-de-dados", 17],
      ["matriz-esparsa", 9],
      ["listas", 16],
      ["pilhas-e-filas", 15],
      ["arvores", 22],
      ["heaps", 15],
      ["grafos", 19],
      ["introducao-a-ordenacao", 17],
    ]);
  });

  it("Laboratório de Programação I tem os 7 capítulos na ordem, com todos os exercícios", () => {
    expect(l.disciplinas.find((d) => d.slug === "laboratorio-de-programacao-1")!.capitulos.map((c) => [c.slug, c.respostas])).toEqual([
      ["maior-e-menor", 12],
      ["tentar-e-voltar-atras", 12],
      ["so-os-k-primeiros-e-o-sorteio-justo", 12],
      ["contagem-e-radix", 12],
      ["hash-perfeito", 12],
      ["grafos-em-uso", 12],
      ["quicksort-externo", 12],
    ]);
  });

  it("Laboratório de Programação II tem os 6 capítulos na ordem, com todos os exercícios", () => {
    expect(l.disciplinas.find((d) => d.slug === "laboratorio-de-programacao-2")!.capitulos.map((c) => [c.slug, c.respostas])).toEqual([
      ["do-pseudocodigo-ao-cpp", 15],
      ["recursao-ponteiros-e-memoria", 14],
      ["tads-que-cuidam-de-memoria", 13],
      ["listas-partir-e-ordenar", 13],
      ["pilhas-e-filas-em-uso", 12],
      ["arvores-mudar-medir-achar", 12],
    ]);
  });

  it("Estrutura de Dados II tem os 10 capítulos na ordem, e as contas do hashing universal e do Sunday fecham", () => {
    const d = l.disciplinas.find((x) => x.slug === "estrutura-de-dados-2")!;
    expect(d.capitulos).toHaveLength(10);
    const md = (c: string) => ler(`estrutura-de-dados-2/${c}`, "resumo.md");
    // Todas as funções da família do exemplo, uma por uma: p = 11 e 5 posições.
    const funcoes = Array.from({ length: 10 * 11 }, (_, i) => (x: number) => (((1 + (i % 10)) * x + Math.floor(i / 10)) % 11) % 5);
    for (let x = 0; x < 11; x++) for (let y = 0; y < x; y++) expect(funcoes.filter((f) => f(x) === f(y))).toHaveLength(14);
    expect(md("hashing-funcoes-e-colisoes")).toContain("cada par de chaves colide em **14** delas");
    for (const x of [3, 8, 1]) {
      const conta = 3 * x + 4;
      expect(md("hashing-funcoes-e-colisoes")).toContain(`| ${x} | ${conta} | ${conta % 11} | **${(conta % 11) % 5}** |`);
    }
    const saltos = ["M", "A", "L"].map((letra) => "MALA".length - "MALA".lastIndexOf(letra));
    expect(md("achar-um-texto")).toContain(`| Sunday | ${saltos.join(" | ")} | 5 |`);
  });

  it("a tabela do Horspool e do Sunday bate com uma contagem feita aqui", () => {
    let semente = 7;
    const letra = (n: number) => String.fromCharCode(97 + ((semente = (semente * 48271) % 2147483647) % n));
    const sorteia = (n: number, t: number) => Array.from({ length: t }, () => letra(n)).join("");
    const conta = (texto: string, p: string, sunday: boolean) => {
      const m = p.length;
      let total = 0;
      for (let i = 0; i + m <= texto.length;) {
        for (let j = m - 1; j >= 0 && (total++, texto[i + j] === p[j]); j--);
        i += sunday ? m - p.lastIndexOf(texto[i + m] ?? "?") : m - 1 - p.lastIndexOf(texto[i + m - 1]!, m - 2);
      }
      return total / 1000;
    };
    const md = ler("estrutura-de-dados-2/achar-um-texto", "resumo.md");
    for (const letras of [26, 4, 2]) {
      const linha = new RegExp(`^\\| ${letras} \\| (?:perto de )?(\\d+) \\| (?:perto de )?(\\d+) \\|$`, "m").exec(md)!;
      const casos = Array.from({ length: 60 }, () => [sorteia(letras, 100000), sorteia(letras, 8)] as const);
      for (const [i, sunday] of [false, true].entries()) {
        const media = casos.reduce((s, [t, p]) => s + conta(t, p, sunday), 0) / casos.length;
        expect(Math.abs(media / Number(linha[i + 1]) - 1), `${letras} letras: ${media}`).toBeLessThan(0.15);
      }
    }
  });

  it("todo capítulo tem 3 usos práticos e a demonstração com o mesmo slug", () => {
    for (const { c, onde } of capitulos) {
      expect(c.partes.at(-1)!.titulos.filter((t) => t.n === 3).length, onde).toBe(3);
      const demo = lab.demonstracoes.find((d) => d.slug === c.slug);
      expect(demo?.texto, onde).toEqual({ nome: c.nome, caminho: `${BASE}/${onde}` });
    }
  });

  it("todo exercício tem uma resposta recolhida, e nada do que o programa mostra fica à vista antes dela", () => {
    let telas = 0;
    for (const { c, onde } of capitulos) {
      const corpo = c.partes.find((p) => p.arquivo === "exercicios.md")!.corpo;
      const exercicios = corpo.split(/(?=<h4 id=)/).slice(1);
      expect(
        exercicios.map((e) => Number(/^<h4[^>]*>(\d+)\. /.exec(e)?.[1])),
        onde,
      ).toEqual(exercicios.map((_, i) => i + 1));
      for (const e of exercicios) {
        const nome = `${onde}: ${e.slice(0, 80)}`;
        expect(e.match(/<details class="guia-resposta">/g), nome).toHaveLength(1);
        const [antes, dentro] = e.split('<details class="guia-resposta">');
        expect(palavras(textoDe(antes!)).length, nome).toBeGreaterThan(8);
        expect(palavras(textoDe(dentro!)).length, nome).toBeGreaterThan(5);
        expect(antes, nome).not.toMatch(/guia-tela|<strong>(Resposta|Resolução|Repare)/);
        telas += (dentro!.match(/<pre class="guia-tela"/g) ?? []).length;
      }
    }
    expect(telas).toBe(112);
  });

  it("a marca de título de linha não sobra na página: a célula do canto fica vazia", () => {
    for (const { arquivo, texto } of paginas) expect(texto, arquivo).not.toMatch(/<t[hd][^>]*>\s*\\\s*<\/t[hd]>/);
  });

  it("nenhuma palavra do texto se perde nem troca de lugar", () => {
    for (const { c, onde } of capitulos)
      for (const p of c.partes) {
        const md = ler(onde, p.arquivo).replace(/^# .*\n/, "");
        expect(palavras(textoDe(p.corpo)), `${onde}/${p.arquivo}`).toEqual(doMarkdown(md));
      }
  });

  it("não sobra caminho de rascunho, e o código da disciplina só aparece na linha da origem", () => {
    for (const { arquivo, texto } of paginas) {
      let resto = texto;
      for (const d of l.disciplinas) resto = resto.replaceAll(d.origem, "");
      expect(resto, arquivo).not.toMatch(/HC-?\d|DCC\d|rascunho|estudo\/|testar\.sh|testes-js|visual\//i);
    }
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
    const doSite = new Set(["/", "/programs", "/trilhas", "/conheca", "/terms", "/privacy", ...menu.map((m: { path: string }) => m.path)]);
    for (const d of lab.demonstracoes) doSite.add(`/laboratorio/${d.slug}`);
    // O gerador da Biblioteca já recusa texto fora do biblioteca.json, e item da lista sem texto.
    for (const e of enderecosDaBiblioteca(carregarBiblioteca(CONTENT)!)) doSite.add(e);
    for (const e of enderecosDaTrilha(carregarTrilha(CONTENT)!)) doSite.add(e);
    let internos = 0;
    for (const { arquivo, texto } of paginas)
      for (const [, alvo] of texto.matchAll(/ (?:href|src)="([^"]+)"/g)) {
        if (/^(https|tel):/.test(alvo!)) continue;
        const [caminho, ancora] = alvo!.split("#");
        if (caminho && !caminho.startsWith(BASE)) {
          const vale = doSite.has(caminho) || caminho.startsWith("/trilha/") || /^\/[\w-]+\.png$/.test(caminho);
          expect(vale, `${arquivo}: ${alvo}`).toBe(true);
          continue;
        }
        internos++;
        const destino = caminho ? porArquivo.get(`${caminho}/index.html`.slice(BASE.length + 1)) : texto;
        expect(destino, `${arquivo}: ${alvo}`).toBeDefined();
        if (ancora) expect(destino, `${arquivo}: ${alvo}`).toContain(` id="${ancora}"`);
      }
    expect(internos).toBeGreaterThan(200);
  });

  it("Ler em inglês: todo trecho em outra língua leva a marca de idioma", () => {
    /* Neste curso, o itálico é de outra língua. Sem a marca, o leitor de tela lê o inglês com voz de português. */
    const emPortugues = new Set(["O Pequeno Príncipe"]);
    const semMarca = (html: string) =>
      [
        ...html
          .replace(/<pre[\s\S]*?<\/pre>/g, "")
          .replace(/<span lang="(en|fr)">[\s\S]*?<\/span>/g, "")
          .matchAll(/<em>([\s\S]*?)<\/em>/g),
      ]
        .map((m) => m[1]!)
        .filter((x) => !emPortugues.has(x));
    expect(semMarca('<em>must</em> e <span lang="en"><em>may</em></span>')).toEqual(["must"]);
    const doCurso = capitulos.filter(({ d }) => d.slug === "ler-em-ingles");
    expect(doCurso).toHaveLength(2);
    for (const { onde } of doCurso) {
      const html = porArquivo.get(`${onde}/index.html`)!;
      expect(html, onde).toContain('<span lang="en">');
      expect(semMarca(html), onde).toEqual([]);
    }
  });

  it("os endereços do sitemap são os das páginas, e o convite leva a cada disciplina", () => {
    const enderecos = enderecosDasDisciplinas(l);
    expect(enderecos).toHaveLength(551);
    expect(paginas.map((p) => `${BASE}/${p.arquivo}`.replace(/\/index\.html$/, ""))).toEqual(enderecos);
    for (const e of enderecos)
      expect(porArquivo.get(`${e}/index.html`.slice(BASE.length + 1))).toContain(`href="https://learn-tech-pied.vercel.app${e}" />`);
    const convite = resumoDasDisciplinas(l);
    expect(convite.disciplinas).toMatchObject([
      { nome: "Algoritmos", capitulos: 7, exercicios: 91 },
      { nome: "Princípio de Desenvolvimento de Algoritmos", capitulos: 3, exercicios: 27 },
      { nome: "Estrutura de Dados I", capitulos: 11, exercicios: 180 },
      { nome: "Laboratório de Programação I", capitulos: 7, exercicios: 84 },
      { nome: "Laboratório de Programação II", capitulos: 6, exercicios: 79 },
      { nome: "Estrutura de Dados II", capitulos: 10, exercicios: 134 },
      { nome: "Orientação a Objetos", capitulos: 11, exercicios: 138 },
      { nome: "Contas do dia a dia", capitulos: 5, exercicios: 45 },
      { nome: "Algoritmos e Complexidade", capitulos: 10, exercicios: 90 },
      { nome: "Linguagens Formais e Autômatos", capitulos: 9, exercicios: 72 },
      { nome: "Inteligência Computacional", capitulos: 8, exercicios: 64 },
      { nome: "Análise de Dados", capitulos: 9, exercicios: 81 },
      { nome: "Arquitetura de Computadores", capitulos: 7, exercicios: 63 },
      { nome: "Circuitos Digitais", capitulos: 10, exercicios: 80 },
      { nome: "Organização de Computadores", capitulos: 8, exercicios: 64 },
      { nome: "DOS, UNIX e Linux", capitulos: 1, exercicios: 8 },
      { nome: "Introdução ao Linux", capitulos: 4, exercicios: 32 },
      { nome: "Introdução à Ciência da Computação", capitulos: 6, exercicios: 48 },
      { nome: "Redes de Computadores", capitulos: 9, exercicios: 72 },
      { nome: "Sistemas Operacionais", capitulos: 10, exercicios: 80 },
      { nome: "Sistemas Distribuídos", capitulos: 13, exercicios: 104 },
      { nome: "Algoritmos (IF)", capitulos: 3, exercicios: 25 },
      { nome: "Lógica Computacional", capitulos: 3, exercicios: 32 },
      { nome: "Análise de Sistemas (IF)", capitulos: 4, exercicios: 32 },
      { nome: "Introdução à Análise de Sistemas", capitulos: 7, exercicios: 56 },
      { nome: "Modelagem de Sistemas", capitulos: 8, exercicios: 64 },
      { nome: "Interface Humano-Computador", capitulos: 7, exercicios: 56 },
      { nome: "Engenharia de Software", capitulos: 8, exercicios: 64 },
      { nome: "Gestão de Projetos", capitulos: 5, exercicios: 40 },
      { nome: "Aplicativos e Utilitários", capitulos: 2, exercicios: 16 },
      { nome: "Banco de Dados (IF)", capitulos: 4, exercicios: 33 },
      { nome: "Desenvolvimento Web (IF)", capitulos: 4, exercicios: 40 },
      { nome: "Empreendedorismo", capitulos: 4, exercicios: 32 },
      { nome: "Banco de Dados (ADS)", capitulos: 8, exercicios: 72 },
      { nome: "Linguagem de Programação I e II", capitulos: 4, exercicios: 32 },
      { nome: "Montagem e Manutenção", capitulos: 3, exercicios: 24 },
      { nome: "Tópicos de Big Data em Python", capitulos: 9, exercicios: 81 },
      { nome: "Redes e Segurança", capitulos: 4, exercicios: 33 },
      { nome: "Sistemas Operacionais (IF)", capitulos: 4, exercicios: 32 },
      { nome: "Aplicações de Cloud, IoT e Indústria 4.0 em Python", capitulos: 9, exercicios: 81 },
      { nome: "Computação em Nuvem", capitulos: 9, exercicios: 81 },
      { nome: "Comunicação entre Aplicações", capitulos: 5, exercicios: 45 },
      { nome: "Desenvolvimento Rápido em Python", capitulos: 7, exercicios: 63 },
      { nome: "Desenvolvimento de Software Seguro", capitulos: 10, exercicios: 90 },
      { nome: "Desenvolvimento Web (ADS)", capitulos: 9, exercicios: 81 },
      { nome: "Programação para Dispositivos Móveis em Android", capitulos: 10, exercicios: 90 },
      { nome: "Engenharia de Software (ADS)", capitulos: 9, exercicios: 81 },
      { nome: "Engenharia de Usabilidade", capitulos: 6, exercicios: 48 },
      { nome: "Estrutura de Dados em Python", capitulos: 7, exercicios: 63 },
      { nome: "Falar e escrever no trabalho", capitulos: 5, exercicios: 45 },
      { nome: "Ler em inglês", capitulos: 2, exercicios: 18 },
      { nome: "Inteligência Artificial para Devs", capitulos: 10, exercicios: 90 },
      { nome: "Matemática e Lógica", capitulos: 7, exercicios: 63 },
      { nome: "Cálculo I", capitulos: 12, exercicios: 96 },
      { nome: "Cálculo II", capitulos: 10, exercicios: 80 },
      { nome: "Cálculo Numérico", capitulos: 10, exercicios: 80 },
      { nome: "Teoria dos Números", capitulos: 10, exercicios: 80 },
      { nome: "Probabilidade", capitulos: 10, exercicios: 80 },
      { nome: "Padrões de Projeto em Java", capitulos: 11, exercicios: 99 },
      { nome: "Modelagem de Sistemas em UML", capitulos: 6, exercicios: 54 },
      { nome: "Sistemas Operacionais (ADS)", capitulos: 10, exercicios: 90 },
      { nome: "Paradigmas em Python", capitulos: 8, exercicios: 72 },
      { nome: "Segurança da Informação", capitulos: 8, exercicios: 72 },
      { nome: "Pensamento Computacional", capitulos: 7, exercicios: 63 },
      { nome: "Sistemas de Informação e Sociedade", capitulos: 10, exercicios: 90 },
      { nome: "Tempo, Mudança e Carreira", capitulos: 6, exercicios: 54 },
      { nome: "Concurso de TI", capitulos: 5, exercicios: 46 },
    ]);
    for (const d of convite.disciplinas) expect(enderecos).toContain(d.caminho);
  });

  describe("programas inteiros", () => {
    const meta = { slug: "x", nome: "X", resumo: "x" };
    const textos: Record<string, string> = {
      "resumo.md": "# X\n\nOi.",
      "exercicios.md": "# X\n\n### 1. Um\nFaça.\n\n**Resposta:** programa `um.c`.",
      "usos-praticos.md": "# X\n\n## 1. Um\nOi.",
    };
    const montar = (programas?: { nome: string; texto: string }[]) =>
      montarCapitulo(meta, "2026-12-26", (n: string) => textos[n]!, programas);
    const pagina = (c: ReturnType<typeof montar>) =>
      paginasDasDisciplinas({ ...l, disciplinas: [{ ...l.disciplinas[0]!, capitulos: [c] }] }, menu).at(-1)!.texto;

    it("sem a pasta, a página avisa que eles ainda vêm", () => {
      const html = pagina(montar());
      expect(html).toContain("depois de conferido e testado");
      expect(html).not.toContain('id="programas"');
      for (const { d, c } of capitulos)
        expect(porArquivo.get(`${d.slug}/${c.slug}/index.html`)!.includes("depois de conferido e testado"), c.slug).toBe(
          c.citados.length > 0 && !c.programas.length,
        );
    });

    it("o aviso, se houver, vem logo depois do resumo, com um assunto por linha", () => {
      const comAviso = (aviso: string[]) => montarCapitulo({ ...meta, aviso }, "2026-12-26", (n: string) => textos[n]!);
      expect(pagina(comAviso(["**Risco agora:** [SAMU, 192](tel:192).", "[O que fazer](#resumo)."]))).toMatch(
        /<p class="faixa__resumo">[^\n]*<\/p>\n {8}<div class="faixa__aviso"><p><strong>Risco agora:<\/strong> <a href="tel:192">SAMU, 192<\/a>\.<\/p><p><a href="#resumo">O que fazer<\/a>\.<\/p><\/div>\n {8}<p class="faixa__meta">/,
      );
      expect(pagina(montar())).not.toContain("faixa__aviso");
      for (const ruim of [[], [""], [" "], ["a\nb"], ["a".repeat(161)], ["a", "b", "c", "d"], "uma linha só" as unknown as string[]])
        expect(() => comAviso(ruim), JSON.stringify(ruim)).toThrow(/aviso/);
      expect(() => pagina(comAviso(["[x](tel:123)"]))).toThrow(/não aceito/);
    });

    it("o arquivo que é só exemplo do enunciado não conta como programa que falta", () => {
      expect(montarCapitulo({ ...meta, exemplos: ["um.c"] }, "2026-12-26", (n: string) => textos[n]!).citados).toEqual([]);
      const ligacao = porArquivo.get("laboratorio-de-programacao-2/do-pseudocodigo-ao-cpp/index.html")!;
      expect(ligacao).toContain("<code>main.cpp</code>");
      expect(ligacao).not.toContain("depois de conferido e testado");
    });

    it("com a pasta, o nome no exercício leva ao código, que sai escapado", () => {
      const html = pagina(montar([{ nome: "um.c", texto: "#include <stdio.h>\n" }]));
      expect(html).toContain('<a href="#programa-um-c"><code>um.c</code></a>');
      expect(html).toContain('<h3 id="programa-um-c">um.c</h3>');
      expect(html).toContain("#include &lt;stdio.h&gt;");
      expect(html).not.toContain("depois de conferido e testado");
    });

    it("aceita .mjs e .sql, e o aviso e o link ficam na parte que cita o programa", () => {
      const so = (exercicio: string, uso: string) => (n: string) =>
        ({
          ...textos,
          "exercicios.md": `# X\n\n### 1. Um\nFaça.\n\n**Resposta:** ${exercicio}`,
          "usos-praticos.md": `# X\n\n## 1. Um\n${uso}`,
        })[n]!;
      const comUso = (programas?: { nome: string; texto: string }[]) =>
        pagina(montarCapitulo(meta, "2026-12-26", so("sim, a de cima.", "Abra `plano.mjs`."), programas));
      const antes = comUso();
      expect(antes.indexOf("Este capítulo cita um programa")).toBeGreaterThan(antes.indexOf('<h2 id="usos-praticos-e-fontes">'));
      expect(antes.match(/depois de conferido e testado/g)).toHaveLength(1);
      expect(comUso([{ nome: "plano.mjs", texto: "1" }])).toContain('<a href="#programa-plano-mjs"><code>plano.mjs</code></a>');
      const banco = pagina(
        montarCapitulo(meta, "2026-12-26", so("veja `banco.sql`.", "Oi."), [{ nome: "banco.sql", texto: "SELECT a < b;" }]),
      );
      expect(banco).toContain('<h3 id="programa-banco-sql">banco.sql</h3>');
      expect(banco).toContain("SELECT a &lt; b;");
      // Nome de arquivo do exemplo, como um .php ou um .sh, não é programa da página.
      expect(montarCapitulo(meta, "2026-12-26", so("mude `index.php` e `sobe.sh`.", "Oi.")).citados).toEqual([]);
      expect(() => montarCapitulo(meta, "2026-12-26", so("nada aqui.", "Oi."), [{ nome: "a.sql", texto: "" }])).toThrow(
        "nenhum texto cita o programa a.sql",
      );
      // Cada parte liga os nomes que cita, e a falta de um deles é erro, venha de onde vier.
      const dois = so("veja `banco.sql`.", "Abra `plano.mjs` e `banco.sql`.");
      const programa = (nome: string) => ({ nome, texto: "x" });
      const comDois = pagina(montarCapitulo(meta, "2026-12-26", dois, [programa("banco.sql"), programa("plano.mjs")]));
      expect(comDois.match(/<a href="#programa-/g)).toHaveLength(3);
      expect(() => montarCapitulo(meta, "2026-12-26", dois, [programa("banco.sql")])).toThrow("falta o programa plano.mjs");
      // O cabeçalho vem com o .c dele, mesmo que nenhum texto o cite.
      const comCabecalho = [programa("banco.sql"), programa("banco.h")];
      expect(montarCapitulo(meta, "2026-12-26", so("veja `banco.sql`.", "Oi."), comCabecalho).citados).toEqual(["banco.sql"]);
    });

    it("recusa nome estranho, programa citado que falta e título diferente do da lista", () => {
      expect(() => montar([{ nome: "../um.c", texto: "" }])).toThrow("nome inválido");
      expect(() => montar([{ nome: "dois.c", texto: "" }])).toThrow("falta o programa um.c");
      expect(() => montarCapitulo({ ...meta, nome: "Y" }, "2026-12-26", (n: string) => textos[n]!)).toThrow("título do resumo.md");
    });
  });
});

describe("nomes de pasta", () => {
  it("recusa slug de capítulo que sai da pasta da disciplina", () => {
    const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "disciplinas-"));
    const pasta = path.join(raiz, "learn-tech/disciplinas-paginas");
    fs.mkdirSync(path.join(pasta, "d"), { recursive: true });
    for (const slug of ["../fora", 'a" onclick="x', "", "A"]) {
      fs.writeFileSync(path.join(pasta, "disciplinas.json"), JSON.stringify({ disciplinas: [{ slug: "d", capitulos: [{ slug }] }] }));
      expect(() => carregarDisciplinas(raiz), slug).toThrow("capítulo com slug inválido");
    }
    fs.rmSync(raiz, { recursive: true });
  });
});

/* Fim de disciplinas-paginas.test.ts */
