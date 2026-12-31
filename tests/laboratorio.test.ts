/* laboratorio.test.ts — as demonstrações viram páginas do site, com todas as cenas certas e sem sobra de rascunho. */
import { execFileSync } from "node:child_process";
import { createHash, createHmac, randomBytes } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import vm from "node:vm";
import { gzipSync } from "node:zlib";
import { afterAll, describe, it, expect } from "vitest";
import { carregarDisciplinas, enderecosDasDisciplinas } from "../scripts/lib/disciplinas.mjs";
import {
  BASE,
  carregarLaboratorio,
  enderecosDoLaboratorio,
  paginasDoLaboratorio,
  resumoDoLaboratorio,
  scriptsDe,
} from "../scripts/lib/laboratorio.mjs";

const CONTENT = path.resolve(__dirname, "../content");
const lab = carregarLaboratorio(CONTENT)!;
const menu = JSON.parse(fs.readFileSync(path.join(CONTENT, "learn-tech/paginas/navegacao.json"), "utf8")).itens;
const saidas = paginasDoLaboratorio(lab, menu);
const porArquivo = new Map(saidas.map((s) => [s.arquivo, s.texto]));
const paginas = saidas.filter((s) => s.arquivo.endsWith(".html"));

interface Foto {
  linha?: number;
  texto: string;
  falha: string | null;
  /* Cada motor desenha a memória do seu jeito: em partes ou em nós. */
  partes: { titulo: string; blocos: { valor: string; quem: string }[] }[];
  nos: { valor: string; perdido?: boolean }[];
  saida: { nome: string; valor: string }[];
}
/* Nos motores de Algoritmos, a linha da foto conta do 1, como na tela. */
const primeiraLinha = (motor: string) => (motor === "Laboratorio" ? 1 : 0);

interface Motor {
  cenas: string[];
  rodar(nome: string): { titulo: string; codigo: string[]; fotos: Foto[] };
}
function motorDe(slug: string): Motor {
  const d = lab.demonstracoes.find((x) => x.slug === slug)!;
  const contexto = vm.createContext({});
  for (const a of d.arquivos.filter((x) => d.pagina.motores.includes(x.nome))) vm.runInContext(a.texto, contexto);
  return contexto[d.motor] as Motor;
}

describe("Laboratório", () => {
  it("toda cena tem título, e todo passo marca uma linha que existe e explica o que houve", () => {
    for (const d of lab.demonstracoes) {
      const motor = motorDe(d.slug);
      expect(new Set(d.cenas.map((c) => c.titulo)).size, d.slug).toBe(d.cenas.length);
      for (const nome of motor.cenas) {
        const { fotos, codigo } = motor.rodar(nome);
        expect(fotos.length, nome).toBeGreaterThanOrEqual(2);
        for (const f of fotos) {
          // Há cenas sem linha marcada: a contagem de operações, a matriz esparsa e as que têm uma linha de código por passo.
          if (f.linha !== undefined) expect(codigo[f.linha - primeiraLinha(d.motor)], `${nome}: ${f.texto}`).toBeDefined();
          expect(f.texto.length, nome).toBeGreaterThanOrEqual(5);
        }
      }
    }
  });

  /* No celular, o botão não pode sair do lugar nem cobrir o resultado. A medida de verdade é no navegador; aqui, o molde. */
  it("a demonstração de capítulo tem o passo por último, e a página acompanha o que mudou", () => {
    for (const d of lab.demonstracoes.filter((x) => x.texto)) {
      const html = porArquivo.get(`${d.slug}/index.html`)!;
      if (d.motor === "Laboratorio") {
        const ordens = [...html.matchAll(/\.passo \{ order:(\d)/g)].map((m) => m[1]);
        expect(ordens.at(-1), d.slug).toBe("3");
        expect(html, d.slug).toMatch(/min-height:calc\(100svh \+ 4rem\)/);
      } else {
        // O passo se prende à página inteira, e não só à área: assim o "Próximo" aparece já na primeira tela.
        expect(html, d.slug).toMatch(/\(min-height:36rem\) \{ \.lado \{ display:contents; \}/);
        expect(html, d.slug).toMatch(/\.area \{ min-height:calc\(100vh - 5rem\); min-height:calc\(100svh - 5rem\); \}/);
        expect(html, d.slug).toMatch(/<div class="lado">\n {4}<div class="area">\n[\s\S]*\n {4}<\/div>\n {4}<div class="passo">/);
      }
      const pagina = d.arquivos.find((a) => a.nome === "pagina.js")!.texto;
      // O Tab segue a tela: os botões do passo são os últimos da área, também no HTML.
      expect(html, d.slug).toMatch(/<div class="passo">(?:(?!<div class="(?!botoes)|<h2|<table|<ul)[\s\S])*<\/div>\n {2}<\/div>\n/);
      if (d.motor !== "Laboratorio") {
        expect(pagina, d.slug).toMatch(/const antes = fotografar\(\);\n {2}desenhar\(\);\n {2}acompanhar\(antes\);/);
        continue;
      }
      expect(html, d.slug).toMatch(/<div class="rolo" id="rolo" role="group" aria-labelledby="t-mesa"><table class="mesa"/);
      expect(pagina, d.slug).toMatch(/desenharMesa\(foto\);\n(?:[\s\S]*?\n)? {2}rolarMesa\(\);/);
      expect(pagina, d.slug).toContain('acompanhar($("tela").textContent !== antes);');
    }
  });

  it("o passo que fecha a cena não acende linha do método, e a página mostra as contas", () => {
    for (const [slug, cena] of [
      ["do-pedido-ao-diagrama", "pares"],
      ["a-tabela-na-mao", "dobro"],
    ] as const) {
      const fotos = motorDe(slug).rodar(cena).fotos;
      expect(fotos.at(-1)!.linha, slug).toBeUndefined();
      for (const f of fotos.slice(0, -1)) expect(f.linha, `${slug}: ${f.texto}`).toBeDefined();
      const pagina = lab.demonstracoes.find((d) => d.slug === slug)!.arquivos.find((a) => a.nome === "pagina.js")!.texto;
      expect(pagina, slug).toContain("const fecho = cena.fotos[atual].linha === undefined;");
      expect(pagina, slug).toContain('const mudou = fecho ? [...$("fora").querySelectorAll("li")] : partes()');
    }
  });

  /* As regras de rolagem do molde, rodadas com caixas de mentira: cada elemento diz o topo e o pé que teria na tela. */
  const paginaDe = (slug: string) => lab.demonstracoes.find((d) => d.slug === slug)!.arquivos.find((a) => a.nome === "pagina.js")!.texto;
  const funcao = (pagina: string, nome: string) => pagina.match(new RegExp(`^function ${nome}\\([\\s\\S]*?^\\}$`, "m"))![0];
  const caixa = (top: number, bottom: number, texto = "") => ({
    outerHTML: `${top}-${bottom}`,
    getClientRects: () => [1],
    getBoundingClientRect: () => ({ top, bottom }),
    lastElementChild: { textContent: texto },
  });
  function rolar(chamada: string, codigo: string, mundo: Record<string, unknown>, painel: number) {
    const rolos: number[] = [];
    const tudo = {
      innerHeight: 640,
      document: { querySelector: () => caixa(painel, 640) },
      getComputedStyle: () => ({ position: "sticky" }),
      scrollBy: ({ top }: { top: number }) => rolos.push(top),
      ...mundo,
    };
    vm.runInNewContext(`${codigo}\n${chamada}`, tudo);
    return rolos;
  }

  it("no último passo, a página rola até a conta que a frase cita, e só até ela", () => {
    const comPassos = lab.demonstracoes.filter((d) => d.arquivos.some((a) => a.nome === "pagina.js" && a.texto.includes("mostrarCitadas")));
    expect(comPassos.length).toBeGreaterThanOrEqual(188);
    for (const d of comPassos) expect(paginaDe(d.slug), d.slug).toMatch(/ {2}acompanhar\(antes\);\n {2}mostrarCitadas\(\);\n/);
    expect(new Set(comPassos.map((d) => funcao(paginaDe(d.slug), "mostrarCitadas"))).size).toBe(1);

    const codigo = funcao(paginaDe("se-um-predio-apagar"), "mostrarCitadas");
    const cena = { fotos: [{ texto: "Começa com 6." }, { texto: "A zona A apagou, e sobraram 6." }] };
    const contas = [caixa(400, 440, "6"), caixa(450, 490, "16"), caixa(500, 540, "x")];
    const $ = () => ({ querySelectorAll: () => contas });
    expect(rolar("mostrarCitadas()", codigo, { cena, atual: 1, $ }, 420)).toEqual([28]);
    expect(rolar("mostrarCitadas()", codigo, { cena, atual: 0, $ }, 420), "só no último passo").toEqual([]);
    expect(rolar("mostrarCitadas()", codigo, { cena, atual: 1, $ }, 460), "já à vista").toEqual([]);
    expect(
      rolar("mostrarCitadas()", codigo, { cena, atual: 1, $: () => ({ querySelectorAll: () => contas.slice(1) }) }, 420),
      "nada citado",
    ).toEqual([]);
  });

  it("nos passos, trocar de cena mostra o resultado, e o teclado não perde o seletor", () => {
    const passos = lab.demonstracoes.filter((d) => {
      const html = porArquivo.get(`${d.slug}/index.html`)!;
      return html.includes('id="cena"') && !html.includes('id="regua"');
    });
    expect(passos.length).toBeGreaterThanOrEqual(300);
    const aoTrocar = `let teclou = false;
$("cena").addEventListener("keydown", () => (teclou = true));
$("cena").addEventListener("pointerdown", () => (teclou = false));
$("cena").addEventListener("change", () => {
  abrir($("cena").value);
  mostrarCena(teclou);
  teclou = false;
});`;
    for (const d of passos) {
      const pagina = paginaDe(d.slug);
      expect(pagina, d.slug).toContain(aoTrocar);
      // Ao carregar a página, ninguém trocou nada, e ela não rola sozinha.
      expect(pagina.match(/mostrarCena\(/g), d.slug).toHaveLength(2);
      // Os quadros que a função procura existem na página.
      const html = porArquivo.get(`${d.slug}/index.html`)!;
      const quadros =
        /<div class="lado">\n {4}<div class="area">|<div class="lado">\n {4}<div class="principal">[\s\S]*?\n {4}<\/div>\n {4}<div(?! class="passo")/;
      expect(quadros.test(html), d.slug).toBe(true);
    }
    expect(new Set(passos.map((d) => funcao(paginaDe(d.slug), "mostrarCena"))).size).toBe(1);

    const codigo = funcao(paginaDe("projeto-tem-fim"), "mostrarCena");
    expect(codigo).toContain('".area > :not(.principal), .lado > :not(.area, .principal, .meio, .saida, .passo), .meio > *, .saida > *"');
    const quadro = (top: number, bottom: number, cheio = true) => ({ ...caixa(top, bottom), querySelector: () => (cheio ? {} : null) });
    type Quadro = ReturnType<typeof quadro>;
    function trocar(quadros: Quadro[], { painel = [420, 640], seletor = 200, teclado = false, position = "sticky", celular = true } = {}) {
      let y = 0;
      const rolos: number[] = [];
      const mundo = {
        innerHeight: 640,
        document: { querySelector: () => caixa(painel[0]!, painel[1]!), querySelectorAll: () => quadros },
        $: () => ({ getBoundingClientRect: () => ({ top: seletor - y }) }),
        getComputedStyle: () => ({ position }),
        matchMedia: () => ({ matches: celular }),
        scrollBy: ({ top }: { top: number }) => {
          y += top;
          rolos.push(top);
        },
      };
      vm.runInNewContext(`${codigo}\nmostrarCena(${teclado})`, mundo);
      return rolos;
    }
    expect(trocar([quadro(300, 400), quadro(410, 500)]), "rola só o que falta").toEqual([88]);
    expect(trocar([quadro(200, 300), quadro(310, 400)]), "já à vista").toEqual([]);
    expect(trocar([quadro(300, 400), quadro(410, 900)]), "não cabe: para no alto do primeiro quadro").toEqual([292]);
    expect(trocar([quadro(200, 300), quadro(310, 500, false)]), "quadro vazio não conta").toEqual([]);
    expect(trocar([quadro(300, 500)], { painel: [460, 680] }), "o painel ainda vai subir até o pé da tela").toEqual([88]);
    expect(trocar([quadro(300, 500)], { position: "static" }), "sem painel preso").toEqual([]);
    expect(trocar([quadro(300, 500)], { celular: false }), "no computador, a página não pula").toEqual([]);
    expect(trocar([quadro(300, 500)], { seletor: 40, teclado: true }), "o seletor volta para a tela").toEqual([88, -56]);
    expect(trocar([quadro(300, 500)], { seletor: 200, teclado: true }), "o seletor não saiu").toEqual([88]);
  });

  it("na régua, as barras ficam à vista quando a tela não mostra tudo", () => {
    const reguas = lab.demonstracoes.filter((d) => porArquivo.get(`${d.slug}/index.html`)!.includes('id="regua"'));
    expect(reguas.length).toBeGreaterThanOrEqual(131);
    expect(new Set(reguas.map((d) => funcao(paginaDe(d.slug), "acompanhar"))).size).toBe(1);
    // Trocar de cena também conta: sem isso, ela abria com as barras atrás do painel.
    const aoTrocar = `let teclou = false;
$("cena").addEventListener("keydown", () => (teclou = true));
$("cena").addEventListener("pointerdown", () => (teclou = false));
$("cena").addEventListener("change", () => {
  abrir($("cena").value);
  acompanhar([]);
  if (teclou) segurarSeletor();
  teclou = false;
});`;
    for (const d of reguas) expect(paginaDe(d.slug), d.slug).toContain(aoTrocar);
    expect(new Set(reguas.map((d) => funcao(paginaDe(d.slug), "segurarSeletor"))).size).toBe(1);
    // Ao carregar a página, ninguém trocou nada, e ela não rola sozinha.
    for (const d of reguas) expect(paginaDe(d.slug), d.slug).toMatch(/\nabrir\(\$\("cena"\)\.value\);\n$/);

    // Pelo teclado, o foco segue no seletor de cena: ele volta para a tela, e só se tiver saído.
    const seletor = funcao(paginaDe("para-onde-eu-vou-daqui"), "segurarSeletor");
    expect(rolar("segurarSeletor()", seletor, { $: () => caixa(-181, -137) }, 389)).toEqual([-189]);
    expect(rolar("segurarSeletor()", seletor, { $: () => caixa(26, 70) }, 389)).toEqual([]);

    const codigo = funcao(paginaDe("para-onde-eu-vou-daqui"), "acompanhar");
    const cenario = (conta: ReturnType<typeof caixa>, barras: ReturnType<typeof caixa>[]) => ({
      partes: () => [conta, ...barras],
      $: () => ({ querySelectorAll: () => barras }),
    });
    // Não cabe tudo em 389 px: a página para na última barra, com a conta acima da tela.
    expect(rolar("acompanhar([])", codigo, cenario(caixa(100, 160), [caixa(400, 450), caixa(460, 510)]), 389)).toEqual([129]);
    // Cabe tudo: a barra que não mudou também entra na conta do que precisa aparecer.
    expect(
      rolar('acompanhar(["", "350-400", "410-460"])', codigo, cenario(caixa(200, 260), [caixa(350, 400), caixa(410, 460)]), 389),
    ).toEqual([79]);
    // As barras não cabem nem sozinhas: a primeira fica no alto.
    expect(rolar("acompanhar([])", codigo, cenario(caixa(100, 160), [caixa(200, 300), caixa(310, 700)]), 389)).toEqual([192]);
  });

  it("a demonstração aceita a marca de idioma no item e na conta, e sem ela nada muda", () => {
    const passos = lab.demonstracoes.filter((d) => d.arquivos.some((a) => a.nome === "base.js" && a.texto.includes("globalThis.Passos")));
    expect(passos.length).toBeGreaterThanOrEqual(183);
    for (const d of passos) {
      const pagina = paginaDe(d.slug);
      expect(pagina, d.slug).toContain('li.append(noIdioma(criar("b", texto), lang));');
      expect(pagina, d.slug).toContain('noIdioma(criar("strong", valor), lang)');
    }
    // As duas demonstrações de inglês usam a marca: as palavras inglesas a levam, e as portuguesas não.
    const marcados = (slug: string) => {
      const motor = motorDe(slug);
      return motor.cenas.flatMap((c) =>
        (motor.rodar(c).fotos as unknown as { fileiras: { itens: { nome: string; lang?: string }[] }[] }[])
          .flatMap((f) => f.fileiras.flatMap((x) => x.itens))
          .filter((i) => i.lang === "en")
          .map((i) => i.nome),
      );
    };
    const ingles = ["Example", "Parameters", "Returns", "Throws", "must", "should", "may", "unless", "expected number", "received “big”"];
    expect(new Set(marcados("ler-documentacao-em-ingles"))).toEqual(new Set(ingles));
    expect(new Set(marcados("um-livro-curto-em-outra-lingua"))).toEqual(new Set(["lantern", "foggy", "latch", "bridge", "owl", "spell"]));
    const base = passos[0]!.arquivos.find((a) => a.nome === "base.js")!.texto;
    // A mesma base em todas: uma cópia que fique para trás perderia a marca de idioma sem ninguém ver.
    for (const d of passos)
      expect(d.arquivos.find((a) => a.nome === "base.js")!.texto === base, `${d.slug}: base.js diferente das outras`).toBe(true);
    const ver = (codigo: string) => JSON.parse(vm.runInNewContext(`${base}\nJSON.stringify(${codigo})`, {}));
    expect(ver('Passos.item("must", "obriga", "atual", { lang: "en" })')).toEqual({
      nome: "must",
      detalhe: "obriga",
      estado: "atual",
      lang: "en",
    });
    expect(ver('Passos.conta("Obriga", "must", { lang: "en" })')).toEqual({ nome: "Obriga", valor: "must", lang: "en" });
    expect(Object.keys(ver('Passos.item("a")'))).toEqual(["nome", "detalhe", "estado"]);
    expect(Object.keys(ver('Passos.conta("a", 1)'))).toEqual(["nome", "valor"]);
    const marcar = (lang: string) =>
      vm.runInNewContext(`${funcao(paginaDe(passos[0]!.slug), "noIdioma")}\nJSON.stringify(noIdioma({}, ${lang}))`, {});
    expect(marcar('"en"')).toBe('{"lang":"en"}');
    expect(marcar("undefined")).toBe("{}");
  });

  it("Levar do meio para a base: o código mostrado roda, e a linha acesa é a que faz o passo", () => {
    const cena = motorDe("pilhas-e-filas-em-uso").rodar("base");
    expect(cena.fotos.map((f) => f.linha)).toEqual([0, 1, 3, 4, 4, 5, 8, 8, 8]);
    const rodar = (itens: number[], x: number) => {
      const pilha = (v: number[]) => ({
        v,
        empty: () => v.length === 0,
        top: () => {
          if (!v.length) throw new Error("top de pilha vazia");
          return v.at(-1)!;
        },
        pop: () => {
          if (!v.length) throw new Error("pop de pilha vazia");
          return v.pop()!;
        },
        push: (n: number) => v.push(n),
      });
      type Pilha = ReturnType<typeof pilha>;
      const p = pilha([...itens]);
      vm.runInNewContext(cena.codigo.join("\n"), { p, x, auxiliar: pilha([]), passar: (a: Pilha, b: Pilha) => b.push(a.pop()) });
      return p.v;
    };
    expect(rodar([6, 2, 7, 3], 7)).toEqual([7, 6, 2, 3]);
    // Quem não está na pilha não muda nada: sem o !p.empty(), aqui o topo de uma pilha vazia seria lido.
    expect(rodar([6, 2, 3], 7)).toEqual([6, 2, 3]);
    expect(rodar([], 7)).toEqual([]);
  });

  it("título de grupo que muda sozinho também conta como mudança na tela", () => {
    for (const [slug, seletor] of [
      ["pilhas-e-filas-em-uso", ".grupo"],
      ["tads-que-cuidam-de-memoria", ".grupo"],
      ["hashing-que-cresce", ".fileira"],
    ] as const)
      expect(paginaDe(slug), slug).toMatch(new RegExp(`const partes = .*, \\${seletor}"\\)`));
  });

  it("cena sem conta nenhuma não deixa o título do quadro sozinho na tela", () => {
    let vazias = 0;
    for (const d of lab.demonstracoes) {
      if (!porArquivo.get(`${d.slug}/index.html`)!.includes('id="t-fora"')) continue;
      const motor = motorDe(d.slug);
      const semConta = motor.cenas.filter((nome) => motor.rodar(nome).fotos.every((f) => f.saida?.length === 0));
      if (!semConta.length) continue;
      vazias += semConta.length;
      const pagina = d.arquivos.find((a) => a.nome === "pagina.js")!.texto;
      expect(pagina, `${d.slug}: ${semConta.join(", ")}`).toMatch(
        /\$\("(?:fora"\)(?:\.parentElement)?|resultado"\))\.hidden = |preencher\("fora", /,
      );
    }
    expect(vazias).toBeGreaterThan(20);
  });

  it("a lista começa com um atalho para cada grupo, na ordem", () => {
    const html = saidas.find((s) => s.arquivo === "index.html")!.texto;
    const atalhos = [...html.match(/<nav class="temas" aria-label="Grupos">[\s\S]*?<\/nav>/)![0].matchAll(/href="#([^"]+)"/g)].map(
      (m) => m[1],
    );
    expect(atalhos).toEqual([...html.matchAll(/<h2 id="([^"]+)"/g)].map((m) => m[1]));
    expect(atalhos).toHaveLength(lab.temas.length);
  });

  it("não sobra código de disciplina nem link para rascunho, e só fala em capítulo a demonstração que tem um", () => {
    const comTexto = new Set(lab.demonstracoes.filter((d) => d.texto).map((d) => d.slug));
    for (const s of saidas) {
      expect(s.texto, s.arquivo).not.toMatch(/HC-?\d|DCC\d|rascunho/i);
      if (!comTexto.has(s.arquivo.split("/")[0]!)) expect(s.texto, s.arquivo).not.toMatch(/cap[ií]tulo/i);
    }
  });

  it("todo link e script interno chega a um arquivo que existe, sem endereço relativo", () => {
    const doSite = new Set(["/", "/aprender", "/programs", "/trilhas", "/conheca", "/terms", "/privacy"]);
    for (const m of menu) doSite.add(m.path);
    for (const e of enderecosDasDisciplinas(carregarDisciplinas(CONTENT)!)) doSite.add(e);
    for (const { arquivo, texto } of paginas)
      for (const [, alvo] of texto.matchAll(/ (?:href|src)="([^"#]+)(?:#[^"]*)?"/g)) {
        if (/^https:/.test(alvo!)) continue;
        if (alvo!.startsWith(BASE)) {
          const rel = alvo!.slice(BASE.length + 1);
          expect(porArquivo.has(rel) || porArquivo.has(rel ? `${rel}/index.html` : "index.html"), `${arquivo}: ${alvo}`).toBe(true);
        } else expect(doSite.has(alvo!) || alvo!.startsWith("/trilha/") || /^\/[\w-]+\.png$/.test(alvo!), `${arquivo}: ${alvo}`).toBe(true);
      }
  });

  it("um h1 por página, ids únicos, e os endereços do sitemap são os das páginas", () => {
    for (const { arquivo, texto } of paginas) {
      expect(texto.match(/<h1[ >]/g), arquivo).toHaveLength(1);
      const ids = [...texto.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
      expect(new Set(ids).size, arquivo).toBe(ids.length);
    }
    expect(paginas.map((p) => `${BASE}/${p.arquivo}`.replace(/\/index\.html$/, ""))).toEqual(enderecosDoLaboratorio(lab));
    expect(resumoDoLaboratorio(lab).total).toBe(lab.demonstracoes.length);
  });

  it("só entra script da pasta, na forma exata, depois do <main>, e nada roda antes dessa conferência", () => {
    const pagina = (depois: string, main = "", head = "") =>
      `<head>${head}</head><body>\n<main>\n<h1>x</h1>${main}</main>\n${depois}</body>`;
    const certo = '<script src="a.js"></script>';
    expect(scriptsDe(pagina(certo), "x", ["a.js"])).toEqual(["a.js"]);
    const recusados: [string, string][] = [
      [pagina('<script src="../a.js"></script>'), "forma aceita"],
      [pagina("<script>1</script>" + certo), "forma aceita"],
      [pagina("<SCRIPT>1</SCRIPT>" + certo), "forma aceita"],
      [pagina("<script src='a.js'></script>"), "forma aceita"],
      [pagina('<script defer src="a.js"></script>'), "forma aceita"],
      [pagina('<script type="module" src="a.js"></script>'), "forma aceita"],
      [pagina('<script src="a.js">1</script>'), "forma aceita"],
      [pagina('<script src="https://fora.com/a.js"></script>'), "forma aceita"],
      [pagina('<script src="b.js"></script>'), "fora da pasta"],
      [pagina("", certo), "antes do fim"],
      [pagina("", "", certo), "antes do fim"],
      [pagina(certo, '<img src="x" onerror="1">'), "evento"],
      [pagina(certo, "<b OnClick = '1'>x</b>"), "evento"],
      [pagina(certo, '<a href="javascript:1">x</a>'), "javascript:"],
      [pagina(certo, '<a href="java&#115;cript:1">x</a>'), "letra escrita como código"],
      [pagina(certo, '<a href="javascript&colon;1">x</a>'), "letra escrita como código"],
      [pagina(certo, '<a href="java&Tab;script:1">x</a>'), "letra escrita como código"],
      [pagina(certo, '<a href="java\tscript:1">x</a>'), "javascript:"],
      [pagina(certo, '<a href="java\nscript:1">x</a>'), "javascript:"],
      [pagina(certo, '<iframe src="/x"></iframe>'), "não entra"],
      [pagina(certo, "", '<meta http-equiv="refresh" content="0">'), "não entra"],
      [pagina(certo + certo), "uma vez"],
      [pagina(""), "uma vez"],
    ];
    for (const [html, motivo] of recusados) expect(() => scriptsDe(html, "x", ["a.js"]), html).toThrow(motivo);
  });

  it("as páginas prontas não têm script escrito dentro delas", () => {
    for (const { arquivo, texto } of paginas)
      expect(texto.match(/<script(?! src="\/(trilha|laboratorio)\/[\w/-]+\.js"( defer)?><\/script>)/), arquivo).toBeNull();
  });
});

describe("Listas", () => {
  const { rodar, cenas } = motorDe("listas");
  it("cada cena termina com a lista e o custo certos", () => {
    const fim = (nome: string) =>
      rodar(nome)
        .fotos.at(-1)!
        .saida.map((s) => `${s.nome}: ${s.valor}`)
        .join("; ");
    expect(Object.fromEntries([...cenas].map((n) => [n, fim(n)]))).toEqual({
      contiguaInserir: "lista: 12, 25, 30, 47, 51; valores movidos: 3",
      contiguaRemover: "lista: 12, 30, 47; valores movidos: 2",
      inicio: "lista: 5 → 12 → 30 → 47 → nada; setas mudadas: 2",
      meio: "lista: 12 → 30 → 40 → 47 → 51 → nada; nós percorridos: 1; setas mudadas: 2",
      ordemTrocada: "lista: 12 → 30 → 40 → volta ao 40; setas mudadas: 2",
      remover: "lista: 12 → 30 → 51 → nada; nós percorridos: 1; setas mudadas: 1",
      inverter: "lista: 47 → 30 → 12 → nada; setas mudadas: 3",
      dupla: "lista: 12 → 47 → nada; setas mudadas: 2",
      circular: "lista: 1 → 2 → 3 → volta ao 1; jogadas: 4",
    });
  });

  it("só a ordem trocada perde nós e acusa a falha, no último passo", () => {
    for (const nome of cenas) {
      const { fotos } = rodar(nome);
      const perdidos = fotos.map((f) =>
        f.nos
          .filter((n) => n.perdido)
          .map((n) => n.valor)
          .join(" "),
      );
      expect(perdidos, nome).toEqual(nome === "ordemTrocada" ? ["", "47 51", "47 51"] : fotos.map(() => ""));
      fotos.forEach((f, i) => expect(f.falha !== null, `${nome} ${i}`).toBe(nome === "ordemTrocada" && i === fotos.length - 1));
    }
  });
});

describe("Pilhas e filas", () => {
  const { rodar, cenas } = motorDe("pilhas-e-filas");
  it("cada cena termina com os valores certos", () => {
    const fim = (nome: string) => {
      const f = rodar(nome).fotos.at(-1)!;
      return [f.partes[0]!.blocos.map((b) => b.valor).join(" "), f.saida.map((s) => `${s.nome}: ${s.valor}`).join("; ")];
    };
    expect(Object.fromEntries([...cenas].map((n) => [n, fim(n)]))).toEqual({
      pilha: ["2 7", "saiu: 9, 4"],
      fila: ["9 4", "saiu: 7, 2"],
      vetorAnda: ["7 2 9 4", "na fila: 2; casas livres: 2; fim: casa 4, fora do vetor"],
      circular: ["5 8 9 4", "quantos: 4"],
      semContador: ["7 2 9 4", "comeco == fim: sim"],
      balanceada: ["", "lido: {[()]}; combina: sim"],
      trocada: [")", "lido: ([); combina: não"],
      binario: ["", "n: 0; na tela: 1101"],
      inverter: ["3 2 1", ""],
      desistencia: ["A C D", ""],
    });
  });

  it("a falha só aparece no último passo das cenas de erro", () => {
    for (const nome of cenas) {
      const { titulo, fotos } = rodar(nome);
      fotos.forEach((f, i) => expect(f.falha !== null, `${nome} ${i}`).toBe(titulo.startsWith("Erro") && i === fotos.length - 1));
    }
  });
});

describe("Algoritmos", () => {
  interface FotoDeC {
    tela: string;
    mesa: { valores: string[] }[];
    memoria?: { nome: string; casas?: { valor: string }[]; linhas?: { casas: { valor: string }[] }[] }[];
  }
  /* A tela, a última linha do teste de mesa e a memória, conferidas à mão com o código de cada cena. */
  const fim = (f: FotoDeC) =>
    [
      f.tela.trim().replaceAll("\n", " / "),
      (f.mesa.at(-1)?.valores ?? []).join(","),
      (f.memoria ?? []).map((o) => `${o.nome}: ${(o.casas ?? o.linhas!.flatMap((x) => x.casas)).map((c) => c.valor).join(" ")}`).join("; "),
    ].join(" | ");
  const fins = (tema: string) =>
    lab.temas
      .find((t) => t.nome === tema)!
      .demonstracoes.map((d) => {
        const m = motorDe(d.slug);
        return [d.slug, Object.fromEntries([...m.cenas].map((n) => [n, fim(m.rodar(n).fotos.at(-1) as unknown as FotoDeC)]))];
      });

  it("na prática, cada cena termina com a tela, as variáveis e a memória que o programa em C teria", () => {
    expect(Object.fromEntries(fins("Algoritmos na prática"))).toEqual({
      "maior-e-menor": {
        maior: " | 9,4 | v: 6 9 2 7",
        duas: " | 9,2,4 | v: 6 9 2 7",
        sorte: " | 9,2,4 | v: 2 6 7 9",
        azar: " | 9,2,4 | v: 9 7 6 2",
        pares: " | 2,9,2,7 | v: 9 6 2 7",
        laco: " | 2,9,5,–,– | v: 6 9 2 3 7",
        segundo: " | 9,7,4 | v: 6 3 9 7",
        zero: "0 | 0,– | v: −4 −2 −7",
        inventado: "100 | 8,100,– | v: 3 5 8",
        sobra: "6 9 | 2,2,– | v: 6 9 2 fora",
      },
      "tentar-e-voltar-atras": {
        saltos: " | 4,–,– | m: 0 0 0 0 0 1 0 1 0; dl: 1 2 −1 2; dc: 2 1 2 −1",
        rainha: " | 2,1,3,– | q: 1 3 0",
        soma: "1 | –,– | v: 4 3",
        nada: "0 | –,– | v: 4 3",
        pedras: "1 | – | p: 1 0 0 1",
        conta: "2 | –,–,–,– | v: 2 2",
        guia: "2 | 2,– | s: 3 5 2 4",
        marca: "1 | – | p: 1 0 1 1",
        ignora: "0 | – | ",
        ordem: " | 3 | p: 1 1 1 fora",
      },
      "so-os-k-primeiros-e-o-sorteio-justo": {
        janela: " | 4,– | v: 5 8 2 9; f: 9 8",
        entra: " | 8,1 | f: 9 8 7 4",
        ficha: " | 1 | f: A 9 C 7 B 5; x: C 7",
        separa: " | 2,–,5 | v: 3 2 5 6 8",
        embaralha: " | 0,–,– | v: 4 2 1 3; s: 0 1 0 2",
        guarda: "13 | 13,– | v: 11 12 13 14; s: 0 1 0 2",
        resto: " | 5 | c: 2 2 1",
        perde: " | – | f: 9 8 7 7",
        empate: " | 1 | f: A 9 C 5 B 5; x: C 5",
        fica: "2 1 | –,–,– | v: 2 1",
      },
      "contagem-e-radix": {
        conta: " | 4 | v: 2 0 2 1; c: 1 1 2",
        escreve: " | 4,3,– | c: 1 1 2; v: 0 1 2 2",
        comeco: " | 4 | c: 1 3 0 2; p: 0 1 4 4",
        turma: " | 3,– | f: A 1 B 0 C 1; s: B 0 A 1 C 1; p: 1 3",
        digitos: "2 / 7 / 4 | 0 | ",
        unidades: " | 3,– | v: 21 12 11; s: 21 11 12; p: 0 2 3",
        dezenas: " | 3,– | v: 21 11 12; s: 11 12 21; p: 0 2 3",
        espia: "1: 6 / 2: 8 | 8,3 | v: 4 6 2",
        fora: " | 1 | v: 1 3 0; c: 0 1 0 fora",
        parada: " | 3,– | f: A 1 B 0 C 1; s: B 0 C 1 \\0 0; p: 0 1",
        trocada: " | 3,– | v: 12 11 21; s: 11 21 12; p: 0 2 3",
      },
      "hash-perfeito": {
        colide: " | 0,3,– | k: 12 7 23; t: 0 0 7 23 0",
        outra: " | 1,3,– | k: 12 7 23; t: 12 7 23 0 0",
        busca: "23 esta / 10 nao / 8 nao | 3,– | t: 12 7 23 0 0; x: 23 10 8",
        chance: " | 0.504,4 | ",
        grupos: " | 4 | k: 12 7 23 9; c: 1 1 0 2",
        lugares: " | 6,4 | c: 1 1 0 2; l: 1 1 0 4; onde: 0 1 2 2",
        niveis: "achou | 23,3,3 | l: 1 1 0 4; onde: 0 1 2 2; a: 1 1 1 3; t: 12 9 0 7 0 23",
        confia: "10 esta | 10,0 | t: 12 7 23 0 0",
        vazio: "1 | 1,–,– | k: 0 5; t: 5 0 0 0 0",
        repetida: "0 | 0,– | k: 7 7",
      },
      "grafos-em-uso": {
        espera: " | 3 | a: 1 1 2; b: 2 3 3; falta: 0 0 1 2",
        ordem: " | 3,3,–,– | a: 1 1 2; b: 2 3 3; falta: 0 0 0 0; f: 1 2 3",
        vai: " | 0,– | de: 2 1 4; para: 3 2 1; visto: 0 1 1 1 0",
        raiz: "1 | 1 | pai: 0 1 1 2 4",
        junta: " | 1,3 | pai: 0 1 1 1 3",
        cabos: " | 3,3,–,– | a: 2 1 1; b: 3 3 2; custo: 1 2 4; g: 0 1 1 1",
        vizinhos: " | 4,–,– | p: 0 1 1 9; dl: −1 0 1 0; dc: 0 1 0 −1",
        parte: "1 3 | 1,1 | pai: 0 1 1 3 1",
        ciclo: "prontas: 1 | 1,– | falta: 0 0 1 1; f: 1 0 0",
        fora: " | −1,0 | p: 0 −1 −1 9",
      },
      "quicksort-externo": {
        entra: " | 4,1 | area: 2 4 5 8",
        destino: " | 3,– | lido: 9 1 5; vai: D E A",
        sai: " | –,2 | disco: 4 9 3 8; area: 6 9 9",
        ponta: " | 1,3 | livreE: 1 0 2; livreD: 1 1 0; le: E E D",
        separa: " | 2,2,1,2 | v: 2 4 1 4; area: 3 4",
        volta: " | 2,2 | v: 1 2 4 6 7; area: 4 6",
        voltas: "4 | 0,4 | ",
        cima: " | 8,1,2 | v: 8 5 2 8",
        zero: " | 0,3 | lido: 5 3 8; vai: D D D",
        esquece: "em ordem: 1 2 3 9 7 | 5 | v: 1 2 3 9 7; area: 4 6",
      },
    });
  });

  it("cada cena termina com a tela, as variáveis e a memória que o programa em C teria", () => {
    expect(Object.fromEntries(fins("Algoritmos"))).toEqual({
      "dados-entrada-e-saida": {
        ola: "Ola, turma! |  | ",
        trocar: " | 8,3,3 | ",
        trocaErrada: " | 8,8 | ",
        mediaErrada: "7.0 | 7,8,7.0 | ",
        mediaCerta: "7.5 | 7,8,7.5 | ",
        caixas: " | 3,2,1 | ",
        conta: "33.33 | 100.0,3,33.333… | ",
        lixo: "21845 | ?,5 | ",
        ler: "24 | 4,6 | ",
        sobra: " | 12,Enter | ",
      },
      funcoes: {
        chamar: "10 | 5,10,– | ",
        duasVezes: " | 6,14,– | ",
        semGuardar: "5 | 5,– | ",
        copia: "5 | 5,– | ",
        mesmoNome: " | 7,8,– | ",
        soMostra: "10 / 12 | –,– | ",
        ordem: "-20 | −20,–,– | ",
        dentro: " | 120,–,–,–,– | ",
      },
      "decidir-e-repetir": {
        seSenao: "138 | 120,138 | ",
        faixas: "Media | 35 | ",
        umIgual: "Entrou | 3 | ",
        semBreak: "Pare / Siga | 1 | ",
        enquanto: " | 45,3 | ",
        semFim: "3 / 3 | 3 | ",
        perguntar: " | 4 | ",
        ateZero: " | 8,0 | ",
        para: "6 | 6,– | ",
        umaAMais: "**** | 3,4 | ",
        escada: "* / ** | 3,– | ",
      },
      vetores: {
        criar: "5 / 15 |  | v: 5 8 9 6",
        somar: " | 15,3 | v: 5 8 2",
        maior: "9 | 3,– | v: 5 8 2 9",
        fora: "5 / 8 / 2 | 3 | v: 5 8 2 fora",
        procurar: " | 2,2 | v: 7 3 9 4",
        contar: " | 3,– | face: 1 3 1; vezes: 0 2 0 1",
        funcao: "10 | –,– | v: 10 16",
        inverter: " | 2,– | v: 4 3 2 1",
        empurrar: " | 3 | v: 5 5 5 5",
      },
      strings: {
        criar: "s / gol |  | s: g o l \\0 \\0 \\0",
        tamanho: "3 | 3 | s: s o l \\0 \\0 \\0",
        semLugar: " |  | s: s o l fora",
        igual: "Diferentes |  | a: s i m \\0; b: s i m \\0",
        comparar: "Iguais | 0 | a: s i m \\0; b: s i m \\0",
        juntar: "solar |  | s: s o l a r \\0 \\0",
        palavra: "Oi, Eva |  | nome: E v a \\0 \\0 \\0",
        linha: "Oi, Eva! | 4 | s: E v a \\0 \\0 \\0 \\0",
        numero: "100 / D | D,3 | ",
      },
      matrizes: {
        criar: "4 / 7 |  | m: 5 7 2 1 9 4",
        mostrar: "1 2  / 3 4 | 2,– | m: 1 2 3 4",
        linha: "14 | 14,– | m: 5 8 2 1 9 4",
        coluna: "9 | 9,– | m: 5 8 1 9 3 4",
        diagonal: "5 9 7 | 3 | m: 5 8 2 1 9 4 3 6 7",
        virar: " | 2,– | m: 1 2 3 4; t: 1 3 2 4",
        funcao: " | –,– | m: 5 8 0 0",
        trocado: "8 |  | m: 5 8 1 9",
        semRecomecar: "3 | 3,2,– | m: 1 2 3 4",
      },
      estruturas: {
        criar: "8 / 45 |  | a: 8 45",
        ordem: "12/25 |  | d: 12 25",
        copiar: "8 |  | a: 8 30; b: 9 30",
        comparar: "Outra hora |  | a: 8 30; b: 8 45",
        texto: "Rui |  | c: Rui 201",
        dentro: "9 |  | v: 702 9 30",
        vetor: "8 | 8,– | v: 7 3 9 5",
        perdeu: "8 |  | a: 8 30",
        devolver: " |  | a: 9 30",
      },
    });
  });

  it("toda cena chamada de erro acusa a falha, e nenhuma outra", () => {
    let cenas = 0;
    for (const d of lab.demonstracoes.filter((x) => x.motor === "Laboratorio")) {
      const m = motorDe(d.slug);
      for (const n of m.cenas) {
        const { titulo, fotos } = m.rodar(n);
        cenas++;
        expect(
          fotos.some((f) => f.falha),
          `${d.slug}: ${titulo}`,
        ).toBe(titulo.startsWith("Erro"));
      }
    }
    expect(cenas).toBe(136);
  });
});

describe("Estrutura de Dados I", () => {
  interface FotoDeEstrutura {
    falha?: string | null;
    saida?: { nome: string; valor: string }[];
    fora?: { codigo: string; resposta: string }[];
    barras?: { valor: string }[];
    triplas?: number[][];
    blocos?: { nome: string | null; valores: (number | null)[]; vivo: boolean; perdido: boolean }[];
    vetor?: { valor: string }[];
    arvore?: { vetor?: { valor: string }[] };
  }
  const fim = (slug: string, cena: string) => motorDe(slug).rodar(cena).fotos.at(-1) as unknown as FotoDeEstrutura;
  const saida = (slug: string, cena: string) =>
    fim(slug, cena)
      .saida!.map((s) => `${s.nome}: ${s.valor}`)
      .join("; ");

  it("a contagem de operações segue a ordem de cada algoritmo", () => {
    const contas = (cena: string) => fim("introducao-e-complexidade", cena).barras!.map((b) => Number(b.valor.replace(/\./g, "")));
    const n = [4, 8, 16, 32];
    expect(contas("constante")).toEqual([1, 1, 1, 1]);
    expect(contas("logaritmo")).toEqual(n.map((x) => Math.log2(x)));
    expect(contas("linear")).toEqual(n);
    expect(contas("nLogN")).toEqual(n.map((x) => x * Math.log2(x)));
    expect(contas("quadratico")).toEqual(n.map((x) => x * x));
    expect(contas("triangular")).toEqual(n.map((x) => (x * (x + 1)) / 2));
    expect(contas("exponencial")).toEqual([16, 32, 64, 128, 256]);
    expect(contas("buscas")).toEqual([2 ** 20, 21]);
  });

  it("a recursão devolve os valores certos", () => {
    const ultima = (cena: string) => fim("recursividade", cena).saida!.at(-1)!.valor;
    expect(["fatorial", "potencia", "mdc", "busca", "fibonacci"].map(ultima)).toEqual(["24", "1024", "6", "4", "5"]);
    expect(saida("recursividade", "antes")).toBe("cout: 1; cout: 2; cout: 3");
    expect(saida("recursividade", "depois")).toBe("cout: 3; cout: 2; cout: 1");
  });

  it("a memória dos ponteiros termina como no programa em C++", () => {
    const blocos = (cena: string) => fim("ponteiros", cena).blocos!;
    expect(blocos("funcao").map((b) => [b.nome, b.valores[0]])).toEqual([
      ["q", 6],
      ["r", 2],
    ]);
    expect(blocos("vetor").find((b) => b.valores.length === 3)).toMatchObject({ valores: [1.5, null, 4], vivo: false });
    expect(blocos("vazamento").filter((b) => b.perdido)).toHaveLength(1);
  });

  it("o TAD responde certo e recusa o que quebraria a regra dele", () => {
    const respostas = (cena: string) => fim("tipos-abstratos-de-dados", cena).fora!.map((f) => f.resposta);
    expect(respostas("fora")).toEqual(["78,54", "sim", "não"]);
    expect(respostas("protecao")).toEqual(["erro", "5", "31,42"]);
    expect(respostas("racional")).toEqual(["0", "sim", "erro"]);
  });

  it("a matriz esparsa fica em ordem e muda só o que a operação pede", () => {
    const { cenas, rodar } = motorDe("matriz-esparsa");
    const chave = ([l, c]: number[]) => l! * 8 + c!;
    const depois = Object.fromEntries(cenas.map((n) => [n, fim("matriz-esparsa", n).triplas!]));
    const inicio = (rodar("achar").fotos[0] as unknown as FotoDeEstrutura).triplas!;
    for (const t of Object.values(depois)) expect(t.map(chave)).toEqual(t.map(chave).sort((a, b) => a - b));
    expect(depois.achar).toEqual(inicio);
    expect(depois.zero).toEqual(inicio);
    expect(depois.trocar).toEqual(inicio.map((t) => (chave(t) === 11 ? [1, 3, 2] : t)));
    expect(depois.inserir!.filter((t) => chave(t) !== 29)).toEqual(inicio);
    expect(depois.inserir).toContainEqual([3, 5, 7]);
    expect(depois.remover).toEqual(inicio.filter((t) => chave(t) !== 16));
    expect(depois.valor).toEqual(inicio.filter((t) => t[2] !== 8));
  });

  it("árvores e grafos são percorridos na ordem certa", () => {
    expect(saida("arvores", "pre")).toBe("visitados: 50, 30, 20, 40, 70, 60, 80");
    expect(saida("arvores", "em")).toBe("visitados: 20, 30, 40, 50, 60, 70, 80");
    expect(saida("arvores", "pos")).toBe("visitados: 20, 40, 30, 60, 80, 70, 50");
    expect(saida("arvores", "largura")).toBe("fila: vazia; visitados: 50, 30, 70, 20, 40, 60, 80");
    expect(saida("arvores", "lista")).toBe("altura: 4");
    expect(saida("grafos", "largura")).toBe("fila: vazia; visitados: 0, 1, 2, 3, 4, 5");
    expect(saida("grafos", "profundidade")).toBe("chamadas abertas: nenhuma; visitados: 0, 1, 3, 2, 4, 5");
    expect(saida("grafos", "caminho")).toBe("caminho: 0, 1, 3, 5");
  });

  it("a heap mantém o maior na raiz, e os métodos terminam em ordem", () => {
    const casas = (cena: string) => fim("heaps", cena).arvore!.vetor!.map((c) => Number(c.valor));
    for (const cena of ["inserir", "remover", "construir"]) {
      const v = casas(cena);
      v.slice(1).forEach((x, i) => expect(v[Math.floor(i / 2)], `${cena}, casa ${i + 1}`).toBeGreaterThanOrEqual(x));
    }
    const emOrdem = (v: number[]) => expect(v).toEqual([...v].sort((a, b) => a - b));
    emOrdem(casas("ordenar"));
    for (const cena of ["bolha", "bolhaCedo", "selecao", "insercao", "shell"])
      emOrdem(fim("introducao-a-ordenacao", cena).vetor!.map((c) => Number(c.valor)));
    expect(saida("introducao-a-ordenacao", "bolha")).toBe("comparações: 10; trocas: 7");
    expect(saida("introducao-a-ordenacao", "selecao")).toBe("comparações: 10; trocas: 3");
  });

  it("a cena chamada de erro acusa a falha, e nas outras só o TAD recusa um pedido", () => {
    let cenas = 0;
    for (const d of lab.demonstracoes.filter((x) => x.texto?.caminho.startsWith("/disciplinas/estrutura-de-dados-1/"))) {
      const m = motorDe(d.slug);
      for (const n of m.cenas) {
        const { titulo, fotos } = m.rodar(n);
        cenas++;
        const recusa = d.motor === "Tad" && ["protecao", "racional"].includes(n);
        const perde = n === "vazamento"; // o bloco perdido aparece no desenho, e não como falha
        expect(
          fotos.some((f) => f.falha),
          `${d.slug}: ${titulo}`,
        ).toBe((titulo.startsWith("Erro") && !perde) || recusa);
      }
    }
    expect(cenas).toBe(88);
  });
});

/* Fim de laboratorio.test.ts */

describe("Laboratório de Programação II", () => {
  interface FotoDaOficina {
    casas?: { valor: string }[];
    faixas?: { nome: string; casas: { valor: string }[]; depois?: string | number | null }[];
    arvore?: { descricao: string };
    saida: { nome: string; valor: string }[];
  }
  const doCurso = lab.demonstracoes.filter((d) => d.texto?.caminho.startsWith("/disciplinas/laboratorio-de-programacao-2/"));
  const fim = (slug: string, cena: string) => motorDe(slug).rodar(cena).fotos.at(-1) as unknown as FotoDaOficina;
  const saida = (slug: string, cena: string) =>
    fim(slug, cena)
      .saida.map((s) => `${s.nome}: ${s.valor}`)
      .join("; ");
  const faixas = (slug: string, cena: string) =>
    Object.fromEntries(fim(slug, cena).faixas!.map((f) => [f.nome, f.casas.map((c) => c.valor).join(" ")]));

  it("laços, textos e recursão terminam como o programa em C++", () => {
    const um = "do-pseudocodigo-ao-cpp";
    expect(saida(um, "repita")).toBe("quantos: 3");
    expect(saida(um, "chuva")).toBe("dias: 3; soma: 18; média: 6");
    expect(saida(um, "contaOFim")).toBe("dias: 4; soma: 17; média: 4,25");
    expect(saida(um, "partir")).toBe('pedaço: "ar"; prontos: "sol" "" "ar"');
    const dois = "recursao-ponteiros-e-memoria";
    expect(saida(dois, "recursao")).toBe("n: 3; o que voltou: 15");
    expect(faixas(dois, "copias")).toEqual({ "Quem chamou": "3 8" });
    expect(faixas(dois, "enderecos")).toEqual({ "Quem chamou": "8 3" });
    expect(saida(dois, "ponteiros")).toBe("*p: 8; *q: 3");
    expect(faixas(dois, "crescer")).toEqual({ "Bloco de v": "6 1 4 7" });
  });

  it("cada objeto fica com o próprio bloco, e as contas da matriz fecham", () => {
    const tres = "tads-que-cuidam-de-memoria";
    expect(faixas(tres, "copia")).toMatchObject({ "Objeto a": "3 → bloco 1", "Objeto b": "3 → bloco 2", "Bloco 2": "7 9 4" });
    expect(faixas(tres, "atribuir")).toMatchObject({ "Objeto b": "3 → bloco 3", "Bloco 2, devolvido": "? ?" });
    expect(faixas(tres, "mover")).toMatchObject({ "Objeto a": "0 nada", "Objeto b": "3 → bloco 1" });
    expect(saida(tres, "extremos")).toBe("soma: 28; menor: 4; maior: 9; média: 7,5");
    expect(faixas(tres, "vezesVetor")).toMatchObject({ "Resposta y": "14 25" });
    expect(faixas(tres, "transposta")).toMatchObject({ "Transposta 3 × 2": "5 9 8 3 1 7" });
  });

  it("listas, pilhas e filas terminam na ordem certa", () => {
    const quatro = "listas-partir-e-ordenar";
    expect(faixas(quatro, "partir")).toEqual({ Lista: "4 8", "Lista nova": "9 3 7" });
    expect(faixas(quatro, "intercalar")).toMatchObject({ Pronta: "2 3 5 7 9" });
    expect(faixas(quatro, "ordenar")).toEqual({ Lista: "2 4 6 9" });
    expect(faixas(quatro, "repetidos")).toEqual({ "Lista em ordem": "2 5 8" });
    const cinco = "pilhas-e-filas-em-uso";
    expect(faixas(cinco, "calcular")).toMatchObject({ Pilha: "12" });
    expect(faixas(cinco, "traduzir")).toMatchObject({ Saída: "8 2 - 3 4 * -" });
    expect(fim(cinco, "frente").faixas![0]).toMatchObject({ depois: 9 });
    expect(faixas(cinco, "frente")).toEqual({ Fila: "9 4 8 1" });
    expect(faixas(cinco, "entrar")).toEqual({ Fila: "4 8 1 9" });
    expect(faixas(cinco, "graus")).toEqual({ "Grau 3: vazia": "", "Grau 2": "C", "Grau 1: vazia": "" });
    expect(faixas(cinco, "base")).toMatchObject({ Pilha: "7 6 2 3" });
  });

  it("as árvores mudam sem perder ninguém, menos na cena de erro", () => {
    const seis = "arvores-mudar-medir-achar";
    const arvore = (cena: string) => fim(seis, cena).arvore!.descricao;
    expect(arvore("espelhar")).toContain("30 tem 40 à esquerda e 20 à direita");
    expect(saida(seis, "medias")).toBe("fila: vazio; médias: 7, 3, 5");
    expect(saida(seis, "caminho")).toBe("x: 1; caminho: 7, 4, 1");
    expect(saida(seis, "comum")).toContain("comum: 2");
    expect(arvore("menor")).toContain("30 tem 25 à esquerda e 40 à direita");
    expect(arvore("perdeFilho")).toContain("O 25 está solto");
    expect(arvore("preencher")).toContain("Raiz 4. 4 tem 2 à esquerda e 6 à direita");
  });

  it("a falha aparece só no último passo das cenas de erro", () => {
    let cenas = 0;
    for (const d of doCurso) {
      const m = motorDe(d.slug);
      for (const n of m.cenas) {
        const { titulo, fotos } = m.rodar(n);
        cenas++;
        const esperado = fotos.map((_, i) => titulo.startsWith("Erro") && i === fotos.length - 1);
        expect(
          fotos.map((f) => Boolean(f.falha)),
          `${d.slug}: ${titulo}`,
        ).toEqual(esperado);
      }
    }
    expect(doCurso).toHaveLength(6);
    expect(cenas).toBe(53);
  });
});

describe("Estrutura de Dados II", () => {
  interface Casa {
    valor?: string;
    letra?: string;
    rotulo?: string;
  }
  interface FotoDoDesenho {
    faixas?: { nome: string; casas: Casa[] }[];
    desenhos?: { nome: string; descricao?: string; casas?: Casa[]; colunas?: Casa[] }[];
    saida: { nome: string; valor: string }[];
  }
  const doCurso = lab.demonstracoes.filter((d) => d.texto?.caminho.startsWith("/disciplinas/estrutura-de-dados-2/"));
  const fim = (slug: string, cena: string) => motorDe(slug).rodar(cena).fotos.at(-1) as unknown as FotoDoDesenho;
  const saida = (slug: string, cena: string) =>
    fim(slug, cena)
      .saida.map((s) => `${s.nome}: ${s.valor}`)
      .join("; ");
  /* As caixas de cada faixa ou tabela, com o rótulo quando pedido. */
  const caixas = (slug: string, cena: string, rotulo = false) => {
    const f = fim(slug, cena);
    return Object.fromEntries(
      (f.faixas ?? f.desenhos!)
        .map((d) => ({ nome: d.nome, casas: d.casas ?? (d as { colunas?: Casa[] }).colunas }))
        .filter((d) => d.casas)
        .map((d) => [d.nome, d.casas!.map((c) => (rotulo ? `${c.rotulo}${c.valor}` : (c.valor ?? c.letra) || "_")).join(" ")]),
    );
  };
  const desenho = (slug: string, cena: string, nome: string) => fim(slug, cena).desenhos!.find((d) => d.nome === nome)?.descricao;

  it("as ordenações e as tabelas hash terminam como no texto", () => {
    const um = "quicksort-e-timsort";
    expect(caixas(um, "partir")).toEqual({ Esquerda: "3 2 4 5", Direita: "9 8 7" });
    expect(caixas(um, "sequencias")).toEqual({ "Trecho 1": "3 5 8 9", "Trecho 2": "2 6", "Trecho 3": "4 7" });
    expect(caixas(um, "intercalar")).toEqual({ Vetor: "2 3 6 6 8 9" });
    const dois = "hashing-funcoes-e-colisoes";
    // As mesmas chaves, na mesma ordem, contadas aqui por outro caminho: casa = chave % 7, e a próxima livre.
    const casas = Array<string>(7).fill("_");
    for (const chave of [15, 24, 10, 8, 22]) {
      let p = chave % 7;
      while (casas[p] !== "_") p = (p + 1) % 7;
      casas[p] = String(chave);
    }
    expect(caixas(dois, "linear")).toEqual({ Tabela: casas.join(" ") });
    expect(caixas("hashing-que-cresce", "juntar", true)).toMatchObject({ Diretório: "0A 1B" });
    expect(saida("hashing-que-cresce", "linear")).toContain("carga: 63%");
  });

  it("os heaps e as árvores terminam na forma certa", () => {
    expect(desenho("heaps-que-se-juntam", "remover", "Resultado")).toContain("3, dist 2, tem 4 à esquerda e 6 à direita");
    expect(desenho("heaps-que-se-juntam", "somar", "B2")).toContain("2 tem os filhos 3 e 8");
    expect(desenho("arvores-que-se-equilibram", "doisGiros", "AVL")).toContain("20, altura 1, tem 10 à esquerda e 30 à direita");
    expect(desenho("arvores-que-se-equilibram", "tioPreto", "Rubro-negra")).toContain("35, preto, tem 30 à esquerda e 40 à direita");
    expect(desenho("arvore-b-e-intercalacao-de-arquivos", "raiz", "Árvore B")).toContain("Raiz: 40. Nível 2: 20; 60.");
    expect(caixas("arvore-b-e-intercalacao-de-arquivos", "acabou")).toEqual({ Saída: "2 3 5 6 7 8 9" });
    expect(saida("quadtree-de-pontos-e-arvore-r", "janela")).toBe("nós visitados: 4; achados: E e D");
    expect(saida("quadtree-de-pontos-e-arvore-r", "sobrepor")).toBe("nós visitados: 3; achados: E e F");
    expect(saida("tries", "prefixo")).toBe("sugestões: mapa, mar");
  });

  it("as buscas acham no lugar certo, e a compressão volta ao texto", () => {
    const nove = "achar-um-texto";
    expect(desenho(nove, "kmp", "Texto e padrão") ?? JSON.stringify(fim(nove, "kmp"))).toContain(
      `a partir da posição ${"ANANANAS".indexOf("ANANAS")}`,
    );
    expect(JSON.stringify(fim(nove, "horspool"))).toContain(`a partir da posição ${"VI UMA MALA".indexOf("MALA")}`);
    expect(saida(nove, "horspool")).toBe("comparações: 6");
    const dez = "comprimir-e-indexar";
    const codigos: Record<string, string> = { A: "0", R: "11", Q: "100", U: "101" };
    expect(saida(dez, "codificar")).toBe(`bits: ${[..."ARARAQUARA"].map((x) => codigos[x]).join("").length}`);
    expect(saida(dez, "decodificar")).toBe("saída: RAU");
    expect(saida(dez, "nosDois")).toContain("achados: 3");
  });

  it("a falha aparece só no último passo das cenas de erro", () => {
    let cenas = 0;
    for (const d of doCurso) {
      const m = motorDe(d.slug);
      for (const n of m.cenas) {
        const { titulo, fotos } = m.rodar(n);
        cenas++;
        expect(
          fotos.map((f) => Boolean(f.falha)),
          `${d.slug}: ${titulo}`,
        ).toEqual(fotos.map((_, i) => titulo.startsWith("Erro") && i === fotos.length - 1));
      }
    }
    expect(doCurso).toHaveLength(10);
    expect(cenas).toBe(107);
  });
});

describe("Orientação a Objetos", () => {
  interface Valor {
    nome: string;
    valor: string;
  }
  interface FotoDaMemoria {
    variaveis: Valor[];
    objetos: { id: number; classe: string; campos: Valor[] }[];
    tela: string[];
  }
  const doCurso = lab.demonstracoes.filter((d) => d.texto?.caminho.startsWith("/disciplinas/orientacao-a-objetos/"));
  const fim = (slug: string, cena: string) => motorDe(slug).rodar(cena).fotos.at(-1) as unknown as FotoDaMemoria;
  const tela = (slug: string, cena: string) => fim(slug, cena).tela;
  const variavel = (slug: string, cena: string, nome: string) => fim(slug, cena).variaveis.find((v) => v.nome === nome)?.valor;
  /* Os campos de cada objeto de uma classe, na ordem em que foram criados. */
  const objetos = (slug: string, cena: string, classe: string) =>
    fim(slug, cena)
      .objetos.filter((o) => o.classe === classe)
      .map((o) => Object.fromEntries(o.campos.map((c) => [c.nome, c.valor])));

  it("referências, listas e herança terminam como no texto", () => {
    const um = "classes-e-objetos";
    expect(variavel(um, "copiar", "a")).toBe(variavel(um, "copiar", "b"));
    expect(tela(um, "igualdade")).toEqual(["x == y: false", "x.equals(y): true"]);
    expect(objetos(um, "semThis", "Conta")).toEqual([{ titular: '"Ana"', saldo: "0" }]);
    const dois = "objetos-que-trabalham-juntos";
    const segundos = objetos(dois, "somar", "Faixa").map((f) => Number(f.segundos));
    expect(variavel(dois, "somar", "total")).toBe(String(segundos.reduce((a, b) => a + b, 0)));
    expect(tela("heranca-e-polimorfismo", "ligacao")).toEqual(["15", "30"]);
    expect(variavel("heranca-e-polimorfismo", "lista", "total")).toBe("61");
    expect(variavel("classes-abstratas-e-interfaces", "caixa", "total")).toBe(String(50 + 30 + 12));
  });

  it("as contas do Java batem com as do JavaScript", () => {
    const sete = "do-arquivo-ao-programa";
    // O valor errado está no passo da falha; o último passo já mostra o conserto.
    const naFalha = (slug: string, cena: string, nome: string) =>
      (
        motorDe(slug)
          .rodar(cena)
          .fotos.find((f) => f.falha) as unknown as FotoDaMemoria
      ).variaveis.find((v) => v.nome === nome)?.valor;
    expect(naFalha(sete, "conversao", "b")).toBe(String((200 << 24) >> 24));
    expect(variavel(sete, "divisao", "p")).toBe(((45 / 60) * 100).toFixed(1));
    expect(naFalha("colecoes-e-genericos", "subtracao", "r")).toBe(String((2000000000 - -2000000000) | 0));
    expect(objetos("colecoes-e-genericos", "mapa", "TreeMap")).toEqual([{ Ana: "80", Caio: String(300 + 120) }]);
    expect(objetos("funcoes-como-valores-e-fluxos", "agrupar", "TreeMap")).toEqual([{ Bairro: "300", Centro: String(1500 + 350) }]);
    expect(objetos("funcoes-como-valores-e-fluxos", "ordem", "List")).toEqual([
      Object.fromEntries(
        [5, 20, 30, 40]
          .filter((n) => n > 10)
          .slice(0, 2)
          .map((n, i) => [i, String(n)]),
      ),
    ]);
  });

  it("threads, banco e divisão do trabalho terminam como no texto", () => {
    expect(objetos("threads", "trava", "Contador")[0]!.valor).toBe("7");
    expect(objetos("threads", "corrida", "Contador")).toEqual([{ valor: "6" }]);
    expect(objetos("objetos-no-banco-de-dados", "desfazer", "tabela aluno")).toEqual([{ A1: '"Ana"' }]);
    const onze = "dividir-o-trabalho-entre-os-objetos";
    expect(tela(onze, "delegar")).toEqual([String(3 * 8)]);
    expect(tela(onze, "trocar")).toEqual([String(6 * 8), String(Math.min(6 * 8, 40))]);
    expect(objetos(onze, "herdar", "CadernoHerdado")[0]).toMatchObject({ anotadas: "4" });
    expect(objetos(onze, "conserto", "CadernoContado")[0]).toMatchObject({ anotadas: "2" });
  });

  it("toda cena de erro mostra uma falha, e só ela, e todo passo aponta uma linha do código", () => {
    let cenas = 0;
    for (const d of doCurso) {
      const m = motorDe(d.slug);
      for (const n of m.cenas) {
        const { titulo, codigo, fotos } = m.rodar(n);
        cenas++;
        expect(fotos.filter((f) => f.falha).length, `${d.slug}: ${titulo}`).toBe(titulo.startsWith("Erro") ? 1 : 0);
        for (const f of fotos) expect(codigo[f.linha!], `${d.slug}: ${titulo}`).toBeTruthy();
      }
    }
    expect(doCurso).toHaveLength(11);
    expect(cenas).toBe(110);
  });
});

describe("Princípio de Desenvolvimento de Algoritmos", () => {
  interface FotoDaCaixa {
    variaveis: { nome: string; valor: string }[];
    objetos: { classe: string; campos: { nome: string; valor: string }[] }[];
    tela: string[];
    falha: string | null;
  }
  const [plano, ontem, caixa] = ["escreva-primeiro-em-portugues", "o-programa-de-ontem", "quem-pode-mexer-na-minha-caixa"] as const;
  const fotos = (slug: string, cena: string) => motorDe(slug).rodar(cena).fotos as unknown as FotoDaCaixa[];
  const valor = (f: FotoDaCaixa, nome: string) => f.variaveis.find((v) => v.nome === nome)?.valor;
  const campos = (f: FotoDaCaixa, i: number) => f.objetos[i]!.campos.map((c) => c.valor);

  /* Roda os blocos js do capítulo, na ordem, e devolve as funções que ele criou. */
  function rodarTexto(slug: string) {
    const md = fs
      .readFileSync(`${CONTENT}/learn-tech/disciplinas-paginas/principio-de-desenvolvimento-de-algoritmos/${slug}/resumo.md`, "utf8")
      .replace(/\r\n/g, "\n");
    let saida: string[] = [];
    const contexto = vm.createContext({ structuredClone, console: { log: (...v: unknown[]) => void saida.push(v.join(" ")) } });
    const blocos = [...md.matchAll(/```js\n([\s\S]*?)```\n(?:```tela\n([\s\S]*?)```)?/g)];
    for (const [, codigo, tela] of blocos) {
      saida = [];
      vm.runInContext(codigo!, contexto);
      expect(saida.join("\n").trimEnd(), codigo).toBe((tela ?? "").trimEnd());
    }
    return { quantos: blocos.length, roda: (expressao: string) => vm.runInContext(expressao, contexto) as unknown };
  }

  it("o código dos três capítulos mostra o que o texto diz, e as cenas terminam nos mesmos números", () => {
    const um = rodarTexto(plano);
    expect(um.roda("fechar([12, 8, -5, 10, 0])")).toBe("3 vendas, total 30, média 10");
    expect(fotos(plano, "media").at(-1)!.tela).toEqual(["ignorado: -5", "3 30 10"]);
    expect(fotos(plano, "chuva").at(-1)!.tela).toEqual([um.roda("fechar([0])")]);
    expect([4, 11].map((a) => um.roda(`descreve(${a})`))).toEqual(["quatro", "onze"].map((c) => fotos(plano, c).at(-1)!.tela[0]));

    const dois = rodarTexto(ontem);
    const errada = (cena: string, nome: string) =>
      valor(
        fotos(ontem, cena).find((f) => f.falha)!,
        nome,
      );
    const certa = (cena: string, nome: string) => valor(fotos(ontem, cena).at(-1)!, nome);
    expect(errada("posicao", "resultado")).toBe(String(dois.roda("produtoAntigo([2, 3, 4])")));
    expect(certa("sorte", "resultado")).toBe(String(dois.roda("produto([1, 2, 3])")));
    expect(certa("conserto", "resultado")).toBe(String(dois.roda("produto([2, 3, 4])")));
    const relogio = (qual: typeof certa) => ["hora", "minuto", "segundo"].map((n) => qual("hora", n)).join(":");
    expect(relogio(errada)).toBe(dois.roda("horaAntiga(3725)"));
    expect(relogio(certa)).toBe(dois.roda("hora(3725)"));
    expect([errada("media", "media"), certa("media", "media")]).toEqual(
      ["mediaAntiga", "media"].map((f) => String(dois.roda(`${f}(9, 9)`))),
    );
    expect(errada("zero", "r")).toBe(String(dois.roda("fatorialAntigo(4)")));

    const tres = rodarTexto(caixa);
    const fim = (cena: string) => fotos(caixa, cena).at(-1)!;
    expect(valor(fim("numero"), "preco")).toBe(String(tres.roda("preco")));
    expect(campos(fim("lista"), 0).join(" ")).toBe(tres.roda("precos.join(' ')"));
    expect(
      campos(fim("copiar"), 2)
        .join(", ")
        .replace(/"|: \d+/g, ""),
    ).toBe(tres.roda("maisVendidos(cardapio, 2).join(', ')"));
    expect(campos(fim("copiar"), 0)).toEqual(['"coco: 12"', '"uva: 30"', '"limão: 21"']);
    expect(campos(fim("lugares"), 1).join(" ")).toBe(tres.roda("pares.join(' ')"));
    expect(valor(fim("lugares"), "ocupados")).toBe(String(tres.roda("ocupados")));
    expect([um.quantos, dois.quantos, tres.quantos]).toEqual([2, 5, 3]);
  });

  it("toda cena de erro mostra uma falha, e só ela, e todo passo aponta uma linha do código", () => {
    let cenas = 0;
    for (const slug of [plano, ontem, caixa])
      for (const n of motorDe(slug).cenas) {
        const { titulo, codigo, fotos: passos } = motorDe(slug).rodar(n);
        cenas++;
        expect(passos.filter((f) => f.falha).length, titulo).toBe(titulo.startsWith("Erro") ? 1 : 0);
        for (const f of passos) expect(codigo[f.linha!], titulo).toBeTruthy();
      }
    expect(cenas).toBe(21);
  });
});

describe("Introdução ao Linux", () => {
  interface Foto {
    linha: number;
    variaveis: { nome: string; valor: string }[];
    objetos: { classe: string; campos: { nome: string; valor: string }[] }[];
    tela: string[];
    falha: string | null;
  }
  const [instalar, terminal, planilha, correio] = [
    "escolher-e-instalar-sem-perder-o-que-ja-existe",
    "a-janela-e-o-terminal-lado-a-lado",
    "documento-planilha-e-apresentacao",
    "correio-filtros-e-copia-na-nuvem",
  ] as const;
  const fotos = (slug: string, cena: string) => motorDe(slug).rodar(cena).fotos as unknown as Foto[];
  const valor = (f: Foto, nome: string) => f.variaveis.find((v) => v.nome === nome)?.valor;
  const errada = (slug: string, cena: string) => fotos(slug, cena).find((f) => f.falha)!;
  const texto = (slug: string) =>
    fs.readFileSync(`${CONTENT}/learn-tech/disciplinas-paginas/introducao-ao-linux/${slug}/resumo.md`, "utf8").replace(/\r\n/g, "\n");

  it("instalar: a soma mostrada é o começo da soma de verdade, dos dois arquivos do texto", () => {
    const soma = (t: string) => createHash("sha256").update(t).digest("hex").slice(0, 8);
    const arquivos = [...texto(instalar).matchAll(/printf '([^']+)' > imagem\.iso/g)].map((m) => soma(m[1]!));
    const f = errada(instalar, "defeito");
    const campo = (i: number, nome: string) => f.objetos[i]!.campos.find((c) => c.nome === nome)!.valor;
    expect([campo(0, "imagem.iso"), campo(1, "imagem.iso")]).toEqual(arquivos);
    expect(arquivos[0]).not.toBe(arquivos[1]);
    // Bateu quer dizer: o arquivo daqui dá a soma escrita no SOMAS.txt.
    for (const cena of ["chegou", "defeito", "emCasa", "siteFalso"])
      for (const [i, foto] of fotos(instalar, cena).entries()) {
        const novas = foto.tela.length - (fotos(instalar, cena)[i - 1]?.tela.length ?? 0);
        if (!novas) continue;
        const aqui = Object.fromEntries(foto.objetos[1]!.campos.map((c) => [c.nome, c.valor]));
        expect(foto.tela.at(-1), cena).toBe(`imagem.iso: ${aqui["imagem.iso"] === aqui["SOMAS.txt"] ? "OK" : "FAILED"}`);
      }
  });

  it("terminal: as telas das cenas são as do texto", () => {
    const telas = [...texto(terminal).matchAll(/```tela\n([\s\S]*?)\n```/g)].map((m) => m[1]!);
    expect(telas).toContain(fotos(terminal, "lote").at(-1)!.tela.join("\n"));
    expect(telas).toContain(fotos(terminal, "apagar").at(-1)!.tela.join("\n").replace(/ (\w)/g, " copia/$1"));
    const fim = fotos(terminal, "arrumar")
      .at(-1)!
      .objetos.slice(1)
      .flatMap((p) => p.campos.map((c) => `viagem/${p.classe}/${c.nome}`));
    for (const caminho of fim) expect(telas.join("\n")).toContain(caminho);
    expect(fim).toHaveLength(3);
  });

  it("planilha: os resultados saem da tabela do texto", () => {
    const n = (t: string) => +t.replace(",", ".");
    const linhas = [...texto(planilha).matchAll(/^\| \*\*\d\*\* \| [^|]+ \| (\d+) \| ([\d,]+) \| ([\d,]+) \|$/gm)].map(
      (m) => [n(m[1]!), n(m[2]!), n(m[3]!)] as const,
    );
    expect(linhas).toHaveLength(4);
    const soma = linhas.reduce((s, l) => s + l[2], 0);
    const relativo = fotos(planilha, "relativo").at(-1)!;
    expect([2, 3, 4, 5].map((l) => n(relativo.objetos[l - 2]!.campos.find((c) => c.nome === `D${l}`)!.valor))).toEqual(
      linhas.map(([q, p]) => q * p),
    );
    expect(n(valor(fotos(planilha, "parte").at(-1)!, "E3")!)).toBeCloseTo(linhas[1]![2] / soma, 2);
    expect(n(valor(errada(planilha, "lugar"), "D3")!)).toBeCloseTo(linhas[1]![0] * linhas[0]![1], 6);
    const d6 = (f: Foto) => n(f.objetos[0]!.campos.find((c) => c.nome === "D6")!.valor);
    expect([d6(errada(planilha, "texto")), d6(fotos(planilha, "texto").at(-1)!)]).toEqual([soma - linhas[0]![2], soma]);
  });

  it("correio: cada mensagem cai onde a tabela do texto diz, e a troca de ordem conserta", () => {
    const tabela = [...texto(correio).matchAll(/^\| \S+@(\w+)\.example \| ([^|]+) \| \**([^|*]+)\** \| \**(sim|não)\** \|$/gm)].map((m) =>
      m.slice(1, 5),
    );
    expect(tabela).toHaveLength(4);
    for (const cena of ["reuniao", "sumiu", "semEstrela"]) {
      const f = fotos(correio, cena).at(-1)!;
      const [de, assunto] = f.objetos[0]!.campos.map((c) => c.valor.replaceAll('"', ""));
      expect(tabela).toContainEqual([de, assunto, valor(f, "pasta"), valor(f, "estrela")]);
    }
    expect(valor(fotos(correio, "subiu").at(-1)!, "pasta")).toBe("Contas");
    expect(["pasta", "estrela"].map((v) => valor(fotos(correio, "comEstrela").at(-1)!, v))).toEqual(["Contas", "sim"]);
  });

  it("toda cena de erro mostra uma falha, e só ela, e todo passo aponta uma linha do código", () => {
    let cenas = 0;
    for (const slug of [instalar, terminal, planilha, correio])
      for (const n of motorDe(slug).cenas) {
        const { titulo, codigo, fotos: passos } = motorDe(slug).rodar(n);
        cenas++;
        expect(passos.filter((f) => f.falha).length, titulo).toBe(titulo.startsWith("Erro") ? 1 : 0);
        for (const f of passos) expect(codigo[f.linha!], titulo).toBeTruthy();
      }
    expect(cenas).toBe(23);
  });
});

describe("Introdução à Ciência da Computação", () => {
  interface Foto {
    linha: number;
    texto: string;
    variaveis: { nome: string; valor: string }[];
    objetos: { classe: string; campos: { nome: string; valor: string }[] }[];
    falha: string | null;
  }
  interface Posicao {
    valor: number;
    rotulo: string;
    texto: string;
    conta: string[];
    barras: { valor: string; largura: number }[];
    ys: number[];
  }
  const [letras, pilha, trocar, menos, padrao, ficha] = [
    "por-que-acao-virou-outra-palavra",
    "a-mesma-conta-em-quatro-alturas",
    "cada-linguagem-nasceu-de-uma-dor",
    "dizer-o-mesmo-com-menos",
    "quem-leva-leite-leva-pao",
    "ler-fichar-e-dizer-de-onde-veio",
  ] as const;
  const fotos = (slug: string, cena: string) => motorDe(slug).rodar(cena).fotos as unknown as Foto[];
  const regua = (slug: string, cena: string) => motorDe(slug).rodar(cena).fotos as unknown as Posicao[];
  const valor = (f: Foto, nome: string) => f.variaveis.find((v) => v.nome === nome)?.valor.replaceAll('"', "");
  const campo = (f: Foto, nome: string) => f.objetos[0]!.campos.find((c) => c.nome === nome)!.valor;
  const texto = (slug: string) =>
    fs.readFileSync(`${CONTENT}/learn-tech/disciplinas-paginas/introducao-a-computacao/${slug}/resumo.md`, "utf8").replace(/\r\n/g, "\n");
  const hexa = (t: string, tabela: BufferEncoding = "utf8") =>
    [...Buffer.from(t, tabela)].map((b) => b.toString(16).toUpperCase().padStart(2, "0")).join(" ");

  it("letras: os bytes e as leituras são os do Node, que não usa a conta da cena", () => {
    const torto = Buffer.from("ação").toString("latin1");
    expect(
      fotos(letras, "letras")
        .at(-1)!
        .objetos[0]!.campos.map((c) => [c.nome, c.valor]),
    ).toEqual([..."ação"].map((l) => [l, hexa(l)]));
    const erro = (cena: string) => fotos(letras, cena).find((f) => f.falha)!;
    expect(valor(erro("torto"), "leu")).toBe(torto);
    expect(campo(erro("salvou"), "bytes")).toBe(hexa(torto));
    expect(campo(fotos(letras, "losango")[0]!, "bytes")).toBe(hexa("ação", "latin1"));
    expect(valor(erro("losango"), "leu")).toBe(Buffer.from("ação", "latin1").toString("utf8"));
    expect(campo(erro("losango"), "bytes")).toBe(hexa("a��o"));
    expect(valor(erro("corte"), "leu")).toBe(Buffer.from("ação").subarray(0, 4).toString("utf8"));
    expect(["letras", "bytes", "no JavaScript"].map((n) => valor(fotos(letras, "tamanho").at(-1)!, n))).toEqual(["1", "4", "2"]);
  });

  it("pilha: o resultado de cada cena é o da conta escrita", () => {
    const fim = (cena: string, nome: string) => Number(valor(fotos(pilha, cena).at(-1)!, nome));
    expect(fim("conta", "x")).toBe(2 + 3 * 4);
    expect(fim("parenteses", "s")).toBe((1 + 5) * 2);
    expect(fim("enxuta", "x")).toBe(2 + 3 * 4);
    expect(fim("antes", "x")).toBe((2 + 3) * 4);
    // A pilha mais alta da primeira conta tem três pratos, como no texto.
    expect(Math.max(...fotos(pilha, "conta").map((f) => f.objetos[0]!.campos.length))).toBe(3);
  });

  it("menos: os códigos não começam um pelo outro, e os tamanhos são os do texto", () => {
    const linhas = motorDe(menos)
      .rodar("ler")
      .codigo.map((l) => l.split(" = "));
    const volta = Object.fromEntries(linhas.map(([l, c]) => [c, l]));
    const bits = "100110110";
    expect(
      bits
        .match(/0|10|11/g)!
        .map((c) => volta[c])
        .join(""),
    ).toBe("BANANA");
    expect(valor(fotos(menos, "ler").at(-1)!, "lido")).toBe("BANANA");
    const [desenho, resumido] = motorDe(menos).rodar("repetidos").codigo;
    expect([...resumido!.matchAll(/(\d+)(\w)/g)].map((m) => m[2]!.repeat(+m[1]!)).join("")).toBe(desenho);
    for (const f of fotos(menos, "juntar"))
      expect(f.objetos[0]!.campos.reduce((s, c) => s + Number(c.valor), 0)).toBe("ABRACADABRA".length);
    for (const f of fotos(menos, "sorteado"))
      expect(texto(menos).replaceAll("*", "")).toContain(`| ${valor(f, "antes")} | ${valor(f, "depois")} |`);
  });

  it("trocar: o empate cai onde a conta manda, e cada linguagem aparece no ano certo", () => {
    for (const f of regua(trocar, "trocar")) {
      expect(f.ys[0]).toBeCloseTo((3 * f.valor * 12) / 60, 9);
      expect(/se paga/.test(f.texto), f.rotulo).toBe(f.ys[0]! >= 40);
    }
    expect(
      regua(trocar, "leitura")
        .filter((f) => f.ys[0] === f.ys[1])
        .map((f) => f.valor),
    ).toEqual([6]);
    expect(
      regua(trocar, "tipos")
        .filter((f) => f.ys[0] === f.ys[1])
        .map((f) => f.valor),
    ).toEqual([4]);
    expect(regua(trocar, "nasceram").map((f) => f.barras.filter((b) => b.valor === "sim").length)).toEqual([1, 2, 3, 4, 5]);
  });

  it("padrão: o ganho e a pescaria dão os números do texto", () => {
    const t = texto(padrao);
    const comum = regua(padrao, "comum").find((f) => f.valor === 8)!;
    expect(t).toContain("**0,89**");
    expect(comum.conta[1]).toContain("= 0,89");
    const linhas = regua(padrao, "linhas");
    expect(linhas[0]!.texto).toContain(`${/^\*\*(\d+)\.\*\* O maior/m.exec(t)![1]} pares`);
    expect(t).toContain(`chega a ${linhas[0]!.barras[0]!.valor}.`);
    expect(t).toContain(`cai para ${linhas.at(-1)!.barras[0]!.valor}.`);
    // As duas cenas passam pelo mesmo sorteio quando têm 40 colunas e 10 linhas.
    expect(regua(padrao, "colunas").find((f) => f.valor === 40)!.ys[0]).toBe(23);
    for (const f of regua(padrao, "chute")) expect(/acerta tudo/.test(f.texto), f.rotulo).toBe(f.valor > 95);
  });

  it("toda posição das réguas tem conta, texto que cabe no celular e barra dentro do trilho", () => {
    let posicoes = 0;
    for (const slug of [trocar, padrao])
      for (const nome of motorDe(slug).cenas)
        for (const f of regua(slug, nome)) {
          posicoes++;
          expect(`${f.rotulo}. ${f.texto}`.length, f.texto).toBeLessThanOrEqual(135);
          expect(JSON.stringify(f), nome).not.toMatch(/NaN|Infinity|undefined/);
          expect(f.barras.length, nome).toBeGreaterThan(0);
          for (const b of f.barras) expect(b.largura >= 0 && b.largura <= 1, `${nome}: ${b.valor}`).toBe(true);
        }
    expect(posicoes).toBe(81);
  });

  /* O número exato muda com a versão do zlib e com o nível: medi 301 do nível 4 ao 9, 342 com pouca memória e 695 no
     nível 1. A CI roda noutro sistema, então aqui vale a faixa, e o que a aula ensina: um encolhe centenas de vezes, e o
     outro cresce um pouco. O texto e a cena guardam o número medido. */
  it("compactar: o repetido encolhe centenas de vezes, o sorteado cresce, e o texto e a cena dizem o mesmo", () => {
    const repetido = Buffer.from("a chuva caiu na serra. ".repeat(4348));
    expect(repetido.length).toBe(100_004);
    const [medidoRepetido, medidoSorteado] = [301, 100_053];
    expect(Math.abs(gzipSync(repetido).length - medidoRepetido)).toBeLessThanOrEqual(60);
    const sorteado = gzipSync(randomBytes(100_000)).length;
    expect(sorteado).toBeGreaterThan(100_000);
    expect(Math.abs(sorteado - medidoSorteado)).toBeLessThanOrEqual(300);

    const numero = (n: number) => n.toLocaleString("pt-BR");
    const conta = [
      [numero(100_004), numero(medidoRepetido)],
      [numero(100_000), numero(medidoSorteado)],
    ];
    expect(texto(menos)).toContain(`| a mesma frase, muitas vezes | ${conta[0]![0]} | **${conta[0]![1]}** |`);
    expect(texto(menos)).toContain(`| bytes sorteados | ${conta[1]![0]} | **${conta[1]![1]}** |`);
    expect(texto(menos)).toContain("O tamanho exato muda um pouco com a versão do programa.");
    const cena = motorDe(menos)
      .cenas.map((n) => fotos(menos, n))
      .find((f) => f.some((x) => valor(x, "depois") === "301"))!;
    expect(cena.map((f) => [valor(f, "antes"), valor(f, "depois")])).toEqual([conta[1], conta[0]]);
    expect(cena[0]!.falha).toBe(`o arquivo cresceu ${medidoSorteado - 100_000} bytes`);
  });

  it("fichas: as horas fecham com a conta, e a frase sem dono ganha autor só no jeito certo", () => {
    const horas = [12 * 5, 3 * 60, 120];
    const leituras = fotos(ficha, "leituras");
    expect(leituras.map((f) => valor(f, "minutos"))).toEqual(horas.map((_, i) => String(horas.slice(0, i + 1).reduce((a, b) => a + b, 0))));
    expect(leituras.map((f) => valor(f, "textos"))).toEqual(["12", "3", "1"]);
    expect(leituras.at(-1)!.texto).toContain(
      `Foram ${horas.reduce((a, b) => a + b, 0) / 60} horas. Ler os 12 inteiros levaria ${(12 * 60) / 60}.`,
    );

    const dono = fotos(ficha, "semAspas").map((f) =>
      f.objetos.map((o) => o.campos.find((c) => c.nome === "de quem")?.valor.replaceAll('"', "") ?? "vazio"),
    );
    expect(dono).toEqual([["não diz"], ["não diz", "parece sua"], ["autor, p. 12", "vazio"], ["autor, p. 12", "autor, p. 12"]]);

    const lista = fotos(ficha, "referencias");
    expect(lista.map((f) => [valor(f, "citadas"), valor(f, "existem")])).toEqual([
      ["5", "não sei"],
      ["5", "não sei"],
      ["5", "3"],
      ["3", "3"],
    ]);
    expect(lista[2]!.texto).toMatch(/^Duas não existem/);
    expect(fotos(ficha, "licenca").map((f) => valor(f, "posso"))).toEqual(["ver", "ver", "ver", "ver e copiar"]);
  });

  it("toda cena de erro mostra uma falha, e só ela, e todo passo aponta uma linha do código", () => {
    let cenas = 0;
    for (const slug of [letras, pilha, menos, ficha])
      for (const n of motorDe(slug).cenas) {
        const { titulo, codigo, fotos: passos } = motorDe(slug).rodar(n);
        cenas++;
        expect(passos.filter((f) => f.falha).length, titulo).toBe(titulo.startsWith("Erro") ? 1 : 0);
        for (const f of passos) expect(codigo[f.linha!], titulo).toBeTruthy();
      }
    expect(cenas).toBe(22);
  });
});

describe("Redes de Computadores", () => {
  interface Foto {
    linha: number;
    texto: string;
    variaveis: { nome: string; valor: string }[];
    objetos: { classe: string; campos: { nome: string; valor: string }[] }[];
    tela: string[];
    falha: string | null;
  }
  interface Posicao {
    valor: number;
    rotulo: string;
    texto: string;
    conta: string[];
    barras: { valor: string; largura: number }[];
    ys: number[];
  }
  const [espera, janela, estrada, mapa, ruido, mensagem, segredo, conversa, anda] = [
    "quanto-tempo-esperar-por-uma-resposta",
    "nao-espere-na-porta",
    "a-estrada-e-de-todos",
    "ninguem-tem-o-mapa-inteiro",
    "falar-um-de-cada-vez-e-perceber-o-ruido",
    "onde-termina-a-mensagem",
    "combinar-um-segredo-em-voz-alta",
    "a-conversa-por-tras-do-botao",
    "o-endereco-que-anda",
  ] as const;
  const fotos = (slug: string, cena: string) => motorDe(slug).rodar(cena).fotos as unknown as Foto[];
  const regua = (slug: string, cena: string) => motorDe(slug).rodar(cena).fotos as unknown as Posicao[];
  const valor = (f: Foto, nome: string) => f.variaveis.find((v) => v.nome === nome)?.valor.replaceAll('"', "");
  const campo = (f: Foto, classe: string, nome: string) =>
    f.objetos
      .find((o) => o.classe === classe)
      ?.campos.find((c) => c.nome === nome)
      ?.valor.replaceAll('"', "");
  const texto = (slug: string) =>
    fs.readFileSync(`${CONTENT}/learn-tech/disciplinas-paginas/redes-de-computadores/${slug}/resumo.md`, "utf8").replace(/\r\n/g, "\n");
  const lerNumero = (t: string) => Number(t.replace(/[*.]/g, "").replace(",", ".").replace("−", "-"));

  it("espera: as cinco medidas são as da tabela, e o empate com o dobro da média também", () => {
    const linhas = [...texto(espera).matchAll(/^\| (\d+) \| ([\d,]+) \| ([\d,]+) \| ([\d,]+) \|$/gm)];
    expect(linhas).toHaveLength(5);
    regua(espera, "medidas").forEach((f, i) => {
      const [, medida, media, desvio, total] = linhas[i]!;
      expect(f.ys[0]).toBe(Number(medida));
      expect(f.conta).toEqual([`${media} + 4 × ${desvio} = ${total}`]);
    });
    // Com medidas iguais o desvio é 50 × 0,75 elevado às repetições.
    for (const f of regua(espera, "calma")) expect(f.ys[0]).toBeCloseTo(100 + 200 * 0.75 ** (f.valor - 1), 9);
    expect(texto(espera)).toContain("| média e desvio | **101** |");
    expect(regua(espera, "calma").at(-1)!.barras[0]!.valor).toBe("101 ms");
    expect(regua(espera, "toques").map((f) => f.ys[0])).toEqual([1, 2, 4, 8, 16, 32, 60]);
    expect(regua(espera, "toques").at(-1)!.barras[1]!.valor).toBe(`${2 ** 6 - 1} s`);
    const cortes = regua(espera, "limite").map((f) => f.ys[0]!);
    expect(cortes).toEqual([...cortes].sort((a, b) => b - a));
    expect([cortes[0], cortes.at(-1)]).toEqual([100, 0]);
  });

  it("janela: o uso e as rodadas são os do texto", () => {
    const t = texto(janela);
    const usos = [...t.matchAll(/^\| (\d+)(?: ou mais)? \| ([\d,]+%) \|$/gm)].map(
      (m) => [m[1], lerNumero(m[2]!.replace("%", ""))] as const,
    );
    expect(usos).toHaveLength(4);
    fotos(janela, "cano").forEach((f, i) => {
      expect(valor(f, "janela")).toBe(usos[i]![0]);
      expect(Math.abs(lerNumero(valor(f, "uso da linha")!.replace("%", "")) - usos[i]![1])).toBeLessThan(0.25);
    });
    const rodadas = [...t.matchAll(/^\| \d \| ([\d ]+) \|$/gm)].map((m) => m[1]!.split(" ").length);
    const acumular = (v: number[]) => v.map((_, i) => v.slice(0, i + 1).reduce((a, b) => a + b, 0));
    const enviados = (cena: string) => [...new Set(fotos(janela, cena).map((f) => Number(valor(f, "enviados"))))];
    expect(enviados("tudo")).toEqual(acumular(rodadas.slice(0, 3)));
    expect(enviados("faltante")).toEqual(acumular(rodadas.slice(3)));
    expect(fotos(janela, "um").find((f) => f.falha)!.falha).toContain(/vai \*\*([\d,]+%)|passa \*\*([\d,]+%)/.exec(t)![2]!);
  });

  it("estrada: a serra é a do texto, e a distância entre as duas só cai nos cortes", () => {
    const t = texto(estrada);
    const serra = /```text\n([\d ]+)\n```/.exec(t)![1]!.split(" ").map(Number);
    expect(regua(estrada, "serra").map((f) => f.ys[0])).toEqual(serra);
    for (const [, n, a, b] of t.matchAll(/^\| (\d+) \| ([\d,]+) \| ([\d,]+) \|$/gm)) {
      const f = regua(estrada, "dividir").find((p) => p.valor === Number(n))!;
      expect(Math.abs(f.ys[0]! - lerNumero(a!))).toBeLessThan(0.051);
      expect(Math.abs(f.ys[1]! - lerNumero(b!))).toBeLessThan(0.051);
    }
    // 39 dividido por potências de dois, sempre.
    for (const f of regua(estrada, "dividir")) {
      const cortes = Math.log2(39 / (f.ys[1]! - f.ys[0]!));
      expect(Math.abs(cortes - Math.round(cortes)), f.rotulo).toBeLessThan(1e-3);
    }
    expect(regua(estrada, "conexoes").find((f) => f.valor === 9)!.ys[0]).toBeCloseTo(10, 9);
    expect(regua(estrada, "fila").at(-1)!.ys[0]).toBe(1000);
  });

  it("mapa: a placa, os custos e o boato saem de outra conta", () => {
    const numero = (ip: string) => ip.split(".").reduce((n, p) => n * 256 + Number(p), 0);
    const { codigo } = motorDe(mapa).rodar("placa");
    const servem = codigo
      .map((l) => /^([\d.]+)\/(\d+)\s+(\S+)$/.exec(l)!)
      .filter(([, ip, bits]) => Math.floor(numero("10.20.99.1") / 2 ** (32 - +bits!)) === Math.floor(numero(ip!) / 2 ** (32 - +bits!)))
      .sort((a, b) => +b[2]! - +a[2]!);
    expect(valor(fotos(mapa, "placa").at(-1)!, "saída")).toBe(servem[0]![3]);

    // Todos os pares de uma vez (Floyd), e não um por um como na cena.
    const fios = motorDe(mapa)
      .rodar("mapa")
      .codigo.slice(0, 2)
      .join("   ")
      .matchAll(/(\w)–(\w) (\d+)/g);
    const d: Record<string, number> = {};
    for (const [, a, b, c] of fios) d[a! + b!] = d[b! + a!] = Number(c);
    for (const k of "ABCDE")
      for (const i of "ABCDE")
        for (const j of "ABCDE") d[i + j] = Math.min(d[i + j] ?? Infinity, (d[i + k] ?? Infinity) + (d[k + j] ?? Infinity));
    for (const n of "BCDE") {
      expect(campo(fotos(mapa, "mapa").at(-1)!, "saindo de A", n)).toBe(String(d["A" + n]));
      expect(texto(mapa)).toMatch(new RegExp(`^\\| ${n} \\| ${d["A" + n]} \\| [A-D] \\|$`, "m"));
    }

    let [a, b, trocas] = [2, 16, 0];
    while (a < 16) [b, a, trocas] = [a + 1, a + 2, trocas + 1];
    expect(trocas).toBe(7);
    const fim = fotos(mapa, "boato").find((f) => f.texto.includes("sétima"))!;
    expect(["de A", "de B"].map((n) => campo(fim, "distância até C", n))).toEqual([String(a), String(b)]);
    for (const [, dentro, porta] of texto(mapa).matchAll(/^\| `([\d.:]+)` \| `203\.0\.113\.7:(4000[12])` \|$/gm))
      expect(campo(fotos(mapa, "nat").at(-1)!, "203.0.113.7", porta!)).toBe(dentro);
  });

  it("ruído: o resto bate com a divisão de polinômios, e a paridade não vê a troca", () => {
    // Divide números inteiros com deslocamento, e não letra por letra como a cena.
    const resto = (bits: string, divisor: string) => {
      const [d, n] = [parseInt(divisor, 2), divisor.length];
      let r = parseInt(bits, 2);
      while (r.toString(2).length >= n && r > 0) r ^= d << (r.toString(2).length - n);
      return r.toString(2).padStart(n - 1, "0");
    };
    const enviar = fotos(ruido, "enviar").at(-1)!;
    expect(valor(enviar, "resto")).toBe(resto("101101000", "1011"));
    expect(resto(valor(enviar, "envia")!, "1011")).toBe("000");
    expect(texto(ruido)).toContain(`4. Envie \`${valor(enviar, "envia")}\`.`);
    const [chegou, fim] = [fotos(ruido, "receber")[0]!, fotos(ruido, "receber").at(-1)!];
    const diferentes = [...valor(chegou, "sobrou")!].filter((b, i) => b !== valor(enviar, "envia")![i]);
    expect(diferentes).toHaveLength(1);
    expect(valor(fim, "resto")).toBe(resto("101111011", "1011"));
    expect(fim.falha).toBeTruthy();
    const par = fotos(ruido, "paridade").at(-1)!;
    expect(valor(par, "1 na saída")).toBe(valor(par, "1 na chegada"));
    expect(valor(par, "saiu")).not.toBe(valor(par, "chegou"));
    expect(texto(ruido)).toContain(`${valor(fotos(ruido, "marcas")[0]!, "dados")}\n${valor(fotos(ruido, "marcas").at(-1)!, "quadro")}`);
  });

  it("mensagem: os bytes são os do Node, e nenhum se perde entre o guardado e o entregue", () => {
    const vestir = (t: string) => {
      const b = Buffer.from(t);
      const n = Buffer.alloc(4);
      n.writeUInt32BE(b.length);
      return [...n, ...b].join(" ");
    };
    expect(valor(fotos(mensagem, "tamanho").at(-1)!, "envia")).toBe(vestir("olá"));
    expect(texto(mensagem)).toContain(vestir("olá"));
    const tudo = `${vestir("oi")} ${vestir("sim")}`;
    for (const cena of ["pedacos", "grudadas"]) {
      expect(fotos(mensagem, cena).at(-1)!.tela).toEqual(["oi", "sim"]);
      let antes = 0;
      for (const f of fotos(mensagem, cena)) {
        const visto = [...f.tela.map(vestir), valor(f, "guardado")].filter((v) => v !== "nada").join(" ");
        expect(tudo.startsWith(visto), `${cena}: ${visto}`).toBe(true);
        // O que já chegou não some: nem um byte a menos de um passo para o outro.
        const chegaram = visto.split(" ").length;
        expect(chegaram, `${cena}: ${visto}`).toBeGreaterThanOrEqual(antes);
        antes = chegaram;
      }
    }
    expect(
      valor(
        fotos(mensagem, "letras").find((f) => f.falha)!,
        "leu",
      ),
    ).toBe(Buffer.from("José").subarray(0, 4).toString("utf8"));
    expect(valor(fotos(mensagem, "letras").at(-1)!, "tamanho")).toBe(String(Buffer.byteLength("José")));
  });

  it("segredo: as contas batem com potências inteiras, sem tirar o resto no caminho", () => {
    const pot = (b: number, e: number) => String(BigInt(b) ** BigInt(e) % 23n);
    const fim = fotos(segredo, "segredo").at(-1)!;
    expect(["diz", "segredo"].map((n) => campo(fim, "Ana", n))).toEqual([pot(5, 6), pot(19, 6)]);
    expect(["diz", "segredo"].map((n) => campo(fim, "Beto", n))).toEqual([pot(5, 15), pot(8, 15)]);
    expect(pot(5, 6 * 15)).toBe(campo(fim, "Ana", "segredo"));
    const erro = fotos(segredo, "impostor").find((f) => f.falha)!;
    expect([campo(erro, "Ana", "segredo"), campo(erro, "Impostor", "com Ana")]).toEqual([pot(5, 6 * 13), pot(5, 6 * 13)]);
    expect([campo(erro, "Beto", "segredo"), campo(erro, "Impostor", "com Beto")]).toEqual([pot(5, 15 * 13), pot(5, 15 * 13)]);
    for (const n of [campo(erro, "Ana", "segredo"), campo(erro, "Beto", "segredo")]) expect(texto(segredo)).toContain(`combina **${n}**`);
    expect(fotos(segredo, "curioso").map((f) => valor(f, "resto"))).toEqual([1, 2, 3, 4, 5, 6].map((n) => pot(5, n)));
  });

  it("conversa: a porta, os bytes e a volta do contador são os do texto", () => {
    const t = texto(conversa);
    expect(t).toContain(`195 × 256 + 80 = **${valor(fotos(conversa, "ftp").at(-1)!, "porta")}**`);
    const n = Buffer.alloc(2);
    n.writeInt16BE(300);
    const bytes = valor(fotos(conversa, "bytes").at(-1)!, "envia")!;
    expect(bytes).toBe(`02 02 ${n.toString("hex").replace(/(..)(..)/, "$1 $2")}`);
    expect(t).toContain(`| inteiro 300 | \`${bytes}\` |`);
    // Em 32 bits, a diferença sai certa mesmo quando o contador deu a volta.
    const volta = String((500 - 4294967000) >>> 0);
    expect(valor(fotos(conversa, "contador").at(-1)!, "passou")).toBe(volta);
    expect(t).toContain(`passaram **${volta}** bytes`);
    expect(fotos(conversa, "ponto").findIndex((f) => f.falha)).toBe(2);
  });

  it("anda: a soma no ar, as trocas de antena e o triângulo são os do texto", () => {
    const t = texto(anda);
    const linha = (nome: string) =>
      new RegExp(`^\\| ${nome} \\| (.+) \\|$`, "m")
        .exec(t)![1]!
        .split(" | ")
        .map((c) => c.trim());
    const fim = fotos(anda, "juntos").at(-1)!;
    expect(valor(fim, "no ar")).toBe(linha("no ar").join(", "));
    expect([valor(fim, "ouve Ana"), valor(fim, "ouve Beto")]).toEqual(["1", "−1"]);
    for (const [cena, nome] of [
      ["sem", "sem margem"],
      ["com", "margem de 2"],
    ] as const) {
      const usou = linha(nome);
      const trocas = usou.filter((c, i) => i > 0 && c !== usou[i - 1]).length;
      expect(valor(fotos(anda, cena).at(-1)!, "trocas"), cena).toBe(String(trocas));
      for (const f of fotos(anda, cena)) {
        const i = Number(valor(f, "medida")) - 1;
        expect([valor(f, "usando"), valor(f, "força de A"), valor(f, "força de B")]).toEqual([
          usou[i],
          linha("antena A")[i],
          linha("antena B")[i],
        ]);
      }
    }
    expect(t).toContain(`80 + 90 = **${valor(fotos(anda, "tunel").at(-1)!, "milissegundos")}**`);
  });

  it("toda cena de erro mostra uma falha só, e as réguas cabem no celular", () => {
    let passos = 0;
    for (const slug of [janela, mapa, ruido, mensagem, segredo, conversa, anda])
      for (const nome of motorDe(slug).cenas) {
        const { titulo } = motorDe(slug).rodar(nome);
        passos += fotos(slug, nome).length;
        expect(fotos(slug, nome).filter((f) => f.falha).length, `${slug}: ${nome}`).toBe(titulo.startsWith("Erro: ") ? 1 : 0);
      }
    let posicoes = 0;
    for (const slug of [espera, estrada])
      for (const nome of motorDe(slug).cenas)
        for (const f of regua(slug, nome)) {
          posicoes++;
          expect(`${f.rotulo}. ${f.texto}`.length, f.texto).toBeLessThanOrEqual(135);
          expect(JSON.stringify(f), nome).not.toMatch(/NaN|Infinity|undefined/);
          expect(f.barras.length, nome).toBeGreaterThan(0);
          for (const b of f.barras) expect(b.largura >= 0 && b.largura <= 1, `${nome}: ${b.valor}`).toBe(true);
        }
    expect({ passos, posicoes }).toEqual({ passos: 128, posicoes: 111 });
  });
});

describe("Sistemas Distribuídos", () => {
  interface Foto {
    texto: string;
    variaveis: { nome: string; valor: string }[];
    objetos: { classe: string; campos: { nome: string; valor: string }[] }[];
    falha: string | null;
  }
  interface Posicao {
    valor: number;
    rotulo: string;
    texto: string;
    conta: string[];
    barras: { valor: string; largura: number }[];
    ys: number[];
  }
  const [muitos, bit, vez, chefe, horas, copias, metade, chamar, recado, nomes, ver, pasta, provar] = [
    "muitos-que-parecem-um",
    "um-bit-contra-a-repeticao",
    "a-vez-passa-de-mao-em-mao",
    "quem-manda-quando-o-chefe-some",
    "que-horas-sao-depende",
    "tres-copias-tres-opinioes",
    "metade-feito",
    "chamar-de-longe",
    "deixe-recado",
    "quem-guarda-este-nome",
    "o-que-se-pode-ver",
    "a-pasta-que-mora-longe",
    "provar-quem-e-sem-mandar-a-senha",
  ] as const;
  const fotos = (slug: string, cena: string) => motorDe(slug).rodar(cena).fotos as unknown as Foto[];
  const regua = (slug: string, cena: string) => motorDe(slug).rodar(cena).fotos as unknown as Posicao[];
  const valor = (f: Foto, nome: string) => f.variaveis.find((v) => v.nome === nome)?.valor.replaceAll('"', "");
  const campo = (f: Foto, classe: string, nome: string) =>
    f.objetos
      .find((o) => o.classe === classe)
      ?.campos.find((c) => c.nome === nome)
      ?.valor.replaceAll('"', "");
  const texto = (slug: string) =>
    fs.readFileSync(`${CONTENT}/learn-tech/disciplinas-paginas/sistemas-distribuidos/${slug}/resumo.md`, "utf8").replace(/\r\n/g, "\n");
  const cercas = (slug: string) => [...texto(slug).matchAll(/```text\n([\s\S]*?)\n```/g)].map((m) => m[1]!.split("\n"));
  const linhas = (slug: string, modelo: RegExp) =>
    [...texto(slug).matchAll(modelo)].map((m) => m.slice(1).map((c) => c.replace(/[*.]/g, "").trim()));

  it("muitos: o fôlego, a gangorra e a viagem do dado são os do texto", () => {
    const folego = linhas(muitos, /^\| (\d) \| (\d+) \| ([\d*]+) \|$/gm);
    expect(folego).toHaveLength(4);
    for (const [n, mensagens, alcancadas] of folego)
      expect(regua(muitos, "folego")[Number(n)]!.ys).toEqual([Number(mensagens), Number(alcancadas)]);
    const cena = regua(muitos, "folego");
    // Conta de fora: a rede do texto, percorrida como matriz de vizinhos.
    const rede = Object.fromEntries(cercas(muitos)[0]!.map((l) => [l[0]!, l.slice(3).split(" ")]));
    let perto = new Set(["A"]);
    for (const n of [1, 2, 3, 4, 5]) {
      perto = new Set([...perto].flatMap((x) => [x, ...rede[x]!]));
      expect(cena[n]!.conta).toEqual([`ouviram: ${[...perto].sort().join(" ")}`]);
    }
    expect(regua(muitos, "folga").map((f) => f.ys[0])).toEqual([3, 4, 4, 4, 4, 4, 4, 4, 4]);
    expect(regua(muitos, "gangorra").map((f) => f.ys[0])).toEqual([3, 4, 3, 4, 3, 4, 3, 4, 3]);
    expect(texto(muitos)).toContain("dá 4.000 segundos");
    expect(regua(muitos, "levar").at(-1)!.ys).toEqual([4000]);
  });

  it("bit: os dois caminhos até a falha são os do texto, e com o bit nada se repete", () => {
    const [sem, velha] = cercas(bit);
    expect(motorDe(bit).rodar("sem").codigo.slice(0, 4)).toEqual(sem);
    expect(motorDe(bit).rodar("velha").codigo.slice(0, 7)).toEqual(velha);
    expect(fotos(bit, "sem").findIndex((f) => f.falha)).toBe(sem!.length - 1);
    expect(fotos(bit, "velha").findIndex((f) => f.falha)).toBe(velha!.length - 1);
    expect(valor(fotos(bit, "sem").at(-1)!, "entregues")).toBe("0 0");
    expect(valor(fotos(bit, "velha").at(-1)!, "entregues")).toBe("0 1 0");
    expect(valor(fotos(bit, "com").at(-1)!, "entregues")).toBe("0 1");
  });

  it("vez e chefe: as mensagens contadas são as do texto", () => {
    expect(valor(fotos(vez, "anel").at(-1)!, "mensagens")).toBe(linhas(vez, /^\| 2 \| (\d+) \| \d+ \|$/gm)[0]![0]);
    expect(texto(vez)).toContain(`Foram **${valor(fotos(vez, "todos").at(-1)!, "mensagens")}** mensagens`);
    const [eleicao, resposta, aviso, total] = linhas(chefe, /^\| 1 \| (\d+) \| (\d+) \| (\d+) \| ([\d*]+) \|$/gm)[0]!;
    const fim = fotos(chefe, "valentao").at(-1)!;
    expect(["perguntas", "respostas", "avisos"].map((n) => valor(fim, n))).toEqual([eleicao, resposta, aviso]);
    expect(Number(eleicao) + Number(resposta) + Number(aviso)).toBe(Number(total));
    expect(fim.texto).toContain(`= ${total} mensagens`);
    expect(texto(chefe)).toContain(`são **${valor(fotos(chefe, "roda").at(-1)!, "mensagens")}** mensagens`);
    expect(valor(fim, "chefe")).toBe(valor(fotos(chefe, "roda").at(-1)!, "chefe"));
    expect(
      campo(
        fotos(chefe, "dois").find((f) => f.falha)!,
        "Lado de 1 e 2",
        "chefe",
      ),
    ).toBe("2");
  });

  it("horas: números, vetores e correções são os da tabela", () => {
    const tabela = linhas(horas, /^\| [abc]\d \| (\w+) [^|]+ \| (\d+) \| ([\d, ]+) \|$/gm);
    expect(tabela).toHaveLength(7);
    fotos(horas, "numeros").forEach((f, i) => {
      const [quem, numero, vetor] = tabela[i]!;
      expect([campo(f, quem!, "número"), campo(f, quem!, "vetor")]).toEqual([numero, vetor]);
    });
    const correcao = fotos(horas, "berkeley").at(-1)!;
    expect(texto(horas)).toContain(
      `**${campo(correcao, "Relógios", "Ana")}**, **${campo(correcao, "Relógios", "Beto")}** e **${campo(correcao, "Relógios", "Caio")}**`,
    );
    expect(texto(horas)).toContain(`A média é ${valor(correcao, "média")}`);
    expect(
      valor(
        fotos(horas, "duracao").find((f) => f.falha)!,
        "duração",
      ),
    ).toMatch(/^[-−]3$/);
  });

  it("cópias: a chance de ler o velho e o tempo no ar saem da contagem, caso por caso", () => {
    const grupos = (n: number, k: number) =>
      Array.from({ length: 2 ** n }, (_, m) => [...Array(n).keys()].filter((i) => m & (1 << i))).filter((g) => g.length === k);
    for (const [cena, grava] of [
      ["dois", 2],
      ["tres", 3],
    ] as const)
      for (const f of regua(copias, cena)) {
        const pares = grupos(5, grava).flatMap((g) => grupos(5, f.valor).map((l) => l.some((x) => g.includes(x))));
        expect(f.ys[0], `${cena} ${f.valor}`).toBeCloseTo((100 * pares.filter((viu) => !viu).length) / pares.length, 9);
      }
    // As linhas de cinco cópias que o texto traz.
    for (const [grava, le, escolhas, velhas] of linhas(copias, /^\| 5 \| (\d) \| (\d) \| (\d+) \| (\d+) \|$/gm))
      expect(regua(copias, grava === "2" ? "dois" : "tres").find((f) => f.valor === Number(le))!.ys[0]).toBeCloseTo(
        (100 * Number(velhas)) / Number(escolhas),
        9,
      );
    const parado = (n: number, precisa: number) =>
      [...Array(2 ** n).keys()].reduce((s, m) => {
        const vivas = [...m.toString(2)].filter((b) => b === "1").length;
        return vivas >= precisa ? s : s + 0.99 ** vivas * 0.01 ** (n - vivas);
      }, 0) * 8760;
    for (const f of regua(copias, "maioria")) expect(f.ys[0]).toBeCloseTo(parado(f.valor, Math.floor(f.valor / 2) + 1), 6);
    for (const f of regua(copias, "todas")) expect(f.ys[0]).toBeCloseTo(parado(f.valor, f.valor), 6);
  });

  it("metade e chamar: o desfazer, o dominó, as reservas e os bytes são os do texto", () => {
    const [viagem, recuo] = cercas(metade);
    expect(motorDe(metade).rodar("saga").codigo).toEqual(viagem);
    expect(motorDe(metade).rodar("domino").codigo).toEqual(recuo);
    fotos(metade, "domino").forEach((f, i) => {
      const [, quem, ponto] = /^(\w) volta a (\d+)$/.exec(recuo![i]!)!;
      expect(campo(f, "Volta ao instante", quem!)).toBe(ponto);
    });
    expect(valor(fotos(metade, "sem").at(-1)!, "cobrado")).toBe("100");
    expect(valor(fotos(metade, "chave").at(-1)!, "cobrado")).toBe("50");

    const [semLembrar, lembrando] = linhas(chamar, /^\| a volta se perdeu, uma vez \| ([\d*]+) \| ([\d*]+) \|$/gm)[0]!;
    expect(valor(fotos(chamar, "volta").at(-1)!, "reservas")).toBe(semLembrar);
    expect(valor(fotos(chamar, "lembra").at(-1)!, "reservas")).toBe(lembrando);
    expect(valor(fotos(chamar, "ida").at(-1)!, "reservas")).toBe(linhas(chamar, /^\| a ida se perdeu, uma vez \| (\d) \|/gm)[0]![0]);
    const b = Buffer.alloc(4);
    b.writeUInt32BE(258);
    const trocado = fotos(chamar, "bytes").find((f) => f.falha)!;
    expect(valor(trocado, "bytes")).toBe([...b].join(" "));
    expect(valor(trocado, "leu")).toBe(String(b.readUInt32LE()));
    expect(trocado.falha).toContain(String(b.readUInt32LE()));
    expect(texto(chamar)).toContain(`vira **${b.readUInt32LE().toLocaleString("pt-BR")}**`);
  });

  it("recado: o boato, a fila e a reserva são os do texto", () => {
    const [rodadas] = linhas(recado, /^\| Rodada \| (.+) \|$/gm);
    const [sabem] = linhas(recado, /^\| Sabem \| (.+) \|$/gm);
    const boato = regua(recado, "boato").map((f) => f.ys[0]!);
    expect(rodadas![0]!.split(" | ").map((n) => boato[Number(n)])).toEqual(sabem![0]!.split(" | ").map(Number));
    expect(boato).toHaveLength(13);
    // Cada rodada, no máximo, dobra; e as mensagens somam quem já sabia.
    boato.forEach((n, i) => i && expect(n).toBeLessThanOrEqual(2 * boato[i - 1]!));
    expect(regua(recado, "boato").at(-1)!.barras[1]!.valor).toBe(String(boato.slice(0, -1).reduce((a, n) => a + n, 0)));
    expect(regua(recado, "dois").find((f) => f.valor === 3)!.ys).toEqual([360]);
    expect(regua(recado, "tres").map((f) => f.ys[0])).toEqual([360, 180, 0, 0, 0, 0, 0]);
    const atrasos = /levaram ([\d, e]+) ms/
      .exec(texto(recado))![1]!
      .split(/, | e /)
      .map(Number);
    for (const f of regua(recado, "reserva")) expect(f.ys[0]).toBe(atrasos.filter((a) => a > f.valor).length);
  });

  it("nomes: caminhos, atalhos e trocas de dono são os do texto", () => {
    const nos = /casas \*\*([\d, e]+)\*\*/
      .exec(texto(nomes))![1]!
      .split(/, | e /)
      .map(Number);
    // De outro jeito: anda casa por casa até achar alguém.
    const dono = (casa: number, vivos = nos) => {
      let c = casa % 64;
      while (!vivos.includes(c)) c = (c + 1) % 64;
      return c;
    };
    const vizinho = valor(fotos(nomes, "vizinho").at(-1)!, "caminho")!;
    expect(texto(nomes)).toContain(`o caminho é ${vizinho}:`);
    expect(texto(nomes)).toContain(`O caminho é ${valor(fotos(nomes, "atalhos").at(-1)!, "caminho")}:`);
    const tabela = linhas(nomes, /^\| (\d+) \| (\d+) \| (\d+) \|$/gm);
    expect(tabela).toHaveLength(6);
    for (const [distancia, casa, quem] of tabela) {
      expect(dono(8 + Number(distancia))).toBe(Number(quem));
      expect(8 + Number(distancia)).toBe(Number(casa));
      expect(campo(fotos(nomes, "atalhos")[0]!, "Atalhos do 8", `a ${distancia}`)).toBe(quem);
    }
    const casas = [...Array(64).keys()];
    const sem = nos.filter((n) => n !== 52);
    const [noAnel, noResto] = [casas.filter((c) => dono(c) !== dono(c, sem)).length, casas.filter((c) => c % 9 !== c % 8).length];
    expect(valor(fotos(nomes, "sai").at(-1)!, "mudaram de dono")).toBe(`${noAnel} de 64`);
    expect(valor(fotos(nomes, "resto").at(-1)!, "mudaram de dono")).toBe(`${noResto} de 64`);
    expect(texto(nomes)).toContain(`São ${noAnel} das 64`);
    expect(texto(nomes)).toContain(`**${noResto} das 64**`);
    expect(campo(fotos(nomes, "sai").at(-1)!, "Casas de cada um", "o 59")).toBe(String(casas.filter((c) => dono(c, sem) === 59).length));
  });

  it("ver: as histórias e a sessão são as do texto, e só a 2 fica sem fila", () => {
    // Todas as filas possíveis de duas gravações e quatro leituras, sem usar a cena.
    const temFila = (historia: string[]) => {
      const gente = historia.map((l) => l.split(": ")[1]!.split(", "));
      const tentar = (pos: number[], x: string): boolean =>
        pos.every((p, i) => p === gente[i]!.length) ||
        gente.some((g, i) => {
          const passo = g[pos[i]!];
          if (!passo) return false;
          const [op, , v] = passo.split(" ");
          return (
            (op === "g" || v === x) &&
            tentar(
              pos.map((p, j) => p + (j === i ? 1 : 0)),
              op === "g" ? v! : x,
            )
          );
        });
      return tentar(
        gente.map(() => 0),
        "0",
      );
    };
    const [, dois, tres, , , sessao] = cercas(ver);
    expect([temFila(dois!), temFila(tres!)]).toEqual([false, true]);
    expect(motorDe(ver).rodar("semFila").codigo.slice(0, 2)).toEqual(dois!.slice(2));
    expect(motorDe(ver).rodar("sessao").codigo).toEqual(sessao);
    expect(fotos(ver, "sessao").findIndex((f) => f.falha)).toBe(2);
    expect(fotos(ver, "fila").at(-1)!.falha).toBeNull();
    expect(valor(fotos(ver, "numero").at(-1)!, "leu")).toBe("5");
  });

  it("pasta e provar: a lista, a validade e as respostas da porta são as do texto", () => {
    expect(campo(fotos(pasta, "perde").at(-1)!, "No servidor", "lista")).toBe("Vidas Secas");
    expect(cercas(pasta)[0]!.at(-1)).toContain("Vidas Secas");
    expect(campo(fotos(pasta, "confere").at(-1)!, "No servidor", "lista")).toBe("Iracema, Vidas Secas");
    const tabela = linhas(pasta, /^\| (\d+) \| (origem|cópia|conferida) \| ([\d*]+) \|$/gm);
    expect(fotos(pasta, "validade").map((f) => ["segundo", "veio de", "versão vista"].map((n) => valor(f, n)))).toEqual(tabela);
    const daPorta = cercas(provar)[0]!.map((l) => l.split(" -> ")[1]!);
    const vistas = fotos(provar, "tentar").map((f) => valor(f, "resposta")!);
    expect(new Set(vistas)).toHaveLength(5);
    for (const r of vistas)
      expect(
        daPorta.some((d) => d.startsWith(r)),
        r,
      ).toBe(true);
  });

  it("toda cena de erro mostra uma falha só, e as réguas cabem no celular", () => {
    let passos = 0;
    for (const slug of [bit, vez, chefe, horas, metade, chamar, nomes, ver, pasta, provar])
      for (const nome of motorDe(slug).cenas) {
        const { titulo } = motorDe(slug).rodar(nome);
        passos += fotos(slug, nome).length;
        expect(fotos(slug, nome).filter((f) => f.falha).length, `${slug}: ${nome}`).toBe(titulo.startsWith("Erro: ") ? 1 : 0);
        for (const f of fotos(slug, nome)) expect(f.texto.length, f.texto).toBeLessThanOrEqual(110);
      }
    let posicoes = 0;
    for (const slug of [muitos, copias, recado])
      for (const nome of motorDe(slug).cenas) {
        const cena = regua(slug, nome);
        // Um gráfico sem altura nenhuma não se desenha.
        expect(new Set(cena.flatMap((f) => f.ys)).size, nome).toBeGreaterThan(1);
        for (const f of cena) {
          posicoes++;
          expect(`${f.rotulo}. ${f.texto}`.length, f.texto).toBeLessThanOrEqual(135);
          expect(JSON.stringify(f), nome).not.toMatch(/NaN|Infinity|undefined/);
          for (const b of f.barras) expect(b.largura >= 0 && b.largura <= 1, `${nome}: ${b.valor}`).toBe(true);
        }
      }
    expect({ passos, posicoes }).toEqual({ passos: 164, posicoes: 96 });
  });
});

describe("começo de cada cena", () => {
  it("toda cena com régua começa num valor que existe", () => {
    let cenas = 0;
    for (const { slug } of lab.demonstracoes)
      if (fs.existsSync(`${CONTENT}/learn-tech/laboratorio/${slug}/contas.js`)) {
        const motor = motorDe(slug);
        for (const nome of motor.cenas) {
          const { inicio, fotos } = motor.rodar(nome) as unknown as { inicio?: number; fotos: unknown[] };
          if (inicio === undefined) continue;
          cenas++;
          expect(inicio >= 0 && inicio < fotos.length, `${slug}: ${nome}`).toBe(true);
        }
      }
    expect(cenas).toBeGreaterThan(150);
  });
});

describe("linha de código na tela estreita", () => {
  const comCodigo = lab.demonstracoes.filter((d) =>
    /id="codigo"/.test(fs.readFileSync(`${CONTENT}/learn-tech/laboratorio/${d.slug}/index.html`, "utf8")),
  );

  it("nas 86 demonstrações com código, o sinal fica inteiro e o texto não ganha caractere", () => {
    expect(comCodigo).toHaveLength(86);
    for (const { slug } of comCodigo) {
      const js = fs.readFileSync(`${CONTENT}/learn-tech/laboratorio/${slug}/pagina.js`, "utf8");
      const fonte = /function linhaDeCodigo[\s\S]*?\n}\n/.exec(js)?.[0];
      expect(fonte, slug).toBeDefined();
      expect(js.split("linhaDeCodigo(").length - 1, slug).toBe(2);
      expect(fs.readFileSync(`${CONTENT}/learn-tech/laboratorio/${slug}/index.html`, "utf8"), slug).toContain(
        ".junto { white-space:nowrap; }",
      );
      type No = string | { tag: string; texto: string; classe?: string; filhos: No[]; append: (...n: No[]) => void };
      const criar = (tag: string, texto = "", classe = ""): No => {
        const filhos: No[] = [];
        return { tag, texto, classe, filhos, append: (...n) => void filhos.push(...n) };
      };
      const linha = new Function("criar", "document", `${fonte}return linhaDeCodigo;`)(criar, { createElement: criar });
      const partes = (t: string) =>
        (linha(t).filhos as No[]).map((n) => (typeof n === "string" ? n : n.tag === "wbr" ? "¦" : `[${n.texto}]`)).join("");
      expect(partes("while (p->prox && i-- >= 0) v.push(3.5);")).toBe("while (p¦[->]prox [&&] i[--] [>=] 0) v¦.push(3.5);");
      expect(partes(" ")).toBe(" ");
    }
  });
});

describe("código que o navegador lê", () => {
  it("não usa (?<=…) nem (?<!…): no Safari anterior ao 16.4, o arquivo inteiro deixa de rodar", () => {
    const arquivos = fs
      .readdirSync(path.join(CONTENT, "learn-tech"), { recursive: true, encoding: "utf8" })
      .filter((n) => n.endsWith(".js"));
    expect(arquivos.length).toBeGreaterThan(60);
    for (const n of arquivos) {
      const codigo = fs.readFileSync(path.join(CONTENT, "learn-tech", n), "utf8").replace(/^\s*\/\/.*$/gm, "");
      expect(codigo, n).not.toMatch(/\(\?<[=!]/);
    }
  });
});

/* Nestas demonstrações, cada foto é um valor da régua: a conta de cada uma é conferida aqui por outro caminho. */
describe("Contas do dia a dia", () => {
  interface Cena {
    inicio: number;
    controle: string;
    legenda: string;
    fotos: {
      valor: number;
      rotulo: string;
      texto: string;
      conta: string[];
      barras: { valor: string; largura: number }[];
      ys: (number | null)[];
    }[];
  }
  const slugs = [
    "quanto-custa-a-viagem",
    "dez-por-cento-de-que",
    "mais-gente-menos-dias",
    "o-preco-de-pagar-depois",
    "o-preco-que-rende-mais",
  ];
  const cena = (slug: string, nome: string) => motorDe(slug).rodar(nome) as unknown as Cena;
  const em = (slug: string, nome: string, valor: number) => cena(slug, nome).fotos.find((f) => f.valor === valor)!;

  it("toda posição tem rótulo, conta, texto que cabe no celular e barra dentro do trilho", () => {
    for (const slug of slugs)
      for (const nome of motorDe(slug).cenas) {
        const c = cena(slug, nome);
        expect(c.fotos[c.inicio], nome).toBeDefined();
        expect(c.legenda.length, nome).toBeGreaterThan(5);
        for (const f of c.fotos) {
          expect(`${f.rotulo}. ${f.texto}`.length, `${nome}: ${f.texto}`).toBeLessThanOrEqual(135);
          expect(JSON.stringify(f), nome).not.toMatch(/NaN|Infinity|undefined/);
          // O motor não corta a barra: se o valor passar do máximo da cena, a largura passa de 1.
          expect(f.barras.length, nome).toBeGreaterThan(0);
          for (const b of f.barras) expect(b.largura >= 0 && b.largura <= 1, `${nome}: ${b.valor}`).toBe(true);
        }
      }
  });

  it("os números de cada capítulo aparecem na posição certa", () => {
    expect(em("quanto-custa-a-viagem", "musicos", 60).ys).toEqual([3900, 3900]);
    expect(em("quanto-custa-a-viagem", "empresas", 300).ys).toEqual([2700, 2700]);
    expect(em("dez-por-cento-de-que", "vaievolta", 10).ys[0]).toBeCloseTo(198, 9);
    expect(em("dez-por-cento-de-que", "desfazer", 100).ys[0]).toBe(50);
    expect(em("mais-gente-menos-dias", "inversa", 4).ys).toEqual([15]);
    expect(em("mais-gente-menos-dias", "maquinas", 12).ys).toEqual([10, 5]);
    expect(em("o-preco-de-pagar-depois", "juros", 48).ys[0]).toBeCloseTo(10401.27, 2);
    expect(em("o-preco-de-pagar-depois", "parcela", 100).ys).toEqual([null]);
    const taxa = cena("o-preco-de-pagar-depois", "taxa").fotos;
    expect(taxa.filter((f) => f.ys[0]! < 0).at(-1)!.valor).toBe(2.6);
    const festa = cena("o-preco-que-rende-mais", "ingresso").fotos;
    expect(Math.max(...festa.map((f) => f.ys[0]!))).toBe(1350);
    expect(festa.filter((f) => f.ys[0]! >= 1200).map((f) => f.valor)).toEqual([10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]);
  });
});

/* Os números de cada capítulo, conferidos por outro caminho: fórmula, busca à mão ou todas as ordens. */
describe("Algoritmos e Complexidade", () => {
  interface Regua {
    inicio: number;
    fotos: { valor: number; rotulo: string; texto: string; barras: { valor: string; largura: number }[]; ys: number[] }[];
  }
  interface Passo {
    fotos: { saida: { nome: string; valor: string }[]; desenho: { nos: object[]; descricao: string } | null }[];
  }
  const regua = (slug: string, nome: string) => motorDe(slug).rodar(nome) as unknown as Regua;
  const saida = (slug: string, nome: string) =>
    Object.fromEntries((motorDe(slug).rodar(nome) as unknown as Passo).fotos.at(-1)!.saida.map((s) => [s.nome, s.valor]));
  const comRegua = ["a-mesma-resposta-com-menos-contas", "o-que-acontece-quando-dobra", "jogar-metade-fora"] as const;

  it("toda posição da régua tem texto que cabe no celular e barra dentro do trilho", () => {
    for (const slug of comRegua)
      for (const nome of motorDe(slug).cenas)
        for (const f of regua(slug, nome).fotos) {
          expect(`${f.rotulo}. ${f.texto}`.length, `${nome}: ${f.texto}`).toBeLessThanOrEqual(135);
          expect(JSON.stringify(f), nome).not.toMatch(/NaN|Infinity|undefined/);
          expect(f.barras.length, nome).toBeGreaterThan(0);
          for (const b of f.barras) expect(b.largura >= 0 && b.largura <= 1, `${nome}: ${b.valor}`).toBe(true);
        }
  });

  it("as réguas seguem as fórmulas dos capítulos em toda posição", () => {
    const formulas: [string, string, (v: number) => number[]][] = [
      [comRegua[0], "semana", (v) => [7 * v, 365 + v]],
      [comRegua[0], "ano", (v) => [365 * v, 365 + v]],
      [comRegua[0], "tamanho", (v) => [10 * v, 375]],
      [comRegua[1], "dois", (v) => [v * v]],
      [comRegua[1], "escolhas", (v) => [2 ** v]],
      [comRegua[1], "teto", (v) => [3 * v * v + 50 * v + 200, 4 * v * v]],
      [comRegua[2], "tamanho", (v) => [Math.floor(Math.log2(v)) + 1]],
      [comRegua[2], "ladosDois", (v) => [2 * v - 1, v]],
    ];
    for (const [slug, nome, conta] of formulas)
      for (const f of regua(slug, nome).fotos) expect(f.ys, `${nome} em ${f.valor}`).toEqual(conta(f.valor));
    expect(regua(comRegua[2], "fronteira").fotos.find((f) => f.valor === 90)!.ys).toEqual([4, 7]);
  });

  it("os passos terminam nos números dos capítulos", () => {
    expect(saida("caixa-dentro-de-caixa", "torre")).toEqual({ Movimentos: String(2 ** 3 - 1) });
    expect(saida("caixa-dentro-de-caixa", "peso")["Maior pilha até aqui"]).toBe("3");
    expect(saida("procurar-descendo", "misturada").Altura).toBe("4");
    expect(saida("procurar-descendo", "emOrdem").Altura).toBe("8");
    expect(saida("procurar-descendo", "procurar").Olhadas).toBe("3");
    expect(saida("a-arvore-que-nao-entorta", "sem").Altura).toBe("7");
    expect(saida("a-arvore-que-nao-entorta", "com")).toEqual({ Altura: "3", Giros: "4" });
    expect(saida("pontos-e-ligacoes", "largura")["Visitados, em ordem"]).toBe("A, B, C, D, E, F");
    expect(saida("pontos-e-ligacoes", "profundidade")["Visitados, em ordem"]).toBe("A, B, D, F, C, E");
    expect(saida("pontos-e-ligacoes", "pontas")["Soma dos graus"]).toBe(String(2 * 5));
  });

  it("a melhor volta é a menor entre todas as ordens, e a do mais próximo não é", () => {
    const descricoes = (motorDe("o-caminho-mais-barato-e-a-volta-completa").rodar("proximo") as unknown as Passo).fotos
      .map((f) => f.desenho!.descricao)
      .join(" ");
    const ruas = new Map<string, number>();
    for (const [, a = "", b = "", m] of descricoes.matchAll(/([\p{L} ]+?) e ([\p{L} ]+?), (\d+)/gu)) {
      const [de, para] = [a.trim(), b.trim()];
      ruas.set(`${de}|${para}`, Number(m)).set(`${para}|${de}`, Number(m));
    }
    const lugares = [...new Set([...ruas.keys()].map((r) => r.split("|")[0] ?? ""))].filter((l) => l !== "Depósito");
    expect(lugares).toHaveLength(4);
    const ordens = (xs: string[]): string[][] =>
      xs.length ? xs.flatMap((x) => ordens(xs.filter((y) => y !== x)).map((o) => [x, ...o])) : [[]];
    const voltas = ordens(lugares).map((o) =>
      ["Depósito", ...o, "Depósito"].reduce((t, l, i, v) => t + (i ? ruas.get(`${v[i - 1]}|${l}`)! : 0), 0),
    );
    expect(voltas).toHaveLength(24);
    expect(saida("o-caminho-mais-barato-e-a-volta-completa", "melhor").Minutos).toBe(String(Math.min(...voltas)));
    expect(saida("o-caminho-mais-barato-e-a-volta-completa", "proximo").Minutos).toBe("57");
  });
});

/* O texto que sai de cada peça foi conferido no terminal, com LC_ALL=C e o mesmo registro. */
describe("DOS, UNIX e Linux", () => {
  const motor = motorDe("dos-unix-e-linux-tres-decisoes-antigas-que-voce-usa-hoje");
  const fotos = (nome: string) =>
    motor.rodar(nome).fotos as unknown as { rotulo: string; texto: string; conta: string[]; barras: { largura: number }[] }[];
  const fim = (nome: string) => fotos(nome).at(-1)!.conta;

  it("cada fila de peças termina com a saída do terminal", () => {
    expect(fim("certa")).toEqual(["$ grep ERRO registro.txt | sort | uniq -c | sort -rn", "3 ERRO rede", "2 ERRO disco"]);
    expect(fim("semOrdenar")).toEqual([
      "$ grep ERRO registro.txt | uniq -c | sort -rn",
      "2 ERRO rede",
      "1 ERRO rede",
      "1 ERRO disco",
      "1 ERRO disco",
    ]);
    expect(fim("semFiltrar")).toEqual(["$ sort registro.txt | uniq -c | sort -rn", "3 ERRO rede", "2 ok", "2 ERRO disco"]);
    expect(fim("soUma").slice(1)).toEqual(["3 ERRO rede"]);
  });

  it("todo passo tem texto que cabe no celular e barra dentro do trilho", () => {
    for (const nome of motor.cenas)
      for (const f of fotos(nome)) {
        expect(`${f.rotulo}. ${f.texto}`.length, f.texto).toBeLessThanOrEqual(135);
        for (const b of f.barras) expect(b.largura > 0 && b.largura <= 1, f.rotulo).toBe(true);
      }
  });
});

/* O que o programa da época responde foi conferido rodando os originais, fora daqui. */
describe("Algoritmos (IF)", () => {
  const slugs = ["o-programa-rodou-esta-certo", "o-dado-viciado", "do-enunciado-ao-programa-uma-eleicao"];
  const cena = (slug: string, nome: string) =>
    motorDe(slug).rodar(nome).fotos as unknown as {
      valor: number;
      rotulo: string;
      texto: string;
      conta: string[];
      barras: { valor: string; largura: number }[];
      ys: (number | null)[];
    }[];

  it("toda posição tem texto que cabe no celular e barra dentro do trilho", () => {
    for (const slug of slugs)
      for (const nome of motorDe(slug).cenas)
        for (const f of cena(slug, nome)) {
          expect(`${f.rotulo}. ${f.texto}`.length, f.texto).toBeLessThanOrEqual(135);
          expect(JSON.stringify(f), nome).not.toMatch(/NaN|Infinity|undefined/);
          for (const b of f.barras) expect(b.largura >= 0 && b.largura <= 1, `${nome}: ${b.valor}`).toBe(true);
        }
  });

  it("só passa no teste o valor em que o erro não aparece", () => {
    const passam = (nome: string) =>
      cena(slugs[0]!, nome)
        .filter((f) => !f.texto.startsWith("Achou"))
        .map((f) => f.valor);
    expect(passam("raizes")).toEqual([1]);
    expect(passam("juizes")).toEqual([0]);
    expect(passam("quadrado")).toEqual([4]);
    expect(passam("copias")).toEqual([10, 20]);
  });

  it("o dado: quatro faces com duas entradas, e o resto honesto só nos múltiplos de 6", () => {
    expect(
      cena(slugs[1]!, "dezValores")
        .at(-1)!
        .barras.map((b) => parseInt(b.valor, 10)),
    ).toEqual([2, 2, 2, 2, 1, 1]);
    const honestos = cena(slugs[1]!, "quantosValores").filter((f) => f.ys[0] === f.ys[1]);
    expect(honestos.map((f) => f.valor)).toEqual([6, 12, 18, 24, 30, 36]);
    for (const [nome, um, seis] of [
      ["jogarViciado", 0.2, 0.1],
      ["jogarHonesto", 1 / 6, 1 / 6],
    ] as const) {
      const fim = cena(slugs[1]!, nome).at(-1)!.ys;
      expect(Math.abs(fim[0]! - um)).toBeLessThan(400 / 60000);
      expect(Math.abs(fim[1]! - seis)).toBeLessThan(400 / 60000);
    }
  });

  it("a eleição: vencedor, empate, sem votos válidos e o que vem depois do 9", () => {
    const fim = (nome: string) => cena(slugs[2]!, nome).at(-1)!.conta[1];
    expect(fim("venceu")).toBe("resultado: venceu José");
    expect(fim("empate")).toBe("resultado: empate");
    expect(fim("semValidos")).toBe("resultado: sem votos válidos");
    expect(cena(slugs[2]!, "depoisDoFim").at(-1)!.ys).toEqual([1, 0]);
    expect(cena(slugs[2]!, "lista").at(-1)!.conta).toEqual(["certa: 1; 2; 1; 5", "programa: 2; 1; 5; 9"]);
  });
});

/* Os números de cada capítulo, conferidos por outro caminho: contagem, fórmula fechada ou todas as divisões. */
describe("Análise de Dados", () => {
  interface Regua {
    fotos: { valor: number; rotulo: string; texto: string; conta: string[]; barras: { valor: string; largura: number }[]; ys: number[] }[];
  }
  interface Passo {
    fotos: { saida: { nome: string; valor: string }[]; fileiras: { itens: object[] }[] }[];
  }
  const fotos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as Regua).fotos;
  const em = (slug: string, nome: string, valor: number) => {
    const foto = fotos(slug, nome).find((f) => Math.abs(f.valor - valor) < 1e-9);
    if (!foto) throw new Error(`${nome} não tem a posição ${valor}`);
    return foto;
  };
  const comRegua = [
    "o-cliente-do-meio",
    "um-desenho-antes-da-conta",
    "separar-antes-de-comparar",
    "perguntar-a-poucos",
    "quanto-pode-ser-sorte",
    "a-promocao-funcionou",
    "uma-reta-entre-os-pontos",
    "do-numero-a-decisao",
  ] as const;

  it("toda posição da régua tem texto que cabe no celular e barra dentro do trilho", () => {
    for (const slug of comRegua)
      for (const nome of motorDe(slug).cenas)
        for (const f of fotos(slug, nome)) {
          expect(`${f.rotulo}. ${f.texto}`.length, `${nome}: ${f.texto}`).toBeLessThanOrEqual(135);
          expect(JSON.stringify(f), nome).not.toMatch(/NaN|Infinity|undefined/);
          expect(f.barras.length, nome).toBeGreaterThan(0);
          for (const b of f.barras) expect(b.largura >= 0 && b.largura <= 1, `${nome}: ${b.valor}`).toBe(true);
        }
  });

  it("as réguas seguem as fórmulas dos capítulos em toda posição", () => {
    const formulas: [string, string, (v: number) => number[]][] = [
      [comRegua[0], "centro", (v) => [(110 + v) / 10, 12]],
      [comRegua[0], "alarme", (v) => [v, 20.375]],
      [comRegua[1], "eixo", (v) => [(10200 - v) / (10000 - v)]],
      [comRegua[1], "area", (v) => [v * v, v]],
      [comRegua[2], "mistura", (v) => [25 + v / 2, 41]],
      [comRegua[2], "igual", (v) => [25 + v / 2, 30 + (55 * v) / 100]],
      [comRegua[3], "recusa", (v) => [60, 30 + (30 * v) / 200]],
      [comRegua[4], "zero", (v) => [300 / v]],
      [comRegua[5], "testes", (v) => [100 * (1 - 0.95 ** v)]],
    ];
    for (const [slug, nome, conta] of formulas)
      for (const f of fotos(slug, nome)) {
        const esperado = conta(f.valor);
        expect(f.ys, nome).toHaveLength(esperado.length);
        esperado.forEach((n, i) => expect(f.ys[i], `${nome} em ${f.valor}`).toBeCloseTo(n, 6));
      }
  });

  it("a faxina separa quatro linhas limpas e três dúvidas, e a conversa devolve duas", () => {
    const ultima = (nome: string) => (motorDe("o-caderno-da-papelaria").rodar(nome) as unknown as Passo).fotos.at(-1)!;
    expect(ultima("faxina").fileiras.map((l) => l.itens.length)).toEqual([0, 4, 3]);
    expect(ultima("faxina").saida.map((s) => s.valor)).toEqual(["71,70", "4.083,70"]);
    expect(ultima("respostas").fileiras.map((l) => l.itens.length)).toEqual([6, 1]);
    expect(ultima("respostas").saida.map((s) => s.valor)).toEqual(["87,70"]);
    expect(ultima("zero").saida.map((s) => s.valor)).toEqual(["3,00", "2,25"]);
  });

  it("o intervalo da média bate com a tabela t e com o capítulo", () => {
    // Valores de t para 95%, da tabela, por quantidade de vendas.
    const tabela: [number, number][] = [
      [6, 2.571],
      [12, 2.201],
      [30, 2.045],
      [100, 1.984],
    ];
    const vendas = [18, 25, 12, 40, 22, 15, 31, 9, 27, 35, 20, 26.8];
    const media = vendas.reduce((s, x) => s + x, 0) / 12;
    const desvio = Math.sqrt(vendas.reduce((s, x) => s + (x - media) ** 2, 0) / 11);
    for (const [n, t] of tabela) {
      const [cima = 0, baixo = 0] = em("quanto-pode-ser-sorte", "quantas", n).ys;
      expect((cima - baixo) / 2, `${n} vendas`).toBeCloseTo((t * desvio) / Math.sqrt(n), 1);
    }
    expect(em("quanto-pode-ser-sorte", "quantas", 12).texto).toContain("de 17,5 a 29,3");
    const coletas = fotos("quanto-pode-ser-sorte", "coletas");
    expect(coletas.filter((f) => f.ys[1]! > 0 || f.ys[0]! < 0)).toHaveLength(2);
  });

  it("a linha cinza dos gráficos da pesquisa é o valor certo", () => {
    for (const f of fotos("perguntar-a-poucos", "sorteio")) expect(f.ys[0]! > 0 && f.ys[1]! < 0, f.rotulo).toBe(true);
    for (const f of fotos("perguntar-a-poucos", "pagina")) expect((f.ys[0]! + f.ys[1]!) / 2, f.rotulo).toBeCloseTo(80.8 - 35.9, 6);
  });

  it("as embaralhadas chegam perto da conta com todas as divisões dos 24 dias", () => {
    const dias = [14, 18, 11, 20, 16, 13, 19, 15, 17, 12, 21, 16, 12, 15, 10, 13, 17, 11, 14, 9, 13, 16, 12, 14];
    const total = dias.reduce((s, x) => s + x, 0);
    // jeitos[k][s]: de quantos jeitos se escolhem k dias que somam s.
    const jeitos = Array.from({ length: 13 }, () => new Array<number>(total + 1).fill(0));
    jeitos[0]![0] = 1;
    for (const d of dias) for (let k = 12; k > 0; k--) for (let s = total; s >= d; s--) jeitos[k]![s]! += jeitos[k - 1]![s - d]!;
    const doze = jeitos[12]!;
    const todas = doze.reduce((s, x) => s + x, 0);
    expect(todas).toBe(2704156);
    // Com 10 mil sorteios, a proporção fica a menos de três desvios da exata.
    for (const diferenca of [2, 2.5, 3, 4]) {
      const exato = doze.reduce((t, n, s) => (Math.abs(2 * s - total) / 12 >= diferenca - 1e-9 ? t + n : t), 0) / todas;
      const vista = em("a-promocao-funcionou", "tamanho", diferenca).ys[0]! / 100;
      expect(Math.abs(vista - exato), `diferença de ${diferenca}`).toBeLessThan(3 * Math.sqrt((exato * (1 - exato)) / 10000));
    }
    expect(em("a-promocao-funcionou", "embaralhar", 10000).conta[1]).toBe("valor-p = 0,019");
    expect(em("a-promocao-funcionou", "dias", 3).ys[0]).toBeCloseTo(10, 9);
  });

  it("o ponto mais baixo da curva dos erros fica em 0,91, e o melhor pedido é 84", () => {
    const curva = fotos("uma-reta-entre-os-pontos", "inclinacao");
    const menor = curva.reduce((a, b) => (b.ys[0]! < a.ys[0]! ? b : a));
    expect(menor.valor).toBeCloseTo(0.91, 9);
    expect(menor.texto).toContain("É a reta que erra menos");
    const pedidos = fotos("do-numero-a-decisao", "pedido");
    expect(pedidos.reduce((a, b) => (b.ys[0]! > a.ys[0]! ? b : a)).valor).toBe(84);
    expect([60, 70, 80, 90, 100].map((v) => em("do-numero-a-decisao", "pedido", v).ys.map(Math.round))).toEqual([
      [420, 420],
      [472, 391],
      [493, 351],
      [483, 311],
      [446, 271],
    ]);
  });
});

describe("Lógica Computacional", () => {
  const [bases, volta, frase] = ["o-mesmo-numero-com-outra-roupa", "somar-ate-dar-a-volta", "da-frase-ao-circuito"] as const;
  const cena = (slug: string, nome: string) =>
    motorDe(slug).rodar(nome).fotos as unknown as {
      valor: number;
      rotulo: string;
      texto: string;
      conta: string[];
      barras: { valor: string; largura: number }[];
      ys: number[];
    }[];

  it("toda posição tem texto que cabe no celular e barra dentro do trilho", () => {
    for (const slug of [bases, volta, frase])
      for (const nome of motorDe(slug).cenas)
        for (const f of cena(slug, nome)) {
          expect(`${f.rotulo}. ${f.texto}`.length, f.texto).toBeLessThanOrEqual(135);
          expect(JSON.stringify(f), nome).not.toMatch(/NaN|Infinity|undefined/);
          for (const b of f.barras) expect(b.largura >= 0 && b.largura <= 1, `${nome}: ${b.valor}`).toBe(true);
        }
  });

  it("bases: as casas ligadas somam o número, e 200 vira 11001000", () => {
    for (const f of cena(bases, "contar")) {
      const soma = f.barras.reduce((s, b, i) => s + (b.valor === "sim" ? 32 >> i : 0), 0);
      expect(soma).toBe(f.valor);
      expect(parseInt(f.conta[0]!.split(": ")[1]!, 2)).toBe(f.valor);
    }
    expect(cena(bases, "restos").at(-1)!.conta[1]).toBe("restos até aqui: 11001000");
    expect(cena(bases, "permissao").map((f) => f.barras.map((b) => (b.valor === "sim" ? 1 : 0)).join(""))).toEqual([
      "000",
      "001",
      "010",
      "011",
      "100",
      "101",
      "110",
      "111",
    ]);
  });

  it("volta: o que fica guardado é o que o Int8Array guarda", () => {
    const oito = (n: number) => new Int8Array([n])[0];
    for (const f of cena(volta, "volta")) expect(f.ys[0]).toBe(oito(120 + f.valor));
    for (const f of cena(volta, "soma")) expect(f.ys).toEqual([oito(100 + f.valor), 100 + f.valor]);
    expect(cena(volta, "oposto").map((f) => f.ys[0])).toEqual([12, -13, -12, -7]);
    expect(cena(volta, "quantos").find((f) => f.ys[0]! >= 1000)!.valor).toBe(11);
  });

  it("frase: as tabelas-verdade, coluna por coluna", () => {
    const coluna = (nome: string, i: number) =>
      cena(frase, nome)
        .map((f) => f.barras[i]!.valor)
        .join("");
    expect([0, 1].map((i) => coluna("alarme", i))).toEqual(["01010111", "00000111"]);
    expect([0, 1, 2].map((i) => coluna("deMorgan", i))).toEqual(["1110", "1000", "1110"]);
    expect([0, 1, 2].map((i) => coluna("promessa", i))).toEqual(["1101", "1011", "1101"]);
    expect([0, 1].map((i) => coluna("somador", i))).toEqual(["01101001", "00010111"]);
  });

  it("frase: a grade repete as barras de cada linha e marca onde as regras se separam", () => {
    type Grade = { regras: { rotulo: string; casas: number[] }[]; separa: boolean[] };
    const separadas: Record<string, number[]> = { alarme: [2, 4], deMorgan: [2, 3], promessa: [2, 3], somador: [] };
    for (const [nome, linhas] of Object.entries(separadas))
      for (const [i, f] of cena(frase, nome).entries()) {
        const { regras, separa } = (f as unknown as { grade: Grade }).grade;
        expect(regras.map((r) => String(r.casas[i]))).toEqual(f.barras.map((b) => b.valor));
        expect(separa.flatMap((s, k) => (s ? [k + 1] : []))).toEqual(linhas);
      }
  });
});

describe("Análise de Sistemas (IF)", () => {
  const [pergunta, casos, classes, movimento] = [
    "a-pergunta-que-faltou",
    "casos-de-uso-a-historia-de-cada-objetivo",
    "classes-quem-sabe-e-quem-faz",
    "o-sistema-em-movimento",
  ] as const;
  const cena = (slug: string, nome: string) =>
    motorDe(slug).rodar(nome).fotos as unknown as {
      valor: number;
      rotulo: string;
      texto: string;
      conta: string[];
      barras: { valor: string; largura: number }[];
      ys: number[];
      grade?: { regras: { casas: number[] }[] };
    }[];

  it("toda posição tem texto que cabe no celular e barra dentro do trilho", () => {
    for (const slug of [pergunta, casos, classes, movimento])
      for (const nome of motorDe(slug).cenas)
        for (const f of cena(slug, nome)) {
          expect(`${f.rotulo}. ${f.texto}`.length, f.texto).toBeLessThanOrEqual(135);
          expect(JSON.stringify(f), nome).not.toMatch(/NaN|Infinity|undefined/);
          for (const b of f.barras) expect(b.largura >= 0 && b.largura <= 1, `${nome}: ${b.valor}`).toBe(true);
        }
  });

  it("pergunta: 13 letras ou 16 sinais, a décima placa no 3º dia, e o preço de 41,20", () => {
    const fim = cena(pergunta, "letra").at(-1)!;
    expect(fim.ys).toEqual([13, 16]);
    expect(fim.conta.join()).toMatch(/41,20.*42,40/);
    expect(cena(pergunta, "fila").find((f) => f.valor === 9)!.ys).toEqual([3, 1]);
    expect(cena(pergunta, "semana").map((f) => f.ys[0])).toEqual([3, 3, 5, 5, 5, 4, 3]);
    expect(cena(pergunta, "aumento").at(-1)!.ys).toEqual([4120, 4800 + 520]);
  });

  it("casos: só o orçamento termina sem recibo, e a metade exata serve", () => {
    expect(cena(casos, "desvios").map((f) => f.ys[0])).toEqual([7, 7, 8, 4, 8]);
    expect(cena(casos, "desvios").map((f) => f.barras[1]!.valor)).toEqual(["sim", "sim", "sim", "não", "sim"]);
    const recusados = cena(casos, "sinal").filter((f) => f.ys[0]! < f.ys[1]!);
    expect(recusados.map((f) => f.valor)).toEqual([0, 1000, 2000, 2059]);
  });

  it("classes: a décima placa sai na quinta, dia 5, e preço menos pago dá o saldo", () => {
    expect(cena(classes, "agenda")[9]!.texto).toMatch(/^Sai na quinta, 5\./);
    for (const f of cena(classes, "saldo")) expect(f.ys).toEqual([4120 - f.valor, 4120]);
    const excluir = cena(classes, "excluir");
    expect(excluir.map((f) => f.barras[0]!.valor)).toEqual(["sim", "não", "não", "sim", "sim"]);
    expect(excluir[0]!.grade!.regras[0]!.casas).toEqual([1, 0, 0, 1, 1]);
  });

  it("movimento: 5 sim e 15 não, corte e arte juntos em 90, e três combinações absurdas", () => {
    const casas = cena(movimento, "tabela");
    expect(casas.at(-1)!.ys).toEqual([5, 15]);
    expect(casas.filter((f) => f.conta[1] === "aceita").map((f) => f.conta[0])).toEqual([
      "orçada → confirmada",
      "orçada → cancelada",
      "confirmada → pronta",
      "confirmada → cancelada",
      "pronta → entregue",
    ]);
    expect(cena(movimento, "juntas").find((f) => f.valor === 50)!.ys).toEqual([90, 120]);
    const caixinhas = cena(movimento, "caixinhas");
    expect(caixinhas.filter((f) => f.barras[0]!.valor === "não")).toHaveLength(3);
    for (const [i, f] of caixinhas.entries())
      expect(f.grade!.regras.map((r) => (r.casas[i] ? "sim" : "não"))).toEqual([
        ...f.conta.map((l) => l.split(": ")[1]),
        f.barras[0]!.valor,
      ]);
  });
});

describe("Introdução à Análise de Sistemas", () => {
  interface Foto {
    texto: string;
    variaveis: { nome: string; valor: string }[];
    objetos: { classe: string; campos: { nome: string; valor: string }[] }[];
    falha: string | null;
  }
  interface Posicao {
    valor: number;
    rotulo: string;
    texto: string;
    conta: string[];
    barras: { valor: string; largura: number }[];
    ys: number[];
  }
  const [relatorio, comprar, impressora, nove, mexeu, fila, papel] = [
    "um-relatorio-que-ninguem-usa",
    "comprar-adaptar-ou-fazer",
    "a-impressora-parou-de-novo",
    "quanto-vale-um-nove",
    "quem-mexeu",
    "a-fila-nao-avisa-antes-de-explodir",
    "siga-o-papel",
  ] as const;
  const fotos = (slug: string, cena: string) => motorDe(slug).rodar(cena).fotos as unknown as Foto[];
  const regua = (slug: string, cena: string) => motorDe(slug).rodar(cena).fotos as unknown as Posicao[];
  const em = (slug: string, cena: string, v: number) => regua(slug, cena).find((f) => f.valor === v)!;
  const valor = (f: Foto, nome: string) => f.variaveis.find((v) => v.nome === nome)?.valor.replaceAll('"', "");
  const campo = (f: Foto, classe: string, nome: string) =>
    f.objetos
      .find((o) => o.classe === classe)
      ?.campos.find((c) => c.nome === nome)
      ?.valor.replaceAll('"', "");
  const texto = (slug: string) =>
    fs
      .readFileSync(`${CONTENT}/learn-tech/disciplinas-paginas/introducao-a-analise-de-sistemas/${slug}/resumo.md`, "utf8")
      .replace(/\r\n/g, "\n");
  const exercicios = (slug: string) =>
    fs.readFileSync(`${CONTENT}/learn-tech/disciplinas-paginas/introducao-a-analise-de-sistemas/${slug}/exercicios.md`, "utf8");
  const linhas = (slug: string, modelo: RegExp) =>
    [...texto(slug).matchAll(modelo)].map((m) => m.slice(1).map((c) => c.replace(/[*.]/g, "").trim()));
  const lerNumero = (t: string) => Number(t.replace(/[.%]/g, "").replace(",", "."));

  it("relatório: o aviso sai no ponto, a conferência é a da tabela e o prazo velho deixa faltar", () => {
    expect(texto(relatorio)).toContain("120 + 40 = **160**");
    const ponto = fotos(relatorio, "ponto");
    expect(ponto.map((f) => valor(f, "estoque"))).toEqual(["280", "220", "160", "100", "40", "280"]);
    // O aviso aparece na primeira vez em que o estoque está no ponto ou abaixo dele.
    expect(ponto.findIndex((f) => valor(f, "aviso") === "compre pão")).toBe(ponto.findIndex((f) => Number(valor(f, "estoque")) <= 160));
    const tabela = linhas(relatorio, /^\| \d \| (\d+) \| (\w+) \| (-?\d+) \| ([^|]+) \|$/gm);
    expect(tabela).toHaveLength(4);
    fotos(relatorio, "critica")
      .slice(0, 4)
      .forEach((f, i) => {
        expect(["dia", "item", "quantidade"].map((c) => campo(f, "Linha digitada", c))).toEqual(tabela[i]!.slice(0, 3));
        expect(valor(f, "resposta")).toBe(tabela[i]![3] === "nada" ? "guardada" : tabela[i]![3]);
      });
    expect(valor(fotos(relatorio, "critica").at(-1)!, "resposta")).toBe("são 600 mesmo?");
    expect(valor(fotos(relatorio, "critica").at(-1)!, "guardadas")).toBe("1");
    const prazo = fotos(relatorio, "prazo");
    // Seis dias de 25, com 130 no começo.
    expect(
      valor(
        prazo.find((f) => f.falha)!,
        "faltaram",
      ),
    ).toBe(String(6 * 25 - 130));
    expect(exercicios(relatorio)).toContain(`= **${valor(prazo[0]!, "ponto")}**`);
    expect(exercicios(relatorio)).toContain(`25 × 6 + 30 = **${valor(prazo.at(-1)!, "ponto")}**`);
  });

  it("comprar: os custos, os empates e as notas são os do texto", () => {
    const tabela = linhas(comprar, /^\| (?:assinar|adaptar|fazer) \| ([\d.*]{6,}) \| ([\d.*]{6,}) \|$/gm);
    expect(tabela).toHaveLength(3);
    const barras = (f: Posicao) => f.barras.map((b) => lerNumero(b.valor.replace("R$ ", "")));
    expect(barras(em(comprar, "pessoas", 10))).toEqual(tabela.map((l) => Number(l[0])));
    expect(barras(em(comprar, "pessoas", 60))).toEqual(tabela.map((l) => Number(l[1])));
    expect(barras(em(comprar, "dez", 36))).toEqual(tabela.map((l) => Number(l[0])));
    expect(barras(em(comprar, "sessenta", 36))).toEqual(tabela.map((l) => Number(l[1])));
    const [adaptar, fazer] = /adaptar empata no \*\*mês (\d+)\*\*, e fazer, no \*\*mês (\d+)\*\*/
      .exec(texto(comprar))!
      .slice(1)
      .map(Number);
    const meses = regua(comprar, "sessenta");
    expect(meses.find((f) => barras(f)[0]! >= barras(f)[1]!)!.valor).toBe(adaptar);
    expect(meses.find((f) => barras(f)[0]! >= barras(f)[2]!)!.valor).toBe(fazer);
    expect(meses.find((f) => f.texto.startsWith("Adaptar já"))!.valor).toBe(adaptar);
    expect(meses.find((f) => f.texto.startsWith("Assinar virou"))!.valor).toBe(fazer);
    for (const f of regua(comprar, "dez")) expect(Math.min(...barras(f))).toBe(barras(f)[0]);
    const vira = regua(comprar, "pessoas").find((f) => f.texto.includes("adaptar sai"))!;
    expect(exercicios(comprar)).toContain(`com **${vira.valor}** pessoas`);
    const total = linhas(comprar, /^\| \*\*Total\*\* \| 10 \| (\S+) \| (\S+) \| (\S+) \|$/gm)[0]!;
    expect(em(comprar, "peso", 2).barras.map((b) => b.valor)).toEqual(total);
    for (const f of regua(comprar, "peso")) {
      const notas = f.barras.map((b) => Number(b.valor));
      const venceram = ["assinar", "adaptar", "fazer"].filter((_, i) => notas[i] === Math.max(...notas));
      expect(f.texto).toMatch(new RegExp(`^(Ganha|Empate entre) ${venceram.join(" e ")}\\.`));
    }
  });

  it("impressora: a ordem, as somas do mês e o teste comparado são os do texto", () => {
    const chamados = linhas(impressora, /^\| ([^|]+) \| 8h\d\d \| (\d) \| (\d) \| (\d) \|$/gm);
    expect(chamados).toHaveLength(5);
    fotos(impressora, "fila")
      .slice(0, 5)
      .forEach((f, i) => {
        const [, impacto, urgencia, prioridade] = chamados[i]!;
        expect(valor(f, "conta")).toBe(`${impacto} + ${urgencia} − 1 = ${prioridade}`);
      });
    expect(texto(impressora)).toContain(`A ordem: ${valor(fotos(impressora, "fila").at(-1)!, "fila")!.replace(/, (\w+)$/, ", $1")}.`);
    const causas = linhas(impressora, /^\| ([a-zã]+) \| (\d+) \| (\d+) \| (\d+) \|$/gm);
    const mes = fotos(impressora, "causas").at(-1)!;
    expect(causas).toHaveLength(5);
    for (const [causa, vezes, cada, total] of causas) {
      expect(Number(vezes) * Number(cada)).toBe(Number(total));
      expect(campo(mes, "Minutos no mês", causa!)).toBe(total);
    }
    expect(texto(impressora)).toContain("720 dos 1.140 minutos");
    expect(["chamados", "minutos", "lentidão e rede"].map((n) => valor(mes, n))).toEqual(["40", "1140", "720 de 1140"]);
    const rolo = fotos(impressora, "rolo");
    expect(valor(rolo.at(-1)!, "conclusão")).toBe("não dá para dizer");
    expect(exercicios(impressora)).toContain(`de 9 para ${campo(rolo.at(-1)!, "Chamados por mês", "sem o rolo")}`);
  });

  it("nove: os minutos, a corrente, a reserva e o conserto são os do texto", () => {
    const tabela = linhas(nove, /^\| (99[\d,]*)% \| ([\d,]+) minutos/gm);
    expect(tabela).toHaveLength(3);
    for (const [no, minutos] of tabela) expect(em(nove, "noves", lerNumero(no!)).ys[0]).toBeCloseTo(lerNumero(minutos!), 6);
    expect(em(nove, "noves", 99.5).ys[0]).toBeCloseTo(216, 6);
    // Conta de fora: soma, estado por estado, a chance de haver alguma peça parada.
    const parada = (n: number, p: number, para: (vivas: number) => boolean) =>
      [...Array(2 ** n).keys()].reduce((s, m) => {
        const vivas = [...m.toString(2)].filter((b) => b === "1").length;
        return para(vivas) ? s + p ** vivas * (1 - p) ** (n - vivas) : s;
      }, 0) * 43200;
    for (const f of regua(nove, "corrente"))
      expect(f.ys[0]).toBeCloseTo(
        parada(f.valor, 0.999, (v) => v < f.valor),
        6,
      );
    for (const f of regua(nove, "reserva"))
      expect(f.ys[0]).toBeCloseTo(
        parada(f.valor, 0.99, (v) => v === 0),
        6,
      );
    expect(em(nove, "corrente", 4).conta[0]).toContain("99,60%");
    expect(texto(nove)).toContain("1 − 0,01 × 0,01 = **99,99%**");
    expect(em(nove, "reserva", 2).conta[0]).toContain("no ar 99,99%");
    expect(texto(nove)).toContain("720 ÷ 724 = 99,45%");
    expect(["99,45%", "99,72%", "99,86%"]).toEqual([4, 2, 1].map((h) => em(nove, "conserto", h).conta[0]!.split(" = ")[1]));
    for (const p of ["99,72%", "**99,86%**"]) expect(texto(nove)).toContain(p);
  });

  it("mexeu: as chances são as do texto", () => {
    const tabela = linhas(mexeu, /^\| (\d+) \| ([\d*]+%\**) \| (\d+) \|$/gm);
    expect(tabela).toHaveLength(2);
    for (const [n, chance] of tabela) expect(em(mexeu, "juntas", Number(n)).barras[0]!.valor).toBe(chance);
    expect(exercicios(mexeu)).toContain(`**${em(mexeu, "juntas", 5).barras[0]!.valor}**`);
    expect(texto(mexeu)).toContain(`= **${em(mexeu, "canario", 1).barras[0]!.valor}**`);
    expect(em(mexeu, "canario", 100).barras[1]!.valor).toBe("200");
    expect(texto(mexeu)).toContain("200 pessoas com erro no primeiro dia");
    expect(em(mexeu, "raro", 1).ys[0]).toBeCloseTo(1, 1);
    const quantas = regua(mexeu, "quantas");
    expect(quantas.find((f) => f.ys[0]! >= 95)!.valor).toBe(300);
    expect(em(mexeu, "quantas", 250).ys[0]).toBeLessThan(95);
    expect(exercicios(mexeu)).toContain(`**${em(mexeu, "quantas", 100).barras[0]!.valor}**`);
  });

  it("fila: os tempos, os lotes e a cópia são os do texto", () => {
    const tabela = linhas(fila, /^\| ([\d,]+) \| (\d+)% \| ([\d*]+) \|$/gm);
    expect(tabela).toHaveLength(4);
    for (const [chegam, ocupado, minutos] of tabela) {
      const f = em(fila, "fila", lerNumero(chegam!));
      expect(f.ys[0]).toBeCloseTo(Number(minutos), 6);
      expect(f.conta[0]).toContain(`ocupado ${ocupado}%`);
    }
    expect([8, 9.5].map((n) => Math.round(em(fila, "fila", n).ys[1]!))).toEqual([24, 114]);
    expect(texto(fila)).toContain("foi de 24 para 114 minutos");
    expect([20, 21].map((n) => em(fila, "rapido", n).ys[0])).toEqual([60, 30]);
    const lotes = linhas(fila, /^\| (?:uma por vez|de 100 em 100|tudo junto) \| [^|]+ \| ([\d.*]+) segundos \|$/gm);
    expect([1, 100, 1000].map((n) => em(fila, "lote", n).ys[0])).toEqual(lotes.map((l) => Number(l[0])));
    expect(
      regua(fila, "copia")
        .filter((f) => f.texto.startsWith("Cumpre"))
        .map((f) => f.valor),
    ).toEqual([1]);
  });

  it("papel: os três buracos, o conserto e o dígito são os do texto", () => {
    const setas = linhas(papel, /^\| ([^|]+) \| ([^|]+) \| ([^|]+) \|$/gm).map((l) => l.map((c) => c.replace("arquivo ", "")).join(" → "));
    for (const cena of ["buracos", "conserto"])
      for (const linha of motorDe(papel)
        .rodar(cena)
        .codigo.filter((l) => l.includes("→")))
        expect(setas).toContain(linha);
    const furos = fotos(papel, "buracos");
    expect(furos).toHaveLength(9);
    expect(campo(furos.at(-1)!, "Arquivo cadastro", "quem escreve")).toBe("ninguém");
    expect(campo(furos.at(-1)!, "2 Comprar", "recebe")).toBe("saldo");
    const fim = fotos(papel, "conserto").at(-1)!;
    expect(JSON.stringify(fim.objetos)).not.toContain("ninguém");
    expect(campo(fim, "Arquivo estoque", "quem escreve")).toBe("1 Vender, 3 Receber");
    expect(valor(fim, "quem está fora")).toContain("gerente");
    const conta = fotos(papel, "digito");
    expect(texto(papel)).toContain(`= **${valor(conta[3]!, "soma")}**`);
    expect(texto(papel)).toContain(`O código é \`4182-${valor(conta[5]!, "dígito")}\``);
    expect(texto(papel)).toContain(`a soma dá ${valor(conta.at(-1)!, "soma")}, o dígito seria 7`);
    expect(conta.at(-1)!.texto).toContain("o dígito seria 7");
    const simples = fotos(papel, "simples");
    expect(
      valor(
        simples.find((f) => f.falha)!,
        "resposta",
      ),
    ).toBe("aceito");
    expect(valor(simples.at(-1)!, "com pesos")).toBe("52 e 59");
  });

  it("toda cena de erro mostra uma falha só, e as réguas cabem no celular", () => {
    let passos = 0;
    for (const slug of [relatorio, impressora, papel])
      for (const nome of motorDe(slug).cenas) {
        const { titulo } = motorDe(slug).rodar(nome);
        passos += fotos(slug, nome).length;
        expect(fotos(slug, nome).filter((f) => f.falha).length, `${slug}: ${nome}`).toBe(titulo.startsWith("Erro: ") ? 1 : 0);
        for (const f of fotos(slug, nome)) expect(f.texto.length, f.texto).toBeLessThanOrEqual(110);
      }
    let posicoes = 0;
    for (const slug of [comprar, nove, mexeu, fila])
      for (const nome of motorDe(slug).cenas) {
        const cena = regua(slug, nome);
        // Um gráfico sem altura nenhuma não se desenha.
        expect(new Set(cena.flatMap((f) => f.ys)).size, nome).toBeGreaterThan(1);
        for (const f of cena) {
          posicoes++;
          expect(`${f.rotulo}. ${f.texto}`.length, f.texto).toBeLessThanOrEqual(135);
          expect(JSON.stringify(f), nome).not.toMatch(/NaN|Infinity|undefined/);
          // Um valor mais comprido passa da borda no celular estreito.
          for (const b of f.barras) expect(b.valor.length, b.valor).toBeLessThanOrEqual(9);
          for (const b of f.barras) expect(b.largura >= 0 && b.largura <= 1, `${nome}: ${b.valor}`).toBe(true);
        }
      }
    expect({ passos, posicoes }).toEqual({ passos: 59, posicoes: 244 });
  });
});

describe("Engenharia de Software", () => {
  interface Foto {
    texto: string;
    variaveis: { nome: string; valor: string }[];
    objetos: { classe: string; campos: { nome: string; valor: string }[] }[];
    falha: string | null;
    tela: string[];
  }
  interface Posicao {
    valor: number;
    rotulo: string;
    texto: string;
    conta: string[];
    barras: { valor: string; largura: number }[];
    ys: number[];
  }
  const [treze, tamanho, rastro, testes, leitores, padroes, legado, forma] = [
    "treze-dias-e-meio",
    "de-que-tamanho-e-um-programa",
    "se-eu-mudar-isto-o-que-quebra",
    "todos-os-testes-passaram-e-dai",
    "dois-leitores-valem-uma-conta",
    "solucoes-com-nome-proprio",
    "mexer-no-que-ninguem-quer-tocar",
    "a-forma-do-predio-inteiro",
  ] as const;
  const fotos = (slug: string, cena: string) => motorDe(slug).rodar(cena).fotos as unknown as Foto[];
  const regua = (slug: string, cena: string) => motorDe(slug).rodar(cena).fotos as unknown as Posicao[];
  const em = (slug: string, cena: string, v: number) => regua(slug, cena).find((f) => f.valor === v)!;
  const valor = (f: Foto, nome: string) => f.variaveis.find((v) => v.nome === nome)?.valor.replaceAll('"', "");
  const campo = (f: Foto, classe: string, nome: string) =>
    f.objetos
      .find((o) => o.classe === classe)
      ?.campos.find((c) => c.nome === nome)
      ?.valor.replaceAll('"', "");
  const ler = (slug: string, pagina: string) =>
    fs.readFileSync(`${CONTENT}/learn-tech/disciplinas-paginas/engenharia-de-software/${slug}/${pagina}.md`, "utf8").replace(/\r\n/g, "\n");
  const texto = (slug: string) => ler(slug, "resumo");
  const exercicios = (slug: string) => ler(slug, "exercicios");
  const linhas = (slug: string, modelo: RegExp) =>
    [...texto(slug).matchAll(modelo)].map((m) => m.slice(1).map((c) => c.replace(/[*.`]/g, "").trim()));
  const lerNumero = (t: string) => Number(t.replace(/[.%]/g, "").replace(",", "."));

  it("prazo: as chances são as do texto, e um sorteio independente chega às mesmas", () => {
    const tabela = linhas(treze, /^\| ([\d,]+) dias \| (\d+%) \|$/gm);
    expect(tabela).toHaveLength(4);
    for (const [d, p] of tabela) expect(em(treze, "prometer", lerNumero(d!)).barras[0]!.valor).toBe(p);
    // Outro caminho: sorteia cada tarefa e soma pelas dependências.
    let s = 7;
    const acaso = () => (s = (s * 48271) % 2147483647) / 2147483647;
    const tri = (a: number, m: number, b: number) => {
      const u = acaso();
      return u < (m - a) / (b - a) ? a + Math.sqrt(u * (b - a) * (m - a)) : b - Math.sqrt((1 - u) * (b - a) * (b - m));
    };
    const fins = Array.from({ length: 40000 }, () => tri(2, 3, 7) + Math.max(tri(3, 5, 12), tri(2, 4, 9)) + tri(2, 4, 9) + tri(1, 1.5, 3));
    for (const f of regua(treze, "prometer"))
      expect(Math.abs((100 * fins.filter((x) => x <= f.valor).length) / fins.length - f.ys[0]!), f.rotulo).toBeLessThan(1.2);
    const cem = regua(treze, "prometer").filter((f) => f.barras[0]!.valor === "100%");
    expect(cem.map((f) => f.valor)).toEqual([31]);
    const juntas = linhas(treze, /^\| (\d+) \| ([\d,]+%) \|$/gm);
    expect(juntas).toHaveLength(3);
    for (const [n, p] of juntas) expect(em(treze, "juntas", Number(n)).barras[0]!.valor).toBe(p);
    const azar = regua(treze, "azar");
    expect(em(treze, "azar", 12).ys[0]).toBeCloseTo(20, 0);
    azar.slice(1).forEach((f, i) => expect(f.ys[0]).toBeGreaterThanOrEqual(azar[i]!.ys[0]!));
    expect(new Set(azar.map((f) => f.ys[1]))).toEqual(new Set([13.5]));
  });

  it("tamanho: os pontos, as horas e a fórmula são os do texto", () => {
    const pontos = linhas(tamanho, /^\| [^|]+ \| [a-zí ]+ \| (?:baixa|média|alta) \| (\d+) \|$/gm).reduce((s, l) => s + Number(l[0]), 0);
    expect(texto(tamanho)).toContain(`Total: **${pontos}** pontos`);
    for (const f of regua(tamanho, "horas")) expect(f.ys).toEqual([pontos * f.valor, (pontos + 7) * f.valor]);
    for (const n of [8, 12]) expect(texto(tamanho)).toContain(`${pontos} × ${n} = **${em(tamanho, "horas", n).ys[0]}**`);
    for (const f of regua(tamanho, "crescer")) expect(f.ys).toEqual([8, 12].map((h) => h * (pontos + 5 * f.valor)));
    const tipos = linhas(tamanho, /^\| (?:simples|médio|preso) \([^)]+\) \| [^|]+ \| ([\d,]+) \| ([\d,]+) \| ([\d,]+) \|$/gm);
    expect(tipos).toHaveLength(3);
    expect(em(tamanho, "formula", 10).barras.map((b) => b.valor)).toEqual(tipos.map((t) => t[0]));
    expect(em(tamanho, "prazo", 10).barras.map((b) => b.valor)).toEqual(tipos[1]!.slice(1));
    expect(em(tamanho, "formula", 20).ys[1]! / em(tamanho, "formula", 10).ys[1]!).toBeCloseTo(2.3, 1);
  });

  it("rastro: os furos, a mudança e a auditoria saem das tabelas do texto", () => {
    const nomes = (c: string) => (c === "nenhum" ? [] : c.split(", "));
    const pedidos = linhas(rastro, /^\| (R\d) [^|]+ \| ([^|]+) \| ([^|]+) \|$/gm).map(([r, ,]) => r!);
    const crus = [...texto(rastro).matchAll(/^\| (R\d) [^|]+ \| ([^|]+) \| ([^|]+) \|$/gm)].map((m) => ({
      pedido: m[1]!,
      codigo: nomes(m[2]!.replaceAll("`", "").trim()),
      teste: nomes(m[3]!.replaceAll("`", "").trim()),
    }));
    expect(pedidos).toEqual(["R1", "R2", "R3", "R4", "R5"]);
    // O código mostrado na demonstração é a mesma tabela.
    const mostrado = motorDe(rastro).rodar("furos").codigo.slice(0, 5);
    expect(mostrado).toEqual(
      crus.map((c) => `${c.pedido} → ${c.codigo.join(", ") || "nenhum código"} → ${c.teste.join(", ") || "nenhum teste"}`),
    );
    const furos = fotos(rastro, "furos").at(-1)!;
    expect(campo(furos, "Furos", "sem código")).toBe(
      crus
        .filter((c) => !c.codigo.length)
        .map((c) => c.pedido)
        .join(", "),
    );
    expect(campo(furos, "Furos", "sem teste")).toBe(
      crus
        .filter((c) => !c.teste.length)
        .map((c) => c.pedido)
        .join(", "),
    );
    expect(campo(furos, "Furos", "sem motivo")).toBe("exportar.js");
    const frente = fotos(rastro, "frente").at(-1)!;
    expect(valor(frente, "rever")).toBe([...crus[0]!.codigo, ...crus[0]!.teste].join(", "));
    expect(valor(frente, "quem usa aviso.js")).toBe(
      crus
        .filter((c) => c.codigo.includes("aviso.js"))
        .map((c) => c.pedido)
        .join(", "),
    );
    const servidor = linhas(rastro, /^\| (`[^`]+`) \| (`\w{4}`|nada) \| (`\w{4}`|nada) \| .+ \|$/gm);
    const crusServidor = [...texto(rastro).matchAll(/^\| `([^`]+)` \| `?(\w{4})`? \| `?(\w{4})`? \| .+ \|$/gm)].map((m) => m.slice(1));
    expect(servidor).toHaveLength(4);
    const fim = fotos(rastro, "auditoria").at(-1)!;
    for (const [arquivo, antes, agora] of crusServidor) {
      expect(campo(fim, "Combinado", arquivo!) ?? "nada").toBe(antes);
      expect(campo(fim, "No ar", arquivo!) ?? "nada").toBe(agora);
    }
    expect(["mudou", "falta", "sobra"].map((n) => campo(fim, "Resultado", n))).toEqual(["multa.js", "aviso.js", "teste-rapido.js"]);
  });

  it("testes: os mutantes são os do texto, executados de verdade, e os nove casos cobrem todos os pares", () => {
    const fonte = /```js\n([\s\S]+?)\n```/.exec(texto(testes))![1]!;
    expect(motorDe(testes).rodar("mutantes").codigo.join("\n")).toBe(fonte);
    const montar = (js: string) => new Function(`return ${js}`)() as (d: number, s: boolean) => number;
    const trocas = [...texto(testes).matchAll(/^\| `([^`]+)` → `([^`]+)` \| (.+) \|$/gm)].map((m) => ({
      nome: `${m[1]} vira ${m[2]}`,
      f: montar(fonte.replace(m[1]!, m[2]!)),
      notado: m[3] === "sim",
    }));
    expect(trocas).toHaveLength(5);
    const certo = montar(fonte);
    const estado = (casos: [number, boolean][]) =>
      trocas.map((t) => (casos.some(([d, s]) => t.f(d, s) !== certo(d, s)) ? "notado" : "vivo"));
    const tres: [number, boolean][] = [
      [0, false],
      [5, false],
      [20, true],
    ];
    const fim = (cena: string) => trocas.map((t) => campo(fotos(testes, cena).at(-1)!, "Trocas no código", t.nome));
    expect(fim("mutantes")).toEqual(estado(tres));
    expect(fim("mutantes")).toEqual(trocas.map((t) => (t.notado ? "notado" : "vivo")));
    expect(fim("beiradas")).toEqual(estado([...tres, [2, false], [3, false], [11, false], [10, false]]));
    expect(fim("vazio")).toEqual(estado([[20, true]]));
    for (const f of [...fotos(testes, "mutantes"), ...fotos(testes, "beiradas")]) {
      const c = /^(\d+) dias, (\w+) → (\d+)$/.exec(valor(f, "caso") ?? "");
      if (c) expect(certo(Number(c[1]), c[2] === "associado")).toBe(Number(c[3]));
    }
    const casos = fotos(testes, "pares")
      .slice(1)
      .map((f) => f.objetos[0]!.campos.map((c) => c.valor));
    expect(casos).toHaveLength(9);
    for (let a = 0; a < 4; a++) for (let b = a + 1; b < 4; b++) expect(new Set(casos.map((c) => `${c[a]}|${c[b]}`)).size).toBe(9);
    expect(texto(testes)).toContain("| 4 opções de 3 valores | 81 | **9** |");
  });

  it("leitores: as estimativas são as do texto e a média dos difíceis confere, caso a caso", () => {
    const v = (r: RegExp) => Number(r.exec(texto(leitores))![1]);
    expect(em(leitores, "comuns", 6).barras.map((b) => Number(b.valor))).toEqual([
      v(/= \*\*(20)\*\*/),
      v(/= \*\*(16)\*\*/),
      v(/\*\*faltam\*\* \| \*\*(\d+)\*\*/),
    ]);
    expect(em(leitores, "comuns", 2).ys[0]).toBe(v(/a estimativa subiria para (\d+)/));
    expect(exercicios(leitores)).toContain(`= **${em(leitores, "chapman", 0).barras[0]!.valor}**`);
    for (const f of regua(leitores, "dificeis")) {
      const p = [...Array(10).fill(0.9), ...Array(10).fill(f.valor / 100)] as number[];
      const cada = p.reduce((s, x) => s + x, 0);
      expect(f.ys[0]).toBeCloseTo((cada * cada) / p.reduce((s, x) => s + x * x, 0), 9);
      expect(f.ys[0]).toBeLessThanOrEqual(20 + 1e-9);
    }
    const escapam = regua(leitores, "leitores").map((f) => f.ys[0]!);
    expect(escapam[0]).toBeCloseTo(8, 9);
    escapam.slice(1).forEach((x, i) => expect(x).toBeCloseTo(escapam[i]! - escapam[i]! * 0.6, 9));
  });

  it("padrões: as regras são as do texto, o painel quebrado não cala o histórico e o esquecido repete", () => {
    const js = [...texto(padroes).matchAll(/```js\n([\s\S]+?)\n```/g)].map((m) => m[1]!);
    expect(motorDe(padroes).rodar("estrategia").codigo.slice(0, 5).join("\n")).toBe(js[0]!.replace("export ", ""));
    const regras = new Function(`${js[0]!.replace("export ", "")} return regras;`)() as Record<string, (d: number) => number>;
    for (const f of fotos(padroes, "estrategia").slice(1, 4)) expect(Number(valor(f, "multa"))).toBe(regras[valor(f, "tipo")!]!(5));
    expect(valor(fotos(padroes, "estrategia")[4]!, "multa")).toBe("sem valor");
    const fim = fotos(padroes, "observador").at(-1)!;
    expect([campo(fim, "Ouvintes", "painel"), campo(fim, "Ouvintes", "histórico"), valor(fim, "erros")]).toEqual([
      "quebrou",
      "anotou",
      "1",
    ]);
    expect(fotos(padroes, "esquecido").find((f) => f.falha)!.tela).toHaveLength(2);
  });

  it("legado: as diferenças são as 21 do texto, dia a dia", () => {
    const tabela = linhas(legado, /^\| (\d+) \| (\d+) \| (\d+) \|$/gm).map((l) => l.map(Number));
    expect(tabela).toHaveLength(2);
    for (const [d, a, n] of tabela) expect(em(legado, "tipo3", d!).ys).toEqual([a, n]);
    const diferentes = (cena: string) =>
      regua(legado, cena)
        .filter((f) => f.ys[0] !== f.ys[1])
        .map((f) => f.valor);
    expect(diferentes("tipo3")).toEqual([3, ...Array.from({ length: 20 }, (_, i) => 11 + i)]);
    expect([...diferentes("comum"), ...diferentes("socio")]).toEqual([]);
    expect(texto(legado)).toContain(`Diferentes: **${em(legado, "casos", 30).ys[0]}**`);
    expect(texto(legado)).toContain("São 93 casos");
    expect(em(legado, "casos", 30).barras[1]!.valor).toBe("93");
    for (const f of regua(legado, "casos")) expect(f.ys[0]).toBe(diferentes("tipo3").filter((d) => d <= f.valor).length);
    expect(em(legado, "socio", 15).ys).toEqual([10, 10]);
  });

  it("forma: a soma, a leitura curta e as duas formas são as do texto", () => {
    const blocos = [...texto(forma).matchAll(/```text\n([\s\S]+?)\n```/g)].map((m) => m[1]!.split("\n"));
    const tubos = fotos(forma, "tubos");
    expect(tubos.slice(0, 5).map((f) => valor(f, "chegou"))).toEqual(blocos[0]);
    expect(tubos.at(-1)!.objetos[0]!.campos.map((c) => `${c.nome} ${c.valor}`)).toEqual(blocos[1]);
    expect(texto(forma)).toContain(`duas primeiras válidas lê ${valor(fotos(forma, "puxar").at(-1)!, "linhas lidas")} linhas`);
    expect(Number(valor(fotos(forma, "semValidar").at(-1)!, "total de dias"))).toBe(
      blocos[1]!.reduce((s, l) => s + Number(l.split(" ")[1]), 0),
    );
    const formas = linhas(forma, /^\| (?:\*\*)?(em fila|com aviso)(?:\*\*)? \| (\d+ ms) \| ([\d,]+%) \|$/gm);
    expect(formas).toHaveLength(2);
    const fim = fotos(forma, "aviso").at(-1)!;
    expect(["Em fila", "Com aviso"].map((c) => [campo(fim, c, "a pessoa espera"), campo(fim, c, "dá certo na hora")])).toEqual(
      formas.map((f) => f.slice(1)),
    );
  });

  it("toda cena de erro mostra uma falha só, e as réguas cabem no celular", () => {
    let passos = 0;
    for (const slug of [rastro, testes, padroes, forma])
      for (const nome of motorDe(slug).cenas) {
        const { titulo } = motorDe(slug).rodar(nome);
        passos += fotos(slug, nome).length;
        expect(fotos(slug, nome).filter((f) => f.falha).length, `${slug}: ${nome}`).toBe(titulo.startsWith("Erro: ") ? 1 : 0);
        for (const f of fotos(slug, nome)) expect(f.texto.length, f.texto).toBeLessThanOrEqual(110);
      }
    let posicoes = 0;
    for (const slug of [treze, tamanho, leitores, legado])
      for (const nome of motorDe(slug).cenas) {
        const cena = regua(slug, nome);
        // Um gráfico sem altura nenhuma não se desenha.
        expect(new Set(cena.flatMap((f) => f.ys)).size, nome).toBeGreaterThan(1);
        for (const f of cena) {
          posicoes++;
          expect(`${f.rotulo}. ${f.texto}`.length, f.texto).toBeLessThanOrEqual(135);
          expect(JSON.stringify(f), nome).not.toMatch(/NaN|Infinity|undefined/);
          // Um valor mais comprido passa da borda no celular estreito.
          for (const b of f.barras) expect(b.valor.length, b.valor).toBeLessThanOrEqual(9);
          for (const b of f.barras) expect(b.largura >= 0 && b.largura <= 1, `${nome}: ${b.valor}`).toBe(true);
        }
      }
    expect({ passos, posicoes }).toEqual({ passos: 88, posicoes: 284 });
  });
});

describe("Aplicativos e Utilitários", () => {
  const [jogo, pecas] = ["quando-isto-faca-aquilo", "inspirado-em-e-nao-copiado-de"] as const;
  const cena = (slug: string, nome: string) =>
    motorDe(slug).rodar(nome).fotos as unknown as {
      valor: number;
      rotulo: string;
      texto: string;
      conta: string[];
      barras: { valor: string; largura: number }[];
      ys: number[];
      grade?: { regras: { casas: number[] }[] };
      lista?: { itens: { rotulo: string; n: number }[]; corte: number };
    }[];

  it("toda posição tem texto que cabe no celular, barra dentro do trilho e grade igual às barras", () => {
    for (const slug of [jogo, pecas])
      for (const nome of motorDe(slug).cenas)
        for (const [i, f] of cena(slug, nome).entries()) {
          expect(`${f.rotulo}. ${f.texto}`.length, f.texto).toBeLessThanOrEqual(135);
          expect(JSON.stringify(f), nome).not.toMatch(/NaN|Infinity|undefined/);
          for (const b of f.barras) expect(b.largura >= 0 && b.largura <= 1, `${nome}: ${b.valor}`).toBe(true);
          if (f.grade) expect(f.grade.regras.map((r) => (r.casas[i] ? "sim" : "não"))).toEqual(f.barras.map((b) => b.valor));
        }
  });

  it("jogo: 300 por segundo, pulo de 150 pontos em um segundo, e a batida só com as duas medidas", () => {
    expect(cena(jogo, "ritmo").map((f) => f.ys)).toEqual([150, 300, 375, 600, 720].map((n) => [300, n]));
    const pulo = cena(jogo, "pulo");
    expect(Math.max(...pulo.map((f) => f.ys[0]!))).toBe(150);
    expect(pulo.find((f) => f.ys[0] === 150)!.valor).toBe(0.5);
    expect([pulo[0]!.ys[0], pulo.at(-1)!.ys[0], pulo.at(-1)!.valor]).toEqual([0, 0, 1]);
    expect(cena(jogo, "gravidade").filter((f) => f.ys[0]! >= 140)).toHaveLength(4);
    expect(cena(jogo, "batida")[0]!.grade!.regras.map((r) => r.casas.join(""))).toEqual(["010011", "001111", "000011"]);
    expect(cena(jogo, "vidas").map((f) => f.ys.join())).toEqual(["3,3", "2,2", "2,1", "2,0", "2,0"]);
  });

  it("peças: publica o que é seu ou tem licença, e as seis licenças", () => {
    expect(cena(pecas, "pecas")[0]!.grade!.regras.map((r) => r.casas.join(""))).toEqual(["001001", "000010", "001011"]);
    const licencas = Object.fromEntries(cena(pecas, "licencas").map((f) => [f.rotulo, f.barras.map((b) => b.valor).join()]));
    for (const [nome, valores] of Object.entries(licencas))
      expect(valores, nome).toBe(
        ["ND", "NC"]
          .map((l) => (nome.includes(l) ? "não" : "sim"))
          .concat(nome.includes("SA") ? "sim" : "não")
          .join(),
      );
    expect(
      cena(pecas, "trocar")
        .filter((f) => f.barras[1]!.valor === "sim")
        .map((f) => f.valor),
    ).toEqual([4]);
    for (const [i, f] of cena(pecas, "teste").entries()) {
      const { itens, corte } = f.lista!;
      expect(itens.map((p) => p.n)).toEqual([4, 3, 2, 1, 0]);
      expect([f.rotulo, f.barras[0]!.valor, f.barras[1]!.valor]).toEqual([
        itens[i]!.rotulo,
        `${itens[i]!.n} de 5`,
        itens[i]!.n >= corte ? "sim" : "não",
      ]);
    }
  });
});

/* Os números de cada capítulo, conferidos por outro caminho: a própria linguagem, busca ou todos os casos. */
describe("Arquitetura de Computadores", () => {
  interface Regua {
    fotos: {
      valor: number;
      rotulo: string;
      texto: string;
      conta: string[];
      barras: { valor: string; largura: number }[];
      ys?: number[];
      grade?: { regras: { rotulo: string; casas: number[] }[]; separa: boolean[] };
    }[];
  }
  interface Passo {
    fotos: {
      texto: string;
      saida: { nome: string; valor: string }[];
      fileiras: { nome: string; itens: { nome: string; detalhe: string }[] }[];
    }[];
  }
  const fotos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as Regua).fotos;
  const passos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as Passo).fotos;
  const ultima = (slug: string, nome: string) => passos(slug, nome).at(-1)!;
  const nomes = (foto: Passo["fotos"][number], fileira: number) => foto.fileiras[fileira]!.itens.map((i) => i.nome);
  const CAIXA = "o-que-ha-dentro-da-caixa";
  const MAOS = "muitas-maos-no-mesmo-servico";
  const INSTRUCOES = "poucas-instrucoes-ou-muitas";

  it("toda posição da régua tem texto que cabe no celular e barra dentro do trilho", () => {
    for (const slug of [CAIXA, MAOS, INSTRUCOES])
      for (const nome of motorDe(slug).cenas)
        for (const f of fotos(slug, nome)) {
          expect(`${f.rotulo}. ${f.texto}`.length, `${nome}: ${f.texto}`).toBeLessThanOrEqual(135);
          expect(JSON.stringify(f), nome).not.toMatch(/NaN|Infinity|undefined/);
          expect(f.barras.length, nome).toBeGreaterThan(0);
          for (const b of f.barras) expect(b.largura >= 0 && b.largura <= 1, `${nome}: ${b.valor}`).toBe(true);
        }
  });

  it("as réguas seguem as fórmulas dos capítulos em toda posição", () => {
    const formulas: [string, string, (v: number) => number[]][] = [
      [CAIXA, "fios", (v) => [Number("0b1" + "0".repeat(v))]],
      [MAOS, "fila", (v) => [(4 * v + 240 + 2 * v * v) / v]],
      [MAOS, "pares", (v) => [4 + 240 / v + 2 * (v.toString(2).length - 1), 4 + 240 / v + 2 * v]],
      [MAOS, "nucleos", (v) => [200 / (200 - v), 2 ** 0.5]],
      [INSTRUCOES, "cestas", (v) => [11 * v, 10 + v]],
      [INSTRUCOES, "memoria", (v) => [20 * v + 10, 2 * v + 10]],
    ];
    for (const [slug, nome, conta] of formulas)
      for (const f of fotos(slug, nome)) {
        const esperado = conta(f.valor);
        expect(f.ys, nome).toHaveLength(esperado.length);
        esperado.forEach((n, i) => expect(f.ys![i], `${nome} em ${f.valor}`).toBeCloseTo(n, 6));
      }
  });

  it("cada caixa serve até o limite dela, e a grade concorda com a barra", () => {
    const ate = (nome: string, limites: number[], serve: (v: number, limite: number) => boolean) => {
      for (const [i, f] of fotos(CAIXA, nome).entries()) {
        const coluna = f.grade!.regras.map((r) => r.casas[i]);
        expect(coluna, `${nome} em ${f.valor}`).toEqual(limites.map((l) => Number(serve(f.valor, l))));
        expect(f.barras[0]!.valor).toBe(`${coluna.filter(Boolean).length} de 3`);
      }
    };
    ate("ram", [0.002, 2000, 4000], (v, limite) => v <= limite);
    ate("ligar", [1, 40, 70], (v, limite) => v >= limite);
  });

  it("onze pessoas é o melhor na fila, e a quarta instrução começa nos bytes 12 e 8", () => {
    const fila = fotos(MAOS, "fila");
    expect(fila.reduce((a, b) => (b.ys![0]! < a.ys![0]! ? b : a)).valor).toBe(11);
    expect(fila.filter((f) => /menor tempo/.test(f.texto)).map((f) => f.valor)).toEqual([11]);
    expect(fotos(INSTRUCOES, "proxima").find((f) => f.valor === 4)!.ys).toEqual([12, 8]);
  });

  it("as bases, os bytes e a Base64 são os que a própria linguagem dá", () => {
    const BASES = "contar-com-dois-dedos";
    expect(nomes(ultima(BASES, "hexa"), 0).join("")).toBe((754).toString(16).toUpperCase());
    expect(nomes(ultima(BASES, "relogio"), 0)).toEqual(["12", "34"]);
    expect(nomes(ultima(BASES, "somaHexa"), 2).join("")).toBe((0x2f2 + 0x1e).toString(16).toUpperCase());
    expect(nomes(ultima(BASES, "somaRelogio"), 2)).toEqual(["15", "19"]);
    expect(nomes(ultima(BASES, "base64"), 1).join("")).toBe(btoa("GOL"));
    const LETRAS = "letras-tambem-sao-numeros";
    const hexa = (s: string) => [...new TextEncoder().encode(s)].map((b) => b.toString(16).toUpperCase());
    expect(nomes(ultima(LETRAS, "til"), 0)).toEqual(hexa("ã"));
    expect(nomes(ultima(LETRAS, "euro"), 0)).toEqual(hexa("€"));
    const time = "Leões da Vila 🦁";
    expect(ultima(LETRAS, "tamanho").saida.map((s) => Number(s.valor))).toEqual([Array.from(time).length, time.length, hexa(time).length]);
    expect(nomes(passos(LETRAS, "ordem").at(-2)!, 0)).toEqual(["10", "9", "2"].sort());
  });

  it("as luzes, a torneira, os somadores e a memória dão o que os capítulos dizem", () => {
    const LUZES = "sim-nao-e-ou";
    const valores = passos(LUZES, "luzes").map((f) => Number(f.saida[0]!.valor));
    expect(valores).toEqual([0, 5, 5, 4, 0, 4, 4]);
    for (const [i, f] of passos(LUZES, "luzes").entries()) expect(parseInt(nomes(f, f.fileiras.length - 1).join(""), 2)).toBe(valores[i]);
    expect(
      passos(LUZES, "torneira")
        .slice(1)
        .map((f) => nomes(f, 2).join("")),
    ).toEqual(["0000", "0000", "0101", "0000"]);
    const SOMA = "portas-que-somam";
    expect(parseInt(nomes(ultima(SOMA, "nove"), 2).join(""), 2)).toBe(9 + 7);
    expect(parseInt(nomes(ultima(SOMA, "cinco"), 2).join(""), 2)).toBe(5 + 6);
    expect(
      passos(SOMA, "lembrar")
        .map((f) => f.saida[0]!.valor)
        .join(""),
    ).toBe("01100");
    expect(nomes(ultima(SOMA, "errada"), 0).at(-1)).toBe("010");
    expect(ultima(SOMA, "certa").fileiras[0]!.itens.map((i) => i.detalhe)).toEqual(Array(8).fill("iguais"));
  });
});

describe("Banco de Dados (IF)", () => {
  const [chave, junta, vazio, casas] = [
    "a-chave-que-deixou-81-voos-de-fora",
    "juntar-pela-chave-inteira",
    "contas-vazios-e-datas",
    "o-mesmo-banco-em-tres-casas",
  ] as const;
  const cena = (slug: string, nome: string) =>
    motorDe(slug).rodar(nome).fotos as unknown as {
      valor: number;
      rotulo: string;
      texto: string;
      conta: string[];
      barras: { valor: string; largura: number }[];
      ys: number[];
      grade?: { regras: { casas: number[] }[]; separa: boolean[] };
      lista?: { itens: { rotulo: string; n: number }[]; maximo: number; corte: number };
    }[];
  const grade = (slug: string, nome: string) => cena(slug, nome)[0]!.grade!.regras.map((r) => r.casas.join(""));

  it("toda posição tem texto que cabe no celular, barra dentro do trilho, e desenho igual às barras", () => {
    for (const slug of [chave, junta, vazio, casas])
      for (const nome of motorDe(slug).cenas)
        for (const [i, f] of cena(slug, nome).entries()) {
          expect(`${f.rotulo}. ${f.texto}`.length, f.texto).toBeLessThanOrEqual(135);
          expect(JSON.stringify(f), nome).not.toMatch(/NaN|Infinity|undefined/);
          for (const b of f.barras) expect(b.largura >= 0 && b.largura <= 1, `${nome}: ${b.valor}`).toBe(true);
          if (f.grade) expect(f.grade.regras.map((r) => (r.casas[i] ? "sim" : "não"))).toEqual(f.barras.map((b) => b.valor));
          if (f.lista) {
            expect(f.lista.itens[i]!.rotulo).toBe(f.rotulo);
            expect(parseInt(f.barras[0]!.valor)).toBe(f.lista.itens[i]!.n);
          }
        }
  });

  // O banco da rádio, lido do fim do capítulo 2: as demonstrações repetem os dados dele.
  const radio = () => {
    const md = fs.readFileSync(
      path.resolve(__dirname, "../content/learn-tech/disciplinas-paginas/banco-de-dados-if", junta, "resumo.md"),
      "utf8",
    );
    const banco = new DatabaseSync(":memory:");
    banco.exec([...md.matchAll(/```sql\r?\n([\s\S]*?)\r?\n```/g)].map((m) => m[1]!).find((s) => s.includes("CREATE TABLE exibicao ("))!);
    return (sql: string) =>
      banco
        .prepare(sql)
        .all()
        .map((l) => Object.values(l));
  };
  const um = (sql: string) => Number(radio()(sql)[0]![0]);

  it("chave: entram 4, 8 e 9 exibições, e a chave não vê duas reservas que se cruzam", () => {
    expect(grade(chave, "exibicoes")).toEqual(["101010100", "101111111", "111111111"]);
    const itens = cena(chave, "chaves")[0]!.lista!.itens.map((x) => x.n);
    expect(itens).toEqual([4, 8, 9, 9]);
    expect(
      ["programa", "programa, dia", "programa, dia, hora"].map((c) => um(`SELECT COUNT(*) FROM (SELECT DISTINCT ${c} FROM exibicao)`)),
    ).toEqual(itens.slice(0, 3));
    expect(cena(chave, "exibicoes").map((f) => f.rotulo)).toEqual(
      radio()(
        "SELECT p.nome || ', dia ' || CAST(substr(e.dia, 9) AS INTEGER) || ', ' || e.hora FROM exibicao e JOIN programa p ON p.id = e.programa ORDER BY e.dia, e.hora",
      ).map((l) => l[0]),
    );
    expect(grade(chave, "quadra")).toEqual(["0001000", "0011100"]);
    for (const f of cena(chave, "mudar")) expect(f.ys).toEqual([f.valor + 1, 1]);
  });

  it("junção: 99, 31, 14 e 11 linhas, e os pares de 20 participantes são 190", () => {
    const itens = cena(junta, "condicao")[0]!.lista!.itens.map((x) => x.n);
    expect(itens).toEqual([99, 31, 14, 11]);
    const on = [
      "1",
      "e.programa = a.programa",
      "e.programa = a.programa AND e.dia = a.dia",
      "e.programa = a.programa AND e.dia = a.dia AND e.hora = a.hora",
    ];
    expect(on.map((c) => um(`SELECT COUNT(*) FROM participacao a JOIN exibicao e ON ${c}`))).toEqual(itens);
    expect(cena(junta, "participacoes").map((f) => f.ys)).toEqual([0, 4, 8, 12, 14, 16, 20, 21, 25, 27, 29, 31].map((n, i) => [n, i]));
    expect(cena(junta, "ouvintes").map((f) => f.ys)).toEqual([120, 240, 360, 480].map((n) => [n, 120]));
    expect(cena(junta, "juntos").at(-1)!.ys).toEqual([400, 190]);
  });

  it("vazio: 22,2 ou 18,2, os 160 que não avisam, e o BETWEEN perde duas exibições", () => {
    expect(cena(vazio, "media").at(-1)!.conta).toEqual(["pulando: 200 ÷ 9 ≈ 22,2", "como zero: 200 ÷ 11 ≈ 18,2"]);
    expect(cena(vazio, "media").at(-1)!.ys).toEqual([
      um("SELECT AVG(minutos) FROM participacao"),
      um("SELECT SUM(minutos) * 1.0 / COUNT(*) FROM participacao"),
    ]);
    expect(cena(vazio, "total").map((f) => f.ys)).toEqual(
      [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((v) => [um("SELECT SUM(valor) FROM anuncio") + v, 160]),
    );
    expect(grade(vazio, "lugar")).toEqual(["111111000", "000000011", "000000100"]);
    expect(radio()("SELECT transmitido FROM exibicao ORDER BY dia, hora").map((l) => `transmitido: ${l[0] ?? "vazio (NULL)"}`)).toEqual(
      cena(vazio, "lugar").map((f) => f.conta[0]),
    );
    expect(grade(vazio, "datas")).toEqual(["111000000", "111110000"]);
  });

  it("casas: o vazio volta do CSV, e os três números pegam três dos quatro defeitos", () => {
    expect(grade(casas, "bancos")).toEqual(["1000", "1011", "1110"]);
    expect(cena(casas, "csv").map((f) => f.conta[1])).toEqual([
      "no arquivo: Morro da Antena",
      'no arquivo: "Praça da Feira, coreto"',
      'no arquivo: "Bar do ""Zé"""',
      "no arquivo: (nada)",
      'no arquivo: ""',
    ]);
    expect(grade(casas, "prova")).toEqual(["01000", "01100", "00010"]);
    const prova = radio()("SELECT COUNT(*), SUM(ouvintes), COUNT(*) - COUNT(ouvintes) FROM exibicao")[0]!.join(" | ");
    expect(cena(casas, "prova")[0]!.conta).toEqual([`origem:  ${prova}`, `destino: ${prova}`]);
    expect(cena(casas, "virgula").map((f) => f.ys)).toEqual([2, 5, 7, 9, 11, 11].map((n, i) => [11 * (i + 1), n]));
    expect(um("SELECT COUNT(*) FROM pessoa, participacao")).toBe(66);
  });
});

describe("Desenvolvimento Web (IF)", () => {
  const [form, pagina, faixas, site] = [
    "um-formulario-que-reage",
    "a-pagina-de-2016-refeita",
    "faixas-em-qual-delas-este-valor-cai",
    "um-site-inteiro-perguntas-em-que-o-link-e-a-resposta",
  ] as const;
  const cena = (slug: string, nome: string) =>
    motorDe(slug).rodar(nome).fotos as unknown as {
      valor: number;
      rotulo: string;
      texto: string;
      conta: string[];
      barras: { valor: string; largura: number }[];
      ys: number[];
      grade?: { regras: { casas: number[] }[]; separa: boolean[] };
    }[];
  const grade = (slug: string, nome: string) => cena(slug, nome)[0]!.grade!.regras.map((r) => r.casas.join(""));

  it("toda posição tem texto que cabe no celular, barra dentro do trilho, e desenho igual às barras", () => {
    for (const slug of [form, pagina, faixas, site])
      for (const nome of motorDe(slug).cenas)
        for (const [i, f] of cena(slug, nome).entries()) {
          expect(`${f.rotulo}. ${f.texto}`.length, f.texto).toBeLessThanOrEqual(135);
          expect(JSON.stringify(f), nome).not.toMatch(/NaN|Infinity|undefined/);
          for (const b of f.barras) expect(b.largura >= 0 && b.largura <= 1, `${nome}: ${b.valor}`).toBe(true);
          if (f.grade) expect(f.grade.regras.map((r) => (r.casas[i] ? "sim" : "não"))).toEqual(f.barras.map((b) => b.valor));
        }
  });

  it("formulário: o que vai no envio, o texto que compara errado e a bronca antes da hora", () => {
    expect(grade(form, "envio")).toEqual(["1101011", "1010010"]);
    // As mesmas comparações, feitas aqui com o JavaScript de verdade.
    const n = [0, 1, 2, 5, 9, 10, 11, 20];
    expect(grade(form, "comparar")).toEqual([n.map((x) => ("10" > String(x) ? 1 : 0)).join(""), n.map((x) => (10 > x ? 1 : 0)).join("")]);
    expect(cena(form, "somar").map((f) => f.ys)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9].map((x) => [50 + x, 5 + x]));
    expect(grade(form, "senha")).toEqual(["011111111", "000000111"]);
  });

  it("página: as sobras medidas são as da tabela do capítulo, e as contas da galeria e do menu são as dos exercícios", () => {
    const md = fs.readFileSync(
      path.resolve(__dirname, "../content/learn-tech/disciplinas-paginas/desenvolvimento-web-if", pagina, "resumo.md"),
      "utf8",
    );
    const consertos = cena(pagina, "consertos").map((f) => f.ys);
    expect(
      motorDe(pagina)
        .rodar("consertos")
        .fotos.every((f) => (f as unknown as { degraus?: boolean }).degraus),
    ).toBe(true);
    expect(consertos).toEqual([
      [76, 52],
      [76, 52],
      [76, 52],
      [0, 0],
      [0, 0],
      [0, 0],
      [0, 0],
    ]);
    expect(md).toContain(`em 320 px | **${consertos[0]![0]} px** | 0 |`);
    expect(md).toContain(`em 1.280 px | **${consertos[0]![1]} px** | 0 |`);
    expect(cena(pagina, "galeria").find((f) => f.valor === 400)!.ys).toEqual([16, 0]);
    expect(cena(pagina, "menu").map((f) => f.ys[0])).toEqual([0, 48, 96, 144, 192]);
    expect(grade(pagina, "tabuleiro")).toEqual(["10101010", "01010101", "01010101"]);
  });

  it("faixas: só o >= acerta na fronteira, 190 custa mais que 200, e quatro datas em sete batem", () => {
    expect(grade(faixas, "fronteira")).toEqual(["0101010101", "0000000000"]);
    const total = (compra: number) => cena(faixas, "frete").find((f) => f.valor === compra)!.ys[0];
    expect([90, 100, 190, 200].map(total)).toEqual([115, 115, 205, 200]);
    // O dia existe? Quem responde aqui é o calendário do JavaScript.
    const datas = [
      [30, 1],
      [31, 1],
      [28, 2],
      [29, 2],
      [30, 2],
      [30, 4],
      [31, 4],
    ] as const;
    const existe = datas.map(([d, m]) => (new Date(2027, m - 1, d).getDate() === d ? 1 : 0)).join("");
    expect(grade(faixas, "datas")).toEqual(["1011110", existe]);
    expect(cena(faixas, "imposto").find((f) => f.valor === 1500)!.ys).toEqual([50, 150]);
  });

  it("site: 18 páginas e 30 links com 4 perguntas, e só a troca de uma vez acerta todos os textos", () => {
    const contas = cena(site, "contar").map((f) => f.ys);
    expect([4, 10, 30].map((n) => contas[n - 1])).toEqual([
      [30, 18],
      [72, 42],
      [212, 122],
    ]);
    expect(cena(site, "caminho").map((f) => f.ys[0])).toEqual([6, 14, 22, 30]);
    expect(grade(site, "publicar")).toEqual(["10111", "10001"]);
    expect(grade(site, "limpeza")).toEqual(["11001", "11010", "11111"]);
  });
});

describe("Empreendedorismo", () => {
  const [ideia, escada, conta, meses] = [
    "antes-da-ideia-o-problema",
    "cinquenta-mil-estudantes-nao-sao-cinquenta-mil-clientes",
    "a-conta-que-decide",
    "quantos-meses-o-dinheiro-aguenta",
  ] as const;
  type Foto = {
    valor: number;
    rotulo: string;
    texto: string;
    conta: string[];
    barras: { valor: string; largura: number }[];
    ys: number[];
    grade?: { regras: { casas: number[] }[] };
    lista?: { itens: { rotulo: string; n: number }[]; maximo: number; corte: number };
  };
  const cena = (slug: string, nome: string) => motorDe(slug).rodar(nome).fotos as unknown as Foto[];
  const em = (slug: string, nome: string, valor: number) => cena(slug, nome).find((f) => f.valor === valor)!;
  const grade = (slug: string, nome: string) => cena(slug, nome)[0]!.grade!.regras.map((r) => r.casas.join(""));
  const texto = (slug: string, arquivo = "resumo.md") =>
    fs
      .readFileSync(path.resolve(__dirname, "../content/learn-tech/disciplinas-paginas/empreendedorismo", slug, arquivo), "utf8")
      .replaceAll("\r\n", "\n");
  const rs = (centavos: number) => `R$ ${(centavos / 100).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  // O programa que a página do capítulo 3 mostra para copiar, rodado como está.
  type Plano = { vendas: unknown[]; sobreAVenda: Record<string, number>; fixosPorMes: Record<string, number> };
  type Programa = {
    PLANO: Plano;
    CORRIGIDO: Plano;
    resultado(p: Plano): { receita: number; margem: number; fixos: number; lucro: number; equilibrio: number };
    caixa(o: object): { saldos: number[]; pior: number; mesDoPior: number; acabaNoMes: number | null };
  };
  const bloco = [...texto(conta).matchAll(/```js\n([\s\S]*?)```/g)].map((m) => m[1]!).find((b) => b.includes("export const PLANO"))!;
  const p = vm.runInNewContext(`${bloco.replaceAll("export ", "")}\n({ PLANO, CORRIGIDO, resultado, caixa })`) as Programa;
  const caixa = (o: object) => p.caixa({ plano: p.CORRIGIDO, inicial: 8392000, mesesSemVenda: 2, mesesAteAMeta: 10, ...o });

  it("toda posição tem texto que cabe no celular, barra dentro do trilho, e desenho igual às barras", () => {
    for (const slug of [ideia, escada, conta, meses])
      for (const nome of motorDe(slug).cenas) {
        const fotos = cena(slug, nome);
        for (const [i, f] of fotos.entries()) {
          expect(`${f.rotulo}. ${f.texto}`.length, f.texto).toBeLessThanOrEqual(135);
          expect(JSON.stringify(f), nome).not.toMatch(/NaN|Infinity|undefined/);
          expect(f.conta.length, nome).toBe(fotos[0]!.conta.length);
          for (const b of f.barras) expect(b.largura >= 0 && b.largura <= 1, `${nome}: ${b.valor}`).toBe(true);
          if (f.grade) expect(f.grade.regras.map((r) => (r.casas[i] ? "sim" : "não"))).toEqual(f.barras.map((b) => b.valor));
          if (f.lista) for (const { n } of f.lista.itens) expect(n > 0 && n <= f.lista.maximo, nome).toBe(true);
        }
      }
  });

  it("ideia: a aposta falsa derruba as de cima, e a régua decide como o capítulo combinou", () => {
    expect(grade(ideia, "pilha")).toEqual(["10111", "10011", "10001", "10000"]);
    expect(grade(ideia, "regua")).toEqual(["00000011111", "00011100000", "11100000000"]);
    expect(texto(ideia)).toContain("Seis ou mais: segue para um teste da solução. De três a cinco: o problema é de um grupo menor");
    expect(cena(ideia, "custo").at(-1)!.ys).toEqual([12, 1]);
    // Um sorteio em que todas as respostas possíveis são contadas, uma a uma.
    for (const n of [1, 2, 5, 10]) {
      const todas = Array.from({ length: 2 ** n }, (_, i) => i).filter((i) => i.toString(2).padStart(n, "0") === "1".repeat(n)).length;
      expect(em(ideia, "acaso", n).ys[0]).toBeCloseTo((100 * todas) / 2 ** n, 9);
    }
  });

  it("escada: os degraus são os da tabela, e as respostas são as dos exercícios", () => {
    const contas = cena(escada, "descer").map((f) => f.conta[0]);
    for (const linha of ["| 20% | 10.000 |", "| 15% | 1.500 |", "| 25% | 375 |", "| 8% | **30** |"]) expect(texto(escada)).toContain(linha);
    expect(contas.map((c) => c!.split(/\s=\s/)[1])).toEqual(["10.000", "1.500", "375", "30"]);
    expect(cena(escada, "dobrar").map((f) => f.barras[0]!.valor)).toEqual(["30", "60", "120", "240", "480"]);
    expect(em(escada, "preciso", 100).ys).toEqual([33334, 50000]);
    expect(em(escada, "preciso", 150).ys[0]).toBe(50000);
    expect(texto(escada, "exercicios.md")).toContain("33.334 ficam sabendo");
    expect([4, 30, 36].map((s) => em(escada, "escolas", s).ys)).toEqual([
      [20, 2],
      [150, 15],
      [150, 15],
    ]);
  });

  it("conta: a demonstração dá o mesmo que o programa da página, no plano corrigido", () => {
    const r = p.resultado(p.CORRIGIDO);
    expect(em(conta, "vendas", 100).ys).toEqual([r.margem, r.fixos]);
    const cruza = cena(conta, "vendas").find((f) => f.ys[0]! >= f.ys[1]!)!.valor;
    expect(cruza).toBe(5 * Math.ceil((20 * r.equilibrio) / r.receita));
    for (const f of cena(conta, "comissao"))
      expect(f.ys[0]).toBe(p.resultado({ ...p.CORRIGIDO, sobreAVenda: { impostos: 0.06, comissoes: f.valor / 100 } }).lucro);
    for (const c of [15, 40]) expect(texto(conta) + texto(conta, "exercicios.md")).toContain(rs(em(conta, "comissao", c).ys[0]!));
    expect(em(conta, "preco", 50).ys).toEqual([r.lucro, r.lucro]);
    expect(em(conta, "preco", 0).ys[0]).toBe(2 * r.margem - r.fixos);
    expect(cena(conta, "parcelas").map((f) => f.ys[0])).toEqual([-60000, -26667, 6666, 40000]);
    expect(texto(conta)).toContain(`\`\`\`tela\n${r.lucro}\n`);
  });

  it("meses: o caixa da demonstração é o do programa, e a tabela dos seis cenários bate", () => {
    const vale = cena(meses, "vale").slice(1);
    expect(vale.map((f) => f.ys)).toEqual(caixa({}).saldos.map((s, i) => [s, caixa({ parteDaMeta: 0.6 }).saldos[i]]));
    const itens = cena(meses, "cenarios")[0]!.lista!.itens;
    for (const { rotulo, n } of itens) {
      const parte = Number.parseInt(rotulo);
      const c = caixa({ parteDaMeta: parte / 100 });
      expect(n, rotulo).toBe(c.acabaNoMes ? c.acabaNoMes - 1 : 24);
      expect(texto(meses)).toContain(
        c.acabaNoMes ? `| ${parte}% | negativo | | **no mês ${c.acabaNoMes}** |` : `| ${rs(c.pior)} | mês ${c.mesDoPior} |`,
      );
    }
    for (const f of cena(meses, "demora")) {
      const c = caixa({ mesesAteAMeta: f.valor });
      expect(f.ys[0]).toBe(c.pior);
      expect(f.texto).toContain(c.acabaNoMes ? `acaba no mês ${c.acabaNoMes}.` : `o mês ${c.mesDoPior}.`);
    }
    for (const f of cena(meses, "corte")) {
      const fixosPorMes = { ...p.CORRIGIDO.fixosPorMes, corte: -100 * f.valor };
      expect(f.ys[0]).toBe(caixa({ plano: { ...p.CORRIGIDO, fixosPorMes }, parteDaMeta: 0.6 }).pior);
    }
  });
});

describe("Banco de Dados (ADS)", () => {
  interface Regua {
    fotos: { valor: number; rotulo: string; texto: string; barras: { valor: string; largura: number }[]; ys: number[] }[];
  }
  interface Passo {
    fotos: {
      texto: string;
      saida: { nome: string; valor: string }[];
      fileiras: { nome: string; itens: { nome: string; detalhe: string }[] }[];
    }[];
  }
  const fotos = (nome: string) => (motorDe("o-postgresql-de-perto").rodar(nome) as unknown as Regua).fotos;
  const passos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as Passo).fotos;
  const ultima = (slug: string, nome: string) => passos(slug, nome).at(-1)!;
  const nomes = (foto: Passo["fotos"][number], fileira: number) => foto.fileiras.at(fileira)!.itens.map((i) => i.nome);
  const pares = (foto: Passo["fotos"][number], fileira: number) => foto.fileiras.at(fileira)!.itens.map((i) => `${i.nome}: ${i.detalhe}`);

  it("toda posição da régua tem texto que cabe no celular e barra dentro do trilho", () => {
    for (const nome of motorDe("o-postgresql-de-perto").cenas)
      for (const f of fotos(nome)) {
        expect(`${f.rotulo}. ${f.texto}`.length, `${nome}: ${f.texto}`).toBeLessThanOrEqual(135);
        expect(JSON.stringify(f), nome).not.toMatch(/NaN|Infinity|undefined/);
        for (const b of f.barras) expect(b.largura >= 0 && b.largura <= 1, `${nome}: ${b.valor}`).toBe(true);
      }
  });

  it("o índice ganha um passo a cada dobro, empata em 25% e o melhor é ter três", () => {
    // Quantas vezes dá para cortar ao meio até sobrar uma linha.
    const cortes = (n: number) => {
      let vezes = 0;
      for (let resta = n; resta > 1; resta = Math.ceil(resta / 2)) vezes++;
      return vezes;
    };
    for (const f of fotos("tamanho")) expect(f.ys).toEqual([f.valor, cortes(f.valor) + 10]);
    for (const f of fotos("parte")) expect(f.ys).toEqual([10000, 400 * f.valor]);
    expect(
      fotos("parte")
        .filter((f) => /^Empate/.test(f.texto))
        .map((f) => f.valor),
    ).toEqual([25]);
    const total = fotos("muitos").map((f) => f.ys[0]! + f.ys[1]!);
    expect(total.indexOf(Math.min(...total))).toBe(3);
    expect(Math.max(...total)).toBe(55072);
  });

  it("a oficina: o total de cada cliente, e quem some em cada consulta", () => {
    const SLUG = "da-planilha-as-tabelas";
    expect(pares(ultima(SLUG, "todos"), -1)).toEqual(["Ana: 121,00", "Beto: 50,00", "Caio: 0,00"]);
    expect(pares(ultima(SLUG, "some"), -1)).toEqual(["Ana: 121,00", "Beto: 50,00"]);
    expect(pares(ultima(SLUG, "where"), -1)).toEqual(["Ana: 20/03", "Beto: 21/03"]);
    expect(pares(ultima(SLUG, "on"), -1)).toEqual(["Ana: 20/03", "Beto: 21/03", "Caio: vazio"]);
  });

  it("as ferramentas: a aula que não houve, as recusas e os três caminhos", () => {
    const aulas = pares(ultima("do-pedido-ao-diagrama", "pares"), 0);
    expect(aulas).toHaveLength(4);
    expect(aulas.filter((a) => a.endsWith("não houve"))).toEqual(["Ana, furadeira, sala 2: não houve"]);
    const SLUG = "do-desenho-as-tabelas";
    expect(ultima(SLUG, "quebrar").saida.map((s) => s.valor)).toEqual(["2", "4"]);
    expect(ultima(SLUG, "chave").saida.map((s) => s.valor)).toEqual(["3", "2"]);
    // O que o texto diz tem de ser o que a tentativa mostra.
    for (const nome of ["quebrar", "chave"])
      for (const f of passos(SLUG, nome).slice(1)) {
        const tentativa = f.fileiras.find((x) => x.nome === "Tentativa")!.itens[0]!.detalhe;
        expect(f.texto.startsWith("Aceita"), f.texto).toBe(tentativa === "aceita");
      }
    expect(passos(SLUG, "caminhos").map((f) => f.saida[1]!.valor)).toEqual(["2", "0", "0"]);
  });

  it("o festival: a contradição, as tabelas separadas e as linhas falsas", () => {
    const SLUG = "normalizar-e-saber-parar";
    expect(pares(ultima(SLUG, "contradiz"), 1)).toEqual(["Casa Azul: Rua A, 10 e Rua A, 11", "Praça: Rua B, 2"]);
    expect(ultima(SLUG, "separar").fileiras.map((f) => f.itens.length)).toEqual([3, 2, 3, 4, 4]);
    expect(pares(ultima(SLUG, "titulo"), -1).filter((x) => x.endsWith("falsa"))).toEqual(["o1, Praça: falsa", "o4, Casa Azul: falsa"]);
  });

  it("a escola e o sebo: o vazio, o reajuste e as duas médias", () => {
    const ESCOLA = "mudar-e-perguntar-com-cuidado";
    expect(["semVazio", "comVazio"].map((c) => ultima(ESCOLA, c).saida[0]!.valor)).toEqual(["1", "2"]);
    expect(pares(ultima(ESCOLA, "rede"), 0)).toEqual(["Violão: 132 reais", "Canto: 90 reais", "Piano: 200 reais"]);
    const SEBO = "perguntas-dentro-de-perguntas";
    expect(nomes(ultima(SEBO, "todos"), -1)).toEqual(["Mapas", "Trilhas"]);
    expect(nomes(ultima(SEBO, "estante"), -1)).toEqual(["Trilhas", "Pães"]);
    expect(nomes(ultima(SEBO, "notIn"), -1)).toEqual([]);
    expect(nomes(ultima(SEBO, "naoExiste"), -1)).toEqual(["Beto", "Caio"]);
  });

  it("o ingresso e a página: duas vendas no erro, uma no conserto, e a versão que barra", () => {
    const SLUG = "dois-usuarios-ao-mesmo-tempo";
    expect(ultima(SLUG, "ruim").saida.map((s) => s.valor)).toEqual(["1", "2"]);
    expect(ultima(SLUG, "condicao").saida.map((s) => s.valor)).toEqual(["0", "1"]);
    expect(
      passos(SLUG, "versao")
        .map((f) => f.saida[0]!.valor)
        .join(""),
    ).toBe("---10001");
    expect(pares(ultima(SLUG, "versao"), 0)).toEqual(["da Ana e do Beto: versão 3"]);
  });
});

describe("Linguagem de Programação I e II", () => {
  const [link, objeto, consulta, porta] = [
    "o-link-que-apaga",
    "o-objeto-que-sabe-dizer-nao",
    "a-joana-d-arc-quebrou-o-sistema",
    "uma-porta-so",
  ] as const;
  type Foto = {
    valor: number;
    rotulo: string;
    texto: string;
    conta: string[];
    barras: { valor: string; largura: number }[];
    ys: (number | null)[];
    grade?: { regras: { casas: number[] }[] };
  };
  const cena = (slug: string, nome: string) => motorDe(slug).rodar(nome).fotos as unknown as Foto[];
  const grade = (slug: string, nome: string) => cena(slug, nome)[0]!.grade!.regras.map((r) => r.casas.join(""));

  // Os programas que as páginas mostram para copiar, gravados numa pasta e carregados como estão.
  const pasta = fs.mkdtempSync(path.join(os.tmpdir(), "linguagem-"));
  const textoDe = (slug: string) =>
    fs
      .readFileSync(
        path.resolve(__dirname, "../content/learn-tech/disciplinas-paginas/linguagem-de-programacao", slug, "resumo.md"),
        "utf8",
      )
      .replaceAll("\r\n", "\n");
  const blocos = (slug: string) => [...textoDe(slug).matchAll(/```js\n([\s\S]*?)```/g)].map((m) => m[1]!);
  const programas = [
    [link, "agenda.mjs", "export function criarAgenda"],
    [objeto, "classes.mjs", "export class Conta"],
    [consulta, "pessoas.mjs", "export function criarBanco"],
    [porta, "rotas.mjs", "export function criarRotas"],
  ] as const;
  for (const [slug, nome, marca] of programas)
    fs.writeFileSync(
      path.join(pasta, nome),
      blocos(slug).find((b) => b.includes(marca))!,
    );
  afterAll(() => fs.rmSync(pasta, { recursive: true, force: true }));
  const rodar = (codigo: string) => {
    fs.writeFileSync(path.join(pasta, "teste.mjs"), codigo);
    return execFileSync(process.execPath, ["--no-warnings", "teste.mjs"], { cwd: pasta, encoding: "utf8" }).trim();
  };

  it("toda posição tem texto que cabe no celular, barra dentro do trilho, e desenho igual às barras", () => {
    for (const slug of [link, objeto, consulta, porta])
      for (const nome of motorDe(slug).cenas) {
        const fotos = cena(slug, nome);
        for (const [i, f] of fotos.entries()) {
          expect(`${f.rotulo}. ${f.texto}`.length, f.texto).toBeLessThanOrEqual(135);
          expect(JSON.stringify(f), nome).not.toMatch(/NaN|Infinity|undefined/);
          expect(f.conta.length, nome).toBe(fotos[0]!.conta.length);
          for (const b of f.barras) expect(b.largura >= 0 && b.largura <= 1, `${nome}: ${b.valor}`).toBe(true);
          if (f.grade) expect(f.grade.regras.map((r) => (r.casas[i] ? "sim" : "não"))).toEqual(f.barras.map((b) => b.valor));
        }
      }
  });

  it("o programa de experimentar de cada página dá a saída que a página mostra", () => {
    for (const slug of [objeto, consulta, porta]) {
      const codigo = blocos(slug).find((b) => b.startsWith("import { ") && b.includes("console.log"))!;
      const saida = /```tela\n([\s\S]*?)\n```/.exec(textoDe(slug))![1];
      expect(rodar(codigo), slug).toBe(saida);
    }
  });

  it("agenda: o robô esvazia a de links e não mexe na de botões, no servidor da página e na demonstração", () => {
    const robo = rodar(`
      import { criarAgenda } from "./agenda.mjs";
      const saida = [];
      for (const antiga of [true, false]) {
        const { servidor, contatos, incluir } = criarAgenda({ antiga });
        ["Ana", "Bruno", "Carla"].forEach(incluir);
        await new Promise((ok) => servidor.listen(0, "127.0.0.1", ok));
        const base = "http://127.0.0.1:" + servidor.address().port;
        const pagina = await (await fetch(base)).text();
        for (const [, h] of pagina.matchAll(/<a href="([^"]+)"/g)) await (await fetch(base + h)).text();
        const r = await fetch(base + "/remover?id=1");
        const i = await fetch(base + "/incluir", { method: "POST", body: new URLSearchParams({ nome: "Davi" }), redirect: "manual" });
        saida.push([contatos.size, r.status, i.status].join());
        servidor.closeAllConnections();
        servidor.close();
      }
      console.log(saida.join(" "));`);
    expect(robo).toBe("0,200,200 4,405,303");
    expect(cena(link, "robo").at(-1)!.ys).toEqual([0, 3]);
    expect(grade(link, "pedidos")).toEqual(["0001111", "1110000"]);
    expect(cena(link, "repetir").map((f) => f.ys)).toEqual([1, 2, 3, 4, 5, 6].map((n) => [n, 1]));
    expect(cena(link, "corrida").find((f) => f.valor === 3)!.ys).toEqual([6, 8]);
  });

  it("objeto: a demonstração aceita e recusa o mesmo que as classes da página", () => {
    const [vendas, saques, iogurtes] = JSON.parse(
      rodar(`
      import { Conta, Perecivel, Produto } from "./classes.mjs";
      const aceita = (fazer) => { try { fazer(); return 1; } catch { return 0; } };
      const vendas = [-2, -1, 0, 1, 2, 3, 4, 5].map((q) => { const p = new Produto("x"); p.receber(3); return aceita(() => p.vender(q)); });
      const saques = [500, 550, 600].map((v) => { const c = new Conta(); c.depositar(15000); return aceita(() => c.sacar(100 * v)); });
      const iogurtes = [[8, 2], [10, 1], [10, 0], [11, 2], [12, 0]].map(([dia, ha]) => {
        const p = new Perecivel("x", "2027-03-10");
        if (ha) p.receber(ha);
        return aceita(() => p.vender(1, "2027-03-" + String(dia).padStart(2, "0")));
      });
      console.log(JSON.stringify([vendas, saques, iogurtes]));`),
    ) as number[][];
    expect(grade(objeto, "venda")).toEqual(["11111111", vendas!.join("")]);
    expect([500, 550, 600].map((v) => (cena(objeto, "saque").find((f) => f.valor === v)!.ys[1] === 150 ? 0 : 1))).toEqual(saques);
    expect(grade(objeto, "iogurte")[2]).toBe(iogurtes!.join(""));
    expect(cena(objeto, "metade").map((f) => f.ys)).toEqual([
      [3, 3],
      [3, 3],
      [3, 3],
      [3, 3],
      [4, 3],
      [5, 3],
      [6, 3],
    ]);
  });

  it("consulta: o banco de faz de conta responde como o banco de verdade da página", () => {
    const digitados = cena(consulta, "colar").map((f) => f.rotulo);
    const real = rodar(`
      import { buscar, buscarColando, cadastrar, criarBanco } from "./pessoas.mjs";
      const banco = criarBanco();
      for (const nome of ["Ana", "Bruno", "Joana D'Arc"]) cadastrar(banco, nome, "x");
      const conta = (fazer) => { try { return fazer().length; } catch { return "erro"; } };
      console.log(${JSON.stringify(digitados)}.map((d) => "colada: " + conta(() => buscarColando(banco, d)) + "; com ?: " + buscar(banco, d).length).join("\\n"));`);
    expect(cena(consulta, "colar").map((f) => f.conta[1])).toEqual(real.split("\n"));
    expect(grade(consulta, "formas")).toEqual(["0011", "0001", "0001"]);
    expect(cena(consulta, "sal").find((f) => f.valor === 2)!.ys).toEqual([2, 1]);
    // 1 milhão de palpites a 0,25 s são 250 mil segundos.
    expect(cena(consulta, "lento").find((f) => f.valor === 250)!.ys[0]).toBeCloseTo(250000 / 3600, 6);
  });

  it("porta: os códigos da demonstração são os do programa da página, e a ordem muda só /produtos/novo", () => {
    const pedidos = cena(porta, "codigo").map((f) => f.rotulo);
    const codigos = rodar(`
      import { loja } from "./rotas.mjs";
      console.log(${JSON.stringify(pedidos)}.map((p) => loja.atender(...p.split(" ")).codigo).join());`);
    expect(
      cena(porta, "codigo")
        .map((f) => f.conta[1]!.replace("resposta: ", ""))
        .join(),
    ).toBe(codigos);
    expect(codigos).toBe("200,200,404,404,405");
    expect(grade(porta, "ordem")).toEqual(["111", "110"]);
    expect(grade(porta, "papeis")).toEqual(["10000", "01000", "00110", "00001"]);
    expect(cena(porta, "menu").at(-1)!.ys).toEqual([100, 1]);
  });
});

describe("Montagem e Manutenção", () => {
  const [partida, mesa, driver] = [
    "apertei-o-botao-e-nada",
    "a-mesa-a-gaveta-e-o-deposito",
    "o-aparelho-que-o-sistema-nao-reconhece",
  ] as const;
  type Foto = {
    valor: number;
    rotulo: string;
    texto: string;
    conta: string[];
    barras: { valor: string; largura: number }[];
    ys: number[];
    grade?: { regras: { casas: number[] }[]; separa: boolean[] };
    lista?: { itens: { n: number }[]; corte: number };
  };
  const cena = (slug: string, nome: string) => motorDe(slug).rodar(nome).fotos as unknown as Foto[];
  const em = (slug: string, nome: string, valor: number) => cena(slug, nome).find((f) => f.valor === valor)!;
  const grade = (slug: string, nome: string) => cena(slug, nome)[0]!.grade!.regras.map((r) => r.casas.join(""));
  const separa = (slug: string, nome: string) => cena(slug, nome)[0]!.grade!.separa.map(Number).join("");
  const texto = (slug: string, parte = "resumo") =>
    fs.readFileSync(
      path.resolve(__dirname, "../content/learn-tech/disciplinas-paginas/montagem-e-manutencao", slug, `${parte}.md`),
      "utf8",
    );

  it("toda posição tem texto que cabe no celular, barra dentro do trilho, e desenho igual às barras", () => {
    for (const slug of [partida, mesa, driver])
      for (const nome of motorDe(slug).cenas) {
        const fotos = cena(slug, nome);
        const { inicio } = motorDe(slug).rodar(nome) as unknown as { inicio: number };
        expect(fotos[inicio], `${nome} começa numa posição que existe`).toBeDefined();
        for (const [i, f] of fotos.entries()) {
          expect(`${f.rotulo}. ${f.texto}`.length, f.texto).toBeLessThanOrEqual(135);
          expect(JSON.stringify(f), nome).not.toMatch(/NaN|Infinity|undefined/);
          expect(f.conta.length, nome).toBe(fotos[0]!.conta.length);
          for (const b of f.barras) expect(b.largura >= 0 && b.largura <= 1, `${nome}: ${b.valor}`).toBe(true);
          if (f.grade) expect(f.grade.regras.map((r) => (r.casas[i] ? "sim" : "não"))).toEqual(f.barras.map((b) => b.valor));
        }
      }
  });

  it("partida: a busca ao meio de verdade gasta o que a cena diz, e só um teste por vez separa as suspeitas", () => {
    for (const { valor: n, ys } of cena(partida, "meio")) {
      let pior = 0;
      for (let ruim = 0; ruim < n; ruim++) {
        let [de, ate, testes] = [0, n, 0];
        while (ate - de > 1) {
          const meio = Math.floor((de + ate) / 2);
          testes++;
          if (ruim < meio) ate = meio;
          else de = meio;
        }
        expect(de).toBe(ruim);
        pior = Math.max(pior, testes);
      }
      expect(ys, `${n} peças`).toEqual([n - 1, pior]);
    }
    expect(em(partida, "meio", 8).ys).toEqual([7, 3]);
    expect(texto(partida)).toContain("São **3** testes. Um por um, podiam ser 7.");
    expect(em(partida, "meio", 16).ys[1]).toBe(4);
    expect(grade(partida, "etapas")).toEqual(["01111", "00111", "00011", "00001", "00000"]);
    expect(grade(partida, "trocas")).toEqual(["0101", "0011"]);
    expect(separa(partida, "trocas")).toBe("0110");
    expect(grade(partida, "encaixes")).toEqual(["1100", "1010"]);
    expect(separa(partida, "encaixes")).toBe("0110");
  });

  it("mesa: as contas do capítulo saem da demonstração", () => {
    for (const [acerto, espera, escrito] of [
      [95, 15, "3 + 0,05 × 240 = **15**"],
      [99, 5.4, "3 + 0,01 × 240 = **5,4**"],
    ] as const) {
      expect(em(mesa, "cache", acerto).ys[0]).toBeCloseTo(espera, 9);
      expect(texto(mesa)).toContain(escrito);
    }
    expect([5, 6, 7, 14].map((n) => em(mesa, "mesa", n).ys)).toEqual([
      [7, 0],
      [8, 0],
      [8, 1],
      [8, 8],
    ]);
    expect(em(mesa, "copia", 60).ys).toEqual([400, 120]);
    expect(texto(mesa, "exercicios")).toContain("400 segundos, quase 7 minutos, contra **120**");
    const { itens, corte } = cena(mesa, "pistas")[0]!.lista!;
    expect([itens.map((i) => i.n), corte]).toEqual([[2, 4, 4, 8, 8], 8]);
    expect(texto(mesa, "exercicios")).toContain("A perto de **4 GB** por segundo.");
  });

  it("driver: só serve o código igual nos dois pedaços, e o que identifica a pessoa sai do relatório", () => {
    expect(texto(driver)).toContain(cena(driver, "codigo")[0]!.conta[0]!.replace("peça: ", ""));
    expect(cena(driver, "codigo").map((f) => f.conta[1]!.slice(8) === f.conta[0]!.slice(6))).toEqual([true, false, false, false]);
    expect(grade(driver, "codigo")).toEqual(["1100", "1010", "1000"]);
    expect(grade(driver, "peca")).toEqual(["0111", "0110"]);
    expect(cena(driver, "vez").map((f) => f.ys)).toEqual([1, 2, 3, 4, 5, 6, 7, 8].map((n) => [n, 1]));
    for (const f of cena(driver, "relatorio")) expect(f.conta[0]).toBe(f.barras[1]!.valor === "sim" ? "apague" : "pode ficar");
    expect(grade(driver, "relatorio")).toEqual(["1110000", "0001111"]);
  });
});

describe("Tópicos de Big Data em Python", () => {
  interface Regua {
    fotos: { valor: number; rotulo: string; texto: string; conta: string[]; barras: { valor: string; largura: number }[]; ys: number[] }[];
  }
  interface Passo {
    fotos: {
      texto: string;
      saida: { nome: string; valor: string }[];
      fileiras: { nome: string; itens: { nome: string; detalhe: string }[] }[];
    }[];
  }
  const REGUAS = ["quando-a-planilha-nao-abre", "dividir-a-conta-entre-muitos", "do-dado-ao-aviso", "quanto-custa-e-quem-cuida"];
  const fotos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as Regua).fotos;
  const passos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as Passo).fotos;
  const ultima = (slug: string, nome: string) => passos(slug, nome).at(-1)!;
  const valores = (foto: Passo["fotos"][number]) => foto.saida.map((s) => s.valor);
  const pares = (foto: Passo["fotos"][number], fileira: number) => foto.fileiras.at(fileira)!.itens.map((i) => `${i.nome}: ${i.detalhe}`);
  const em = (slug: string, nome: string, valor: number) => fotos(slug, nome).find((f) => f.valor === valor)!;

  it("toda posição da régua tem texto que cabe no celular e barra dentro do trilho", () => {
    for (const slug of REGUAS)
      for (const nome of motorDe(slug).cenas)
        for (const f of fotos(slug, nome)) {
          expect(`${f.rotulo}. ${f.texto}`.length, `${nome}: ${f.texto}`).toBeLessThanOrEqual(135);
          expect(JSON.stringify(f), nome).not.toMatch(/NaN|Infinity|undefined/);
          for (const b of f.barras) expect(b.largura >= 0 && b.largura <= 1, `${nome}: ${b.valor}`).toBe(true);
        }
  });

  it("a planilha: a folha que enche e as máquinas para cada prazo", () => {
    const SLUG = "quando-a-planilha-nao-abre";
    for (const f of fotos(SLUG, "folha")) expect(f.ys[0]).toBeCloseTo((80000 * 24 * 60) / f.valor / 1e6, 9);
    // 80.000 casas × 96 leituras × 60 letras, a 100 milhões por segundo: 4,608 segundos por dia de leituras.
    for (const f of fotos(SLUG, "guardar")) expect(f.ys[0]).toBeCloseTo((4.608 * 365 * f.valor) / 60, 6);
    expect([1, 10, 300].map((v) => em(SLUG, "prazo", v).ys[0])).toEqual([281, 29, 1]);
  });

  it("a divisão: a média certa, os pares e o teto", () => {
    const SLUG = "dividir-a-conta-entre-muitos";
    for (const f of fotos(SLUG, "media")) {
      const casas = [...Array<number>(8).fill(10), ...Array<number>(3).fill(20), ...Array<number>(f.valor).fill(60)];
      expect(f.ys[0]).toBeCloseTo(casas.reduce((s, x) => s + x, 0) / casas.length, 9);
    }
    expect(em(SLUG, "adiantar", 3).ys).toEqual([30000, 15]);
    expect([10, 100, 1000].map((v) => em(SLUG, "teto", v).ys.map((y) => y.toFixed(1)))).toEqual([
      ["6.9", "1.8"],
      ["16.8", "2.0"],
      ["19.6", "2.0"],
    ]);
  });

  it("o aviso: os dois erros, o corte mais barato e as casas novas", () => {
    const SLUG = "do-dado-ao-aviso";
    expect([2, 5, 8, 12].map((v) => em(SLUG, "corte", v).ys)).toEqual([
      [11, 100],
      [36, 100],
      [39, 69],
      [88, 44],
    ]);
    for (const nome of ["custo", "caro"]) {
      const todas = fotos(SLUG, nome);
      const menor = Math.min(...todas.map((f) => f.ys[0]!));
      expect(todas.filter((f) => f.texto.startsWith("É o menor custo")).every((f) => f.ys[0] === menor)).toBe(true);
      expect([todas.find((f) => f.ys[0] === menor)!.valor, menor]).toEqual([6, 480]);
    }
    expect(em(SLUG, "novas", 6).conta).toEqual(["9 certos de 28 avisos", "9 avisados de 9 vazamentos"]);
  });

  it("a fatura: as horas esquecidas, a parte lida e os três meses", () => {
    const SLUG = "quanto-custa-e-quem-cuida";
    for (const f of fotos(SLUG, "ligado")) expect(f.ys).toEqual([25 * f.valor, 168 * 0.12]);
    expect([4, 24].map((v) => Math.round(em(SLUG, "parte", v).ys[0]!))).toEqual([42, 250]);
    for (const f of fotos(SLUG, "tempo")) expect(f.ys[1]! <= f.ys[0]! + 1e-9 && (f.valor > 3 || f.ys[0] === f.ys[1]), f.rotulo).toBe(true);
  });

  it("os blocos: ninguém some quando dá tempo de refazer", () => {
    expect(["refaz", "juntas", "duas"].map((n) => valores(ultima("um-arquivo-em-pedacos", n))[1])).toEqual(["0", "1", "1"]);
  });

  it("o lago e o plano: o que se lê, o que se recusa e quando o trabalho começa", () => {
    const LAGO = "o-lago-e-o-deposito";
    expect(passos(LAGO, "linha").map(valores)).toEqual([
      ["0", "0"],
      ["16", "4"],
      ["4", "1"],
      ["4", "1"],
      ["4", "4"],
    ]);
    expect(passos(LAGO, "iguais").slice(-2).map(valores)).toEqual([
      ["29", "13"],
      ["13", "25"],
    ]);
    expect(pares(ultima(LAGO, "conferir"), 1)).toEqual(["1001: 120 L", "1002: 350 L"]);
    expect(pares(ultima(LAGO, "conferir"), 2)).toEqual(["1003: negativo", "1004: cortado", "1005: sem unidade"]);
    const PLANO = "so-quando-pedirem";
    expect(passos(PLANO, "nada").map((f) => valores(f)[0])).toEqual(["0", "0", "0", "1", "2", "3", "12"]);
    expect(passos(PLANO, "denovo").map((f) => valores(f)[0])).toEqual(["0", "12", "24", "36", "0", "12", "12", "12"]);
    expect(passos(PLANO, "antes").map((f) => valores(f)[0])).toEqual(["0", "12", "12", "0", "2"]);
  });

  it("a junção: sete linhas, quatro depois da limpeza, e os 200 litros que sumiam", () => {
    const SLUG = "a-tabela-na-mao";
    expect(valores(ultima(SLUG, "dobro"))).toEqual(["6", "7", "1.800 L", "2.300 L"]);
    expect(valores(ultima(SLUG, "limpar"))).toEqual(["4", "4", "1.400 L"]);
    expect(passos(SLUG, "some").map((f) => valores(f)[1])).toEqual(["0 L", "1.200 L", "1.400 L"]);
  });

  it("o fluxo: três esperas, três respostas para as mesmas leituras", () => {
    const fechadas = (nome: string) => pares(ultima("um-numero-por-segundo", nome), 1);
    expect(fechadas("zero")).toEqual(["0 a 10: 10 L", "10 a 20: 5 L", "20 a 30: 5 L"]);
    expect(fechadas("cinco")).toEqual(["0 a 10: 17 L", "10 a 20: 10 L", "20 a 30: 5 L"]);
    expect(fechadas("trinta")).toEqual([]);
    expect(["zero", "cinco", "trinta"].map((n) => valores(ultima("um-numero-por-segundo", n))[1])).toEqual(["3", "1", "0"]);
  });
});

describe("Redes e Segurança", () => {
  const [pacote, senha, regra, nome] = [
    "o-caminho-de-um-pacote",
    "a-senha-que-ninguem-lembra-e-a-copia-que-ninguem-testou",
    "uma-regra-que-da-para-cumprir",
    "quem-sabe-onde-fica-esse-nome",
  ] as const;
  type Foto = {
    valor: number;
    rotulo: string;
    texto: string;
    conta: string[];
    barras: { valor: string; largura: number }[];
    ys: number[];
    grade?: { regras: { casas: number[] }[]; separa: boolean[] };
    lista?: { itens: { n: number }[]; corte: number };
  };
  const cena = (slug: string, qual: string) => motorDe(slug).rodar(qual).fotos as unknown as Foto[];
  const em = (slug: string, qual: string, valor: number) => cena(slug, qual).find((f) => f.valor === valor)!;
  const grade = (slug: string, qual: string) => cena(slug, qual)[0]!.grade!.regras.map((r) => r.casas.join(""));
  const texto = (slug: string) =>
    fs.readFileSync(path.resolve(__dirname, "../content/learn-tech/disciplinas-paginas/redes-e-seguranca", slug, "resumo.md"), "utf8");

  it("toda posição tem texto que cabe no celular, barra dentro do trilho, e desenho igual às barras", () => {
    for (const slug of [pacote, senha, regra, nome])
      for (const qual of motorDe(slug).cenas) {
        const fotos = cena(slug, qual);
        const { inicio } = motorDe(slug).rodar(qual) as unknown as { inicio: number };
        expect(fotos[inicio], `${qual} começa numa posição que existe`).toBeDefined();
        for (const [i, f] of fotos.entries()) {
          expect(`${f.rotulo}. ${f.texto}`.length, f.texto).toBeLessThanOrEqual(135);
          expect(JSON.stringify(f), qual).not.toMatch(/NaN|Infinity|undefined/);
          expect(f.conta.length, qual).toBe(fotos[0]!.conta.length);
          for (const b of f.barras) expect(b.largura >= 0 && b.largura <= 1, `${qual}: ${b.valor}`).toBe(true);
          if (f.grade) expect(f.grade.regras.map((r) => (r.casas[i] ? "sim" : "não"))).toEqual(f.barras.map((b) => b.valor));
        }
      }
  });

  it("pacote: a foto do capítulo, e a mesma rede conferida bit a bit", () => {
    const foto = em(pacote, "foto", 100);
    expect([foto.conta[0], foto.ys[0]]).toEqual(["100.000 ÷ 1.460: 69 pacotes", 4002]);
    expect(foto.texto).toContain("leva 720 bytes");
    expect(texto(pacote)).toContain("69 × 58 = 4.002");
    // Corta de verdade, pacote por pacote.
    for (const { valor, ys } of cena(pacote, "foto")) {
      let [resta, etiquetas] = [valor * 1000, 0];
      for (; resta > 0; resta -= 1460) etiquetas += 58;
      expect(ys[0]).toBe(etiquetas);
    }
    const bits = (ip: string) =>
      ip
        .split(".")
        .map((p) => Number(p).toString(2).padStart(8, "0"))
        .join("");
    for (const f of cena(pacote, "vizinho")) {
      const n = Number(f.rotulo.slice(1));
      expect(f.barras[0]!.valor, f.rotulo).toBe(bits("192.168.0.10").slice(0, n) === bits("192.168.1.10").slice(0, n) ? "sim" : "não");
    }
    expect(grade(pacote, "vizinho")).toEqual(["1111000"]);
    expect(cena(pacote, "cabem")[0]!.lista!.itens.map((i) => i.n)).toEqual([254, 126, 62, 30, 14]);
  });

  it("senha: os algarismos saem da conta exata, e a padaria perde o que o exercício diz", () => {
    for (const { valor, ys } of cena(senha, "palavras"))
      expect(ys, `${valor} palavras`).toEqual([(7776n ** BigInt(valor)).toString().length, (95n ** 8n).toString().length]);
    expect(em(senha, "palavras", 5).texto).toContain(
      `${(Math.round(Number(7776n ** 5n / 95n ** 8n) / 100) * 100).toLocaleString("pt-BR")} vezes`,
    );
    const oito = 95n ** 8n;
    expect([4n, 5n].map((n) => 7776n ** n > oito)).toEqual([false, true]);
    expect([60, 75, 90].map((m) => em(senha, "frequencia", m).ys)).toEqual([
      [20, 25],
      [25, 25],
      [30, 25],
    ]);
    expect(grade(senha, "copias")).toEqual(["1011", "0111", "0101"]);
    expect(em(senha, "repetida", 8).ys).toEqual([8, 1]);
  });

  it("regra: o selo de brinquedo acusa os mesmos casos que um HMAC de verdade", () => {
    const selar = (chave: string, linhas: string[]) => {
      let anterior = "inicio";
      return linhas.map((l) => ({ l, selo: (anterior = createHmac("sha256", chave).update(`${anterior}\n${l}`).digest("hex")) }));
    };
    const confere = (registro: { l: string; selo: string }[]) => {
      // Cada linha é conferida com o selo guardado na linha de antes.
      return (
        registro.findIndex(
          (r, i) =>
            createHmac("sha256", "k")
              .update(`${registro[i - 1]?.selo ?? "inicio"}\n${r.l}`)
              .digest("hex") !== r.selo,
        ) + 1
      );
    };
    const r = selar("k", ["a", "b", "c", "d", "e"]);
    const casos = [
      r,
      r.map((x, i) => (i === 1 ? { ...x, l: "x" } : x)),
      r.filter((_, i) => i !== 1),
      r.slice(0, 3),
      selar("k", ["a", "x", "c", "d", "e"]),
    ].map(confere);
    expect(casos).toEqual([0, 2, 2, 0, 0]);
    expect(cena(regra, "selo").map((f) => Number(/a linha (\d)/.exec(f.conta[1]!)?.[1] ?? 0))).toEqual(casos);
    expect(grade(regra, "selo")).toEqual(["01111", "01100"]);
    expect(grade(regra, "regra")).toEqual(["01111", "00111", "00011", "00001"]);
    expect(grade(regra, "tres")).toEqual(["1011", "1100", "0110"]);
  });

  it("regra: o prazo bate com o calendário de verdade", () => {
    for (const f of cena(regra, "prazo")) {
      // 4 de janeiro de 2027 é uma segunda-feira.
      const dia = new Date(Date.UTC(2027, 0, 4 + f.valor));
      let [uteis, corridos] = [0, 0];
      while (uteis < 3) {
        dia.setUTCDate(dia.getUTCDate() + 1);
        corridos++;
        if (dia.getUTCDay() % 6) uteis++;
      }
      expect(f.lista!.itens[f.valor]!.n, f.rotulo).toBe(corridos);
      expect(dia.toLocaleDateString("pt-BR", { weekday: "long", timeZone: "UTC" })).toContain(f.conta[0]!.split(", ")[2]!);
    }
    expect(em(regra, "prazo", 4).texto).toContain("termina na quarta");
  });

  it("nome: três perguntas na primeira vez, e a espera é o que resta da validade antiga", () => {
    expect(cena(nome, "perguntas").map((f) => f.ys)).toEqual(Array.from({ length: 20 }, (_, i) => [3 * (i + 1), 3]));
    // Mil respostas guardadas ao longo do dia de antes: quantas ainda valem?
    for (const f of cena(nome, "cidade")) {
      const guardadas = Array.from({ length: 1000 }, (_, i) => -24 * ((i + 0.5) / 1000));
      expect(f.ys[0]).toBeCloseTo(guardadas.filter((g) => g + 24 > f.valor).length / 10, 0);
    }
    expect(em(nome, "cidade", 12).ys).toEqual([50, 0]);
    expect([0, 12, 24, 30].map((h) => em(nome, "antes", h).ys[0])).toEqual([24, 12, 5 / 60, 5 / 60]);
    expect(grade(nome, "lugar")).toEqual(["1000", "0110", "0001"]);
  });
});

describe("Sistemas Operacionais (IF)", () => {
  const [vez, onde, pode, velho] = [
    "um-processador-e-vinte-programas",
    "onde-eu-estou",
    "quem-pode-o-que",
    "quando-o-aparelho-envelhece-antes-da-hora",
  ] as const;
  type Foto = {
    valor: number;
    rotulo: string;
    texto: string;
    conta: string[];
    barras: { valor: string; largura: number }[];
    ys: number[];
    grade?: { regras: { rotulo: string; casas: number[] }[] };
    lista?: { itens: { rotulo: string; n: number }[]; corte: number };
  };
  const cena = (slug: string, qual: string) => motorDe(slug).rodar(qual).fotos as unknown as Foto[];
  const em = (slug: string, qual: string, valor: number) => cena(slug, qual).find((f) => f.valor === valor)!;
  const sim = (f: Foto) => f.barras.map((b) => b.valor === "sim");
  const resumo = (slug: string) =>
    fs.readFileSync(
      path.resolve(__dirname, "../content/learn-tech/disciplinas-paginas/sistemas-operacionais-if", slug, "resumo.md"),
      "utf8",
    );

  it("toda posição tem texto que cabe no celular, barra dentro do trilho, e desenho igual às barras", () => {
    for (const slug of [vez, onde, pode, velho])
      for (const qual of motorDe(slug).cenas) {
        const fotos = cena(slug, qual);
        for (const [i, f] of fotos.entries()) {
          expect(`${f.rotulo}. ${f.texto}`.length, f.texto).toBeLessThanOrEqual(135);
          expect(JSON.stringify(f), qual).not.toMatch(/NaN|Infinity|undefined/);
          expect(f.conta.length, qual).toBe(fotos[0]!.conta.length);
          for (const b of f.barras) expect(b.largura >= 0 && b.largura <= 1, `${qual}: ${b.valor}`).toBe(true);
          if (f.grade) expect(f.grade.regras.map((r) => (r.casas[i] ? "sim" : "não"))).toEqual(f.barras.map((b) => b.valor));
        }
      }
  });

  it("vez: um instante por vez, com a ordem e os términos do capítulo", () => {
    const linhas = cena(vez, "vez")[0]!.grade!.regras;
    const quem = linhas[0]!.casas.map((_, t) => linhas.filter((l) => l.casas[t]).map((l) => l.rotulo));
    expect(quem.every((q) => q.length === 1)).toBe(true);
    expect(quem.flat().join("")).toBe("AABBCCAACA");
    expect(resumo(vez)).toContain("A2, B2, C2, A2, C1, A1");
    expect(resumo(vez)).toContain("| Termina em | 10 | 4 | 9 |");
    expect(em(vez, "fatia", 2).conta).toEqual(["C começa em 4", "(10 + 4 + 9) ÷ 3 = 7,67"]);
    expect(em(vez, "fatia", 5).conta).toEqual(["C começa em 7", "(5 + 7 + 10) ÷ 3 = 7,33"]);
    // Sem revezar, quem termina em cada lugar soma a sua parte uma vez para cada um que ainda está na fila.
    const leva: Record<string, number> = { A: 5, B: 2, C: 3 };
    const itens = cena(vez, "ordem")[0]!.lista!.itens;
    for (const { rotulo, n } of itens) expect(n, rotulo).toBe(rotulo.split(", ").reduce((s, p, i) => s + leva[p]! * (3 - i), 0));
    expect(Math.min(...itens.map((i) => i.n))).toBe(cena(vez, "ordem")[0]!.lista!.corte);
    expect(em(vez, "troca", 0.2).ys[0]).toBeCloseTo(50, 9);
  });

  it("onde: os caminhos batem com os do Node, e os padrões, com uma busca escrita à parte", () => {
    let lugar = "/home/aluno";
    for (const f of cena(onde, "onde")) {
      lugar = path.posix.resolve(lugar, f.rotulo.replace("cd ", ""));
      expect(f.conta[0], f.rotulo).toBe(lugar);
      expect(sim(f).filter(Boolean)).toHaveLength(1);
    }
    const casa = (p: string, n: string): boolean => {
      if (!p) return !n;
      if (p[0] === "*") return casa(p.slice(1), n) || (n !== "" && casa(p, n.slice(1)));
      if (!n) return false;
      if (p[0] === "[") return p.slice(1, p.indexOf("]")).includes(n[0]!) && casa(p.slice(p.indexOf("]") + 1), n.slice(1));
      return (p[0] === "?" || p[0] === n[0]) && casa(p.slice(1), n.slice(1));
    };
    for (const f of cena(onde, "padrao")) expect(sim(f), f.rotulo).toEqual(f.grade!.regras.map((r) => casa(f.rotulo, r.rotulo)));
  });

  it("onde: gravar por cima, acrescentar e apagar um nome dão o mesmo num arquivo de verdade", () => {
    const pasta = fs.mkdtempSync(path.join(os.tmpdir(), "onde-eu-estou-"));
    const [praticas, porta, outro] = ["praticas", "porta", "outro"].map((n) => path.join(pasta, n)) as [string, string, string];
    const linhas = (f: string) => fs.readFileSync(f, "utf8").trim().split("\n").length;
    for (const f of cena(onde, "seta")) {
      fs.appendFileSync(porta, `linha ${f.valor}\n`);
      fs.writeFileSync(outro, `linha ${f.valor}\n`);
      expect(f.ys).toEqual([linhas(porta), linhas(outro)]);
    }
    fs.rmSync(porta);
    const passos = [
      () => fs.writeFileSync(praticas, "oi"),
      () => fs.linkSync(praticas, porta),
      () => fs.rmSync(praticas),
      () => fs.rmSync(porta),
    ];
    for (const [i, f] of cena(onde, "nomes").entries()) {
      passos[i]!();
      const vivos = [praticas, porta].filter((n) => fs.existsSync(n));
      expect(sim(f), f.rotulo).toEqual([
        fs.existsSync(praticas),
        fs.existsSync(porta),
        vivos.some((n) => fs.readFileSync(n, "utf8") === "oi"),
      ]);
    }
    fs.rmSync(pasta, { recursive: true });
  });

  it("pode: as letras, os números e a umask batem com as tabelas do capítulo", () => {
    for (const f of cena(pode, "chaves"))
      expect(f.conta[0]).toBe([4, 2, 1].map((v, i) => (Math.floor(f.valor / v) % 2 ? "rwx"[i] : "-")).join(""));
    const texto = resumo(pode);
    for (const mascara of ["022", "077", "113"]) {
      const f = cena(pode, "umask").find((x) => x.rotulo === mascara)!;
      const [arquivo, pasta] = f.conta.map((c) => c.split(": ")[1]);
      expect(texto).toContain(`| ${mascara} | ${arquivo} | ${pasta} |`);
    }
    // Tirar bits, algarismo por algarismo: nenhum algarismo da umask pode sobrar no resultado.
    for (const f of cena(pode, "umask"))
      for (const [c, cheio] of [
        [f.conta[0]!, 6],
        [f.conta[1]!, 7],
      ] as const)
        [...c.split(": ")[1]!].forEach((d, i) => {
          const m = Number(f.rotulo[i]);
          expect([1, 2, 4].map((b) => Math.floor(Number(d) / b) % 2)).toEqual(
            [1, 2, 4].map((b) => (Math.floor(cheio / b) % 2 && !(Math.floor(m / b) % 2) ? 1 : 0)),
          );
        });
    const equipe = cena(pode, "equipe");
    expect(equipe.map((f) => sim(f).map(Number).join(""))).toEqual(["1111", "1110", "1100", "1000", "0000"]);
    expect(equipe[2]!.conta).toEqual(["rwx r-x ---"]);
    expect(cena(pode, "acao").map((f) => sim(f).map(Number).join(""))).toEqual(["1010", "1001", "1100", "1100"]);
    expect(cena(pode, "acao").map((f) => f.conta.join(" "))).toEqual([
      "pasta: --x arquivo: r--",
      "pasta: --x arquivo: -w-",
      "pasta: -wx arquivo: ---",
      "pasta: -wx arquivo: ---",
    ]);
  });

  it("velho: a conta por ano é a do capítulo, e os empates caem onde devem", () => {
    expect(em(velho, "rende", 24).ys).toEqual([250, 750]);
    expect(em(velho, "rende", 6).ys).toEqual([1000, 750]);
    expect(resumo(velho)).toContain("500 ÷ 0,5 = **R$ 1.000 por ano**");
    expect(
      cena(velho, "rende")
        .filter((f) => f.texto.startsWith("Empate"))
        .map((f) => f.valor),
    ).toEqual([8]);
    expect(
      cena(velho, "dura")
        .filter((f) => f.texto.startsWith("Empate"))
        .map((f) => f.valor),
    ).toEqual([12]);
    expect(em(velho, "limite", 2).ys).toEqual([1500, 900]);
    expect(em(velho, "limite", 1.2).texto).toContain("no limite");
    for (const f of cena(velho, "jeitos")) expect(sim(f).filter(Boolean)).toHaveLength(1);
  });
});

describe("resposta de sim ou não nas demonstrações com régua", () => {
  it("vira etiqueta, e não barra: a página tem o ramo e o estilo", () => {
    const pasta = `${CONTENT}/learn-tech/laboratorio`;
    const ler = (slug: string, arquivo: string) => fs.readFileSync(`${pasta}/${slug}/${arquivo}`, "utf8");
    // Pelo código, e não pelo motor: basta uma barra que termine em "sim" ou "não".
    const com = fs
      .readdirSync(pasta)
      .filter(
        (slug) =>
          fs.existsSync(`${pasta}/${slug}/contas.js`) &&
          /"(sim|não)"/.test(ler(slug, "contas.js")) &&
          ler(slug, "pagina.js").includes("desenharBarra"),
      );
    expect(com.length).toBeGreaterThanOrEqual(28);
    for (const slug of com) {
      expect(ler(slug, "pagina.js"), slug).toContain('valor === "sim" || valor === "não"');
      expect(ler(slug, "index.html"), slug).toMatch(/\.barras \.resposta strong \{[^}]*border:/);
    }
  });
});

describe("Aplicações de Cloud, IoT e Indústria 4.0 em Python", () => {
  interface Regua {
    fotos: { valor: number; rotulo: string; texto: string; conta: string[]; barras: { valor: string; largura: number }[]; ys: number[] }[];
  }
  interface Passo {
    fotos: {
      texto: string;
      saida: { nome: string; valor: string }[];
      fileiras: { nome: string; itens: { nome: string; detalhe: string }[] }[];
    }[];
  }
  const REGUAS = ["a-coisa-que-fala", "sentir-e-agir", "cada-conversa-um-protocolo", "a-fabrica-que-se-ve", "errar-no-computador-primeiro"];
  const fotos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as Regua).fotos;
  const passos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as Passo).fotos;
  const valores = (foto: Passo["fotos"][number]) => foto.saida.map((s) => s.valor);
  const fim = (slug: string, nome: string) => valores(passos(slug, nome).at(-1)!);
  const em = (slug: string, nome: string, valor: number) => fotos(slug, nome).find((f) => f.valor === valor)!;

  it("toda posição da régua tem texto que cabe no celular e barra dentro do trilho", () => {
    for (const slug of REGUAS)
      for (const nome of motorDe(slug).cenas)
        for (const f of fotos(slug, nome)) {
          expect(`${f.rotulo}. ${f.texto}`.length, `${nome}: ${f.texto}`).toBeLessThanOrEqual(135);
          expect(JSON.stringify(f), nome).not.toMatch(/NaN|Infinity|undefined/);
          for (const b of f.barras) expect(b.largura >= 0 && b.largura <= 1, `${nome}: ${b.valor}`).toBe(true);
        }
  });

  it("o domingo: a manhã de cada câmara, o aviso preso e a pilha", () => {
    const SLUG = "a-coisa-que-fala";
    expect([13, 18, 30].map((h) => em(SLUG, "domingo", h).ys)).toEqual([
      [11, 11],
      [13.5, 13.5],
      [19.5, 10.5],
    ]);
    // Das 14 h até a hora em que o aviso sai, meio grau por hora; e mais meio na hora de atender.
    for (const f of fotos(SLUG, "volta")) expect(f.ys).toEqual([11 + 0.5 * (Math.max(f.valor, 19) - 14 + 1), 13.5]);
    expect([60, 12, 4, 1].map((v) => Math.round(em(SLUG, "pilha", v).ys[0]!))).toEqual([10, 51, 151, 543]);
  });

  it("a folga, a leitura absurda e os dois desvios", () => {
    const SLUG = "sentir-e-agir";
    expect([0, 1].map((v) => em(SLUG, "folga", v).ys[0])).toEqual([475, 28]);
    for (const f of fotos(SLUG, "absurda")) {
      expect(f.ys[0]).toBeCloseTo((138 * f.valor) / 9, 9);
      expect(f.ys[1]).toBe(f.valor > 4 ? 138 : 0);
    }
    for (const f of fotos(SLUG, "calibrar")) expect(f.ys[0]).toBeCloseTo(f.valor / 10, 9);
  });

  it("o envelope, o rádio e as conexões", () => {
    const SLUG = "cada-conversa-um-protocolo";
    for (const f of fotos(SLUG, "envelope")) {
      const dado = "x".repeat(f.valor);
      const http = [
        "POST /camara2/temperatura HTTP/1.1",
        "Host: queijaria.exemplo",
        "Content-Type: text/plain",
        `Content-Length: ${dado.length}`,
        "",
        dado,
      ].join("\r\n");
      expect(f.ys).toEqual([http.length, 4 + "camara2/temperatura".length + dado.length]);
    }
    expect([4, 44].map((v) => em(SLUG, "radio", v).ys.map((y, i) => y.toFixed(2 - i)))).toEqual([
      ["0.83", "1.4"],
      ["2.14", "3.5"],
    ]);
    expect(em(SLUG, "conexoes", 10).ys).toEqual([50, 15]);
  });

  it("a prensa: o primeiro aviso, os alarmes falsos e o preço da quebra", () => {
    const SLUG = "a-fabrica-que-se-ve";
    expect(em(SLUG, "dia", 1).ys[0]).toBeGreaterThan(0);
    // Dia 62 e dia 63, como no capítulo: 7 e 8 dias depois do dia 55.
    expect([em(SLUG, "dia", 3).ys, em(SLUG, "semana", 1.5).ys]).toEqual([
      [0, 7],
      [0, 8],
    ]);
    expect([900, 9000].map((v) => em(SLUG, "quebra", v).ys.map(Math.round))).toEqual([
      [1350, 2380],
      [13500, 4000],
    ]);
  });

  it("o modelo: mais queijos, mais calor e o erro que não decide", () => {
    const SLUG = "errar-no-computador-primeiro";
    expect([40, 80].map((v) => em(SLUG, "queijos", v).ys.map((y) => y.toFixed(1)))).toEqual([
      ["6.0", "8.0"],
      ["9.0", "8.7"],
    ]);
    expect(em(SLUG, "calor", 36).ys.map((y) => y.toFixed(1))).toEqual(["15.7", "15.7"]);
    const erros = fotos(SLUG, "escondido");
    expect(new Set(erros.map((f) => f.ys[1]!.toFixed(6))).size).toBe(1);
    expect([erros[0]!, em(SLUG, "escondido", 0.2), em(SLUG, "escondido", 0.25), erros.at(-1)!].map((f) => f.ys[0]!.toFixed(1))).toEqual([
      "6.0",
      "8.4",
      "9.0",
      "12.0",
    ]);
  });

  it("a placa e o intermediário: quem viu, quem recebeu e o que se repetiu", () => {
    expect(["espera", "pergunta"].map((n) => fim("a-placa-e-o-laco", n))).toEqual([
      ["3", "não viu"],
      ["3", "1.300 ms"],
    ]);
    expect(["cao", "engano"].map((n) => fim("a-placa-e-o-laco", n))).toEqual([
      ["55", "1"],
      ["19", "0"],
    ]);
    expect(fim("assinar-um-assunto", "quem")).toEqual(["3", "5"]);
    expect(fim("assinar-um-assunto", "retida")).toEqual(["2 vezes"]);
    expect(fim("assinar-um-assunto", "repetida")).toEqual(["3 caixas", "1 caixa", "41 caixas"]);
    expect(fim("assinar-um-assunto", "testamento")).toEqual(["sumiu"]);
  });

  it("o estado e a atualização: o que falta, o que se recusa e o que volta", () => {
    expect(passos("o-estado-combinado", "sombra").map((f) => valores(f)[0])).toEqual([
      ...Array<string>(7).fill("12 graus"),
      ...Array<string>(3).fill("10,5 graus"),
      "10 graus",
    ]);
    expect(fim("o-estado-combinado", "ordem")).toEqual(["2"]);
    expect(fim("o-estado-combinado", "regra")).toEqual(["4 mensagens", "2 mensagens"]);
    expect(fim("a-porta-dos-fundos", "pacotes")).toEqual(["versão 5", "3"]);
    expect(fim("a-porta-dos-fundos", "luz")).toEqual(["não liga", "roda a versão 3"]);
    const ondas = passos("a-porta-dos-fundos", "ondas")
      .at(-1)!
      .fileiras[0]!.itens.map((i) => Number(i.nome));
    let feitas = 0;
    expect(ondas).toEqual(
      [0.02, 0.1, 0.4, 1].map((parte) => {
        const n = Math.ceil(200 * parte) - feitas;
        feitas += n;
        return n;
      }),
    );
  });
});

/* Os números do circo, refeitos por outro caminho a partir do enunciado. */
describe("Computação em Nuvem", () => {
  interface Regua {
    fotos: { valor: number; rotulo: string; texto: string; conta: string[]; barras: { valor: string; largura: number }[]; ys: number[] }[];
  }
  interface Passo {
    fotos: {
      texto: string;
      saida: { nome: string; valor: string }[];
      fileiras: { nome: string; itens: { nome: string; detalhe: string; estado: string }[] }[];
    }[];
  }
  const REGUAS = ["o-computador-dos-outros", "o-minuto-em-que-abre-a-venda", "a-conta-do-fim-do-mes", "tres-lojas-as-mesmas-prateleiras"];
  const fotos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as Regua).fotos;
  const passos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as Passo).fotos;
  const valores = (foto: Passo["fotos"][number]) => foto.saida.map((s) => s.valor);
  const fim = (slug: string, nome: string) => valores(passos(slug, nome).at(-1)!);
  const em = (slug: string, nome: string, valor: number) => fotos(slug, nome).find((f) => f.valor === valor)!;

  it("toda posição da régua tem texto que cabe no celular e barra dentro do trilho", () => {
    for (const slug of REGUAS)
      for (const nome of motorDe(slug).cenas)
        for (const f of fotos(slug, nome)) {
          expect(`${f.rotulo}. ${f.texto}`.length, `${nome}: ${f.texto}`).toBeLessThanOrEqual(135);
          expect(JSON.stringify(f), nome).not.toMatch(/NaN|Infinity|undefined/);
          for (const b of f.barras) expect(b.largura >= 0 && b.largura <= 1, `${nome}: ${b.valor}`).toBe(true);
        }
  });

  it("comprar ou alugar: os totais do capítulo e os pontos em que a conta vira", () => {
    const SLUG = "o-computador-dos-outros";
    expect([60, 500, 730].map((v) => em(SLUG, "horas", v).ys)).toEqual([
      [18000, 2160],
      [18000, 18000],
      [18000, 26280],
    ]);
    // 9.000 de entrada, recuperados a 730 − 250 = 480 por mês.
    const vira = fotos(SLUG, "meses").find((f) => f.ys[0]! < f.ys[1]!)!.valor;
    expect(vira).toBe(Math.ceil(9000 / 480));
    expect(em(SLUG, "estreia", 10).ys).toEqual([(18000 / 36) * 10, 730 + 27]);
  });

  it("o minuto da venda: os números do capítulo, somando minuto a minuto", () => {
    const SLUG = "o-minuto-em-que-abre-a-venda";
    expect([1, 6].map((v) => em(SLUG, "minimo", v).ys)).toEqual([
      [4200, 33],
      [0, 72],
    ]);
    // Com uma cópia só até o fim da demora, sobram 1.500, 1.500, 1.200, 900, 600 e 300 na porta.
    const porta = [1500, 1500, 1200, 900, 600, 300];
    for (const f of fotos(SLUG, "demora")) expect(f.ys[0]).toBe(porta.slice(0, f.valor).reduce((s, x) => s + x, 0));
    expect(fotos(SLUG, "marcada").find((f) => f.ys[0] === 0)!.valor).toBe(3);
  });

  it("a fatura: o empate, o cartaz e o teste fora de hora", () => {
    const SLUG = "a-conta-do-fim-do-mes";
    for (const f of fotos(SLUG, "compromisso")) expect(Math.sign(Math.round(f.ys[0]! - f.ys[1]!))).toBe(Math.sign(f.valor - 60));
    expect([4, 0.2].map((v) => em(SLUG, "cartaz", v).ys[0])).toEqual([400, 20]);
    expect(em(SLUG, "teste", 10).ys).toEqual([50, 168]);
    expect(em(SLUG, "teste", 10).conta.at(-1)).toContain("70%");
  });

  it("os pesos: quem vence, e o critério que não separa ninguém", () => {
    const SLUG = "tres-lojas-as-mesmas-prateleiras";
    expect([em(SLUG, "equipe", 5), em(SLUG, "preco", 4), em(SLUG, "regiao", 3)].map((f) => f.ys)).toEqual(Array(3).fill([56, 50]));
    expect(em(SLUG, "equipe", 0).texto).toMatch(/^Empatam A e C\./);
    expect(em(SLUG, "preco", 10).texto).toMatch(/^Empatam B e C\./);
    expect(new Set(fotos(SLUG, "regiao").map((f) => f.ys[0]! - f.ys[1]!))).toEqual(new Set([6]));
  });

  it("as camadas, as máquinas e as zonas", () => {
    expect(
      passos("quem-cuida-de-que", "camadas")
        .map((f) => valores(f)[1])
        .filter((v) => v !== "?"),
    ).toEqual(["6 de 6", "4 de 6", "3 de 6", "2 de 6"]);
    expect(fim("quem-cuida-de-que", "falha")).toEqual(["2", "2"]);
    expect(["encaixar", "arrumar"].map((n) => fim("fatias-da-mesma-maquina", n))).toEqual([
      ["3", "7 de 7"],
      ["2", "7 de 7"],
    ]);
    expect(
      passos("fatias-da-mesma-maquina", "arrumar")
        .at(-1)!
        .fileiras[1]!.itens.map((i) => i.detalhe),
    ).toEqual(Array(2).fill("0 proc., 0 GB"));
    expect(fim("fatias-da-mesma-maquina", "molde")).toEqual(["0"]);
    const ligadas = passos("se-um-predio-apagar", "zonas")
      .map((f) => Number(valores(f)[0]))
      .filter((n) => n > 6);
    expect(ligadas).toEqual([2, 3, 4].map((z) => Math.ceil(6 / (z - 1)) * z));
    expect(fim("se-um-predio-apagar", "passado")).toEqual([String((120 * 14) / 60)]);
  });

  it("a porta e o servidor: quem entra e que número volta", () => {
    expect(fim("a-porta-que-ficou-aberta", "porteiro")).toEqual(["2", "3"]);
    expect(
      passos("servir-uma-pagina", "pedido")
        .map((f) => valores(f)[0])
        .filter((v) => v !== "?"),
    ).toEqual(["200", "403", "404", "403", "200"]);
    expect(passos("servir-uma-pagina", "conserto").map(valores)).toEqual([
      ["403", "não"],
      ["403", "não"],
      ["200", "sim"],
      ["200", "não"],
      ["200", "não"],
    ]);
  });
});

/* Os números da pousada, refeitos por outro caminho a partir do enunciado. */
describe("Comunicação entre Aplicações", () => {
  interface Regua {
    fotos: { valor: number; rotulo: string; texto: string; conta: string[]; barras: { valor: string; largura: number }[]; ys: number[] }[];
  }
  interface Passo {
    fotos: {
      texto: string;
      saida: { nome: string; valor: string }[];
      fileiras: { nome: string; itens: { nome: string; detalhe: string; estado: string }[] }[];
    }[];
  }
  const FIO = "quanto-cabe-no-fio";
  const fotos = (nome: string) => (motorDe(FIO).rodar(nome) as unknown as Regua).fotos;
  const em = (nome: string, valor: number) => fotos(nome).find((f) => f.valor === valor)!;
  const passos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as Passo).fotos;
  const saidas = (slug: string, nome: string) => passos(slug, nome).map((f) => f.saida.map((s) => String(s.valor)));

  it("toda posição da régua tem texto que cabe no celular e barra dentro do trilho", () => {
    for (const nome of motorDe(FIO).cenas)
      for (const f of fotos(nome)) {
        expect(`${f.rotulo}. ${f.texto}`.length, `${nome}: ${f.texto}`).toBeLessThanOrEqual(135);
        expect(JSON.stringify(f), nome).not.toMatch(/NaN|Infinity|undefined/);
        for (const b of f.barras) expect(b.largura >= 0 && b.largura <= 1, `${nome}: ${b.valor}`).toBe(true);
      }
  });

  it("o limite do fio: os números do capítulo e a ida de volta pela potência", () => {
    expect(em("faixa", 4).barras.map((b) => b.valor)).toEqual(["26,6 mil", "13,8 mil"]);
    expect(em("faixa", 8).barras[0]!.valor).toBe("53,3 mil");
    // Do limite se volta ao sinal: 2 elevado aos bits por hertz, menos 1.
    for (const f of fotos("faixa")) expect(2 ** (f.ys[0]! / f.valor) - 1).toBeCloseTo(100, 6);
    for (const f of fotos("forca")) expect(2 ** (f.ys[0]! / 4) - 1).toBeCloseTo(f.valor, 6);
    // Cada 3 dB corta ao meio; cada 10, a um décimo.
    expect(em("decibeis", 13).ys[0]!).toBeCloseTo((em("decibeis", 10).ys[0]! * em("decibeis", 3).ys[0]!) / 100, 6);
    expect(em("decibeis", 20).ys[0]!).toBeCloseTo(1, 6);
    expect(em("contrato", 100).ys).toEqual([20, 2.5]);
    for (const f of fotos("contrato")) expect(f.ys[0]! / f.ys[1]!).toBeCloseTo(8, 6);
  });

  it("a cabra e o cabo: quem cai em cada corte, e a malha contada par a par", () => {
    const SLUG = "quando-cai-um-fio";
    const caem = (nome: string) => saidas(SLUG, nome).map((s) => s[1]);
    expect(caem("fila")).toEqual(["nenhum", "chalé 2, 3, 4", "chalé 4", "chalé 1, 2, 3, 4", "chalé 1, 2, 3, 4"]);
    expect(caem("estrela")).toEqual(["nenhum", "chalé 2", "chalé 3", "chalé 1, 2, 3, 4", "nenhum"]);
    expect(caem("anel")).toEqual(["nenhum", "nenhum", "nenhum", "chalé 2, 3", "nenhum"]);
    let cabos = 0;
    const pontos = [2, 3, 4, 5].map((n) => [String((cabos += n - 1)), String(n - 1)]);
    expect(saidas(SLUG, "malha").slice(0, 4)).toEqual(pontos);
  });

  it("a cabra e o cabo: quem ouve a página ouve falar de cabos, e o aparelho parado não apaga nenhum", () => {
    const ouve = (nome: string) =>
      (
        motorDe("quando-cai-um-fio").rodar(nome) as unknown as { fotos: { desenho: { descricao: string; ligacoes: unknown[] } }[] }
      ).fotos.map((f) => f.desenho);
    expect(ouve("fila")[4]!.descricao).toMatch(/Parou: chalé 1\. Sem rede: chalés 2, 3 e 4\.$/);
    expect(ouve("fila")[0]!.descricao).not.toMatch(/Parou|Sem rede/);
    for (const nome of motorDe("quando-cai-um-fio").cenas) for (const d of ouve(nome)) expect(d.descricao, nome).not.toMatch(/rua|Mapa/);
    expect([ouve("fila")[4]!.ligacoes.length, ouve("estrela")[3]!.ligacoes.length]).toEqual([4, 4]);
  });

  it("os sete andares: cada caminho gasta os testes que o texto diz", () => {
    const fim = (nome: string) => saidas("sete-andares-para-um-recado", nome).at(-1);
    expect(fim("baixo")).toEqual(["4", "1"]);
    expect(fim("cima")).toEqual(["5", "5"]);
    expect(fim("meio")).toEqual(["2", "1"]);
  });

  it("os quatro pedaços: cabem os aparelhos, não se cobrem e começam onde podem", () => {
    const PEDIDOS: Record<string, number> = { hóspedes: 100, câmeras: 40, trabalho: 20, ligação: 2 };
    for (const nome of ["repartir", "desordem"]) {
      const faixa = passos("a-pousada-em-quatro-pedacos", nome)
        .at(-1)!
        .fileiras[1]!.itens.map((i) => {
          const [de, ate] = i.detalhe.match(/\d+/g)!.map(Number);
          return { nome: i.nome, de: de!, tamanho: ate! - de! + 1 };
        });
      expect(faixa.reduce((fim, p) => (expect(p.de).toBe(fim), fim + p.tamanho), 0)).toBe(256);
      for (const p of faixa.filter((x) => x.nome !== "livre")) {
        expect(p.tamanho - 2, p.nome).toBeGreaterThanOrEqual(PEDIDOS[p.nome]!);
        expect(p.de % p.tamanho, p.nome).toBe(0);
      }
    }
    expect(saidas("a-pousada-em-quatro-pedacos", "repartir").at(-1)).toEqual(["28", "0"]);
    expect(saidas("a-pousada-em-quatro-pedacos", "desordem").at(-1)).toEqual(["28", "1"]);
  });

  it("o intermediário: cinco pedidos e quatro idas; o detector: 1% e depois 9%", () => {
    const SLUG = "quem-fala-no-lugar-do-outro";
    expect(saidas(SLUG, "guarda").at(-1)).toEqual(["5", "4"]);
    expect(saidas(SLUG, "vazou").map((s) => s[0])).toEqual(["não", "não", "sim", "não", "não"]);
    const chance = (erro: number) => `${((100 * 9.9) / (9.9 + 99990 * erro)).toFixed(1).replace(".", ",")}%`;
    const avisos = saidas(SLUG, "alarme").map((s) => s[0]);
    expect([avisos[3], avisos[5]]).toEqual([chance(0.01), chance(0.001)]);
    expect([chance(0.01), chance(0.001)]).toEqual(["1,0%", "9,0%"]);
  });
});

/* Os números do caderno de empréstimos, refeitos por outro caminho a partir do enunciado. */
describe("Desenvolvimento Rápido em Python", () => {
  interface Regua {
    fotos: { valor: number; rotulo: string; texto: string; conta: string[]; barras: { valor: string; largura: number }[]; ys: number[] }[];
  }
  interface Item {
    nome: string;
    detalhe: string;
    estado: string;
  }
  interface Passo {
    fotos: { texto: string; saida: { nome: string; valor: string }[]; fileiras: { nome: string; itens: Item[] }[] }[];
  }
  const CEDO = "mostrar-cedo-corrigir-cedo";
  const fotos = (nome: string) => (motorDe(CEDO).rodar(nome) as unknown as Regua).fotos;
  const passos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as Passo).fotos;
  const saidas = (slug: string, nome: string) => passos(slug, nome).map((f) => f.saida.map((s) => String(s.valor)));

  it("toda posição da régua tem texto que cabe no celular e barra dentro do trilho", () => {
    for (const nome of motorDe(CEDO).cenas)
      for (const f of fotos(nome)) {
        expect(`${f.rotulo}. ${f.texto}`.length, `${nome}: ${f.texto}`).toBeLessThanOrEqual(135);
        expect(JSON.stringify(f), nome).not.toMatch(/NaN|Infinity|undefined/);
        for (const b of f.barras) expect(b.largura >= 0 && b.largura <= 1, `${nome}: ${b.valor}`).toBe(true);
      }
  });

  it("mostrar cedo: seis vezes é a menor soma, a dívida vira na terceira volta e o programa se paga em 20 sábados", () => {
    const soma = Object.fromEntries(fotos("voltas").map((f) => [f.valor, f.ys[0]! + f.ys[1]!]));
    expect(soma).toEqual({ 1: 122, 2: 64, 3: 46, 4: 38, 6: 32, 12: 34 });
    for (const f of fotos("entra")) expect(f.ys[0]! + f.ys[1]!).toBe(20);
    // A soma de 10, 13, 16… sai também pela média entre a primeira e a última volta.
    for (const f of fotos("divida")) expect(f.ys).toEqual([(f.valor * (10 + 10 + 3 * (f.valor - 1))) / 2, 12 * f.valor]);
    expect(fotos("divida").find((f) => f.ys[0]! > f.ys[1]!)!.valor).toBe(3);
    expect(fotos("paga").find((f) => f.ys[0]! >= 18)!.valor).toBe(20);
    for (const f of fotos("paga")) expect(f.ys[0]!).toBeCloseTo(((10 - 1) * 6 * f.valor) / 60, 9);
  });

  it("gravar: por cima sobra um pedaço, e ao lado o caderno nunca fica com menos de duas linhas", () => {
    const SLUG = "ler-e-gravar-sem-perder";
    expect(saidas(SLUG, "porcima").map((s) => s[0])).toEqual(["2", "0", "1", "1"]);
    expect(saidas(SLUG, "aolado").map((s) => s[0])).toEqual(["2", "2", "2", "2", "3"]);
    expect(saidas(SLUG, "virgula").map((s) => s[0])).toEqual(["?", "4", "3"]);
  });

  it("texto torto: quatro jeitos viram um livro, e a ordem errada das trocas multiplica por cem", () => {
    const SLUG = "texto-que-veio-torto";
    expect(saidas(SLUG, "chave").map((s) => s[0])).toEqual(["4", "3", "2", "1"]);
    const valores = saidas(SLUG, "numero").map((s) => s[0]);
    expect([valores[3], valores[6]]).toEqual(["1234.56", "123456"]);
    expect(
      passos(SLUG, "ordem")
        .at(-1)!
        .fileiras[0]!.itens.map((i) => i.nome),
    ).toEqual(["28/01/2026", "10/05/2026", "02/06/2026"]);
  });

  it("o cadastro: o atraso começa no dia seguinte ao do vencimento", () => {
    expect(saidas("o-cadastro-inteiro", "vence").map((s) => s[1])).toEqual(["?", "0", "0", "1", "3"]);
  });

  it("o protótipo: o próximo pedido é o de maior valor por hora", () => {
    const escolhido = passos("do-pedido-ao-prototipo", "lista")
      .at(-1)!
      .fileiras[0]!.itens.filter((i) => i.estado === "pronto");
    expect(escolhido.map((i) => [i.nome, i.detalhe])).toEqual([["lembrete", "2,00"]]);
  });
});

/* Os números da rádio, refeitos por outro caminho a partir do enunciado. */
describe("Desenvolvimento de Software Seguro", () => {
  interface Regua {
    fotos: { valor: number; rotulo: string; texto: string; conta: string[]; barras: { valor: string; largura: number }[]; ys: number[] }[];
  }
  interface Item {
    nome: string;
    detalhe: string;
    estado: string;
  }
  interface Passo {
    fotos: {
      texto: string;
      saida: { nome: string; valor: string }[];
      fileiras: { nome: string; itens: Item[] }[];
      desenho?: { descricao: string };
    }[];
  }
  const DEPOIS = "depois-de-publicar";
  const fotos = (nome: string) => (motorDe(DEPOIS).rodar(nome) as unknown as Regua).fotos;
  const em = (nome: string, valor: number) => fotos(nome).find((f) => f.valor === valor)!;
  const passos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as Passo).fotos;
  const saidas = (slug: string, nome: string) => passos(slug, nome).map((f) => f.saida.map((s) => String(s.valor)));

  it("toda posição da régua tem texto que cabe no celular e barra dentro do trilho", () => {
    for (const nome of motorDe(DEPOIS).cenas)
      for (const f of fotos(nome)) {
        expect(`${f.rotulo}. ${f.texto}`.length, `${nome}: ${f.texto}`).toBeLessThanOrEqual(135);
        expect(JSON.stringify(f), nome).not.toMatch(/NaN|Infinity|undefined/);
        for (const b of f.barras) expect(b.largura >= 0 && b.largura <= 1, `${nome}: ${b.valor}`).toBe(true);
      }
  });

  it("depois de publicar: horas, pilha, primeira leva e versões velhas", () => {
    expect(em("saber", 11).ys[0]! + em("saber", 11).ys[1]!).toBe(270);
    for (const f of fotos("saber")) expect(f.ys[0]! / 24).toBe(f.valor);
    for (const f of fotos("fila")) expect([f.ys[0]! / f.valor, f.ys[1]! / f.valor]).toEqual([3, 1]);
    for (const f of fotos("leva")) expect([f.ys[0]! + f.ys[1]!, f.ys[0]! / 2000]).toEqual([2000, f.valor / 100]);
    // Quem ainda pode trocar cai à metade a cada mês; os 8 que nunca trocam ficam.
    let podem = 92;
    for (const f of fotos("velhas")) {
      expect(f.ys[0]!).toBeCloseTo(podem + 8, 9);
      expect(f.ys[1]!).toBe(f.valor < 3 ? f.ys[0]! : 0);
      podem /= 2;
    }
  });

  it("os pacotes: pede dois, vêm sete, e sem o som sobram quatro", () => {
    const SLUG = "o-codigo-dos-outros";
    const PEDE: Record<string, string> = {
      calendário: "datas cores",
      som: "cores ondas",
      datas: "fusos",
      ondas: "matriz",
      cores: "",
      fusos: "",
      matriz: "",
    };
    const junto = (nome: string): string[] => [nome, ...PEDE[nome]!.split(" ").filter(Boolean).flatMap(junto)];
    expect(saidas(SLUG, "veio").at(-1)).toEqual(["2", String(new Set([...junto("calendário"), ...junto("som")]).size)]);
    expect(saidas(SLUG, "defeito").at(-1)).toEqual([String(new Set(junto("calendário")).size), "1"]);
    for (const nome of ["veio", "defeito"]) for (const f of passos(SLUG, nome)) expect(f.desenho!.descricao, nome).not.toMatch(/rua|Mapa/);
    expect(passos(SLUG, "defeito")[2]!.desenho!.descricao).toMatch(/^Defeito: cores\. Caminho: site, som, cores\./);
  });

  it("a regra do ^: cada versão aceita ou não, como o capítulo diz", () => {
    const aceitas = passos("o-codigo-dos-outros", "versao").map((f) =>
      f.fileiras[0]!.itens.filter((i) => i.detalhe === "aceita").map((i) => i.nome),
    );
    expect(aceitas).toEqual([["1.4.2", "1.9.0"], ["1.4.2"], ["0.4.2", "0.4.9"], ["1.4.2", "1.9.0"]]);
  });

  it("três regras de aprovação: duas quebram no quarto passo, e a terceira passa por 19 estados", () => {
    const SLUG = "quebrar-de-proposito";
    for (const nome of ["nada", "limpar"])
      expect(
        saidas(SLUG, nome).map((s) => s[0]),
        nome,
      ).toEqual(["sim", "sim", "sim", "sim", "não"]);
    expect(new Set(saidas(SLUG, "versao").map((s) => s[0]))).toEqual(new Set(["sim"]));
    expect(passos(SLUG, "versao").at(-1)!.texto).toContain("19 estados");
  });

  it("o corte em 20: código pela metade antes, inteiro depois", () => {
    const saiu = passos("quebrar-de-proposito", "corte").map((f) => f.fileiras[1]!.itens[0]?.nome ?? "");
    expect([saiu[3], saiu[3]!.length]).toEqual(["&#39;&amp;&quot;&quo", 20]);
    expect(saiu[5]).toBe("&#39;&amp;&quot;&quot;");
  });

  it("a surpresa por letra: a cor fica abaixo do limite, e o sorteio, acima", () => {
    const itens = passos("a-esteira-que-sabe-dizer-nao", "chave").filter((f) => f.fileiras[1]!.itens.length);
    const surpresa = (t: string) => {
      const letras = [...t];
      return letras.reduce((s, c) => s - Math.log2(letras.filter((x) => x === c).length / letras.length) / letras.length, 0);
    };
    for (const f of itens) {
      const [texto] = f.fileiras[0]!.itens;
      const [mede, fim] = f.fileiras[1]!.itens;
      expect(mede!.detalhe).toBe(surpresa(texto!.nome).toFixed(1).replace(".", ","));
      expect(fim!.detalhe, texto!.nome).toBe(surpresa(texto!.nome) > 3.8 || texto!.nome.startsWith("rgs_") ? "suspeita" : "segue");
    }
  });

  it("três conferências: cada pedido para onde o capítulo diz", () => {
    expect(saidas("foi-voce-mesmo-que-pediu", "tres").map((s) => s[0]!.slice(0, 3))).toEqual(["?", "401", "403", "404", "200"]);
  });
});

/* Os números do mural, refeitos por outro caminho a partir do enunciado. */
describe("Desenvolvimento Web (ADS)", () => {
  interface Regua {
    fotos: { valor: number; rotulo: string; texto: string; barras: { valor: string; largura: number }[]; ys: number[] }[];
  }
  interface Item {
    nome: string;
    detalhe: string;
    estado: string;
  }
  interface Passo {
    fotos: { texto: string; saida: { nome: string; valor: string | number }[]; fileiras: { nome: string; itens: Item[] }[] }[];
  }
  const MURAL = "a-pagina-do-mural";
  const fotos = (nome: string) => (motorDe(MURAL).rodar(nome) as unknown as Regua).fotos;
  const passos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as Passo).fotos;
  const saida = (slug: string, nome: string, qual: number) => passos(slug, nome).map((f) => String(f.saida[qual]!.valor));
  // Conta as colunas pondo um cartão de cada vez, sem a divisão da demonstração.
  const cabem = (area: number, rem: number) => {
    let n = 1;
    while ((n + 1) * 16 * rem + n * rem <= area) n += 1;
    return n;
  };

  it("toda posição da régua tem texto que cabe no celular e barra dentro do trilho", () => {
    for (const nome of motorDe(MURAL).cenas)
      for (const f of fotos(nome)) {
        expect(`${f.rotulo}. ${f.texto}`.length, `${nome}: ${f.texto}`).toBeLessThanOrEqual(135);
        expect(JSON.stringify(f), nome).not.toMatch(/NaN|Infinity|undefined/);
        for (const b of f.barras) expect(b.largura >= 0 && b.largura <= 1, `${nome}: ${b.valor}`).toBe(true);
      }
  });

  it("os cartões: a conta das colunas bate com pôr um por vez, e com a letra em dobro fica um", () => {
    for (const f of fotos("colunas")) {
      const n = cabem(f.valor, 16);
      expect(f.barras[0]!.valor, String(f.valor)).toBe(String(n));
      expect(f.ys[0]! * n + 16 * (n - 1)).toBeCloseTo(f.valor, 6);
      const escrita = JSON.stringify((f as unknown as { conta: unknown[] }).conta[0]);
      expect(escrita.includes("≈"), escrita).toBe((f.valor + 16) % 272 !== 0);
    }
    expect(fotos("letra").map((f) => f.ys[0])).toEqual([100, 125, 150, 175, 200].map((p) => cabem(1000, (16 * p) / 100)));
    expect(fotos("letra").map((f) => f.ys[0])).toEqual([3, 3, 2, 2, 1]);
    for (const f of fotos("estreita")) expect(f.ys).toEqual([f.valor < 256 ? 256 - f.valor : 0, 0]);
    for (const f of fotos("pulo")) expect(f.ys[0]! / f.valor).toBeCloseTo(3 / 4, 9);
  });

  it("a viagem: dez pedidos numa página, e a busca sem acento acha os mesmos", () => {
    expect(saida("do-clique-a-resposta", "pedidos", 0)).toEqual(["1", "1", "3", "4", "10"]);
    expect(saida("a-lista-que-responde", "busca", 1)).toEqual(["3", "2", "1", "0", "3"]);
    expect(saida("a-lista-que-responde", "posicao", 0)).toEqual(["?", "Chaves", "Óculos"]);
  });

  it("a rede e o formulário: um pedido no lugar de seis, e um aviso no lugar de dois", () => {
    expect(saida("buscar-sem-recarregar", "espera", 0)).toEqual(["1", "2", "6", "6"]);
    expect(saida("buscar-sem-recarregar", "espera", 1)).toEqual(["0", "0", "0", "1"]);
    expect(saida("receber-um-formulario", "dobro", 0)).toEqual(["1", "1", "2", "1", "1"]);
  });

  it("o banco: colado vêm todos, preenchido não vem nenhum, e repetir não muda linha", () => {
    expect(saida("php-e-o-banco", "cola", 0)).toEqual(["1", "2", "ainda não rodou", "0"]);
    expect(saida("php-e-o-banco", "curinga", 1)).toEqual(["1", "2", "0", "2"]);
    expect(saida("php-e-o-banco", "mudou", 1)).toEqual(["?", "1", "0", "0", "0"]);
  });
});

/* Os números do app dos pássaros, refeitos por outro caminho a partir do enunciado. */
describe("Programação para Dispositivos Móveis em Android", () => {
  interface Regua {
    fotos: { valor: number; rotulo: string; texto: string; conta: unknown[]; barras: { valor: string; largura: number }[]; ys: number[] }[];
  }
  interface Passo {
    fotos: {
      texto: string;
      saida: { nome: string; valor: string | number }[];
      fileiras: { nome: string; itens: { nome: string; detalhe: string; estado: string }[] }[];
    }[];
  }
  const REGUAS = ["o-aparelho-na-mao", "do-toque-a-lista", "da-minha-mesa-ao-bolso-dos-outros"];
  const fotos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as Regua).fotos;
  const saida = (slug: string, nome: string, qual: number) =>
    (motorDe(slug).rodar(nome) as unknown as Passo).fotos.map((f) => String(f.saida[qual]!.valor));

  it("toda posição das réguas tem texto que cabe no celular e barra dentro do trilho", () => {
    for (const slug of REGUAS)
      for (const nome of motorDe(slug).cenas)
        for (const f of fotos(slug, nome)) {
          expect(`${f.rotulo}. ${f.texto}`.length, `${nome}: ${f.texto}`).toBeLessThanOrEqual(135);
          expect(JSON.stringify(f), nome).not.toMatch(/NaN|Infinity|undefined/);
          for (const b of f.barras) expect(b.largura >= 0 && b.largura <= 1, `${nome}: ${b.valor}`).toBe(true);
        }
  });

  it("o botão: em dp fica do mesmo tamanho; em pontos, encolhe", () => {
    for (const f of fotos(REGUAS[0]!, "dp")) {
      expect(f.ys[0]! / f.valor, f.rotulo).toBeCloseTo(48 / 160, 9);
      expect(f.barras[1]!.valor).toBe("7,6 mm");
    }
    for (const f of fotos(REGUAS[0]!, "pontos")) expect((f.ys[0]! * f.valor) / 160).toBeCloseTo(48, 9);
    for (const f of fotos(REGUAS[0]!, "envios")) expect(f.ys[0]! * f.ys[1]!).toBe(60);
    for (const f of fotos(REGUAS[0]!, "soneca")) expect(f.ys[1]! * 9).toBe(f.ys[0]);
  });

  it("a janela da lista: contar linha por linha dá o mesmo que a divisão", () => {
    // Uma linha aparece quando qualquer pedaço dela cai dentro da tela de 640.
    const contar = (total: number, altura: number, rolagem: number, folga: number) => {
      const linhas = Array.from({ length: total }, (_, i) => i);
      const vistas = linhas.filter((i) => (i + 1) * altura > rolagem && i * altura < rolagem + 640);
      return linhas.filter((i) => i >= vistas[0]! - folga && i <= vistas.at(-1)! + folga).length;
    };
    for (const f of fotos(REGUAS[1]!, "rolar")) expect(f.ys[0], f.rotulo).toBe(contar(9000, 64, f.valor, 3));
    for (const f of fotos(REGUAS[1]!, "altura")) expect(f.ys[0], f.rotulo).toBe(contar(9000, f.valor, f.valor * 100, 3));
    for (const f of fotos(REGUAS[1]!, "folga")) expect(f.ys[0], f.rotulo).toBe(contar(9000, 64, 6400, f.valor));
    for (const f of fotos(REGUAS[1]!, "total")) expect(f.ys, f.rotulo).toEqual([f.valor, contar(f.valor, 64, 640, 3)]);
  });

  it("o grupo de cada porcentagem sai do código do celular, e a decisão segue o limite", () => {
    const lugar = (i: number) => createHash("sha256").update(`2.1.0:celular-${i}`).digest().readUInt32BE(0) % 100;
    const lugares = Array.from({ length: 1000 }, (_, i) => lugar(i));
    for (const f of fotos(REGUAS[2]!, "grupo")) expect(f.ys[0], f.rotulo).toBe(lugares.filter((l) => l < f.valor).length);
    for (const f of fotos(REGUAS[2]!, "quebras")) expect(/aumentar/.test(f.texto), f.rotulo).toBe(f.valor * 100 <= 900);
    for (const f of fotos(REGUAS[2]!, "sessoes")) expect(/[Aa]umentar|aumentar/.test(f.texto), f.rotulo).toBe(f.valor >= 300);
    for (const f of fotos(REGUAS[2]!, "texto")) expect(/à toa/.test(f.texto), f.rotulo).toBe(f.valor >= 10);
  });

  it("os passos: três envios e uma garça, as distâncias e as respostas do servidor", () => {
    expect(saida("quando-o-sinal-volta", "tripla", 1).at(-1)).toBe("3");
    expect(["0", "1"].map((q) => saida("quando-o-sinal-volta", "codigo", Number(q)).at(-1))).toEqual(["3", "1"]);
    expect(saida("quando-o-sinal-volta", "juntar", 0)).toEqual(["0", "0", "1", "0"]);
    expect(saida("posso-usar-a-camera", "margem", 0)).toEqual(["16 m", "16 m", "16 m", "222 m"]);
    // Um grau de latitude tem uns 111.195 m. No ninho, a diferença é de 0,0012 grau para o sul e 0,0024 para o oeste.
    const [sul, oeste] = [0.0012 * 111195, 0.0024 * 111195 * Math.cos((10.76 * Math.PI) / 180)];
    expect(saida("posso-usar-a-camera", "ninho", 0).at(-1)).toBe(`${Math.round(Math.hypot(sul, oeste))} m`);
    expect(saida("o-segredo-nao-mora-no-aplicativo", "decide", 0)).toEqual(["?", "404", "401", "204"]);
    expect([0, 1].map((q) => saida("o-celular-que-ficou-no-onibus", "ronda", q).at(-1))).toEqual(["4", "4"]);
  });
});

/* Os números da oficina de bicicletas, refeitos por outro caminho a partir do enunciado. */
describe("Engenharia de Software (ADS)", () => {
  interface Regua {
    fotos: { valor: number; rotulo: string; texto: string; conta: unknown[]; barras: { valor: string; largura: number }[]; ys: number[] }[];
  }
  interface Passo {
    fotos: {
      texto: string;
      saida: { nome: string; valor: string | number }[];
      fileiras: { nome: string; itens: { nome: string; detalhe: string; estado: string }[] }[];
    }[];
  }
  const REGUAS = [
    "por-que-projetos-atrasam",
    "o-que-pode-dar-errado",
    "testar-para-achar-o-erro",
    "que-caminho-seguir",
    "medir-a-qualidade",
  ];
  const fotos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as Regua).fotos;
  const passos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as Passo).fotos;
  const saida = (slug: string, nome: string, qual: number) => passos(slug, nome).map((f) => String(f.saida[qual]?.valor ?? ""));

  it("toda posição das réguas tem texto que cabe no celular e barra dentro do trilho", () => {
    for (const slug of REGUAS)
      for (const nome of motorDe(slug).cenas)
        for (const f of fotos(slug, nome)) {
          expect(`${f.rotulo}. ${f.texto}`.length, `${nome}: ${f.texto}`).toBeLessThanOrEqual(135);
          expect(JSON.stringify(f), nome).not.toMatch(/NaN|Infinity|undefined/);
          for (const b of f.barras) expect(b.largura >= 0 && b.largura <= 1, `${nome}: ${b.valor}`).toBe(true);
        }
  });

  it("o prazo: listar todos os caminhos dá o mesmo que a régua", () => {
    const caminhos = (banco: number, telas: number, cartaz: number) => [2 + 3 + banco + 3 + 1, 2 + 3 + telas + 3 + 1, 2 + cartaz + 1];
    for (const f of fotos(REGUAS[0]!, "telas")) expect(f.ys, f.rotulo).toEqual([Math.max(...caminhos(4, f.valor, 2)), 15 + f.valor]);
    for (const f of fotos(REGUAS[0]!, "banco")) expect(f.ys, f.rotulo).toEqual([Math.max(...caminhos(f.valor, 6, 2)), 17 + f.valor]);
    for (const f of fotos(REGUAS[0]!, "cartaz")) expect(f.ys, f.rotulo).toEqual([Math.max(...caminhos(4, 6, f.valor)), 19 + f.valor]);
    expect(fotos(REGUAS[0]!, "pessoas").map((f) => f.ys[0])).toEqual([21, 15, 15, 15]);
  });

  it("os riscos: o peso, o empate e a chance de a folga bastar", () => {
    for (const f of fotos(REGUAS[1]!, "chance")) expect(f.ys[0], f.rotulo).toBeCloseTo(f.valor / 5, 9);
    for (const f of fotos(REGUAS[1]!, "resposta")) expect(/mais barato/.test(f.texto), f.rotulo).toBe(f.valor < 1.5);
    // Soma um risco de cada vez à lista de perdas possíveis, em vez de contar combinações.
    let perdas = new Map([[0, 1]]);
    for (const [chance, dias] of [
      [0.1, 20],
      [0.25, 10],
      [0.5, 4],
      [0.75, 1],
    ] as const) {
      const novas = new Map<number, number>();
      for (const [perda, c] of perdas) {
        novas.set(perda, (novas.get(perda) ?? 0) + c * (1 - chance));
        novas.set(perda + dias, (novas.get(perda + dias) ?? 0) + c * chance);
      }
      perdas = novas;
    }
    for (const f of fotos(REGUAS[1]!, "folga")) {
      const cabe = [...perdas].filter(([perda]) => perda <= f.valor).reduce((s, [, c]) => s + c, 0);
      expect(f.ys[0]!, f.rotulo).toBeCloseTo(cabe * 100, 9);
    }
    expect([...perdas].reduce((s, [perda, c]) => s + perda * c, 0)).toBeCloseTo(7.25, 9);
  });

  it("a beirada: as duas contas só discordam no caso que mostra o erro", () => {
    const discorda = (nome: string) =>
      fotos(REGUAS[2]!, nome)
        .filter((f) => f.ys[0] !== f.ys[1])
        .map((f) => f.valor);
    expect(discorda("beirada")).toEqual([8]);
    expect(discorda("teto")[0]).toBe(28);
    expect(discorda("vagas")[0]).toBe(5);
    expect(fotos(REGUAS[2]!, "contador").at(-1)!.ys[0]!).toBeCloseTo((2 ** 31 * 10) / 1000 / 60 / 60 / 24, 9);
  });

  it("os caminhos: construir, mostrar e refazer, entrega por entrega", () => {
    const andar = (partes: number, mostrar: number, engano: boolean) => {
      let dias = 0;
      for (let i = 0; i < partes; i++) dias += 20 / partes + mostrar;
      return engano ? dias + 20 / partes + mostrar : dias;
    };
    for (const f of fotos(REGUAS[3]!, "entregas")) expect(f.ys, f.rotulo).toEqual([andar(f.valor, 1, true), andar(f.valor, 1, false)]);
    for (const f of fotos(REGUAS[3]!, "mostrar")) expect(f.ys, f.rotulo).toEqual([andar(4, f.valor, true), andar(1, f.valor, true)]);
    for (const f of fotos(REGUAS[3]!, "uso")) expect(f.ys, f.rotulo).toEqual([20 / f.valor + 1, andar(f.valor, 1, false)]);
    for (const f of fotos(REGUAS[3]!, "chance")) {
      const p = f.valor / 100;
      expect(f.ys[1]!, f.rotulo).toBeCloseTo((1 - p) * andar(1, 1, false) + p * andar(1, 1, true), 9);
      expect(f.ys[0]!, f.rotulo).toBeCloseTo((1 - p) * andar(4, 1, false) + p * andar(4, 1, true), 9);
      expect(Math.sign(Math.round((f.ys[1]! - f.ys[0]!) * 1e6)), f.rotulo).toBe(Math.sign(f.valor - 20));
    }
  });

  it("as medidas: a média, os defeitos por mil linhas e o prêmio", () => {
    for (const f of fotos(REGUAS[4]!, "media")) expect(f.ys[0]! * 5, f.rotulo).toBeCloseTo(4 + f.valor, 9);
    for (const f of fotos(REGUAS[4]!, "tamanho")) expect((f.ys[0]! * f.valor) / 1000, f.rotulo).toBeCloseTo(6, 9);
    for (const f of fotos(REGUAS[4]!, "premio")) expect(f.ys, f.rotulo).toEqual([f.valor, f.valor > 20 ? 20 : f.valor]);
  });

  it("os passos: a fila, a previsão, a busca pela metade e a soma que engana", () => {
    expect(saida("trabalhar-em-voltas-curtas", "juntas", 2).at(-1)).toBe(`${(10 + 11 + 12) / 3} dias`);
    expect(saida("trabalhar-em-voltas-curtas", "fila", 2).at(-1)).toBe(`${(4 + 8 + 12) / 3} dias`);
    expect(saida("trabalhar-em-voltas-curtas", "voltas", 2)).toEqual(["sem conta", "3", "4", "6"]);
    for (const f of passos("trabalhar-em-voltas-curtas", "limite")) expect(f.fileiras[1]!.itens.length).toBeLessThanOrEqual(2);
    expect(saida("guardar-cada-versao", "metade", 0)).toEqual(["16", "8", "4", "2", "1", "1"]);
    expect(saida("guardar-cada-versao", "metade", 1).at(-1)).toBe("4");
    expect(saida("guardar-cada-versao", "numero", 0)).toEqual(["1.8.3", "1.8.4", "1.9.0", "1.10.0", "2.0.0"]);
    const somas = passos("guardar-cada-versao", "resumo")[1]!.fileiras[0]!.itens.map((i) => i.detalhe);
    expect(somas).toEqual(["439", "439"]);
    const resumos = passos("guardar-cada-versao", "resumo")
      .at(-1)!
      .fileiras[0]!.itens.map((i) => i.detalhe);
    expect(resumos[0]).not.toBe(resumos[1]);
    expect(saida("do-pedido-ao-desenho", "setas", 0)).toEqual(["0", "0", "0", "1", "0"]);
    expect(saida("o-que-o-sistema-precisa-fazer", "ligar", 0).at(-1)).toBe("3 de 4");
  });
});

/* Os números do posto de saúde, refeitos por outro caminho a partir do enunciado. */
describe("Engenharia de Usabilidade", () => {
  interface Regua {
    fotos: { valor: number; rotulo: string; texto: string; barras: { valor: string; largura: number }[]; ys: number[] }[];
  }
  interface Passo {
    fotos: { saida: { nome: string; valor: string | number }[] }[];
  }
  const [CORPO, DUAS] = ["o-corpo-a-cabeca-e-a-tela", "duas-pessoas-a-mesma-resposta"] as const;
  const fotos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as Regua).fotos;
  const saida = (slug: string, nome: string, qual: number) =>
    (motorDe(slug).rodar(nome) as unknown as Passo).fotos.map((f) => String(f.saida[qual]?.valor ?? ""));

  it("toda posição das réguas tem texto que cabe no celular e barra dentro do trilho", () => {
    for (const slug of [CORPO, DUAS])
      for (const nome of motorDe(slug).cenas)
        for (const f of fotos(slug, nome)) {
          expect(`${f.rotulo}. ${f.texto}`.length, `${nome}: ${f.texto}`).toBeLessThanOrEqual(135);
          expect(JSON.stringify(f), nome).not.toMatch(/NaN|Infinity|undefined/);
          for (const b of f.barras) expect(b.largura >= 0 && b.largura <= 1, `${nome}: ${b.valor}`).toBe(true);
        }
  });

  it("as medidas: a média vem da soma, e a mediana tem três de cada lado", () => {
    for (const f of fotos(CORPO, "media")) {
      expect(f.ys[0]! * 7, f.rotulo).toBeCloseTo(645 + f.valor, 9);
      const lista = [90, 95, 100, 110, 120, 130, f.valor];
      expect([lista.filter((t) => t < f.ys[1]!).length, lista.filter((t) => t > f.ys[1]!).length]).toEqual([3, 3]);
    }
    for (const f of fotos(CORPO, "desistiu")) expect(f.ys[0]! * (7 + f.valor), f.rotulo).toBeCloseTo(f.ys[1]! * 7 + 60 * f.valor, 6);
    for (const f of fotos(CORPO, "treinar")) expect(f.ys[0]! > f.ys[1]!, f.rotulo).toBe(f.valor >= 4);
  });

  it("quantas chamar: somar a chance do primeiro tropeço, pessoa por pessoa", () => {
    const pelaPrimeira = (n: number, p: number) => {
      let [soma, ninguem] = [0, 1];
      for (let i = 0; i < n; i++) [soma, ninguem] = [soma + ninguem * p, ninguem * (1 - p)];
      return soma * 100;
    };
    for (const f of fotos(CORPO, "chamar")) {
      expect(f.ys[0]!, f.rotulo).toBeCloseTo(pelaPrimeira(f.valor, 0.3), 9);
      expect(f.ys[1]!, f.rotulo).toBeCloseTo(pelaPrimeira(f.valor, 0.1), 9);
    }
  });

  it("o kappa: contar os pares, resposta por resposta, dá o mesmo que a régua", () => {
    for (const f of fotos(DUAS, "discordar")) {
      const soB = Math.floor(f.valor / 4);
      const soA = f.valor - soB;
      const a = [...Array(12 + soA).fill(1), ...Array(8 - soA).fill(0)] as number[];
      const b = [...Array(12).fill(1), ...Array(soA).fill(0), ...Array(soB).fill(1), ...Array(8 - soA - soB).fill(0)] as number[];
      const visto = a.filter((x, i) => x === b[i]).length / 20;
      const sorte = a.reduce((s, x) => s + b.filter((y) => y === x).length, 0) / 400;
      expect(f.ys[1]!, f.rotulo).toBeCloseTo(visto, 9);
      expect(f.ys[0]!, f.rotulo).toBeCloseTo((visto - sorte) / (1 - sorte), 9);
    }
    for (const f of fotos(DUAS, "sorte")) expect(f.ys[0]! > 90, f.rotulo).toBe(f.valor === 95);
  });

  it("a nota e o tempo da lista", () => {
    for (const f of fotos(DUAS, "nota"))
      expect(
        f.ys.map((y, i) => Math.round((y * (i ? 17 + f.valor : 17)) / 100)),
        f.rotulo,
      ).toEqual([14, 14]);
    for (const f of fotos(DUAS, "lista")) expect(f.ys[0]! * 3600, f.rotulo).toBe(60 * f.valor * 30);
  });

  it("os passos: gestos, defeitos, toques e a tela sem porta", () => {
    const alcance = (setas: number[][], voltas: number) => {
      let tem = new Set([0]);
      for (let i = 0; i < voltas; i++) tem = new Set([...tem, ...[...tem].flatMap((t) => setas[t]!)]);
      return tem.size;
    };
    /* 0 início, 1 minhas consultas, 2 consulta, 3 marcar, 4 remarcar, 5 desmarcar, 6 meus dados, 7 pronto */
    const setas = [[1, 3, 6], [2, 0], [1, 4], [0, 7], [2, 7], [2, 4, 7], [0], []];
    const comPorta = setas.map((s, i) => (i === 2 ? [...s, 5] : i === 7 ? [0] : s));
    const andou = saida("da-reclamacao-a-tela-e-de-volta", "porta", 0);
    expect(andou.slice(0, 4)).toEqual([0, 1, 2, 3].map((n) => `${alcance(setas, n)} de 8`));
    expect(andou.at(-1)).toBe(`${alcance(comPorta, 8)} de 8`);
    expect(alcance(setas, 8)).toBe(7);
    expect(saida("da-reclamacao-a-tela-e-de-volta", "entradas", 0)).toEqual(["0", "4", "0", "2", "5"]);
    expect(saida("acessivel-desde-o-primeiro-rabisco", "peca", 0)).toEqual(["140", "136", "100", "105", "0"]);
    expect(saida("acessivel-desde-o-primeiro-rabisco", "confirmar", 0).at(-1)).toBe("5 de 5");
    expect(saida("que-peca-usar-aqui", "ano", 0)).toEqual(["1", "5", "10", "11", "5"]);
    expect(saida("que-peca-usar-aqui", "cortar", 0)).toEqual(["14", "10", "8", "5", "5"]);
    expect(saida("o-nome-do-incomodo", "erro", 0)).toEqual(["0", "4", "4", "1"]);
    expect(saida("o-nome-do-incomodo", "telas", 0).slice(2)).toEqual([`${80 * 5} por dia`, "80 por dia"]);
  });
});

/* Os números do guarda-volumes, refeitos por outro caminho a partir do enunciado. */
describe("Estrutura de Dados em Python", () => {
  interface Regua {
    fotos: { valor: number; rotulo: string; texto: string; barras: { valor: string; largura: number }[]; ys: number[] }[];
  }
  interface Passo {
    fotos: {
      saida: { nome: string; valor: string | number }[];
      fileiras: { nome: string; itens: { nome: string; detalhe: string }[] }[];
    }[];
  }
  const [FILA, MEIO] = ["a-fila-que-anda-inteira", "abrir-a-lista-no-meio"] as const;
  const fotos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as Regua).fotos;
  const passos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as Passo).fotos;
  const saida = (slug: string, nome: string) => passos(slug, nome).map((f) => String(f.saida[0]?.valor ?? ""));

  it("toda posição das réguas tem texto que cabe no celular e barra dentro do trilho", () => {
    for (const slug of [FILA, MEIO])
      for (const nome of motorDe(slug).cenas)
        for (const f of fotos(slug, nome)) {
          expect(`${f.rotulo}. ${f.texto}`.length, `${nome}: ${f.texto}`).toBeLessThanOrEqual(135);
          expect(JSON.stringify(f), nome).not.toMatch(/NaN|Infinity|undefined/);
          for (const b of f.barras) expect(b.largura >= 0 && b.largura <= 1, `${nome}: ${b.valor}`).toBe(true);
        }
  });

  it("a fila: esvaziar uma lista de verdade e contar quem mudou de lugar", () => {
    const andaram = (antes: number[], depois: number[]) => depois.filter((x, i) => antes[i] !== x && antes.includes(x)).length;
    for (const f of fotos(FILA, "frente")) {
      let [fila, passos] = [Array.from({ length: f.valor }, (_, i) => i), 0];
      while (fila.length) {
        const resto = fila.slice(1);
        passos += andaram(fila, resto);
        fila = resto;
      }
      expect(f.ys[0], f.rotulo).toBe(passos);
    }
    const vinte = Array.from({ length: 20 }, (_, i) => i);
    for (const f of fotos(FILA, "onde")) {
      const sem = vinte.filter((_, i) => i !== f.valor);
      const com = [...vinte.slice(0, f.valor), 99, ...vinte.slice(f.valor)];
      expect(f.ys, f.rotulo).toEqual([andaram(vinte, sem), andaram(vinte, com)]);
    }
  });

  it("crescer: um a um é a soma de todos, e dobrando é a soma das potências de dois", () => {
    for (const f of fotos(FILA, "crescer")) {
      let potencias = 0;
      for (let p = 1; p < f.valor; p *= 2) potencias += p;
      expect(f.ys, f.rotulo).toEqual([(f.valor * (f.valor - 1)) / 2, potencias]);
    }
    expect(fotos(FILA, "folga").at(-1)!.ys[0]).toBe(1.023);
  });

  it("as faixas: olhar uma por uma dá o mesmo que abrir no meio", () => {
    const [limites, precos] = [
      [1, 4, 12, 24],
      [5, 12, 20, 30],
    ];
    for (const f of fotos(MEIO, "preco")) {
      const certa = precos[limites.findIndex((l) => f.valor <= l)] ?? 0;
      const outra = precos[limites.findIndex((l) => f.valor < l)] ?? 0;
      expect(f.ys, f.rotulo).toEqual([certa, outra]);
    }
    const chegadas = [605, 610, 642, 700, 700, 731, 815];
    for (const f of fotos(MEIO, "entre"))
      expect(f.ys, f.rotulo).toEqual([
        chegadas.filter((c) => c >= 610 && c <= f.valor).length,
        chegadas.filter((c) => c >= 610 && c < f.valor).length,
      ]);
    expect(fotos(MEIO, "sobra").at(-1)!.ys[0]).toBe(1);
    for (const f of fotos(MEIO, "empurrar")) expect(f.ys[0]! + f.valor, f.rotulo).toBe(1000);
  });

  it("os passos: a parede, a janela, os ganchos, as fichas e o menor em cima", () => {
    expect(saida("nove-armarios-tres-de-verdade", "errada")).toEqual(["1", "1", "1", "3", "3"]);
    const malas = [4, 2, 5, 1, 3, 2, 6];
    expect(saida("entrar-e-sair-pelas-duas-pontas", "janela").slice(2)).toEqual(
      malas.slice(2).map((_, i) => String(Math.max(...malas.slice(i, i + 3)))),
    );
    const etiquetas = [12, 7, 30, 21, 9];
    expect(saida("a-etiqueta-que-leva-direto", "gancho")).toEqual(
      [8, 3, 1].map((m) => String(etiquetas.filter((e) => e % m === 9 % m).length)),
    );
    const vistas: number[] = [];
    let idas = 0;
    const contas = [1, 2, 3, 1, 4, 1, 2].map((n) => {
      /* Está à mão se já foi pedida e, de lá para cá, vieram menos de três fichas diferentes. */
      const antes = vistas.lastIndexOf(n);
      if (antes < 0 || new Set(vistas.slice(antes + 1)).size >= 3) idas++;
      vistas.push(n);
      return String(idas);
    });
    expect(saida("o-bilhete-que-aponta-o-proximo", "usados")).toEqual(contas);
    for (const f of passos("que-caixa-usar", "menor").filter((_, i) => i === 0 || i > 2)) {
      const h = f.fileiras.flatMap((l) => l.itens.map((x) => Number(x.nome)));
      for (let i = 1; i < h.length; i++) expect(h[(i - 1) >> 1]!, String(h)).toBeLessThanOrEqual(h[i]!);
    }
    for (const f of passos("que-caixa-usar", "duas")) expect(f.fileiras[0]!.itens.length + f.fileiras[1]!.itens.length).toBe(4);
  });
});

/* Os números do cineclube, refeitos por outro caminho a partir do enunciado. */
describe("Falar e escrever no trabalho", () => {
  interface Passo {
    fotos: {
      saida: { nome: string; valor: string | number }[];
      fileiras: { nome: string; itens: { nome: string; detalhe: string }[] }[];
    }[];
  }
  const passos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as Passo).fotos;
  const saida = (slug: string, nome: string, qual = 0) => passos(slug, nome).map((f) => String(f.saida[qual]?.valor ?? ""));
  const itens = (slug: string, nome: string, fileira: number) =>
    passos(slug, nome).map((f) => f.fileiras[fileira]!.itens.map((i) => i.nome));
  const [RECADO, CLARO, LEITOR, DIFICIL, ACENTO] = [
    "o-recado-que-ninguem-entendeu",
    "diga-de-uma-vez",
    "para-quem-e-este-texto",
    "a-frase-dificil",
    "o-acento-que-muda-o-pedido",
  ] as const;

  it("o recado: o contador é o número de leituras na tela, e nenhuma volta", () => {
    const vivas = itens(RECADO, "recado", 1);
    expect(saida(RECADO, "recado")).toEqual(vivas.map((v) => String(v.length)));
    vivas.slice(1).forEach((v, i) => expect(v.every((x) => vivas[i]!.includes(x))).toBe(true));
    expect(vivas.at(-1)).toEqual(["não haverá sessão"]);
  });

  it("oito pés são 2,4 metros, e a diferença é de 5,6", () => {
    const metros = (8 * 12 * 2.54) / 100;
    expect(metros.toFixed(1)).toBe("2.4");
    expect(saida(RECADO, "unidade").slice(1)).toEqual([`${(8 - metros).toFixed(1).replace(".", ",")} m`, "0,0 m", "0,0 m"]);
    expect(8 / metros).toBeGreaterThan(3);
  });

  it("a carta: contar as palavras que estão na tela", () => {
    const frases = itens(CLARO, "carta", 0).map((p) => p.join(" "));
    expect(saida(CLARO, "carta")).toEqual(frases.map((f) => String((f.match(/[\p{L}\d]+/gu) ?? []).length)));
    expect(saida(CLARO, "carta")).toEqual(["19", "15", "10", "6", "12"]);
    expect(saida(CLARO, "sentidos")).toEqual(itens(CLARO, "sentidos", 1).map((s) => String(s.length)));
    expect(saida(CLARO, "assunto")).toEqual(itens(CLARO, "assunto", 1).map((s) => `${s.length} de 4`));
  });

  it("a notícia: todo fato chega a alguém", () => {
    expect(saida(LEITOR, "noticia")).toEqual(["0", "2", "3", "3", "5"]);
    expect(saida(LEITOR, "convite")).toEqual(itens(LEITOR, "convite", 1).map((s) => String(s.length)));
    const pedido = passos(LEITOR, "pedido");
    expect(
      saida(LEITOR, "pedido")
        .slice(1)
        .every((s) => pedido[0]!.fileiras[1]!.itens.some((i) => i.nome === s)),
    ).toBe(true);
    expect(pedido.every((f) => f.fileiras[1]!.itens.length === 3)).toBe(true);
  });

  it("a conversa: as partes prontas são as que aparecem", () => {
    expect(saida(DIFICIL, "montar")).toEqual(itens(DIFICIL, "montar", 0).map((p, i) => `${i ? p.length : 0} de 4`));
  });

  it("a crase aparece quando a troca dá “ao” ou “da”", () => {
    const troca = itens(ACENTO, "crase", 1).map((t) => t[0] ?? "");
    expect(saida(ACENTO, "crase").slice(1)).toEqual(troca.slice(1).map((t) => (/\b(ao|da)\b/.test(t) ? "sim" : "não")));
    const lista = "a às as chegou sessão trás traz sua cadeira 19h atrasado".split(" ");
    expect(saida(ACENTO, "corretor")).toEqual(
      itens(ACENTO, "corretor", 0).map((p) => String(p.filter((x) => !lista.includes(x.toLowerCase())).length)),
    );
  });
});

/* Os números da cooperativa, refeitos por outro caminho a partir do enunciado. */
describe("Inteligência Artificial para Devs", () => {
  interface Regua {
    fotos: {
      valor: number;
      rotulo: string;
      texto: string;
      conta: string[];
      barras: { rotulo: string; valor: string; largura: number }[];
      ys: number[];
    }[];
  }
  interface Passo {
    fotos: { saida: { nome: string; valor: string }[]; fileiras: { nome: string; itens: { nome: string; detalhe: string }[] }[] }[];
  }
  const [REGRA, EXEMPLOS, DECOROU, JUNTAR, TENTAR, UM, VARIOS, JANELA, TEXTO, NOAR] = [
    "regra-escrita-ou-exemplo-mostrado",
    "aprender-com-exemplos",
    "decorou-ou-aprendeu",
    "juntar-sem-ninguem-dizer-o-nome",
    "tentar-errar-e-ajustar",
    "um-neuronio",
    "varios-neuronios",
    "olhar-por-uma-janelinha",
    "texto-e-voz-viram-numeros",
    "antes-de-por-no-ar",
  ] as const;
  const fotos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as Regua).fotos;
  const ys = (slug: string, nome: string, valor: number) => fotos(slug, nome).find((f) => Math.abs(f.valor - valor) < 1e-9)!.ys;
  const passos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as Passo).fotos;
  const saida = (slug: string, nome: string, qual = 0) => passos(slug, nome).map((f) => f.saida[qual]!.valor);

  it("toda posição da régua tem texto que cabe no celular e barra dentro do trilho", () => {
    for (const slug of [REGRA, EXEMPLOS, DECOROU, TENTAR, UM, VARIOS, JANELA, NOAR])
      for (const nome of motorDe(slug).cenas)
        for (const f of fotos(slug, nome)) {
          expect(`${f.rotulo}. ${f.texto}`.length, `${nome}: ${f.texto}`).toBeLessThanOrEqual(135);
          expect(JSON.stringify(f), nome).not.toMatch(/NaN|Infinity|undefined/);
          expect(f.barras.length, nome).toBeGreaterThan(0);
          for (const b of f.barras) expect(b.largura >= 0 && b.largura <= 1, `${nome}: ${b.valor}`).toBe(true);
        }
  });

  it("as réguas de conta simples seguem as fórmulas dos capítulos", () => {
    const formulas: [string, string, (v: number) => number[]][] = [
      [REGRA, "garrafa", (v) => [40 + v, 150]],
      [EXEMPLOS, "reta", (v) => [4.75 * v + 12.5]],
      [DECOROU, "raro", (v) => [100 - v / 10]],
      [DECOROU, "teto", (v) => [100 - v]],
      [VARIOS, "custo", (v) => [Math.log(1 / v)]],
      [VARIOS, "softmax", (v) => [100 / (1 + Math.exp(1 - v) + Math.exp(-v))]],
      [JANELA, "luz", (v) => [27, 27 + 3 * v]],
      [JANELA, "pesos", (v) => [((v * v + 1) * (v - 2) ** 2) / 1000]],
      [JANELA, "caixa", (v) => [v >= 20 ? 0 : (20 - v) / (20 + v), 0.5]],
      [NOAR, "total", (v) => [95 - v / 4]],
      [NOAR, "avisos", (v) => [v * v, v]],
    ];
    for (const [slug, nome, conta] of formulas)
      for (const f of fotos(slug, nome)) {
        const esperado = conta(f.valor);
        expect(f.ys, nome).toHaveLength(esperado.length);
        esperado.forEach((n, i) => expect(f.ys[i], `${nome} em ${f.valor}`).toBeCloseTo(n, 6));
      }
  });

  it("o corte acerta os oito de 88 a 119, e em mais nenhum lugar", () => {
    for (const f of fotos(REGRA, "corte")) expect(f.ys[0] === 0, f.rotulo).toBe(f.valor >= 88 && f.valor < 120);
    expect(ys(REGRA, "corte", 150)).toEqual([1]);
  });

  it("os vizinhos dão as telas do capítulo", () => {
    expect(ys(EXEMPLOS, "escala", 100)).toEqual([3]);
    expect(
      fotos(EXEMPLOS, "quantos")
        .at(-1)!
        .barras.map((b) => b.valor),
    ).toEqual(["3 de 9", "3 de 9", "3 de 9"]);
    expect([1, 5, 15, 45, 199].map((k) => ys(DECOROU, "vizinhos", k))).toEqual([
      [100, 72.5],
      [81, 78.5],
      [80.5, 81.5],
      [78.5, 80],
      [63, 62.5],
    ]);
    const validacao = fotos(DECOROU, "vizinhos");
    expect(validacao.reduce((a, b) => (b.ys[1]! > a.ys[1]! ? b : a)).valor).toBe(35);
  });

  it("precisão e revocação saem dos quatro casos da frase", () => {
    for (const f of fotos(DECOROU, "aviso")) {
      const [achou = 0, falso = 0, passou = 0] = (f.texto.match(/\d+/g) ?? []).map(Number);
      expect(f.ys[0], f.rotulo).toBeCloseTo((100 * achou) / (achou + falso), 9);
      expect(f.ys[1], f.rotulo).toBeCloseTo((100 * achou) / (achou + passou), 9);
      expect(achou + passou, f.rotulo).toBe(75);
    }
  });

  it("o agrupamento e o cotovelo dão os números do capítulo", () => {
    expect(saida(JUNTAR, "espalhado").at(-1)).toBe("10,7");
    expect(saida(JUNTAR, "amontoado").at(-1)).toBe("232,5");
    expect(
      passos(JUNTAR, "cotovelo")
        .at(-1)!
        .fileiras[0]!.itens.map((i) => i.detalhe),
    ).toEqual(["374,9", "134,8", "10,7", "7,7", "4,7"]);
    const queda = (nome: string) =>
      saida(JUNTAR, nome)
        .slice(1)
        .map((s) => Number(s.replace(",", ".")));
    for (const nome of ["espalhado", "amontoado"]) expect(queda(nome)).toEqual([...queda(nome)].sort((a, b) => b - a));
  });

  it("a curiosidade e o corredor repetem o capítulo", () => {
    expect(
      [0, 0.1, 0.5, 1].map(
        (v) =>
          fotos(TENTAR, "curiosidade")
            .find((f) => f.valor === v)!
            .conta[1]!.match(/em (\d+)/)![1],
      ),
    ).toEqual(["756", "939", "994", "328"]);
    expect([0, 0.1, 0.5, 1].map((v) => ys(TENTAR, "curiosidade", v)[0]!.toFixed(1))).toEqual(["25.1", "25.4", "24.4", "23.0"]);
    expect(
      fotos(TENTAR, "corredor")
        .at(-1)!
        .barras.map((b) => b.valor),
    ).toEqual(["3,1", "4,6", "6,2", "8,0", "10,0"]);
    // Na forma fechada: quatro passos que custam 1 e um prêmio de 10, tudo descontado.
    for (const f of fotos(TENTAR, "futuro"))
      expect(f.ys[0], f.rotulo).toBeCloseTo(10 * f.valor ** 4 - (1 + f.valor + f.valor ** 2 + f.valor ** 3), 9);
  });

  it("o neurônio aprende o “e” em seis voltas e nunca o “só um”", () => {
    expect(fotos(UM, "aprende").map((f) => f.ys[0])).toEqual([1, 3, 3, 2, 1, 0]);
    expect(fotos(UM, "impossivel").map((f) => f.ys[0])).toEqual([2, 3, ...new Array<number>(10).fill(4)]);
    for (const f of fotos(UM, "vies")) expect(f.ys[0], f.rotulo).toBe([0, 1, 1, 2].filter((s) => s + f.valor > 0).length);
    for (const f of fotos(UM, "ativacao")) expect(f.ys[0], f.rotulo).toBeCloseTo((1 + Math.tanh(f.valor / 2)) / 2, 9);
  });

  it("a rede de três neurônios dá os erros do capítulo, e um começo em seis fica preso", () => {
    expect([0, 100, 500, 2000].map((v) => ys(VARIOS, "treino", v)[0]!.toFixed(3))).toEqual(["0.717", "0.533", "0.018", "0.003"]);
    expect(
      fotos(VARIOS, "comecos")
        .filter((f) => f.ys[0]! > 0.1)
        .map((f) => f.valor),
    ).toEqual([5]);
  });

  it("a janela repete a segunda linha do mapa de bordas", () => {
    expect(fotos(JANELA, "janela").map((f) => f.ys[0])).toEqual([9, 27, 18, -18, -27, -9]);
  });

  it("os recados: distâncias do capítulo, e a dúvida vai para a Ivone", () => {
    expect(saida(TEXTO, "pastas").at(-1)).toBe("3,2");
    expect(saida(TEXTO, "duvida", 1)).toEqual(["o programa", "o programa", "Ivone", "Ivone", "o programa"]);
    expect(saida(TEXTO, "duvida").slice(2)).toEqual(["0,03", "0,00", "1,76"]);
    expect(saida(TEXTO, "letras")).toEqual(passos(TEXTO, "letras").map((f) => String(f.fileiras[0]!.itens.length)));
    const [sete, tres] = passos(TEXTO, "som")[3]!.fileiras.map((l) =>
      l.itens.map((i) => Number(i.nome.replace(",", ".").replace("−", "-"))),
    );
    sete!.forEach((x, i) => expect(x + tres![i]!).toBeCloseTo(0, 9));
  });

  it("no corte 5, os bairros têm os números do capítulo, e subir o corte só perde urgências", () => {
    expect(ys(NOAR, "corte", 5)).toEqual([90, 40]);
    expect(ys(NOAR, "nada", 5)).toEqual([70, 75]);
    const achadas = fotos(NOAR, "corte").map((f) => f.ys);
    achadas.slice(1).forEach((y, i) => y.forEach((n, b) => expect(n).toBeLessThanOrEqual(achadas[i]![b]!)));
    for (const f of fotos(NOAR, "nada")) expect(f.ys[0], f.rotulo).toBeLessThanOrEqual(75);
  });
});

describe("Valores ao lado da barra", () => {
  const ler = (slug: string, arquivo: string) => fs.readFileSync(`${CONTENT}/learn-tech/laboratorio/${slug}/${arquivo}`, "utf8");

  it('o "> 99%" de quem-mexeu chega ao leitor de tela como "mais de 99%"', () => {
    expect(ler("quem-mexeu", "contas.js")).toContain('"> 99%"');
    expect(ler("quem-mexeu", "pagina.js")).toContain('valor.replace("> ", "mais de "), "falado"');
    expect(ler("quem-mexeu", "index.html")).toMatch(/#fala, \.falado \{ position:absolute;/);
  });

  it("nenhum valor passa de 18 letras em o-que-ha-dentro-da-caixa: com mais, sai da margem a 320 px", () => {
    const { fotos } = motorDe("o-que-ha-dentro-da-caixa").rodar("fios") as unknown as { fotos: { barras: { valor: string }[] }[] };
    expect(fotos.length).toBeGreaterThan(30);
    for (const f of fotos) for (const b of f.barras) expect(b.valor.length, b.valor).toBeLessThanOrEqual(18);
  });
});

/* Os números da festa junina, refeitos por outro caminho a partir do enunciado. */
describe("Matemática e Lógica", () => {
  interface Regua {
    fotos: {
      valor: number;
      rotulo: string;
      texto: string;
      conta: string[];
      barras: { rotulo: string; valor: string; largura: number }[];
      ys: number[];
    }[];
  }
  interface Passo {
    fotos: { saida: { nome: string; valor: string }[]; fileiras: { nome: string; itens: { nome: string; detalhe: string }[] }[] }[];
  }
  const [LISTAS, CONTAR, GRAFICO, FUNCAO, ARGUMENTO, TODOS, SEMPRE] = [
    "quem-esta-em-cada-lista",
    "contar-sem-listar",
    "ler-um-grafico",
    "uma-entrada-uma-saida",
    "o-argumento-se-sustenta",
    "todos-algum-nenhum",
    "por-que-e-sempre-assim",
  ] as const;
  const fotos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as Regua).fotos;
  const passos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as Passo).fotos;
  const saida = (slug: string, nome: string, qual = 0) => passos(slug, nome).map((f) => f.saida[qual]!.valor);

  it("toda posição da régua tem texto que cabe no celular e barra dentro do trilho", () => {
    for (const slug of [CONTAR, GRAFICO, FUNCAO, SEMPRE])
      for (const nome of motorDe(slug).cenas)
        for (const f of fotos(slug, nome)) {
          expect(`${f.rotulo}. ${f.texto}`.length, `${nome}: ${f.texto}`).toBeLessThanOrEqual(135);
          expect(JSON.stringify(f), nome).not.toMatch(/NaN|Infinity|undefined/);
          for (const b of f.barras) expect(b.largura >= 0 && b.largura <= 1, `${nome}: ${b.valor}`).toBe(true);
        }
  });

  it("as réguas seguem as fórmulas dos capítulos", () => {
    const formulas: [string, string, (v: number) => number[]][] = [
      [CONTAR, "codigos", (v) => [10 ** 4 * 2.6 ** v, 50000]],
      [CONTAR, "pasteis", (v) => [((v + 1) * (v + 2)) / 2]],
      [CONTAR, "pombos", (v) => [1 + Math.floor((v - 1) / 12)]],
      [GRAFICO, "preco", (v) => [160 - 10 * (v - 6) ** 2, 0]],
      [GRAFICO, "custo", (v) => [2.5 * (10 - v) ** 2]],
      [GRAFICO, "folga", (v) => [160 - 10 * v * v]],
      [GRAFICO, "eixo", (v) => [100 - 1000 / (100 - v)]],
      [FUNCAO, "quadrado", (v) => [v * v]],
      [FUNCAO, "pessoas", (v) => [v === 0 ? 0 : 600 / v]],
      [SEMPRE, "soma", (v) => [(v * (v + 1)) / 2]],
      [SEMPRE, "impares", (v) => [v * v]],
    ];
    for (const [slug, nome, conta] of formulas)
      for (const f of fotos(slug, nome)) conta(f.valor).forEach((n, i) => expect(f.ys[i], `${nome} em ${f.valor}`).toBeCloseTo(n, 6));
  });

  it("as equipes saem do triângulo de Pascal", () => {
    let linha = [1];
    for (let n = 0; n < 10; n++) linha = [1, ...linha.slice(1).map((x, i) => x + linha[i]!), 1];
    for (const f of fotos(CONTAR, "equipe")) expect(f.ys[0], f.rotulo).toBe(linha[f.valor]);
  });

  it("o código só tem volta quando o número não divide nada com o dez", () => {
    expect(
      fotos(FUNCAO, "volta")
        .filter((f) => f.ys[0] === 10)
        .map((f) => f.valor),
    ).toEqual([1, 3, 7, 9]);
    expect(fotos(FUNCAO, "volta")[7]!.conta[1]).toBe("5 2 9 6 3 0 7 4 1 8");
  });

  it("o dia da semana bate com o calendário, a partir de um sábado", () => {
    const sabado = Date.UTC(2026, 11, 26);
    for (const f of fotos(FUNCAO, "semana").filter((x) => x.valor % 7)) {
      const dia = new Intl.DateTimeFormat("pt-BR", { weekday: "long", timeZone: "UTC" }).format(sabado + f.valor * 86400000);
      expect(f.texto, f.rotulo).toContain(dia.replace("-feira", ""));
    }
  });

  it("a fórmula dos primos falha em 40, 41 e 44, e o meio estoura quando a soma passa do limite", () => {
    const falhas = fotos(SEMPRE, "primos").filter((f) => f.texto.startsWith("Não é primo"));
    expect(falhas.map((f) => f.valor)).toEqual([40, 41, 44]);
    for (const f of falhas) {
      const [a, b] = f.texto
        .match(/= (\d+) × (\d+)/)!
        .slice(1)
        .map(Number);
      expect(a! * b!, f.rotulo).toBe(f.valor ** 2 + f.valor + 41);
    }
    for (const f of fotos(SEMPRE, "meio")) {
      const soma = Math.round(f.valor * 1e9) * 2 - 2e8;
      expect(f.ys[1], f.rotulo).toBeCloseTo(soma / 2e9, 9);
      expect(f.ys[0], f.rotulo).toBeCloseTo((soma > 2 ** 31 - 1 ? soma - 2 ** 32 : soma) / 2e9, 6);
    }
  });

  it("as listas dão cinco camisetas, 37 pessoas nos turnos e oito grupos", () => {
    expect(saida(LISTAS, "camisetas")).toEqual(["4", "4", "4", "5"]);
    expect(saida(LISTAS, "pedacos")).toEqual(["7", "5", "2", "2", "3"]);
    expect(saida(LISTAS, "turnos")).toEqual(["2", "13", "37", "37"]);
    expect(saida(LISTAS, "subconjuntos")).toEqual(["1", "2", "4", "8"]);
  });

  it("os argumentos: dois se sustentam, e os outros dois caem quando não choveu e foi no salão", () => {
    for (const [nome, fim, onde] of [
      ["condicao", "válido", -1],
      ["resultado", "válido", -1],
      ["salao", "não vale", 2],
      ["seco", "não vale", 2],
    ] as const) {
      expect(saida(ARGUMENTO, nome, 1).at(-1), nome).toBe(fim);
      expect(saida(ARGUMENTO, nome).indexOf("sim"), nome).toBe(onde);
      for (const f of passos(ARGUMENTO, nome)) {
        const [a, b, c] = f.fileiras[1]!.itens.map((i) => i.detalhe === "vale");
        expect(f.saida[0]!.valor === "sim", nome).toBe(a! && b! && !c!);
      }
    }
  });

  it("“todos” para no primeiro não, e “algum” só é falso no fim", () => {
    expect(saida(TODOS, "todos", 1)).toEqual(["ainda não sei", "ainda não sei", "falso"]);
    expect(saida(TODOS, "algum", 1).slice(-2)).toEqual(["ainda não sei", "falso"]);
    expect(saida(TODOS, "vazio").slice(1)).toEqual(["verdadeiro", "verdadeiro"]);
    expect(saida(TODOS, "chaves", 1)).toEqual(["ainda não sei", "ainda não sei", "verdadeira", "ainda não sei", "ainda não sei", "falsa"]);
  });
});

/* Os números da brinquedoteca, refeitos por outro caminho a partir do enunciado. */
describe("Padrões de Projeto em Java", () => {
  interface Regua {
    fotos: { valor: number; rotulo: string; texto: string; barras: { valor: string; largura: number }[]; ys: number[] }[];
  }
  interface Item {
    nome: string;
    detalhe: string;
    estado: string;
  }
  interface Passo {
    fotos: { saida: { nome: string; valor: string }[]; fileiras: { nome: string; itens: Item[] }[] }[];
  }
  const regua = (nome: string) => (motorDe("separar-para-nao-multiplicar").rodar(nome) as unknown as Regua).fotos;
  const passos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as Passo).fotos;
  const saida = (slug: string, nome: string, qual = 0) => passos(slug, nome).map((f) => f.saida[qual]!.valor);

  it("toda posição da régua tem texto que cabe no celular e barra dentro do trilho", () => {
    for (const nome of ["meios", "juntos", "modelos"])
      for (const f of regua(nome)) {
        expect(`${f.rotulo}. ${f.texto}`.length, `${nome}: ${f.texto}`).toBeLessThanOrEqual(135);
        for (const b of f.barras) expect(b.largura >= 0 && b.largura <= 1, `${nome}: ${b.valor}`).toBe(true);
      }
  });

  it("a ponte soma onde as classes juntas multiplicam, e os modelos param em seis", () => {
    for (const f of regua("meios")) expect(f.ys).toEqual([3 * f.valor, 3 + f.valor]);
    for (const f of regua("juntos")) expect(f.ys).toEqual([f.valor ** 2, 2 * f.valor]);
    for (const f of regua("modelos")) expect(f.ys).toEqual([f.valor, Math.min(f.valor, 6)]);
  });

  it("cada extra dobra as classes da herança e soma uma peça na composição", () => {
    expect(saida("um-nome-para-a-solucao", "misturas")).toEqual(["1", "2", "4", "8", "1.024"]);
    expect(saida("um-nome-para-a-solucao", "misturas", 1)).toEqual(["1", "2", "3", "4", "11"]);
  });

  it("a ordem dos embrulhos muda o preço, e o álbum só busca o que pedem", () => {
    expect(saida("embrulhar-sem-abrir", "dentro").at(-1)).toBe(`R$ ${(4 + 2 + 1) * 2}`);
    expect(saida("embrulhar-sem-abrir", "fora").at(-1)).toBe(`R$ ${(4 + 2) * 2 + 1}`);
    expect(saida("embrulhar-sem-abrir", "pouco")).toEqual(["0", "1", "1", "1"]);
    expect(saida("embrulhar-sem-abrir", "tudo")).toEqual(["0", "1", "2", "3", "3"]);
  });

  it("a doação tem 53 peças, e a cópia rasa estraga o exemplar", () => {
    expect(saida("um-balcao-na-frente", "caixas", 1).at(-1)).toBe(String(1 + 28 + 24));
    expect(saida("montar-aos-poucos", "rasa", 1)).toEqual(["não", "não", "sim", "sim"]);
    expect(saida("montar-aos-poucos", "funda", 1)).toEqual(["não", "não", "não", "não"]);
  });

  it("o laço pula o c na própria lista e vê os quatro na cópia", () => {
    const vistos = (nome: string) =>
      passos("um-de-cada-vez", nome)
        .at(-1)!
        .fileiras[1]!.itens.map((i) => i.nome);
    expect(vistos("pula")).toEqual(["a", "b", "d"]);
    expect(vistos("copia")).toEqual(["a", "b", "c", "d"]);
  });

  it("os recados saem nos dias 10 e 14, com a tolerância de um dia", () => {
    const VENCE = [8, 12];
    for (const f of passos("de-quem-e-esta-tarefa", "cobrar")) {
      const hoje = Number(f.saida[0]!.valor.replace(/\D/g, ""));
      if (f.saida[1]!.valor !== "…") expect(Number(f.saida[1]!.valor), `dia ${hoje}`).toBe(VENCE.filter((v) => hoje > v + 1).length);
    }
  });

  it("cada pedido para na camada certa, e a ordem dos elos decide o que fica anotado", () => {
    const fim = (nome: string) => passos("da-tela-ao-banco", nome).at(-1)!;
    const resposta = (nome: string) => fim(nome).saida.map((s) => s.valor);
    const barrado = (nome: string) =>
      fim(nome)
        .fileiras[0]!.itens.filter((i) => i.estado === "marcado")
        .map((i) => i.nome);
    expect(["certo", "semEntrada", "repetido", "errado", "trocada"].map(resposta)).toEqual([
      ["201", "1"],
      ["401", "1"],
      ["409", "1"],
      ["404", "1"],
      ["401", "0"],
    ]);
    expect(["certo", "semEntrada", "repetido", "errado", "trocada"].map(barrado)).toEqual([
      [],
      ["entrada"],
      ["serviço"],
      ["rotas"],
      ["entrada"],
    ]);
  });
});

/* Os números da casa de sementes, refeitos por outro caminho a partir do enunciado. */
describe("Modelagem de Sistemas em UML", () => {
  interface Item {
    nome: string;
    detalhe: string;
    estado: string;
  }
  interface Passo {
    fotos: { saida: { nome: string; valor: string }[]; fileiras: { nome: string; itens: Item[] }[] }[];
  }
  const passos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as Passo).fotos;
  const saida = (slug: string, nome: string, qual = 0) => passos(slug, nome).map((f) => f.saida[qual]!.valor);
  const [GAVETA, TROCAR, RODA, PEDIDO, PROJETO, PERGUNTAS] = [
    "cada-coisa-na-sua-gaveta",
    "trocar-sem-abrir",
    "onde-isso-roda",
    "do-pedido-ao-modelo",
    "do-modelo-ao-projeto",
    "cinco-perguntas-antes-de-mexer",
  ] as const;

  it("mudar sócios alcança quatro pacotes nos dois desenhos, e a ordem de montagem respeita as setas", () => {
    expect(saida(GAVETA, "antes")).toEqual(["0", "2", "4", "4"]);
    expect(saida(GAVETA, "depois")).toEqual(["0", "2", "4", "4"]);
    const usa: Record<string, string[]> = {
      telas: ["empréstimos", "catálogo", "consultas"],
      consultas: ["empréstimos", "catálogo"],
      empréstimos: ["sócios", "catálogo", "avisos"],
      avisos: ["sócios"],
    };
    const ordem = passos(GAVETA, "conserto")
      .at(-1)!
      .fileiras[0]!.itens.map((i) => i.nome);
    expect(ordem).toHaveLength(6);
    ordem.forEach((p, i) => (usa[p] ?? []).forEach((q) => expect(ordem.indexOf(q), `${p} usa ${q}`).toBeLessThan(i)));
  });

  it("a volta entre empréstimos e catálogo tem duas linhas, uma em cada sentido, com as pontas afastadas", () => {
    const { ligacoes } = (
      motorDe(GAVETA).rodar("siga") as unknown as { fotos: { desenho: { ligacoes: Record<"x1" | "x2" | "y1" | "y2", number>[] } }[] }
    ).fotos.at(-1)!.desenho;
    const planas = ligacoes.filter((l) => l.y1 === l.y2 && Math.abs(l.y1 - 90) < 20);
    expect(planas.map((l) => Math.sign(l.x2 - l.x1)).sort()).toEqual([-1, 1]);
    expect(Math.abs(planas[0]!.y1 - planas[1]!.y1)).toBeGreaterThanOrEqual(16);
  });

  it("a peça que falta é o Aviso, e só a mensagem cumpre os três pedidos", () => {
    expect(saida(TROCAR, "falta")).toEqual(["0", "0", "1", "1", "1", "0"]);
    expect(saida(TROCAR, "mensagem").at(-1)).toBe("3 de 3");
    expect(saida(TROCAR, "apressada").at(-1)).toBe("1 de 3");
    expect(saida(TROCAR, "onze")).toEqual(["11", "12", "11", "6", "1", "1"]);
  });

  it("cada queda para as tarefas da tabela do capítulo", () => {
    const fim = (nome: string) =>
      passos(RODA, nome)
        .at(-1)!
        .fileiras[0]!.itens.map((i) => i.detalhe === "funciona");
    expect(fim("banco")).toEqual([false, false, false]);
    expect(fim("mensagens")).toEqual([true, true, false]);
    expect(fim("internet")).toEqual([true, false, true]);
    expect(fim("copia")).toEqual([true, true, true]);
  });

  it("59 reprova, o dia 300 ainda vale, e quatro pacotes passam do limite", () => {
    expect(saida(PEDIDO, "vida")).toEqual(["3", "3", "3", "1", "0", "0"]);
    expect(saida(PEDIDO, "limite", 1)).toEqual(["…", "testado", "recusado", "recusado"]);
    expect(saida(PEDIDO, "vencido", 1)).toEqual(["sim", "sim", "não", "não"]);
    expect(saida(PEDIDO, "regra", 1).map((v) => v.split(", ")[1])).toEqual(["aceito", "recusado", "aceito", "aceito", "recusado"]);
  });

  it("perguntar a todos guarda o feijão; retirar cedo perde um; e Rute deve o dobro do que levou", () => {
    expect(saida(PROJETO, "todos", 1).at(-1)).toBe("10");
    expect(saida(PROJETO, "cedo", 1).at(-1)).toBe("9");
    expect(saida(PROJETO, "cruzar").at(-1)).toBe("2");
    let deve = 0;
    const levou = [2, 0, 1, 1, 0, -2, 1];
    expect(saida(PROJETO, "rute", 2)).toEqual(levou.map((n) => String((deve += 2 * n))));
  });

  it("o aviso só sai quando faltam 15 dias, e cada desenho abre o que o texto diz", () => {
    for (const f of passos(PERGUNTAS, "dias")) {
      const faltam = 40 + 240 - Number(f.saida[0]!.valor.replace(/\D/g, ""));
      expect(f.saida[1]!.valor).toBe(`${faltam} dias`);
      expect(f.fileiras[0]!.itens.every((i) => (i.detalhe !== "sem aviso") === (faltam === 15))).toBe(true);
    }
    expect(saida(PERGUNTAS, "junto").at(-1)).toBe("3");
    expect(saida(PERGUNTAS, "dividida").at(-1)).toBe("2");
    expect(saida(PERGUNTAS, "quebra", 1).at(-1)).toBe("9");
    expect(saida(PERGUNTAS, "verdade", 1).at(-1)).toBe("10");
  });
});

/* Os números do computador da associação, refeitos por outro caminho a partir do enunciado. */
describe("Sistemas Operacionais (ADS)", () => {
  interface Passo {
    fotos: { saida: { nome: string; valor: string }[]; fileiras: { nome: string; itens: { nome: string; detalhe: string }[] }[] }[];
  }
  const passos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as Passo).fotos;
  const fim = (slug: string, nome: string, qual = 0) => passos(slug, nome).at(-1)!.saida[qual]!.valor;

  it("sem tranca o estoque fecha em 7, e com ela, em 12", () => {
    expect(fim("dois-ao-mesmo-tempo", "corrida")).toBe(String(10 - 3));
    expect(fim("dois-ao-mesmo-tempo", "tranca")).toBe(String(10 + 5 - 3));
    expect(passos("dois-ao-mesmo-tempo", "vagas").map((f) => f.saida[0]!.valor)).toEqual(["3", "2", "1", "0", "0", "0", "0", "0", "1"]);
  });

  it("só as ordens trocadas fecham o círculo", () => {
    const volta = (nome: string) => passos("todos-esperando-todos", nome).map((f) => f.saida[0]!.valor);
    expect(volta("impasse").at(-1)).toBe("sim");
    expect(volta("ordem")).not.toContain("sim");
    expect(volta("tudo")).not.toContain("sim");
    expect(volta("prazo").indexOf("sim")).toBeGreaterThan(0);
    expect(volta("prazo").at(-1)).toBe("não");
  });

  it("as médias das duas filas saem dos minutos em que cada pedido termina", () => {
    const media = (...tempos: number[]) => (tempos.reduce((a, b) => a + b, 0) / tempos.length).toFixed(2).replace(".", ",");
    expect(fim("quem-passa-na-frente", "chegada", 1)).toBe(media(8, 10 - 1, 11 - 3));
    expect(fim("quem-passa-na-frente", "menos", 1)).toBe(media(11, 3 - 1, 4 - 3));
    expect(fim("quem-passa-na-frente", "inversao", 1)).toBe("média");
    expect(fim("quem-passa-na-frente", "heranca", 1)).toBe("alta");
  });

  it("sobram 270 livres sem lugar para 100, e a última página sobra 2.288 bytes", () => {
    expect(fim("onde-cabe", "primeiro")).toBe(String(140 + 210 + 90 - 50 - 120));
    expect(fim("onde-cabe", "melhor")).toBe(String(140 + 210 + 90 - 50 - 120 - 100));
    expect(fim("onde-cabe", "paginas", 1)).toBe("2.288");
    expect(3 * 4096 - 10_000).toBe(2288);
  });

  it("as faltas de cada regra batem com uma contagem pelo último uso e pela entrada", () => {
    const dia = [1, 2, 3, 1, 4, 1, 5, 1, 2, 1, 3, 1];
    const conta = (lugares: number, renova: boolean) => {
      const marca = new Map<number, number>();
      let faltas = 0;
      dia.forEach((p, t) => {
        if (marca.has(p)) {
          if (renova) marca.set(p, t);
          return;
        }
        faltas++;
        if (marca.size === lugares) marca.delete([...marca].reduce((a, b) => (b[1] < a[1] ? b : a))[0]);
        marca.set(p, t);
      });
      return String(faltas);
    };
    expect(fim("mais-memoria-do-que-existe", "antiga", 1)).toBe(conta(3, false));
    expect(fim("mais-memoria-do-que-existe", "recente", 1)).toBe(conta(3, true));
    expect(passos("mais-memoria-do-que-existe", "tamanho").map((f) => f.saida[1]!.valor)).toEqual(
      [1, 2, 3, 4, 5, 6].map((q) => conta(q, true)),
    );
  });

  it("a cópia que confere guarda os 12 arquivos, e a regra roda em três dos cinco dias", () => {
    expect(fim("enquanto-todos-dormem", "mente", 1)).toBe("0");
    expect(fim("enquanto-todos-dormem", "confere", 1)).toBe("12");
    const tercaOu22 = [19, 20, 22, 23, 26].filter((d) => d === 22 || new Date(2027, 0, d).getDay() === 2);
    expect(fim("enquanto-todos-dormem", "regra")).toBe(String(tercaOu22.length));
  });

  it("cabem seis virtuais ou vinte contêineres, e só um núcleo dividido derruba os três", () => {
    expect(fim("um-computador-dentro-do-outro", "vm", 1)).toBe((6144 - 6 * 1000).toLocaleString("pt-BR"));
    expect(fim("um-computador-dentro-do-outro", "conteiner", 1)).toBe((6144 - 20 * 300).toLocaleString("pt-BR"));
    expect(fim("um-computador-dentro-do-outro", "muroc")).toBe("3");
    expect(fim("um-computador-dentro-do-outro", "murov")).toBe("1");
  });

  it("na corrente são quatro consultas até o quinto bloco; na ficha, uma", () => {
    expect(fim("onde-o-arquivo-mora", "corrente")).toBe("4");
    expect(fim("onde-o-arquivo-mora", "ficha")).toBe("1");
  });
});

/* Os números da cantina, da mudança e do contador, refeitos por outro caminho a partir do enunciado. */
describe("Paradigmas em Python", () => {
  interface Passo {
    fotos: { saida: { nome: string; valor: string }[]; fileiras: { nome: string; itens: { nome: string; detalhe: string }[] }[] }[];
  }
  const passos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as Passo).fotos;
  const fim = (slug: string, nome: string, qual = 0) => passos(slug, nome).at(-1)!.saida[qual]!.valor;

  it("os três jeitos da caderneta apontam Ana e Caio, e o que copia faz 7 cópias", () => {
    expect(1200 + 900).toBeGreaterThan(2000);
    expect(fim("o-mesmo-problema-de-tres-jeitos", "passo")).toBe("Ana e Caio");
    expect(fim("o-mesmo-problema-de-tres-jeitos", "nova", 1)).toBe("Ana e Caio");
    expect(fim("o-mesmo-problema-de-tres-jeitos", "nova")).toBe(String(0 + 1 + 2 + 2 + 2));
    expect(fim("o-mesmo-problema-de-tres-jeitos", "porta")).toBe((1200 - 200).toLocaleString("pt-BR"));
  });

  it("o café aparece nas duas etiquetas, e não na cópia", () => {
    expect(fim("a-etiqueta-e-o-valor", "apelido", 1)).toBe("arroz, feijão, café");
    expect(fim("a-etiqueta-e-o-valor", "copia", 1)).toBe("arroz, feijão");
    expect(fim("a-etiqueta-e-o-valor", "arquivo")).toBe("a do arquivo");
  });

  it("a mudança pesa 10, e o Fibonacci de 20 faz 21.891 contas sem guardar", () => {
    expect(fim("uma-caixa-dentro-da-outra", "peso")).toBe(String(2 + 3 + 1 + 4));
    expect(fim("uma-caixa-dentro-da-outra", "chega")).toBe(String(21 / 7));
    expect(fim("uma-caixa-dentro-da-outra", "pula")).toBe("erro");
    const contas = [1, 1];
    for (let n = 2; n <= 20; n++) contas.push(1 + contas[n - 1]! + contas[n - 2]!);
    const fotos = passos("uma-caixa-dentro-da-outra", "refaz");
    expect(fotos.map((f) => f.saida[0]!.valor)).toEqual([2, 5, 10, 20].map((n) => contas[n]!.toLocaleString("pt-BR")));
    expect(fotos.map((f) => f.saida[1]!.valor)).toEqual(["3", "6", "11", "21"]);
  });

  it("a importação guarda 2 linhas e anota 4, e as letras saem na ordem do Python", () => {
    expect([fim("quem-descobre-avisa", "importa"), fim("quem-descobre-avisa", "importa", 1)]).toEqual(["2", "4"]);
    expect(fim("quem-descobre-avisa", "certo")).toBe("A C D");
    expect(fim("quem-descobre-avisa", "errado")).toBe("A B D");
  });

  it("a caixa d'água transborda 100 litros e termina em 380", () => {
    const ultima = passos("a-regra-na-porta", "porta").at(-1)!;
    expect(ultima.saida[0]!.valor).toBe(String(300 + 300 - 500));
    expect(ultima.fileiras[1]!.itens.map((i) => i.detalhe)).toEqual([String(500 - 120), "120"]);
    expect(fim("a-regra-na-porta", "aberta")).toBe("quebrada");
    expect(fim("a-regra-na-porta", "juntas")).toBe("Ana");
    expect(fim("a-regra-na-porta", "separadas")).toBe("nenhum");
  });

  it("o cineclube fecha em 21.000, a fila responde BCA e o quadrado quadruplica", () => {
    expect(fim("todo-x-e-um-y", "caixa")).toBe((2000 + 2000 / 2 + 2000 * 10 * 0.9).toLocaleString("pt-BR"));
    expect(fim("todo-x-e-um-y", "fila")).toBe("BCA");
    expect(fim("todo-x-e-um-y", "retangulo", 1)).toBe(`${(6 * 4) / (3 * 4)} vezes`);
    expect(fim("todo-x-e-um-y", "quadrado", 1)).toBe(`${(6 * 6) / (3 * 3)} vezes`);
  });

  it("os cinco quadrados terminados em 6 pedem 24 contas", () => {
    const quadrados = Array.from({ length: 30 }, (_, i) => (i + 1) ** 2)
      .filter((q) => String(q).endsWith("6"))
      .slice(0, 5);
    const ultima = passos("a-conta-longe-do-mundo", "preguica").at(-1)!;
    expect(ultima.fileiras[0]!.itens.map((i) => i.nome)).toEqual(quadrados.map(String));
    expect(ultima.saida[0]!.valor).toBe(String(Math.sqrt(quadrados[4]!)));
    expect(passos("a-conta-longe-do-mundo", "lotes").at(-1)!.fileiras[1]!.itens).toHaveLength(Math.ceil(7 / 3));
  });

  it("só em fila ou com trava o contador chega a 2, e isso vale para 2 das 6 ordens", () => {
    expect(fim("o-contador-que-perde-visitas", "fila")).toBe("2");
    expect(fim("o-contador-que-perde-visitas", "mistura")).toBe("1");
    expect(fim("o-contador-que-perde-visitas", "trava", 1)).toBe("2");
    expect(fim("o-contador-que-perde-visitas", "seis")).toBe("2");
    expect(fim("o-contador-que-perde-visitas", "seis", 1)).toBe("6");
  });
});

/* Os números da clínica veterinária, refeitos por outro caminho a partir do enunciado. */
describe("Segurança da Informação", () => {
  interface Foto {
    saida: { nome: string; valor: string }[];
    fileiras: { nome: string; itens: { nome: string; detalhe: string; estado: string }[] }[];
  }
  const passos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as { fotos: Foto[] }).fotos;
  const fim = (slug: string, nome: string, qual = 0) => passos(slug, nome).at(-1)!.saida[qual]!.valor;

  it("a pior nota escolhe o cuidado, e a média diria outra coisa", () => {
    const cuidado = ["livre", "comum", "reforçado", "máximo"];
    expect(fim("o-que-vale-a-pena-proteger", "precos")).toBe(cuidado[2]);
    expect(fim("o-que-vale-a-pena-proteger", "endereco")).toBe(cuidado[3]);
    expect(fim("o-que-vale-a-pena-proteger", "dose")).toBe(cuidado[3]);
    expect([fim("o-que-vale-a-pena-proteger", "media"), fim("o-que-vale-a-pena-proteger", "media", 1)]).toEqual([
      cuidado[3 / 3],
      cuidado[3],
    ]);
  });

  it("cada papel deixa só o que está na lista, e a espera dobra até 15 minutos", () => {
    expect(["teo", "nair", "bia"].map((q) => fim("a-porta-o-cracha-e-a-senha", q, 1))).toEqual(["não pode", "pode", "não pode"]);
    const espera: number[] = [];
    for (let falha = 1, s = 0; falha <= 20; falha++) {
      s = falha < 3 ? 0 : falha === 3 ? 1 : Math.min(s * 2, 15 * 60);
      espera.push(s);
    }
    expect(passos("a-porta-o-cracha-e-a-senha", "espera").map((f) => f.saida[0]!.valor)).toEqual(
      [1, 2, 3, 4, 5, 8, 12, 20].map((n) => `${espera[n - 1]} s`),
    );
    expect(fim("a-porta-o-cracha-e-a-senha", "muitas", 1)).toBe("5");
  });

  it("o dono de cada endereço é o que o navegador acha", () => {
    const enderecos = {
      simples: "https://registro.example/boleto",
      arroba: "https://registro.example@pagamento-dominios.example/boleto",
      comprido: "https://registro.example.seguro-cliente.example/entrar",
      ajuda: "https://ajuda.registro.example:8443/entrar",
    };
    for (const [cena, e] of Object.entries(enderecos)) {
      expect(fim("por-onde-entram", cena)).toBe(new URL(e).hostname.split(".").slice(-2).join("."));
      expect(
        passos("por-onde-entram", cena)[0]!
          .fileiras[0]!.itens.map((i) => i.nome)
          .join(""),
      ).toBe(e);
    }
  });

  it("o selo 70 volta a 42 com a chave da Nair, e só com ela", () => {
    const potencia = (base: bigint, expoente: bigint, modulo: bigint) => String(base ** expoente % modulo);
    expect(potencia(42n, 107n, 187n)).toBe("70");
    expect(fim("o-cadeado-e-a-assinatura", "certa")).toBe(potencia(70n, 3n, 187n));
    expect(fim("o-cadeado-e-a-assinatura", "outra")).toBe(potencia(70n, 3n, 253n));
    expect(["certa", "trocada", "outra"].map((c) => fim("o-cadeado-e-a-assinatura", c, 1))).toEqual(["sim", "não", "não"]);
    expect(fim("o-cadeado-e-a-assinatura", "fechar")).toBe(potencia(42n, 3n, 187n));
  });

  it("a incremental ocupa 130 GB em 7 peças, e a diferencial, 205 GB em 2", () => {
    const d = "as-defesas-do-dia-a-dia";
    expect([fim(d, "incremental"), fim(d, "incremental", 1)]).toEqual([`${100 + 6 * 5} GB`, "7"]);
    expect([fim(d, "diferencial"), fim(d, "diferencial", 1)]).toEqual([`${100 + 5 + 10 + 15 + 20 + 25 + 30} GB`, "2"]);
    expect(fim(d, "estragou", 2)).toBe("segunda");
    expect([fim(d, "aberta"), fim(d, "fechada")]).toEqual(["2", "1"]);
    expect(passos(d, "registro").filter((f) => f.saida[1]!.valor === "sim")).toHaveLength(1);
  });

  it("o risco que sobra é 4 e 6, e a cópia deixa 1.400 por ano", () => {
    const r = "quanto-risco-da-para-aceitar";
    expect([fim(r, "email"), fim(r, "email", 1)]).toEqual(["16, alto", "4, baixo"]);
    expect([fim(r, "disco"), fim(r, "disco", 1)]).toEqual(["15, alto", "6, médio"]);
    expect(fim(r, "dinheiro")).toBe(`R$ ${(6000 / 2 - 800 / 2 - 1200).toLocaleString("pt-BR")}`);
  });

  it("três dos cinco cuidados têm algo a resolver", () => {
    expect(fim("para-que-serve-a-norma", "cinco", 1)).toBe(String(5 - ["cópia em dia", "programas, fora com motivo"].length));
  });

  it("as fichas não ganham com a segunda pessoa, e a agenda ganha", () => {
    const volta = (cena: string, servico: string) =>
      passos("e-se-parar-tudo", cena)
        .at(-1)!
        .fileiras[0]!.itens.find((i) => i.nome === servico)!.detalhe;
    const h = (n: number) => String(n).replace(".", ",");
    expect([volta("uma", "fichas"), volta("uma", "agenda")]).toEqual([
      `${h(2 + 1 + 0.5)} h, tarde`,
      `${h(2 + 1 + 0.5 + 1 + 0.5)} h, tarde`,
    ]);
    expect([volta("duas", "fichas"), volta("duas", "agenda")]).toEqual([`${h(2 + 1 + 0.5)} h, tarde`, `em ${h(2 + 1 + 0.5)} h`]);
    expect(volta("reserva", "fichas")).toBe(`${h(0.25 + 1 + 0.5)} h, tarde`);
    expect(["uma", "duas", "reserva"].map((c) => fim("e-se-parar-tudo", c, 1))).toEqual(["2", "1", "1"]);
  });
});

describe("Circuitos Digitais", () => {
  interface Foto {
    texto: string;
    saida: { nome: string; valor: string }[];
    fileiras: { nome: string; itens: { nome: string; detalhe: string; estado: string }[] }[];
  }
  const passos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as { fotos: Foto[] }).fotos;
  const saidas = (slug: string, nome: string, qual = 0) => passos(slug, nome).map((f) => f.saida[qual]?.valor);
  const fim = (slug: string, nome: string, qual = 0) => saidas(slug, nome, qual).at(-1)!;
  const nomes = (f: Foto, fileira = 0) => f.fileiras[fileira]!.itens.map((i) => i.nome);
  const slugs = () =>
    (lab.temas.find((t: { nome: string }) => t.nome === "Circuitos Digitais")!.demonstracoes as { slug: string }[]).map((d) => d.slug);

  it("são dez demonstrações, e o texto de cada passo cabe no celular", () => {
    expect(slugs()).toHaveLength(10);
    let quantas = 0;
    for (const slug of slugs())
      for (const cena of motorDe(slug).cenas)
        for (const f of passos(slug, cena)) {
          quantas++;
          expect(f.texto.length, f.texto).toBeLessThanOrEqual(110);
        }
    expect(quantas).toBeGreaterThan(150);
  });

  it("quatro grupos cobrem os oito casos, e o maior fica de fora", () => {
    const d = "quando-o-desenho-engana";
    expect([fim(d, "sobra"), fim(d, "sobra", 1)]).toEqual(["8 de 8", "4"]);
    const escolhidos = passos(d, "sobra").at(-1)!.fileiras[1]!.itens;
    expect(escolhidos.filter((i) => !i.estado).map((i) => i.nome)).toEqual(["BD"]);
    expect(saidas(d, "empate")).toEqual(["0 de 6", "0 de 6", "6 de 6", "6 de 6"]);
    expect(fim(d, "nao", 1)).toBe("16 de 16");
  });

  it("um bit virado se conserta, e dois viram três", () => {
    const d = "o-bit-que-denuncia";
    expect(nomes(passos(d, "um")[0]!).join("")).toBe("0110011");
    expect(nomes(passos(d, "um")[1]!).join("")).toBe("0110111");
    expect(nomes(passos(d, "um").at(-1)!).join("")).toBe("0110011");
    expect([fim(d, "um"), fim(d, "um", 1)]).toEqual(["c1 e c4", "0"]);
    expect([fim(d, "dois"), fim(d, "dois", 1)]).toEqual(["c1 e c2", "3"]);
    expect(saidas(d, "paridade", 1)).toEqual(["aceito", "houve erro", "aceito"]);
    expect(saidas(d, "gray")).toEqual(["3", "1"]);
  });

  it("a tabela nos fios responde, e o zero só vale com o fio válido", () => {
    const d = "uma-torneira-para-muitos-canos";
    expect(nomes(passos(d, "oito")[0]!, 1).join("")).toBe("00010111");
    expect(saidas(d, "quatro", 1)).toEqual(["quieto", "quieto", "toca", "toca"]);
    expect(saidas(d, "exatos", 1)).toEqual(["toca", "quieto", "toca"]);
    expect(saidas(d, "pressa").map((n, i) => `${n}/${saidas(d, "pressa", 1)[i]}`)).toEqual(["2/1", "3/1", "0/1", "0/0"]);
  });

  it("a saída pisca só no passo 2, e a soma passa por sete respostas antes do 16", () => {
    const d = "o-circuito-leva-tempo";
    expect(saidas(d, "pisca")).toEqual(["1", "1", "1", "0", "1"]);
    expect(saidas(d, "conserto")).toEqual(["1", "1", "1", "1", "1"]);
    expect(fim(d, "conserto", 1)).toBe("não");
    expect(saidas(d, "soma").join(" ")).toBe("15 15 14 12 12 8 8 0 16");
    expect(passos(d, "volts").map((f) => f.fileiras[0]!.itens.map((i) => i.detalhe))).toEqual([
      ["lê 0", "lê 0"],
      ["lê 1", "não garante"],
      ["não garante", "lê 0"],
      ["lê 1", "lê 1"],
    ]);
  });

  it("a trava segue o dado, o flip-flop só olha na subida, e o JK corre", () => {
    const d = "na-hora-certa";
    expect(saidas(d, "sinal").join("")).toBe("01000011");
    expect(saidas(d, "sinal", 1).join("")).toBe("01111000");
    expect(nomes(passos(d, "corrida").at(-1)!).join("")).toBe("010101");
    expect(saidas(d, "sr")).toEqual(["1", "1", "0", "0", "não se sabe"]);
  });

  it("os contadores em fila mostram os números falsos, e a letra que chega é A", () => {
    const d = "contar-e-deslocar";
    expect(nomes(passos(d, "sobe").at(-1)!, 1).join(" ")).toBe("7 6 4 0 8");
    expect(nomes(passos(d, "desce").at(-1)!, 1).join(" ")).toBe("8 9 11 15 7");
    expect(saidas(d, "carga").join(" ")).toBe("3 4 5 6 7 3");
    expect(nomes(passos(d, "serial").at(-1)!).join("")).toBe("0100000101");
    expect(fim(d, "serial", 1)).toBe("A");
  });

  it("chegar ganha do botão, e um aperto segurado conta um só", () => {
    const d = "um-botao-so";
    const onde = passos(d, "caminho").map((f) => f.fileiras[1]!.itens.find((i) => i.estado === "atual")!.nome);
    expect(onde).toEqual(["fechada", "abrindo", "aberta", "fechando", "abrindo", "aberta"]);
    expect([fim(d, "segurado"), fim(d, "segurado", 1)]).toEqual(["3", "1"]);
    expect([fim(d, "ruido"), fim(d, "ruido", 1)]).toEqual(["3", "1"]);
    expect(
      passos(d, "ruido")
        .map((p) => nomes(p, 1)[1])
        .join(""),
    ).toBe("00011100");
  });

  it("o portão cabe em F1E0, e só a troca simultânea troca", () => {
    const d = "descrever-em-vez-de-desenhar";
    expect(fim(d, "numero")).toBe("F1E0");
    const lugares = nomes(passos(d, "portao")[0]!, 1).map(Number);
    expect(lugares.reduce((s, b, i) => s + b * 2 ** i, 0)).toBe(0xf1e0);
    expect(saidas(d, "portao", 2).slice(1)).toEqual(["abrindo", "aberta", "fechando", "fechada"]);
    expect(saidas(d, "troca")).toEqual(["ainda não", "sim", "não: ficaram iguais", "não: ficaram iguais"]);
    expect([fim(d, "trava"), fim(d, "trava", 1)]).toEqual(["0", "1"]);
  });

  it("o placar mostra 9 quando entra 12, e as duas contas chegam a 1 e 3", () => {
    const d = "pecas-que-ja-vem-prontas";
    expect(saidas(d, "placar", 1)).toEqual(["7", "2", "8", "9"]);
    expect(fim(d, "soma")).toBe("13");
    expect(nomes(passos(d, "converte").at(-1)!, 1)).toEqual(["0001", "0011"]);
    expect(fim(d, "maior")).toBe("o primeiro");
    for (const [i, f] of passos(d, "maior").slice(0, 2).entries())
      expect(f.texto).toMatch(i ? /1 e 1\.$/ : /^0110 contra 0101\. .*0 e 0\.$/);
  });

  it("gravar não traz o 1 de volta, e apagar leva o bloco", () => {
    const d = "onde-os-bits-dormem";
    expect(saidas(d, "porcima")).toEqual(["11111111", "11111111", "11110000", "10100000", "10100000", "11111111", "11110000"]);
    expect(nomes(passos(d, "porcima").at(-1)!)[1]).toBe("11111111");
    expect([fim(d, "outrolugar"), fim(d, "outrolugar", 1)]).toEqual(["nenhuma", "3"]);
    expect(fim(d, "esquece", 1)).toBe("1 de 2");
    expect([fim(d, "chips"), fim(d, "chips", 1)]).toEqual(["8", "2"]);
  });
});

describe("Teoria dos Números", () => {
  interface Foto {
    texto: string;
    saida: { nome: string; valor: string }[];
    fileiras: { nome: string; itens: { nome: string; detalhe: string; estado: string }[] }[];
  }
  const passos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as { fotos: Foto[] }).fotos;
  const saidas = (slug: string, nome: string, qual = 0) => passos(slug, nome).map((f) => f.saida[qual]?.valor);
  const fim = (slug: string, nome: string, qual = 0) => saidas(slug, nome, qual).at(-1)!;
  const nomes = (f: Foto, fileira = 0) => f.fileiras[fileira]!.itens.map((i) => i.nome);
  const slugs = () =>
    (lab.temas.find((t: { nome: string }) => t.nome === "Teoria dos Números")!.demonstracoes as { slug: string }[]).map((d) => d.slug);

  it("são dez demonstrações, e o texto de cada passo cabe no celular", () => {
    expect(slugs()).toHaveLength(10);
    let quantas = 0;
    for (const slug of slugs())
      for (const cena of motorDe(slug).cenas)
        for (const f of passos(slug, cena)) {
          quantas++;
          expect(f.texto.length, f.texto).toBeLessThanOrEqual(110);
        }
    expect(quantas).toBeGreaterThan(140);
  });

  it("os selos somam o valor, o palpite cai no 40, e o passo dos cavalos falha em 2", () => {
    const d = "dominos";
    for (const f of passos(d, "selos").slice(1)) expect(nomes(f, 1).reduce((s, n) => s + Number(n), 0)).toBe(Number(f.saida[0]!.valor));
    expect(saidas(d, "palpite")).toEqual(["1", "2", "3", "21", "40", "40"]);
    expect(fim(d, "palpite", 1)).toBe("não");
    expect(saidas(d, "cavalos", 1)).toEqual(["não se usa", "2", "1", "0"]);
  });

  it("mil dias caem na sexta, o resto nunca é negativo, e quadrado não deixa 2 por 3", () => {
    const d = "o-que-sobra";
    expect(
      passos(d, "dias")
        .at(-1)!
        .fileiras[0]!.itens.find((i) => i.estado === "atual")!.nome,
    ).toBe("sexta");
    expect([fim(d, "negativo"), fim(d, "negativo", 1)]).toEqual(["−4", "3"]);
    expect(fim(d, "quadrados")).toBe("0 e 1");
  });

  it("o 156 é 312 na base 7 e 9C na 16, e os algarismos testam o 9 e o 11", () => {
    const d = "o-mesmo-numero-outras-roupas";
    expect(fim(d, "sete", 1)).toBe((156).toString(7));
    expect(fim(d, "hexa")).toBe("9C");
    expect([fim(d, "nove"), fim(d, "nove", 1)]).toEqual(["18", String(8523 % 9)]);
    expect(saidas(d, "onze")).toEqual(["3", "−4", "−2", "−11"]);
    expect(9273 % 11).toBe(0);
  });

  it("o ladrilho tem 18, a combinação dá sempre 18, e Fibonacci leva nove divisões", () => {
    const d = "a-maior-medida-comum";
    expect(fim(d, "ladrilho", 1)).toBe("18");
    expect(saidas(d, "volta")).toEqual(["18", "18", "18"]);
    expect([fim(d, "teimoso"), fim(d, "teimoso", 1)]).toEqual(["9", "5"]);
  });

  it("o crivo deixa os dez primos até 30, e o produto dos pedaços não muda", () => {
    const d = "os-tijolos";
    const ficam = passos(d, "crivo")
      .at(-1)!
      .fileiras[0]!.itens.filter((i) => i.estado === "pronto");
    expect(ficam.map((i) => i.nome).join(" ")).toBe("2 3 5 7 11 13 17 19 23 29");
    expect(saidas(d, "crivo")).toEqual(["0", "14", "18", "19", "19"]);
    expect(new Set(saidas(d, "quebra", 1))).toEqual(new Set(["360"]));
    expect(nomes(passos(d, "quebra").at(-1)!).join(" ")).toBe("2 2 2 3 3 5");
    expect(nomes(passos(d, "escapa").at(-1)!, 1)).toEqual(["59", "509"]);
  });

  it("o 105 não se paga, só um par de ingressos existe, e sobram 4 litros", () => {
    const d = "troco-exato";
    expect([fim(d, "da", 1), fim(d, "naoda", 1)]).toEqual(["sim", "não"]);
    expect(new Set(saidas(d, "ingressos"))).toEqual(new Set(["84"]));
    expect(saidas(d, "ingressos", 1).filter((x) => x === "sim")).toHaveLength(1);
    expect(nomes(passos(d, "baldes").at(-1)!)).toEqual(["4", "0"]);
    expect([fim(d, "baldes"), fim(d, "baldes", 1)]).toEqual(["2 vezes", "2 vezes"]);
  });

  it("7 elevado a 222 termina em 9, e o corte muda o módulo", () => {
    const d = "a-conta-do-relogio";
    expect(nomes(passos(d, "ultimo").at(-1)!).join("")).toBe("17931");
    expect(fim(d, "ultimo", 1)).toBe(String(7n ** 222n % 10n));
    expect(saidas(d, "tabela", 1)).toEqual(["não tem", "não tem", "5", "4"]);
    expect(saidas(d, "corte", 1)).toEqual(["sim", "não", "sim"]);
  });

  it("as potências voltam em 6 e em 3, e a conta rápida acerta", () => {
    const d = "potencias-que-voltam";
    expect([fim(d, "tres"), fim(d, "dois")]).toEqual(["6 passos", "3 passos"]);
    expect(fim(d, "cem")).toBe(String(2n ** 100n % 13n));
    expect([fim(d, "rapida"), fim(d, "rapida", 1)]).toEqual(["5", String(3n ** 13n % 7n)]);
    const usadas = passos(d, "rapida")
      .at(-1)!
      .fileiras[0]!.itens.filter((i) => i.estado === "pronto");
    expect(usadas.map((i) => i.detalhe)).toEqual(["a 1", "a 4", "a 8"]);
  });

  it("três restos deixam só o 23, e as pistas que brigam não deixam nenhum", () => {
    const d = "tres-pistas-um-numero";
    expect(saidas(d, "soldados")).toEqual(["105", "35", "7", "1"]);
    expect(nomes(passos(d, "soldados").at(-1)!)).toEqual(["23"]);
    expect([fim(d, "mistura"), fim(d, "mistura", 1)]).toEqual(["233", "23"]);
    expect(saidas(d, "brigam")).toEqual(["…", "9 e 21", "nenhum"]);
  });

  it("a mensagem volta, a chave d nunca vai à praça, e o mdc abre as duas", () => {
    const d = "um-cadeado-aberto-na-praca";
    expect(42n ** 5n % 247n).toBe(74n);
    expect(nomes(passos(d, "mandar").at(-1)!)).toEqual(["74", "42"]);
    const fabrica = passos(d, "fabricar").at(-1)!;
    expect([nomes(fabrica), nomes(fabrica, 1)]).toEqual([
      ["247", "5"],
      ["13", "19", "216", "173"],
    ]);
    expect([fim(d, "primo"), fim(d, "primo", 1)]).toEqual(["13", "2"]);
    expect(nomes(passos(d, "livro")[1]!)).toEqual([String(10n ** 5n % 247n), String(20n ** 5n % 247n)]);
  });
});

describe("Sistemas Operacionais", () => {
  interface Foto {
    texto: string;
    saida: { nome: string; valor: string }[];
    fileiras: { nome: string; itens: { nome: string; detalhe: string; estado: string }[] }[];
  }
  const passos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as { fotos: Foto[] }).fotos;
  const saidas = (slug: string, nome: string, qual = 0) => passos(slug, nome).map((f) => f.saida[qual]?.valor);
  const fim = (slug: string, nome: string, qual = 0) => saidas(slug, nome, qual).at(-1)!;
  const nomes = (f: Foto, fileira = 0) => f.fileiras[fileira]!.itens.map((i) => i.nome);
  const slugs = () =>
    (lab.temas.find((t: { nome: string }) => t.nome === "Sistemas Operacionais")!.demonstracoes as { slug: string }[]).map((d) => d.slug);

  it("são dez demonstrações, e o texto de cada passo cabe no celular", () => {
    expect(slugs()).toHaveLength(10);
    let quantas = 0;
    for (const slug of slugs())
      for (const cena of motorDe(slug).cenas)
        for (const f of passos(slug, cena)) {
          quantas++;
          expect(f.texto.length, f.texto).toBeLessThanOrEqual(110);
        }
    expect(quantas).toBeGreaterThan(230);
  });

  it("juntar antes de pedir poupa a porta, e a cópia não muda o original", () => {
    const d = "pedir-ao-dono-da-casa";
    expect(saidas(d, "porta", 1)).toEqual(["1.048.576", "10.486", "256", "16"]);
    expect(passos(d, "copia").map((f) => nomes(f)[0])).toEqual(["1", "1", "1", "1", "1"]);
    expect(nomes(passos(d, "copia")[2]!, 1)).toEqual(["2"]);
    expect(saidas(d, "encerrar")).toEqual(["ainda não", "sim", "não"]);
  });

  it("o C começa em 16 sem envelhecer e em 12 envelhecendo", () => {
    const d = "quem-e-o-proximo-e-quem-nunca-e";
    expect(nomes(passos(d, "fixa").at(-1)!, 1).join("")).toBe("AABBDDDDAABBAABBCCCC");
    expect(nomes(passos(d, "envelhece").at(-1)!, 1).join("")).toBe("AABBDDDDAABBCCAABBCC");
    expect([fim(d, "fixa", 1), fim(d, "envelhece", 1)]).toEqual(["16", "12"]);
    const doC = passos(d, "envelhece").map((f) => f.fileiras[0]!.itens.find((i) => i.nome === "C")!.detalhe.replace("prioridade ", ""));
    expect(doC.join(" ")).toBe("1 1 2 2 3 3 4 1 1 2 acabou");
    expect(passos(d, "sorteio")[1]!.fileiras[0]!.itens.map((i) => i.detalhe)).toEqual(["5 vezes", "1 vez", "4 vezes"]);
    expect([1, 2, 3].map((k) => fim(d, "sorteio", k))).toEqual(["50%", "30%", "20%"]);
    expect(saidas(d, "marte")).toEqual(["simples", "simples", "média", "simples", "importante"]);
  });

  it("sem tranca, duas somas dão 1; com ela, 2; e só 2 de 20 ordens acertam", () => {
    const d = "um-mais-um-deu-um";
    expect([fim(d, "ruim"), fim(d, "tranca")]).toEqual(["1", "2"]);
    expect(
      saidas(d, "tranca", 1)
        .map((x) => x!.at(-1))
        .join(""),
    ).toBe("m11111m2222m");
    expect([saidas(d, "todas"), saidas(d, "todas", 1)]).toEqual([
      ["20", "1.680"],
      ["2", "6"],
    ]);
    for (const f of passos(d, "fila")) expect(Number(f.saida[0]!.valor) + Number(f.saida[1]!.valor)).toBe(3);
    expect(saidas(d, "aviso", 1)).toEqual(["não", "não", "não", "sim", "não"]);
  });

  it("a ordem trocada trava, a combinada não, e o banqueiro acha Q, P, R", () => {
    const d = "voce-primeiro-nao-voce-primeiro";
    expect(saidas(d, "trocada", 1)).toEqual(["não", "não", "não", "não", "sim"]);
    expect([fim(d, "combinada"), fim(d, "combinada", 1)]).toEqual(["2", "não"]);
    expect([saidas(d, "encerrar"), saidas(d, "encerrar", 1)]).toEqual([
      ["0", "2", "5", "4"],
      ["sim", "sim", "não", "não"],
    ]);
    const ordem = passos(d, "segura").flatMap((f) => f.fileiras[0]!.itens.filter((i) => i.estado === "atual").map((i) => i.nome));
    expect(ordem).toEqual(["Q", "P", "R"]);
    expect([fim(d, "segura", 1), fim(d, "insegura", 1)]).toEqual(["sim", "não"]);
  });

  it("mais memória dá mais faltas na fila, e quatro páginas em volta fazem um degrau", () => {
    const d = "quem-sai-para-o-proximo-entrar";
    expect([fim(d, "tres", 1), fim(d, "quatro", 1)]).toEqual(["9", "10"]);
    expect(saidas(d, "favorito", 1)).toEqual(["10", "9", "8", "7"]);
    expect(nomes(passos(d, "degrau").at(-1)!)).toEqual(["40", "40", "4", "4"]);
  });

  it("apagar os dois nomes solta os blocos e deixa o texto lá", () => {
    const d = "o-nome-nao-e-o-arquivo";
    const p = passos(d, "nomes");
    expect(saidas(d, "nomes")).toEqual(["0", "2", "2", "2", "0", "1"]);
    expect(nomes(p[4]!, 2).slice(0, 2)).toEqual(['"bom "', '"dia"']);
    expect(p[4]!.fileiras[1]!.itens).toHaveLength(0);
    expect(nomes(p[5]!, 2).slice(0, 2)).toEqual(['"oi"', '"dia"']);
    expect(saidas(d, "porcima")[0]).toBe("perde os dois");
  });

  it("a regra fixa perde um prazo, a do prazo não perde, e separar custa 8 trocas", () => {
    const d = "como-se-monta-um-sistema";
    const letras = (c: string) => nomes(passos(d, c).at(-1)!).join("").replaceAll("…", ".");
    expect(letras("fixa")).toBe("AABBBAABBBAAB.BAABBBAABBBAABBBAABB.");
    expect(letras("prazo")).toBe("AABBBBAABBBBAABAABBBAABBBBAABBAABB.");
    expect([fim(d, "fixa", 1), fim(d, "prazo", 1)]).toEqual(["1", "0"]);
    expect(saidas(d, "lote")).toEqual(["…", "20", "…", "29"]);
    expect(saidas(d, "nucleo", 1)).toEqual(["2", "8", "8", "2", "8"]);
  });

  it("cada pedido errado cai pelo motivo certo, e juntar os buracos faz caber", () => {
    const d = "um-pedaco-para-cada-parte";
    expect(saidas(d, "traduzir", 1)).toEqual(["1450", "4899", "erro: passou do limite", "erro: não pode", "erro: segmento não existe"]);
    expect(saidas(d, "buracos", 1)).toEqual(["não", "não", "não", "sim"]);
    expect([fim(d, "buracos"), fim(d, "buracos", 2)]).toEqual(["450", "350"]);
    expect(saidas(d, "dividir", 1)).toEqual(["1.700", "17.000", "8.900"]);
    expect(saidas(d, "disco", 1)).toEqual(["2", "4", "0,2"]);
  });

  it("o endereço volta inteiro, e a coluna perde um milhão de traduções", () => {
    const d = "a-tabela-que-nao-cabe";
    expect(nomes(passos(d, "cortar").at(-1)!)).toEqual(["1", "3", "37"]);
    expect(fim(d, "cortar")).toBe("4.206.629");
    expect(saidas(d, "niveis", 1)).toEqual(["4.096 KB", "4 KB", "8 KB", "16 KB"]);
    expect(saidas(d, "tlb", 1)).toEqual(["1.954", "1.000.000", "2.938", "4"]);
    expect(nomes(passos(d, "tamanho").at(-1)!)).toEqual(["8.704", "5.120", "4.096", "5.120", "32.896"]);
    expect(saidas(d, "quadros", 2)).toEqual(["42", "6", "44"]);
  });

  it("o elevador anda menos, a 95 passa fome com o mais perto, e 4 lugares perdem um", () => {
    const d = "quem-fala-com-o-aparelho";
    expect(["chegada", "perto", "elevador", "subida"].map((c) => fim(d, c, 1))).toEqual(["295", "145", "131", "165"]);
    expect([fim(d, "fomeperto", 1), fim(d, "fomeelevador", 1)]).toEqual(["8", "1"]);
    expect([fim(d, "area4", 1), fim(d, "area6", 1)]).toEqual(["1", "0"]);
  });
});

/* Os números de Pensamento Computacional, refeitos por outro caminho a partir do enunciado. */
describe("Pensamento Computacional", () => {
  interface Foto {
    texto: string;
    saida: { nome: string; valor: string }[];
    fileiras: { nome: string; itens: { nome: string; detalhe: string; estado: string }[] }[];
    desenho: { nos: { nome: string; estado: string }[] } | null;
  }
  const passos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as { fotos: Foto[] }).fotos;
  const fim = (slug: string, nome: string, qual = 0) => passos(slug, nome).at(-1)!.saida[qual]!.valor;

  it("o robô para onde falta medida, e a água que sobra é a pedida menos a tigela", () => {
    expect(fim("rapido-e-sem-juizo", "lia")).toBe("2 de 5");
    expect(fim("rapido-e-sem-juizo", "reescrita")).toBe("5 de 5");
    expect(passos("rapido-e-sem-juizo", "litros").at(-1)!.fileiras[0]!.itens[1]!.detalhe).toBe(`${300 - 5} l`);
    expect([fim("rapido-e-sem-juizo", "par")]).toEqual(["sim"]);
  });

  it("o mutirão leva o caminho mais comprido, e sem a secagem o papel promete duas horas a menos", () => {
    const caminho = 1 + 1 + 1 + 2 + 1;
    expect(fim("partir-o-problema", "mutirao", 1)).toBe(`${caminho} h`);
    expect(fim("partir-o-problema", "esquecida", 1)).toBe(`${caminho - 2} h`);
    expect(fim("partir-o-problema", "tinta")).toBe(`${6 * 1.5 * 2} m², ${Math.ceil((6 * 1.5 * 2) / 10)} latas`);
    const fica = (cena: string) =>
      passos("partir-o-problema", cena)
        .at(-1)!
        .fileiras[0]!.itens.map((i) => i.detalhe === "fica");
    expect(fica("tinta")).toEqual([true, true, true, false, false]);
    expect(fica("idade")).toEqual([false, false, false, true, false]);
  });

  it("a escala andada semana por semana dá o mesmo vizinho que o resto", () => {
    const andar = (semana: number, lista: number[]) => {
      let i = 0;
      for (let s = 1; s < semana; s++) i = i === lista.length - 1 ? 0 : i + 1;
      return String(lista[i]);
    };
    const predio = [11, 12, 21, 22, 31];
    expect(["trinta", "ponta", "entrou"].map((c) => fim("achar-o-que-se-repete", c, 1))).toEqual([
      andar(38, predio),
      andar(5, predio),
      andar(38, [...predio, 32]),
    ]);
    expect(fim("achar-o-que-se-repete", "maior")).toBe("9");
    let pior = 0;
    for (let x = 1; x <= 100; x++) {
      let [a, b, n] = [1, 100, 0];
      for (let m = 0; m !== x;) {
        m = (a + b) >> 1;
        n++;
        if (m < x) a = m + 1;
        else b = m - 1;
      }
      pior = Math.max(pior, n);
    }
    expect(passos("achar-o-que-se-repete", "meio").at(-1)!.fileiras[0]!.itens).toHaveLength(pior);
  });

  it("a foto aberta pesa nove vezes o arquivo, e 64 GB são 59,6 GiB", () => {
    expect(fim("do-clique-ao-resultado", "foto", 1)).toBe(`${(4000 * 3000 * 3) / 1e6} MB de pontos`);
    expect(fim("do-clique-ao-resultado", "trinta", 1)).toBe("1.080 MB");
    expect(fim("do-clique-ao-resultado", "pendrive", 1)).toBe((64e9 / 2 ** 30).toFixed(1).replace(".", ","));
    expect(passos("do-clique-ao-resultado", "lento")[3]!.saida.map((s) => s.valor)).toEqual(["11 de 8 GB", "3 GB"]);
    expect(fim("do-clique-ao-resultado", "energia")).toBe("2");
  });

  it("linha antes de coluna: o olho é preto, e o par trocado é branco", () => {
    expect([fim("uma-imagem-e-uma-tabela", "olho", 2), fim("uma-imagem-e-uma-tabela", "trocado", 2)]).toEqual(["preto", "branco"]);
    const nariz = passos("uma-imagem-e-uma-tabela", "nariz");
    expect(nariz[2]!.desenho!.nos.filter((n) => n.estado.includes("cor-255-0-0"))).toHaveLength(1);
    expect(nariz[3]!.desenho!.nos.filter((n) => n.estado.includes("cor-255-0-0"))).toHaveLength(0);
  });

  it("o laranja perde por um, o sinal trocado perde o último, e o tabuleiro pinta cinco de nove", () => {
    const saida = (cena: string) =>
      passos("mandar-repetir-e-mandar-escolher", cena)
        .at(-1)!
        .fileiras[1]!.itens.map((i) => i.nome);
    expect(saida("inverter")).toEqual(["0, 255, 255", "0, 127, 255", "155, 155, 155", "0, 0, 0"]);
    expect(saida("destaque")).toEqual(["255, 0, 0", "128, 128, 128", "100, 100, 100", "255, 255, 255"]);
    expect([fim("mandar-repetir-e-mandar-escolher", "soma", 1), fim("mandar-repetir-e-mandar-escolher", "porum", 1)]).toEqual([
      String((4 * 5) / 2),
      String((3 * 4) / 2),
    ]);
    const pintados = passos("mandar-repetir-e-mandar-escolher", "tabuleiro").at(-1)!.desenho!.nos;
    expect(pintados.filter((n) => n.estado.includes("cor-0-0-0"))).toHaveLength(5);
  });

  it("o teto da espera decide quem passa, e as duas medidas não concordam", () => {
    expect([fim("fora-da-computacao", "tres"), fim("fora-da-computacao", "dois")]).toEqual(["Caio", "Beto"]);
    expect(
      passos("fora-da-computacao", "grupos")
        .at(-1)!
        .saida.map((s) => s.valor),
    ).toEqual(["10%", "5%", "30%"]);
    const ultima = passos("fora-da-computacao", "medidas").at(-1)!;
    expect(ultima.saida.map((s) => s.valor)).toEqual(["60% e 60%", "40% e 10%"]);
    for (const grupo of ["Grupo A", "Grupo B"]) {
      const caixas = ultima.fileiras.filter((f) => f.nome.startsWith(grupo)).flatMap((f) => f.itens);
      expect(caixas).toHaveLength(4);
      expect(caixas.reduce((t, i) => t + Number(i.nome), 0)).toBe(100);
    }
  });
});

/* Os números de Sistemas de Informação e Sociedade, refeitos por outro caminho a partir do enunciado. */
describe("Sistemas de Informação e Sociedade", () => {
  interface Foto {
    saida: { nome: string; valor: string }[];
    fileiras: { nome: string; itens: { nome: string; detalhe: string; estado: string }[] }[];
  }
  const passos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as { fotos: Foto[] }).fotos;
  const fim = (slug: string, nome: string, qual = 0) => passos(slug, nome).at(-1)!.saida[qual]!.valor;
  const regua = (slug: string, nome: string) =>
    (motorDe(slug).rodar(nome) as unknown as { fotos: { rotulo: string; ys: number[] }[] }).fotos;

  it("o aviso leva 140 minutos, e tirar os combinados poupa mais que trocar o telefone", () => {
    const minutos = ["dia", "automatica", "combinado", "dois"].map((c) => fim("o-caderno-o-radio-e-o-computador", c));
    expect(minutos).toEqual([5 + 60 + 35 + 20 * 2, 5 + 60 + 35 + 1, 5 + 20 * 2, 5 + 1].map(String));
    expect(fim("o-caderno-o-radio-e-o-computador", "previsao")).toBe("40 cm por hora");
  });

  it("faltam as casas 3 e 6, e uma terceira casa leva a média do Porto a 60", () => {
    expect(fim("a-mesma-cheia-quatro-perguntas", "falta")).toBe("3 e 6");
    expect(fim("a-mesma-cheia-quatro-perguntas", "media")).toBe("5 min e 40 min");
    expect(fim("a-mesma-cheia-quatro-perguntas", "cem")).toBe("60 min");
    expect(
      passos("a-mesma-cheia-quatro-perguntas", "ese")
        .at(-1)!
        .fileiras[0]!.itens.map((i) => i.detalhe),
    ).toEqual(["60 min", "15 min", "20 min"]);
  });

  it("no preço que empata, um prazo inteiro ficando custa o mesmo que sair", () => {
    for (const [cena, sair] of [
      ["papel", 960],
      ["arquivo", 120],
    ] as const)
      for (const f of regua("quem-tem-escolha", cena)) {
        const m = Number.parseInt(f.rotulo);
        expect(f.ys[0]! * m).toBeCloseTo(100 * m + sair);
      }
    const empate = regua("quem-tem-escolha", "decide").find((f) => f.ys[0] === f.ys[1]);
    expect(empate?.rotulo).toContain("150");
  });

  it("sem energia sobram dois caminhos, e a ordem da fila não muda o total", () => {
    expect(["energia", "internet", "duas"].map((c) => fim("o-que-precisa-estar-de-pe", c, 1))).toEqual(["2 de 4", "2 de 4", "1 de 4"]);
    expect([fim("o-que-precisa-estar-de-pe", "cadastro"), fim("o-que-precisa-estar-de-pe", "perigo")]).toEqual(["120", "120"]);
    expect(fim("o-que-precisa-estar-de-pe", "perigo", 1)).toBe("todas, em 16 s");
  });

  it("um número escondido volta pelo total, e dois não", () => {
    const visto = 41 + 28 + 17 + 0 + 6;
    expect(fim("o-formulario-pergunta-quem-voce-e", "uma")).toBe(String(visto + 3));
    expect(["uma", "juntar", "duas", "perto"].map((c) => fim("o-formulario-pergunta-quem-voce-e", c, 1))).toEqual([
      `sim: ${visto + 3 - visto}`,
      "sim: 3",
      "não, só a soma",
      "não",
    ]);
  });

  it("as casas somam 100 por grupo, e o rádio no lugar errado aumenta a distância", () => {
    const S = "o-que-os-numeros-contam-e-escondem";
    expect(fim(S, "separa")).toBe(`${String((100 * (72 + 12 + 27 + 42)) / 200).replace(".", ",")}%`);
    expect([fim(S, "separa", 1), fim(S, "baixo"), fim(S, "cima")]).toEqual(["84% e 69%", "90% e 90%", "92% e 72%"]);
    expect([fim(S, "baixo", 1), fim(S, "cima", 1)]).toEqual(["0 pontos", "20 pontos"]);
    for (const { itens } of passos(S, "separa")[0]!.fileiras)
      expect(itens.reduce((t, i) => t + Number(i.nome.split(" de ")[1]), 0)).toBe(100);
  });

  it("sorteando todos os pares, a chance de espécies diferentes é a da tela", () => {
    const chance = (vistos: number[]) => {
      const bichos = vistos.flatMap((n, k) => Array<number>(n).fill(k));
      let dif = 0;
      for (const a of bichos) for (const b of bichos) if (a !== b) dif++;
      return (dif / bichos.length ** 2).toFixed(2).replace(".", ",");
    };
    const S = "o-rio-tambem-faz-parte";
    expect(["mata", "grama", "duas"].map((c) => fim(S, c, 1))).toEqual([chance([25, 25, 25, 25]), chance([85, 5, 5, 5]), chance([50, 50])]);
    expect(
      passos(S, "terreno")
        .at(-1)!
        .fileiras[0]!.itens.map((i) => i.detalhe),
    ).toEqual(["100 m³", "200 m³", "450 m³"]);
  });

  it("durar divide a fabricação, e a troca empata em cinco anos ou em um", () => {
    const S = "o-aparelho-tem-antes-e-depois";
    expect(regua(S, "celular").map((f) => f.ys[0])).toEqual([65, 35, 25, 20, 17, 15]);
    const empate = (cena: string) =>
      regua(S, cena)
        .filter((f) => f.ys[0] === f.ys[1])
        .map((f) => f.rotulo);
    expect([empate("limpa"), empate("suja")]).toEqual([["5 anos"], ["1 ano"]]);
    expect(regua(S, "sensor").at(-1)!.ys[0]).toBeCloseTo((5 * 24 * 365) / 1000);
  });

  it("três exigências deixam cinco de oito na chuva, e trocar a ordem não deixa ninguém", () => {
    const S = "direitos-antes-do-cadastro";
    expect(["juntas", "uma"].map((c) => fim(S, c, 1))).toEqual(["5 de 8", "1 de 8"]);
    expect(fim(S, "ordem")).toBe("0 de 8");
    for (const cena of ["juntas", "uma"]) {
      const fora = passos(S, cena)
        .at(-1)!
        .fileiras[0]!.itens.filter((i) => i.estado === "marcado");
      expect(fora).toHaveLength(Number.parseInt(fim(S, cena, 1)));
    }
  });

  it("a média inventa 2.400 de dívida só para quem parou de trabalhar", () => {
    const S = "quando-o-sistema-erra-com-alguem";
    expect(["fausto", "igual", "janeiro"].map((c) => fim(S, c))).toEqual(["R$ 2.400", "R$ 0", "R$ 0"]);
    expect(["fausto", "igual", "janeiro"].map((c) => fim(S, c, 1))).toEqual(["R$ 0", "R$ 0", "R$ 0"]);
  });
});

describe("os números de Tempo, Mudança e Carreira", () => {
  const passos = (slug: string, cena: string) =>
    (
      motorDe(slug).rodar(cena) as unknown as {
        fotos: { texto: string; fileiras: { itens: { nome: string; detalhe: string; estado: string }[] }[]; saida: { valor: string }[] }[];
      }
    ).fotos;
  const regua = (slug: string, cena: string) =>
    (motorDe(slug).rodar(cena) as unknown as { fotos: { rotulo: string; ys: number[] }[] }).fotos;
  const fim = (slug: string, cena: string, n = 0) => String(passos(slug, cena).at(-1)!.saida[n]!.valor);

  it("300 minutos: a ordem decide o que cabe", () => {
    const S = "o-dia-nao-cabe";
    expect(["importancia", "chegada", "interrupcao"].map((c) => fim(S, c))).toEqual(["30 min", "45 min", "0 min"]);
    const depois = (c: string) =>
      passos(S, c)
        .at(-1)!
        .fileiras[0]!.itens.filter((i) => i.estado === "marcado")
        .map((i) => i.nome);
    expect(depois("importancia")).toEqual(["mensagens", "vitrine"]);
    expect(depois("chegada")).toEqual(["convite"]);
    expect(depois("interrupcao")).toEqual(["estudar", "vitrine"]);
    expect([fim(S, "historia"), fim(S, "historia", 1)]).toEqual(["130 min", "20 min"]);
  });

  it("anotar piora na primeira semana e volta ao tempo de antes na quarta", () => {
    const S = "ninguem-pediu-esta-mudanca";
    const horas = [40 * 3, 38 * 7, 41 * 5, 42 * 3].map((m) => (m / 60).toFixed(1).replace(".", ","));
    const ditas = passos(S, "piora")
      .slice(1, 5)
      .map((f) => f.saida[0]!.valor.replace("≈ ", ""));
    expect(ditas).toEqual(horas);
    const onde = passos(S, "dois")[2]!.fileiras[0]!.itens.map((i) => i.detalhe);
    expect(onde.filter((o) => o !== "só no computador")).toHaveLength(4);
    expect(onde.filter((o) => o !== "só no caderno")).toHaveLength(4);
  });

  it("o peso de trabalhar perto troca quem fica na frente", () => {
    const S = "para-onde-eu-vou-daqui";
    expect(regua(S, "perto").map((f) => f.ys)).toEqual([1, 2, 3, 4, 5].map((p) => [21 + 2 * p, 14 + 4 * p]));
    expect(regua(S, "falta").map((f) => f.ys[0])).toEqual([23, 25, 27, 29, 31]);
  });

  it("mudar o peso depois troca a pessoa, e 90% de acerto escondem 40% de erro", () => {
    const S = "o-que-a-tela-conta-de-voce";
    const dois = passos(S, "peso");
    expect([dois[1]!.saida[1]!.valor, dois[3]!.saida[1]!.valor]).toEqual(["32,3 e 32,7", "42,3 e 34,7"]);
    expect([fim(S, "triagem"), fim(S, "triagem", 1)]).toEqual(["10%", "2,5% e 40%"]);
  });

  it("sobram 4.950 etiquetas, e uma pessoa muda a porcentagem", () => {
    const S = "a-ideia-que-ja-existia";
    expect(fim(S, "folha", 1)).toBe((5 * 1000 - 5 * 10).toLocaleString("pt-BR"));
    expect(["abrir", "tres", "uso"].map((c) => fim(S, c))).toEqual(["1", "50% ou 75%", "2"]);
  });

  it("a tinta barata empata em 15 meses, ou com o descarte a 240", () => {
    const S = "quem-paga-a-conta-da-decisao";
    const empate = (c: string) =>
      regua(S, c)
        .filter((f) => f.ys[0] === f.ys[1])
        .map((f) => f.rotulo);
    expect([empate("meses"), empate("descarte"), empate("quem")]).toEqual([["15 meses"], ["R$ 240"], ["5 min"]]);
  });
});

describe("os números de Ler em inglês", () => {
  const passos = (slug: string, cena: string) =>
    (
      motorDe(slug).rodar(cena) as unknown as {
        fotos: { texto: string; fileiras: { itens: { nome: string; detalhe: string; estado: string }[] }[]; saida: { valor: string }[] }[];
      }
    ).fotos;
  const D = "ler-documentacao-em-ingles";
  const L = "um-livro-curto-em-outra-lingua";
  const fim = (slug: string, cena: string) =>
    passos(slug, cena)
      .at(-1)!
      .saida.map((s) => s.valor);

  it("a função inventada completa com zeros e nunca corta", () => {
    const sai = passos(D, "exemplo")
      .at(-1)!
      .fileiras.map((f) => f.itens[1]!.nome);
    const pad = (t: string, n: number) => "0".repeat(Math.max(0, n - t.length)) + t;
    expect(sai).toEqual([pad("7", 3), pad("42", 5), pad("1234", 2)].map((t) => `“${t}”`));
  });

  it("três perguntas abrem três partes da página", () => {
    expect(fim(D, "titulo")).toEqual(["3", "3"]);
  });

  it("três palavras novas, quatro encontros: três seguem, e um vai ao dicionário", () => {
    const novas = new Set(
      passos(L, "seguir")
        .at(-1)!
        .fileiras[0]!.itens.map((i) => i.nome),
    );
    expect([novas.size, ...fim(L, "seguir")]).toEqual([3, "3", "1"]);
  });

  it("dois cartões e uma palavra que passa", () => {
    expect(fim(L, "guardar")).toEqual(["2", "1"]);
  });

  it("numa página de 300 palavras, só 3 novas passam dos 98%", () => {
    const pc = [18, 9, 3].map((n) => ((300 - n) / 300) * 100);
    expect(fim(L, "serve")).toEqual([pc.map((p) => `${Math.round(p)}%`).join(", ")]);
    expect(pc.filter((p) => p >= 98)).toHaveLength(1);
  });
});

describe("Probabilidade", () => {
  type Foto = { rotulo: string; texto: string; conta: string[]; barras: { valor: string }[]; ys: number[] };
  const regua = (slug: string, cena: string) => (motorDe(slug).rodar(cena) as unknown as { fotos: Foto[] }).fotos;
  const em = (slug: string, cena: string, rotulo: string) => {
    const foto = regua(slug, cena).find((f) => f.rotulo === rotulo);
    if (!foto) throw new Error(`${slug}/${cena}: não há "${rotulo}"`);
    return foto;
  };
  const texto = (slug: string) =>
    fs.readFileSync(`${CONTENT}/learn-tech/disciplinas-paginas/probabilidade/${slug}/resumo.md`, "utf8").replace(/\r\n/g, "\n");
  const pt = (n: number, casas = 1) => n.toFixed(casas).replace(".", ",");
  const dados = [1, 2, 3, 4, 5, 6];
  const pares = dados.flatMap((a) => dados.map((b) => [a, b] as const));
  // Sorteio com semente, para comparar a conta com muitas repetições.
  const sorteador = (semente: number) => {
    let a = semente;
    return () => {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), a | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32;
    };
  };

  it("cada passo cabe na tela, e as barras cabem no trilho", () => {
    const paginas: [string, string[]][] = [
      ["vinte-e-tres-pessoas-numa-sala", ["sala", "dados", "codigo"]],
      ["sabendo-disso-muda", ["casos", "muitas", "serie"]],
      ["o-teste-deu-positivo", ["antes", "falso", "seguidos"]],
      ["quanto-da-em-media", ["figurinhas", "rifa", "chapeu"]],
      ["quanto-isso-balanca", ["onibus", "tarefas", "longe"]],
      ["quatro-moldes", ["aviao", "pedidos", "copias"]],
      ["o-onibus-que-nunca-chega", ["ponto", "memoria", "pacote"]],
      ["somando-muitos", ["moedas", "dados", "pesquisa"]],
      ["uma-familia-de-curvas", ["loja", "fila", "peca"]],
      ["transformar-o-acaso", ["area", "fabrica", "maior"]],
    ];
    let vistas = 0;
    for (const [slug, cenas] of paginas)
      for (const cena of cenas) {
        const r = motorDe(slug).rodar(cena) as unknown as { inicio: number; fotos: (Foto & { barras: { largura: number }[] })[] };
        expect(r.inicio, `${slug}/${cena}`).toBeGreaterThanOrEqual(0);
        for (const f of r.fotos) {
          vistas++;
          expect(`${f.rotulo}. ${f.texto}`.length, f.texto).toBeLessThanOrEqual(135);
          for (const c of f.conta) expect(c.length, c).toBeLessThanOrEqual(36);
          for (const b of f.barras) expect(b.largura >= 0 && b.largura <= 1.0001, `${slug}/${cena} ${f.rotulo}`).toBe(true);
          expect(JSON.stringify(f)).not.toMatch(/NaN|undefined|null/);
        }
      }
    expect(vistas).toBeGreaterThan(900);
  });

  it("a sala diz a mesma chance que a tabela do capítulo, e só passa de metade com 23", () => {
    const S = "vinte-e-tres-pessoas-numa-sala";
    const linhas = [...texto(S).matchAll(/^\| \**(\d+)\** \| \**([\d,]+%)\** \|$/gm)];
    expect(linhas).toHaveLength(5);
    for (const [, n, chance] of linhas) expect(em(S, "sala", `${n} pessoas`).barras[0]!.valor).toBe(chance);
    expect(regua(S, "sala").find((f) => f.ys[0]! > 50)!.rotulo).toBe("23 pessoas");
    expect(regua(S, "codigo").find((f) => f.ys[0]! >= 50)!.rotulo).toBe("119 pedidos");
    expect(regua(S, "dados").map((f) => f.ys[0])).toEqual(
      [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((s) => pares.filter(([a, b]) => a + b === s).length),
    );
  });

  it("trocar de porta ganha em dois de três, também jogando de verdade", () => {
    const S = "sabendo-disso-muda";
    expect(regua(S, "casos").at(-1)!.conta).toEqual(["casos vistos: 3 de 3", "ficar ganhou: 1", "trocar ganhou: 2"]);
    const s = sorteador(5);
    for (const portas of [3, 10]) {
      let ganhou = 0;
      for (let i = 0; i < 40000; i++) {
        const carro = Math.floor(s() * portas);
        const escolha = Math.floor(s() * portas);
        // Fica fechada, além da escolhida, a do carro. Se a escolhida é a do carro, uma vazia qualquer.
        const outra = carro === escolha ? (escolha + 1) % portas : carro;
        if (outra === carro) ganhou++;
      }
      expect(Math.abs((100 * ganhou) / 40000 - em(S, "muitas", `${portas} portas`).ys[0]!)).toBeLessThan(1);
    }
    expect(texto(S)).toContain(`**${em(S, "serie", "100 peças").barras[1]!.valor}**`);
  });

  it("o positivo vale 15,4%, e o segundo parte daí", () => {
    const S = "o-teste-deu-positivo";
    expect(em(S, "antes", "1 em 100").conta).toEqual(["doentes com positivo: 90", "saudáveis com positivo: 495", "90 em 585 = 15,4%"]);
    expect(em(S, "falso", "5,0% de alarme falso").conta).toEqual(em(S, "antes", "1 em 100").conta);
    for (const v of [em(S, "seguidos", "2 positivos").barras[0]!.valor, em(S, "antes", "20 em 100").barras[0]!.valor])
      expect(texto(S)).toContain(`**${v}**`);
    expect(em(S, "seguidos", "3 positivos").ys[0]).toBeCloseTo((100 * 0.01 * 0.9 ** 3) / (0.01 * 0.9 ** 3 + 0.99 * 0.05 ** 3), 9);
  });

  it("o álbum, a rifa e o chapéu batem com a lista completa dos casos", () => {
    const S = "quanto-da-em-media";
    expect(texto(S)).toContain(`**${em(S, "figurinhas", "Álbum de 6").barras[0]!.valor} pacotes**`);
    expect(Math.round(em(S, "figurinhas", "Álbum de 50").ys[0]!)).toBe(225);
    const ordens = (l: number[]): number[][] =>
      l.length ? l.flatMap((x, i) => ordens(l.filter((_, j) => j !== i)).map((r) => [x, ...r])) : [[]];
    for (const n of [2, 3, 4, 5, 6]) {
      const todas = ordens(dados.slice(0, n)).map((o) => o.filter((x, i) => x === i + 1).length);
      expect(todas.reduce((a, b) => a + b, 0) / todas.length).toBe(1);
      expect(em(S, "chapeu", `${n} pessoas`).barras[2]!.valor).toBe(`${pt((100 * todas.filter((x) => x === 0).length) / todas.length)}%`);
    }
    for (const f of regua(S, "rifa")) expect(f.ys[1]! - f.ys[0]!).toBe((3 * f.ys[1]!) / 5);
  });

  it("o balanço muda sem a média, e a normal fica abaixo do pior caso", () => {
    const S = "quanto-isso-balanca";
    expect(em(S, "onibus", "0 ou 20 min").conta).toEqual(["média: 10 min", "variância: 100", "desvio: 10 min"]);
    expect(em(S, "tarefas", "100 tarefas").ys).toEqual([10, 100]);
    for (const f of regua(S, "longe")) expect(f.ys[1]!).toBeLessThan(f.ys[0]!);
    expect(["1 desvio ou mais", "2 desvios ou mais", "3 desvios ou mais"].map((r) => pt(em(S, "longe", r).ys[1]!))).toEqual([
      "31,7",
      "4,6",
      "0,3",
    ]);
    for (const [k, p] of [
      ["2", "25,0%"],
      ["3", "11,1%"],
      ["5", "4,0%"],
    ])
      expect(em(S, "longe", `${k} desvios ou mais`).barras[0]!.valor).toBe(p);
  });

  it("os moldes dizem o mesmo que o capítulo", () => {
    const S = "quatro-moldes";
    const linhas = [...texto(S).matchAll(/^\| \**(10\d)\** \| \**([\d,]+)%\** \|$/gm)];
    expect(linhas).toHaveLength(3);
    for (const [, n, p] of linhas) expect(pt(em(S, "aviao", `${n} vendidos`).ys[0]!, p!.split(",")[1]!.length)).toBe(p);
    expect(em(S, "aviao", "105 vendidos").barras[1]!.valor).toBe("5,5");
    expect([em(S, "pedidos", "0 pedidos").barras[0]!.valor, em(S, "pedidos", "8 pedidos").barras[1]!.valor]).toEqual(["1,8%", "5,1%"]);
    expect(["6 testadas", "18 testadas", "10 testadas", "37 testadas"].map((r) => em(S, "copias", r).barras[0]!.valor)).toEqual([
      "50,7%",
      "8,0%",
      "30,0%",
      "0,0%",
    ]);
  });

  it("as contas escritas nos exercícios e nos usos dos moldes dão o número que está ali", () => {
    const pagina = (nome: string) =>
      fs.readFileSync(`${CONTENT}/learn-tech/disciplinas-paginas/probabilidade/quatro-moldes/${nome}.md`, "utf8").replace(/\r\n/g, "\n");
    // Jeitos de escolher k entre n, contados um a um pelo triângulo de Pascal.
    const jeitos = (n: number, k: number): number => {
      let linha = [1];
      for (let i = 0; i < n; i++) linha = [1, ...linha.slice(1).map((v, j) => v + linha[j]!), 1];
      return linha[k] ?? 0;
    };
    const acertos = (k: number) => 100 * jeitos(10, k) * 0.2 ** k * 0.8 ** (10 - k);
    const nenhumaRuim = (n: number, ruins: number, testadas: number) => (100 * jeitos(n - ruins, testadas)) / jeitos(n, testadas);
    const [ex, usos] = [pagina("exercicios"), pagina("usos-praticos")];
    const ate4 = [0, 1, 2, 3, 4].map(acertos);
    const soma = ate4.reduce((a, b) => a + b);
    expect(ex).toContain(
      `${ate4
        .slice(0, 4)
        .map((v) => `${pt(v)}%`)
        .join(", ")} e ${pt(ate4[4]!)}%. Somam ${pt(soma)}%`,
    );
    expect(ex).toContain(`a resposta: **${pt(100 - soma)}%**`);
    expect(ex).toContain(`45 × 0,04 × 0,168 = **${pt(acertos(2))}%**`);
    expect(ex).toContain(`0,0498 × 27 ÷ 6 = **${pt((100 * Math.exp(-3) * 27) / 6)}%**`);
    expect(ex).toContain(`dez frações. Dá **${pt(nenhumaRuim(40, 4, 10))}%**`);
    expect(texto("quatro-moldes")).toContain(`32/36 × 31/35 = **${pt(nenhumaRuim(40, 4, 6))}%**`);
    expect(usos).toContain("com 5 ruins em 36, testar 4 e não achar nenhuma acontece em mais de metade das vezes");
    expect(pt(nenhumaRuim(36, 5, 4))).toBe("53,4");
    const mudas = [20, 21, 22, 23, 24, 25].reduce((s, k) => s + 100 * jeitos(25, k) * 0.9 ** k * 0.1 ** (25 - k), 0);
    expect(usos).toContain("Com 25 mudas, sobram ou bastam em mais de 95% das vezes");
    expect(mudas).toBeGreaterThan(95);
    expect(texto("o-onibus-que-nunca-chega")).toContain(`exp(−1) = **${pt(100 * Math.exp(-1))}%**`);
  });

  it("a espera cresce com a mesma média, e a sem aviso não lembra", () => {
    const S = "o-onibus-que-nunca-chega";
    for (const d of [0, 5, 9]) {
      // Chega a cada décimo de minuto e espera o próximo ônibus.
      const [curto, ciclo] = [10 - d, 20];
      let soma = 0;
      for (let i = 0; i < 200; i++) {
        const t = i / 10 + 0.05;
        soma += (t < curto ? curto : ciclo) - t;
      }
      expect(soma / 200).toBeCloseTo(regua(S, "ponto")[d]!.ys[0]!, 9);
    }
    expect(new Set(regua(S, "memoria").map((f) => f.barras[0]!.valor))).toEqual(new Set(["36,8%"]));
    expect(pt(em(S, "pacote", "Média de 1.012 g").ys[0]!)).toBe("6,7");
    expect(regua(S, "pacote").find((f) => f.ys[0]! < 1)!.rotulo).toBe("Média de 1.019 g");
  });

  it("em caras a distância cresce, em parte encolhe, e a pesquisa só decide depois de 2.401", () => {
    const S = "somando-muitos";
    const m = regua(S, "moedas");
    for (let i = 1; i < m.length; i++) expect(m[i]!.ys[0]! > m[i - 1]!.ys[0]! && m[i]!.ys[1]! < m[i - 1]!.ys[1]!).toBe(true);
    expect(pt(m[0]!.ys[0]!, 0)).toBe("4");
    const d = regua(S, "dados");
    expect(d.reduce((s, f) => s + f.ys[0]!, 0)).toBeCloseTo(100, 6);
    expect(pt(d.filter((_, i) => i >= 20 && i <= 30).reduce((s, f) => s + f.ys[0]!, 0))).toBe("68,7");
    expect(d.reduce((s, f, i) => s + (f.ys[0]! / 100) * (i + 10) ** 2, 0) - 35 ** 2).toBeCloseTo((10 * 35) / 12, 6);
    const decide = regua(S, "pesquisa").filter((f) => f.barras[1]!.valor === "sim");
    expect(decide[0]!.rotulo).toBe("2.500 pessoas");
    expect(["100", "1.000", "4.000"].map((n) => em(S, "pesquisa", `${n} pessoas`).barras[0]!.valor)).toEqual(["9,8", "3,1", "1,5"]);
  });

  it("mais notas, menos dúvida, e só na forma 1 a idade não importa", () => {
    const S = "uma-familia-de-curvas";
    expect(em(S, "loja", "0 avaliações").conta).toEqual(["boas: 0, ruins: 0", "Beta (1, 1)", "50,0%, desvio de 28,9"]);
    const larguras = regua(S, "loja").map((f) => f.ys[0]! - f.ys[1]!);
    for (let i = 1; i < larguras.length; i++) expect(larguras[i]!).toBeLessThan(larguras[i - 1]!);
    expect(em(S, "fila", "3 pessoas").conta).toEqual(["média: 30 min", "variância: 300", "desvio: 17,3 min"]);
    for (const f of regua(S, "peca")) {
      const k = Number(f.rotulo.replace("Forma ", "").replace(",", "."));
      expect(Math.sign(Number((f.ys[0]! - f.ys[1]!).toFixed(9))), f.rotulo).toBe(Math.sign(k - 1));
    }
  });

  it("metade dos lados dá um quarto da área, e a fábrica tem média 10", () => {
    const S = "transformar-o-acaso";
    expect(em(S, "area", "Lado 0,50").conta).toEqual(["área: 0,2500", "sorteios até aqui: 50%"]);
    const maior = regua(S, "maior").map((f) => f.ys[0]!);
    expect(maior).toEqual(dados.map((m) => pares.filter(([a, b]) => Math.max(a, b) === m).length));
    expect(pt(maior.reduce((s, n, i) => s + n * (i + 1), 0) / 36, 2)).toBe("4,47");
    for (const f of regua(S, "fabrica")) {
      const u = Number(f.rotulo.replace("Sorteio ", "").replace(",", "."));
      expect(1 - Math.exp(-f.ys[0]! / 10)).toBeCloseTo(u, 9);
    }
  });
});

describe("Organização de Computadores", () => {
  interface Foto {
    texto: string;
    saida: { nome: string; valor: string }[];
    fileiras: { nome: string; itens: { nome: string; detalhe: string; estado: string }[] }[];
  }
  const passos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as { fotos: Foto[] }).fotos;
  const saidas = (slug: string, nome: string, qual = 0) => passos(slug, nome).map((f) => f.saida[qual]?.valor);
  const fim = (slug: string, nome: string, qual = 0) => saidas(slug, nome, qual).at(-1)!;
  const nomes = (f: Foto, fileira = 0) => f.fileiras[fileira]!.itens.map((i) => i.nome);
  const detalhes = (f: Foto, fileira = 0) => f.fileiras[fileira]!.itens.map((i) => i.detalhe);
  const slugs = () =>
    (lab.temas.find((t: { nome: string }) => t.nome === "Organização de Computadores")!.demonstracoes as { slug: string }[]).map(
      (d) => d.slug,
    );

  it("são oito demonstrações, e o texto de cada passo cabe no celular", () => {
    expect(slugs()).toHaveLength(8);
    let quantas = 0;
    for (const slug of slugs())
      for (const cena of motorDe(slug).cenas)
        for (const f of passos(slug, cena)) {
          quantas++;
          expect(f.texto.length, f.texto).toBeLessThanOrEqual(110);
        }
    expect(quantas).toBeGreaterThan(190);
  });

  it("a memória rende mais que o relógio, e a média geométrica não depende da referência", () => {
    const d = "mais-rapido-quanto-e-em-que";
    expect(saidas(d, "consertos", 2)).toEqual(["…", "100 ms", "70 ms", "…", "86,7 ms", "70 ms"]);
    expect(saidas(d, "parte")).toEqual(["1.000 ms", "910 ms", "650 ms", "650 ms", "900 ms"]);
    expect(saidas(d, "medias", 1)).toEqual(["…", "2,75", "1,1", "1,1", "2,75"]);
    const [doA, doC] = saidas(d, "medias", 2)
      .slice(3)
      .map((v) => Number(v!.replace(",", ".")));
    expect(doA! * doC!).toBeCloseTo(1, 1);
    expect([fim(d, "meio"), fim(d, "meio", 1)]).toEqual(["51,2", "40"]);
  });

  it("a soma leva 12 instruções, a pilha esvazia e o ligador preenche os dois brancos", () => {
    const d = "a-lingua-da-maquina";
    expect(fim(d, "soma")).toBe("12");
    expect(nomes(passos(d, "soma").at(-1)!)).toEqual(["0", "6", "6"]);
    const campos = nomes(passos(d, "campos").at(-1)!);
    expect(campos.map((c) => c.length)).toEqual([6, 5, 5, 5, 5, 6]);
    expect(parseInt(campos.join(""), 2)).toBe(0x01284820);
    expect(saidas(d, "pilha", 1)).toEqual(["0", "8", "16", "24", "24", "16", "8", "0", "0"]);
    expect(fim(d, "pilha")).toBe(String(1 + 4 + 9));
    expect(nomes(passos(d, "ligador").at(-1)!)).toEqual([
      "20040015",
      "0c000004",
      "ac020000",
      "08000006",
      "00841020",
      "03e00008",
      "20080000",
    ]);
  });

  it("23 × 13 e 100 ÷ 7 fecham, e o corte e a soma de 0,1 dão o que a máquina dá", () => {
    const d = "numeros-que-nao-cabem";
    expect(fim(d, "vezes")).toBe(String(23 * 13));
    expect([parseInt(fim(d, "dividir", 1), 2), Number(fim(d, "dividir"))]).toEqual([14, 2]);
    expect(saidas(d, "cortar", 1).filter((v) => v !== "…")).toEqual([
      String(new Uint8Array([300])[0]),
      new Int16Array([40000])[0]!.toLocaleString("pt-BR").replace("-", "−"),
    ]);
    expect(nomes(passos(d, "decimos").at(-1)!).join("")).toBe((0.1).toString(2).slice(2, 11));
    expect(fim(d, "decimos")).toBe("0.30000000000000004");
  });

  it("o PC volta uma vez, os fios são os da tabela e dois fios bastam para achar a instrução", () => {
    const d = "um-processador-em-cem-linhas";
    expect(saidas(d, "ciclo", 2).filter((v) => v !== "…")).toEqual(["4", "8", "4", "8", "12"]);
    expect(
      passos(d, "fios")
        .filter((_, i) => [1, 2, 3, 5].includes(i))
        .map((f) => detalhes(f).join("")),
    ).toEqual(["1001000", "0111100", "tanto faz1tanto faz0010", "tanto faz0tanto faz0001"]);
    const podem = passos(d, "qual").map((f) =>
      f.fileiras[0]!.itens.filter((i) => i.detalhe === "pode")
        .map((i) => i.nome)
        .join(" "),
    );
    expect(podem).toEqual(["add lw sw beq", "sw beq", "sw", "add lw", "add", "add lw beq", "add lw"]);
    expect(saidas(d, "sinal")).toEqual(["…", "65.535", "…", "−1", "−1"]);
  });

  it("a linha faz 22, 42 e 30 ciclos, e trocar a ordem leva de 11 a 9", () => {
    const d = "a-linha-e-os-seus-engasgos";
    expect(saidas(d, "andando", 1)).toEqual(["0", "0", "0", "0", "0", "1", "2", "3", "4"]);
    expect(saidas(d, "atalho", 1).slice(2, 4)).toEqual(["2", "0"]);
    expect(nomes(passos(d, "atalho").at(-1)!)).toEqual(["22", "42", "30"]);
    expect(saidas(d, "ordem", 1)).toEqual(["…", "11", "…", "9"]);
    expect(saidas(d, "aposta", 2)).toEqual(["…", "8", "2", "2", "2", "4"]);
  });

  it("pelas colunas são dezesseis vezes mais faltas, e duas vagas acabam com a briga", () => {
    const d = "o-mesmo-laco-mais-faltas";
    expect(saidas(d, "ordem", 2)).toEqual(["1", "1", "256", "64", "4.096", "16"]);
    expect(saidas(d, "briga", 2)).toEqual(["0", "2", "4", "20", "0", "2"]);
    for (const f of passos(d, "achar").slice(2)) {
      const [etiqueta, grupo, posicao] = nomes(f).map(Number);
      expect((etiqueta! * Number(f.saida[1]!.valor) + grupo!) * 64 + posicao!).toBe(5000);
      expect(Number(f.saida[1]!.valor) * Number(f.saida[2]!.valor)).toBe(16);
    }
    expect(nomes(passos(d, "escrever").at(-1)!)).toEqual(["64", "4.032", "64.000"]);
  });

  it("chegar custa mais que carregar, e o ou exclusivo traz o disco de volta", () => {
    const d = "falar-com-o-mundo-de-fora";
    expect(saidas(d, "disco", 1).slice(-2)).toEqual(["12,2 s", "39,5 ms"]);
    expect(detalhes(passos(d, "avisar")[2]!)).toEqual(["sensor: 0,0002%", "rede: 8%"]);
    expect(saidas(d, "avisar", 1).slice(-2)).toEqual(["819.200", "800"]);
    expect(saidas(d, "barramento", 2)).toEqual(["…", "114", "…", "457", "731"]);
    expect(nomes(passos(d, "raid")[3]!)).toEqual(nomes(passos(d, "raid")[1]!));
    expect(saidas(d, "raid", 1)).toEqual(["sim", "sim", "sim", "sim", "não"]);
  });

  it("em etapas a soma piora e a pirâmide melhora, e a conta que estoura não grava", () => {
    const d = "uma-instrucao-em-varias-batidas";
    expect(saidas(d, "etapas")).toEqual(["…", "5", "4", "4", "3", "3"]);
    expect(fim(d, "etapas", 1)).toBe("19");
    expect(detalhes(passos(d, "tres")[2]!)).toEqual(["um ciclo", "várias batidas", "linha"]);
    expect(nomes(passos(d, "tres")[2]!)).toEqual(["18.000", "20.100", "9.000"]);
    expect(nomes(passos(d, "tres")[4]!)).toEqual(["503.700", "129.900"]);
    expect(
      passos(d, "estouro")
        .slice(-2)
        .map((f) => nomes(f)),
    ).toEqual([
      ["1.073.741.824", "8", "12"],
      ["1.073.741.824", "8", "12"],
    ]);
    expect(saidas(d, "batida", 2)).toEqual(["não", "sim", "sim", "não"]);
  });
});

describe("os números de Concurso de TI", () => {
  type Foto = { rotulo: string; texto: string; ys: number[]; barras: { valor: string }[] };
  const regua = (slug: string, cena: string) => (motorDe(slug).rodar(cena) as unknown as { fotos: Foto[] }).fotos;
  const passos = (slug: string, cena: string) =>
    (
      motorDe(slug).rodar(cena) as unknown as {
        fotos: { fileiras: { itens: { nome: string; detalhe: string; estado: string }[] }[]; saida: { valor: string }[] }[];
      }
    ).fotos;

  it("zerar elimina com 45 pontos, e a metade só chega com 11 acertos", () => {
    const S = "ler-o-edital";
    expect(regua(S, "zero").map((f) => f.ys[0])).toEqual([0, 1, 2, 3, 4, 5].map((n) => 9 + 8 + 14 * 2 + n * 2));
    expect(regua(S, "zero").map((f) => /fora/.test(f.texto))).toEqual([true, false, false, false, false, false]);
    expect(regua(S, "metade").findIndex((f) => f.ys[0]! >= (10 + 10 + 15 * 2 + 5 * 2) / 2)).toBe(11);
    expect(regua(S, "peso").map((f) => f.ys[0]! > f.ys[1]!)).toEqual([false, false, true, true]);
  });

  it("as dez horas sempre somam dez, e a favorita para de render na terceira", () => {
    const S = "montar-o-plano-pelo-peso";
    const horas = (redes: number, outra: number, terceira: number) => (10 * outra) / (redes + outra + terceira);
    regua(S, "treino").forEach((f, i) => expect(f.ys[0]).toBeCloseTo(horas(12, 16 * (1 - (i + 1) / 4), 6)));
    regua(S, "peso").forEach((f, i) => expect(f.ys[0]).toBeCloseTo(horas(12, 6 * (i + 1), 12)));
    expect(regua(S, "favorita").map((f) => f.ys[0])).toEqual([10, 10, 10, 10, 9, 8, 7, 6, 5, 4, 3]);
  });

  it("marcar empata em 50% se o erro tira 1, e em 20% se tira um quarto", () => {
    const S = "resolver-questao-e-aprender-com-o-erro";
    const empate = (c: string) =>
      regua(S, c)
        .filter((f) => f.ys[0] === 0)
        .map((f) => f.rotulo);
    expect([empate("inteiro"), empate("quarto"), empate("eliminar")]).toEqual([["50%"], ["20%"], ["0 eliminadas"]]);
    regua(S, "eliminar").forEach((f, k) => expect(f.ys[0]).toBeCloseTo(1 / (5 - k) - (1 - 1 / (5 - k)) / 4));
  });

  it("o cartão deslocado vale 2 de 5, e as voltas rendem uma questão a mais", () => {
    const S = "a-semana-da-prova";
    const cartao = passos(S, "cartao");
    const certas = (i: number) => {
      const [caderno, folha] = cartao[i]!.fileiras.map((l) => l.itens.map((x) => x.detalhe));
      return caderno!.filter((r, k) => r === folha![k]).length;
    };
    expect([certas(6), certas(7)]).toEqual([2, 5]);
    expect([cartao[6]!.saida[0]!.valor, cartao[7]!.saida[0]!.valor]).toEqual(["2", "5"]);
    const voltas = passos(S, "voltas");
    const minutos = voltas[6]!.fileiras[0]!.itens.filter((x) => x.estado === "pronto").map((x) => parseInt(x.detalhe, 10));
    expect([voltas[3]!.saida[0]!.valor, voltas[6]!.saida[0]!.valor, minutos.reduce((a, b) => a + b, 0)]).toEqual(["4", "5", 20]);
    expect(
      passos(S, "relogio")
        .at(-1)!
        .saida.map((x) => x.valor),
    ).toEqual([`${String((180 - 30) / 40).replace(".", ",")} min`, "questão 20"]);
  });

  it("em cada questão, sobra só a resposta", () => {
    const S = "vinte-questoes-nossas";
    const fim = (c: string) =>
      passos(S, c)
        .at(-1)!
        .fileiras[0]!.itens.filter((x) => x.estado === "pronto")
        .map((x) => x.detalhe);
    expect(["negacao", "rede", "porcento"].map(fim)).toEqual([["nenhum está solto"], [String(2 ** (32 - 27) - 2)], ["1% menor"]]);
    expect(
      passos(S, "chutes")
        .at(-1)!
        .saida.map((x) => x.valor),
    ).toEqual(["2", "40%"]);
  });
});

describe("Modelagem de Sistemas", () => {
  interface Foto {
    texto: string;
    saida: { nome: string; valor: string }[];
    fileiras: { nome: string; itens: { nome: string; detalhe: string; estado: string }[] }[];
  }
  const passos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as { fotos: Foto[] }).fotos;
  const saidas = (slug: string, nome: string, qual = 0) => passos(slug, nome).map((f) => f.saida[qual]?.valor);
  const fim = (slug: string, nome: string, qual = 0) => saidas(slug, nome, qual).at(-1)!;
  const detalhes = (f: Foto, fileira = 0) => f.fileiras[fileira]!.itens.map((i) => i.detalhe);
  const slugs = () =>
    (lab.temas.find((t: { nome: string }) => t.nome === "Modelagem de Sistemas")!.demonstracoes as { slug: string }[]).map((d) => d.slug);

  it("são oito demonstrações, e o texto de cada passo cabe no celular", () => {
    expect(slugs()).toHaveLength(8);
    let quantas = 0;
    for (const slug of slugs())
      for (const cena of motorDe(slug).cenas)
        for (const f of passos(slug, cena)) {
          quantas++;
          expect(f.texto.length, f.texto).toBeLessThanOrEqual(110);
        }
    expect(quantas).toBeGreaterThan(135);
  });

  it("o mapa conta as paradas, e separar 60 classes leva de 1.770 pares a 270", () => {
    const d = "o-mapa-nao-e-a-cidade";
    expect(fim(d, "mapa", 1)).toBe("trecho 3");
    expect(saidas(d, "perguntas").filter((v) => v !== "…")).toEqual(["estados", "classes", "atividades"]);
    expect(saidas(d, "distancias")).toEqual(["0", "1", "2", "1"]);
    expect(saidas(d, "paginas")).toEqual(["…", "1.770", "…", "270"]);
  });

  it("só o dano sai do nada, só o telefone sobra e só a oficina não tem dono", () => {
    const d = "siga-o-dado";
    expect(detalhes(passos(d, "saidas").at(-1)!)).toEqual(["cadastrar cliente", "cadastrar bicicleta", "é conta", "ninguém"]);
    expect(detalhes(passos(d, "entradas")[3]!)).toEqual(["usado", "ninguém usa", "usado", "usado", "usado"]);
    expect(saidas(d, "entradas", 1)).toEqual(["…", "1", "1", "1", "0"]);
    expect(detalhes(passos(d, "identificadores").at(-1)!).at(-1)).toBe("ninguém cria");
    expect([fim(d, "identificadores"), fim(d, "identificadores", 1)]).toEqual(["3", "1"]);
    expect([0, 1, 2].map((k) => fim(d, "preco", k))).toEqual(["24 reais", "30 reais", "24 reais"]);
  });

  it("dois pares se cruzam, e duas mudanças consertam as três regras", () => {
    const d = "o-que-o-desenho-nao-diz";
    expect([fim(d, "abertos"), fim(d, "abertos", 1)]).toEqual(["2", "1"]);
    expect(saidas(d, "cruzar")).toEqual(["…", "cruza", "não cruza", "…", "cruza"]);
    expect(fim(d, "cruzar", 1)).toBe("2");
    expect(saidas(d, "conserto")).toEqual(["3", "…", "1", "0"]);
  });

  it("as quatro frases viram coisas diferentes, e a marca errada apaga as bicicletas", () => {
    const d = "e-ou-esta-sendo";
    expect(saidas(d, "perguntas").filter((v) => v !== "…")).toEqual(["tipo", "papel", "estado", "campo"]);
    expect(saidas(d, "marta", 1)).toEqual(["0", "0", "1", "0"]);
    expect(saidas(d, "apagar")).toEqual(["…", "3", "1", "…", "5"]);
    expect(saidas(d, "apagar", 1)).toEqual(["2", "2", "2", "2", "0"]);
    expect(saidas(d, "categoria", 1)).toEqual(["…", "4", "…", "0"]);
  });

  it("reservada nunca chega, há um caso ambíguo e um buraco, e a ordem resolve os quatro", () => {
    const d = "a-vida-inteira-de-um-objeto";
    expect(saidas(d, "alcance")).toEqual(["1", "2", "4", "4", "4"]);
    expect(detalhes(passos(d, "alcance").at(-1)!).at(-1)).toBe("nunca chega");
    expect(detalhes(passos(d, "combinacoes").at(-1)!)).toEqual(["2 setas", "1 seta", "1 seta", "0 setas"]);
    expect(detalhes(passos(d, "ordem").at(-1)!)).toEqual(["em revisão", "em revisão", "aposentada", "livre"]);
    const agora = passos(d, "recusa").map((f) => f.fileiras[0]!.itens.find((i) => i.estado === "atual")!.nome);
    expect(agora).toEqual(["livre", "alugada", "em revisão", "em revisão", "livre"]);
    expect([fim(d, "recusa"), fim(d, "recusa", 1)]).toEqual(["1", "4 de 16"]);
  });

  it("a tela pede quatro vezes ou uma, e a lista de 200 leva 201 idas", () => {
    const d = "quem-faz-a-conta";
    expect([fim(d, "tela"), fim(d, "tela", 1)]).toEqual(["4", "2"]);
    expect([fim(d, "aluguel"), fim(d, "aluguel", 1)]).toEqual(["1", "1"]);
    expect(detalhes(passos(d, "desconto")[1]!)).toEqual(["43,20", "43,20", "48,00"]);
    expect(saidas(d, "desconto", 1)).toEqual(["1", "2", "2", "1"]);
    expect(saidas(d, "lista", 1)).toEqual(["…", "51", "201", "1"]);
    expect(saidas(d, "lista", 2)).toEqual(["…", "255 ms", "1.005 ms", "5 ms"]);
  });

  it("a versão 1 trava com uma ficha, a 2 paga duas vezes e a 3 paga uma", () => {
    const d = "a-barra-que-esperou-para-sempre";
    const fins = ["trava", "repete", "certa"].map((c) => [fim(d, c), fim(d, c, 1)]);
    expect(fins).toEqual([
      ["1", "0"],
      ["0", "2"],
      ["0", "1"],
    ]);
    expect(saidas(d, "certa")).toEqual(["2", "2", "2", "1", "0"]);
    expect(saidas(d, "tempos", 1)).toEqual(["…", "12 min", "12 min", "7 min", "27 min"]);
  });

  it("os achados vão de quatro a zero, com um novo no caminho, e quatro desenhos dão seis pares", () => {
    const d = "quatro-desenhos-uma-mentira";
    expect(fim(d, "mensagens")).toBe("1");
    expect(saidas(d, "conserto")).toEqual(["4", "3", "1", "1", "0"]);
    expect(
      passos(d, "conserto")
        .slice(2, 4)
        .map((f) => detalhes(f)[0]),
    ).toEqual(["muda o estado, e a classe não tem", "ninguém chama"]);
    expect(saidas(d, "pares", 1)).toEqual(["…", "1", "3", "6", "10"]);
    expect(saidas(d, "nomes")).toEqual(["…", "3", "2", "1"]);
  });
});

describe("Interface Humano-Computador", () => {
  interface Foto {
    texto: string;
    saida: { nome: string; valor: string }[];
    fileiras: { nome: string; itens: { nome: string; detalhe: string; estado: string }[] }[];
  }
  const passos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as { fotos: Foto[] }).fotos;
  const saidas = (slug: string, nome: string, qual = 0) => passos(slug, nome).map((f) => f.saida[qual]?.valor);
  const fim = (slug: string, nome: string, qual = 0) => saidas(slug, nome, qual).at(-1)!;
  const detalhes = (f: Foto, fileira = 0) => f.fileiras[fileira]!.itens.map((i) => i.detalhe);
  const slugs = () =>
    (lab.temas.find((t: { nome: string }) => t.nome === "Interface Humano-Computador")!.demonstracoes as { slug: string }[]).map(
      (d) => d.slug,
    );

  it("são sete demonstrações, e o texto de cada passo cabe no celular", () => {
    expect(slugs()).toHaveLength(7);
    let quantas = 0;
    for (const slug of slugs())
      for (const cena of motorDe(slug).cenas)
        for (const f of passos(slug, cena)) {
          quantas++;
          expect(f.texto.length, f.texto).toBeLessThanOrEqual(110);
        }
    expect(quantas).toBeGreaterThan(125);
  });

  it("deslize e engano empatam, e mostrar todos os erros troca quatro envios por dois", () => {
    const d = "a-culpa-nao-e-de-quem-clicou";
    expect(detalhes(passos(d, "frases").at(-1)!)).toEqual(["deslize", "engano", "deslize", "engano"]);
    expect([fim(d, "frases"), fim(d, "frases", 1)]).toEqual(["2", "2"]);
    expect(saidas(d, "envios")).toEqual(["0", "1", "2", "3", "4", "1", "2"]);
    expect(saidas(d, "envios", 1)).toEqual(["3", "3", "2", "1", "0", "3", "0"]);
    expect(saidas(d, "datas")).toEqual(["não", "sim", "sim", "não"]);
    expect(saidas(d, "atacar")).toEqual(["…", "205", "200", "105"]);
  });

  it("o formulário resolve um problema de cinco e poupa 2 minutos de 30", () => {
    const d = "antes-de-desenhar-olhe";
    expect(saidas(d, "tarefa")).toEqual(["5", "4", "3", "2", "2"]);
    expect(saidas(d, "sinais")).toEqual(["0 de 4", "1 de 4", "2 de 4", "3 de 4", "4 de 4"]);
    expect(saidas(d, "minutos")).toEqual(["…", "30 min", "28 min", "24 min"]);
    expect(detalhes(passos(d, "pessoas").at(-1)!)).toEqual(["100 pedidos", "1.000 pedidos"]);
  });

  it("os estados são os do resumo, e só cancelado não chega a aprovado", () => {
    const d = "errar-no-papel-e-barato";
    const resumo = fs.readFileSync(
      path.join(CONTENT, "learn-tech/disciplinas-paginas/interface-humano-computador", d, "resumo.md"),
      "utf8",
    );
    const botoes = Object.fromEntries(
      [...resumo.matchAll(/^([a-z ]+?) *→ (.+)$/gm)].map((m) => [m[1]!, m[2]!.trim() === "(fim)" ? "nenhum" : m[2]!.trim()]),
    );
    expect(Object.keys(botoes)).toHaveLength(6);
    for (const f of passos(d, "estados"))
      expect(f.saida[0]!.valor).toBe(botoes[f.fileiras[0]!.itens.find((i) => i.estado === "atual")!.nome]);
    expect(fim(d, "estados")).toBe("nenhum");
    expect(saidas(d, "volta")).toEqual(["1 de 6", "2 de 6", "3 de 6", "5 de 6", "5 de 6"]);
    expect(
      passos(d, "volta")
        .at(-1)!
        .fileiras[0]!.itens.filter((i) => i.estado === "marcado")
        .map((i) => i.nome),
    ).toEqual(["cancelado"]);
    expect(saidas(d, "basta")).toEqual(["0", "0", "0", "0", "1"]);
    expect([fim(d, "tarde"), fim(d, "tarde", 1)]).toEqual(["69 min", "2"]);
  });

  it("a tela muda cria dois pedidos, e três pessoas acham 7 de 8 defeitos", () => {
    const d = "dez-perguntas-para-uma-tela";
    expect(saidas(d, "muda", 1)).toEqual(["1", "2", "2", "1", "1", "1"]);
    expect(detalhes(passos(d, "ordem").at(-1)!)).toEqual(["gravidade 4", "gravidade 3", "gravidade 3", "gravidade 2", "gravidade 1"]);
    expect(fim(d, "ordem")).toBe("3");
    expect(saidas(d, "nomes")).toEqual(["…", "3", "2", "1"]);
    expect(saidas(d, "listas")).toEqual(["0 de 8", "4 de 8", "6 de 8", "7 de 8", "7 de 8"]);
  });

  it("cinco pessoas veem 84% ou 5%, e a nota do questionário dá 80 ou 50", () => {
    const d = "cinco-pessoas-e-um-silencio";
    expect(detalhes(passos(d, "cinco").at(-1)!)).toEqual(["31%", "52%", "67%", "77%", "84%"]);
    expect(fim(d, "cinco", 0)).toBe("7 pontos");
    expect(
      passos(d, "raro")
        .slice(1)
        .map((f) => detalhes(f)),
    ).toEqual([
      ["84%", "41%", "5%"],
      ["99,6%", "79%", "14%"],
      ["6", "19", "?"],
      ["6", "19", "189"],
    ]);
    expect(detalhes(passos(d, "faixa").at(-1)!)).toEqual(["57 a 100%", "38 a 96%", "49 a 94%", "71 a 87%"]);
    expect(saidas(d, "sus")).toEqual(["0", "16", "32", "32", "20"]);
    expect(saidas(d, "sus", 1)).toEqual(["…", "…", "…", "80", "50"]);
  });

  it("dobrar o botão vale o mesmo que aproximar, e partir o menu demora mais", () => {
    const d = "meio-segundo-mil-vezes-por-dia";
    expect(saidas(d, "botao", 1)).toEqual(["…", "843 ms", "700 ms", "700 ms", "488 ms"]);
    expect(saidas(d, "menu")).toEqual(["…", "450 ms", "600 ms", "903 ms", "951 ms"]);
    expect(detalhes(passos(d, "cidade").at(-1)!)).toEqual(["7,95 s", "5,85 s", "1,91 s"]);
    expect(saidas(d, "loja")).toEqual(["…", "300 s", "60.000 s", "60 s"]);
    expect(saidas(d, "loja", 1)).toEqual(["…", "menos de uma", "16,7", "menos de uma"]);
  });

  it("4,48 não passa, vermelho e verde têm a mesma luz, e o Tab pula o div", () => {
    const d = "se-so-funciona-para-voce-nao-funciona";
    expect(detalhes(passos(d, "cinzas").at(-1)!)).toEqual(["2,85", "4,48", "4,54", "7,00"]);
    expect(saidas(d, "cinzas")).toEqual(["0 de 0", "0 de 1", "0 de 2", "1 de 3", "2 de 4"]);
    expect(detalhes(passos(d, "letra").at(-1)!)).toEqual(["2,70", "7,77", "1,07", "19,56"]);
    expect(saidas(d, "cor")).toEqual(["…", "não", "sim"]);
    expect(saidas(d, "teclado")).toEqual(["0 de 4", "1 de 4", "2 de 4", "3 de 4", "3 de 4", "4 de 4"]);
    expect(
      passos(d, "teclado")[3]!
        .fileiras[0]!.itens.filter((i) => i.estado === "marcado")
        .map((i) => i.nome),
    ).toEqual(["enviar"]);
  });
});

describe("Gestão de Projetos", () => {
  interface Foto {
    texto: string;
    saida: { nome: string; valor: string }[];
    fileiras: { nome: string; itens: { nome: string; detalhe: string; estado: string }[] }[];
  }
  const passos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as { fotos: Foto[] }).fotos;
  const saidas = (slug: string, nome: string, qual = 0) => passos(slug, nome).map((f) => f.saida[qual]?.valor);
  const detalhes = (f: Foto, fileira = 0) => f.fileiras[fileira]!.itens.map((i) => i.detalhe);
  const marcados = (f: Foto, fileira = 0) => f.fileiras[fileira]!.itens.filter((i) => i.estado === "marcado").map((i) => i.nome);
  const slugs = () =>
    (lab.temas.find((t: { nome: string }) => t.nome === "Gestão de Projetos")!.demonstracoes as { slug: string }[]).map((d) => d.slug);

  it("são cinco demonstrações, e o texto de cada passo cabe no celular", () => {
    expect(slugs()).toHaveLength(5);
    let quantos = 0;
    for (const slug of slugs())
      for (const cena of motorDe(slug).cenas)
        for (const f of passos(slug, cena)) {
          quantos++;
          expect(f.texto.length, f.texto).toBeLessThanOrEqual(110);
        }
    expect(quantos).toBeGreaterThan(85);
  });

  it("36 mesas não cabem no plano de 24, e o toldo tira a chuva do primeiro lugar", () => {
    const d = "projeto-tem-fim";
    expect(detalhes(passos(d, "qual").at(-1)!)).toEqual(["projeto", "operação", "projeto", "operação"]);
    expect(saidas(d, "lados")).toEqual(["24", "24", "24", "24", "36", "40"]);
    expect(passos(d, "lados").map((f) => detalhes(f, 1)[0])).toEqual(["?", "inteira", "?", "cede, calada", "inteira", "inteira"]);
    expect(saidas(d, "riscos")).toEqual(["…", "R$ 490", "R$ 490", "R$ 250"]);
    expect(passos(d, "riscos").map((f) => f.fileiras[0]!.itens[0]!.nome)).toEqual([
      "chuva no dia",
      "chuva no dia",
      "chuva no dia",
      "escola desiste",
    ]);
    expect(saidas(d, "conversas")).toEqual(["…", "1", "10", "45", "190"]);
  });

  it("o som sobra, a limpeza falta, e os três pontos dão 5, 4 e 7", () => {
    const d = "partir-o-trabalho-ate-caber-na-mao";
    expect([saidas(d, "cem"), saidas(d, "cem", 1)]).toEqual([
      ["…", "1", "1", "0"],
      ["…", "1", "0", "0"],
    ]);
    expect(marcados(passos(d, "cem")[1]!)).toEqual(["som ao vivo"]);
    expect(saidas(d, "nomes")).toEqual(["…", "0 de 3", "1 de 3", "2 de 3", "3 de 3"]);
    expect(saidas(d, "pontos")).toEqual(["…", "5 dias", "4 dias", "7 dias"]);
    expect(saidas(d, "folga")).toEqual(["…", "14 dias", "0 dias", "0 dias"]);
  });

  it("o caminho A, B, E, G manda, e o corte para de adiantar em 11 dias", () => {
    const d = "o-caminho-que-manda-no-prazo";
    expect(detalhes(passos(d, "ida").at(-1)!)).toEqual(["0 a 2", "2 a 7", "2 a 8", "2 a 5", "7 a 14", "8 a 10", "14 a 15"]);
    expect(detalhes(passos(d, "volta").at(-1)!)).toEqual(["0", "0", "4", "2", "0", "4", "0"]);
    expect(marcados(passos(d, "volta").at(-1)!).map((n) => n[0])).toEqual(["A", "B", "E", "G"]);
    expect(saidas(d, "atrasa", 1)).toEqual(["0", "0", "1", "1", "2"]);
    expect(saidas(d, "corta", 1)).toEqual(["15 dias", "13 dias", "11 dias", "11 dias"]);
    expect(passos(d, "corta").map((f) => marcados(f).length)).toEqual([1, 1, 2, 1]);
  });

  it("mover C faz caber em três, e a ordem errada custa quatro dias", () => {
    const d = "gente-nao-se-divide-por-dois";
    expect(passos(d, "divide").map((f) => detalhes(f))).toEqual([
      ["5 dias", "5 dias"],
      ["2,5 dias", "5 dias"],
      ["1,25 dias", "5 dias"],
      ["1,25 dias", "5 dias"],
    ]);
    expect([saidas(d, "caber"), saidas(d, "caber", 1)]).toEqual([["…", "3", "0", "0"], Array(4).fill("15 dias")]);
    expect(saidas(d, "ordem", 1)).toEqual(["15 dias", "19 dias", "19 dias", "15 dias"]);
    expect(saidas(d, "letras")).toEqual(["…", "0", "1", "2", "0"]);
  });

  it("ritmo 0,86, rendimento 0,8, e 85% que viram 40%", () => {
    const d = "o-plano-e-o-dia-de-hoje";
    expect(detalhes(passos(d, "dia7").at(-1)!)).toEqual(["1.400", "1.200", "1.500"]);
    expect(
      passos(d, "dia7")
        .at(-1)!
        .saida.map((s) => s.valor),
    ).toEqual(["0,86", "0,8"]);
    expect(detalhes(passos(d, "previsao").at(-1)!)).toEqual(["R$ 4.000", "R$ 5.000", "R$ 4.300"]);
    expect(passos(d, "prazo").map((f) => detalhes(f, 1)[0])).toEqual(["?", "15", "15", "16", "15"]);
    expect(
      passos(d, "quase")
        .at(-1)!
        .saida.map((s) => s.valor),
    ).toEqual(["85%", "40%"]);
  });
});

describe("Linguagens Formais e Autômatos", () => {
  interface Foto {
    texto: string;
    saida: { nome: string; valor: string }[];
    fileiras: { nome: string; itens: { nome: string; detalhe: string; estado: string }[] }[];
  }
  const passos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as { fotos: Foto[] }).fotos;
  const saidas = (slug: string, nome: string, qual = 0) => passos(slug, nome).map((f) => f.saida[qual]?.valor);
  const nomes = (f: Foto, fileira = 0) => f.fileiras[fileira]!.itens.map((i) => i.nome);
  const detalhes = (f: Foto, fileira = 0) => f.fileiras[fileira]!.itens.map((i) => i.detalhe);
  const com = (estado: string, f: Foto, fileira = 0) => f.fileiras[fileira]!.itens.filter((i) => i.estado === estado).map((i) => i.nome);
  const slugs = () =>
    (lab.temas.find((t: { nome: string }) => t.nome === "Linguagens Formais e Autômatos")!.demonstracoes as { slug: string }[]).map(
      (d) => d.slug,
    );

  it("são nove demonstrações, e o texto de cada passo cabe no celular", () => {
    expect(slugs()).toHaveLength(9);
    let quantos = 0;
    for (const slug of slugs())
      for (const cena of motorDe(slug).cenas)
        for (const f of passos(slug, cena)) {
          quantos++;
          expect(f.texto.length, f.texto).toBeLessThanOrEqual(110);
        }
    expect(quantos).toBeGreaterThan(160);
  });

  it("12.5 para em decimal, .5 cai no erro, e o contrário aceita o vazio", () => {
    const d = "a-maquina-que-le-uma-letra-por-vez";
    expect(passos(d, "certo").map((f) => com("atual", f, 1)[0])).toEqual(["início", "inteiro", "inteiro", "ponto", "decimal", "decimal"]);
    expect(saidas(d, "certo").at(-1)).toBe("aceita");
    expect(saidas(d, "recusa")).toEqual(["…", "…", "recusa", "ainda não", "…", "nunca mais"]);
    const duas = passos(d, "duas").at(-1)!;
    expect([com("atual", duas, 1), com("atual", duas, 2)]).toEqual([["par"], ["sim"]]);
    expect(detalhes(passos(d, "contrario").at(-1)!, 1)).toEqual(["recusa", "aceita", "aceita", "aceita"]);
  });

  it("a lista nunca passa de três estados, e voltar atrás dobra a cada letra", () => {
    const d = "seguir-todos-os-caminhos";
    expect(saidas(d, "juntos")).toEqual(["{a}", "{a}", "{a, b}", "{a, b, c}", "{a, d}", "{a, d}"]);
    expect(saidas(d, "sem")).toEqual(["1", "2", "3", "4", "4"]);
    expect(saidas(d, "nada")).toEqual(["…", "{i, s}", "{s}", "{n}", "{n}"]);
    expect(passos(d, "corrida").map((f) => detalhes(f)[0])).toEqual([
      "?",
      ...[5, 10, 20, 30].map((n) => `${(2 ** n - 1).toLocaleString("pt-BR")} tentativas`),
    ]);
  });

  it("são cinco erros, três com apostas; 5. separa as duas máquinas, e em análise é o beco", () => {
    const d = "conferir-a-maquina-antes-de-ligar";
    expect(saidas(d, "validar")).toEqual(["…", "1", "2", "3", "4", "5", "3"]);
    expect(com("marcado", passos(d, "diferenca").at(-1)!)).toEqual(["5."]);
    expect(saidas(d, "juntar")).toEqual(["4", "4", "3", "3", "2"]);
    expect(com("marcado", passos(d, "beco").at(-1)!)).toEqual(["em análise"]);
  });

  it("a pilha aponta o erro, e a janela nunca alcança as três letras", () => {
    const d = "o-que-falta-quando-falta-memoria";
    expect(detalhes(passos(d, "gavetas")[2]!)[2]).toBe("2 abertos e 5 abertos");
    expect(saidas(d, "pilha").at(-1)).toBe("certo");
    expect(saidas(d, "erros")).toEqual(["…", "erro na posição 2", "…", "ficou aberto na posição 0"]);
    expect(saidas(d, "repete")).toEqual(["…", "sim", "não", "não", "só sem repetir"]);
  });

  it("2+3*4 dá 20 ou 14, 8-3-2 dá 3 pela esquerda, e cada erro diz o que faltou", () => {
    const d = "da-regra-a-arvore";
    expect(detalhes(passos(d, "duas").at(-1)!)).toEqual(["20", "14"]);
    expect(saidas(d, "duas")).toEqual(["…", "1", "2", "2"]);
    expect(saidas(d, "tres")).toEqual(["…", "…", "…", "…", "…", "14"]);
    expect(saidas(d, "lado").slice(-2)).toEqual(["3", "7"]);
    expect(detalhes(passos(d, "erros").at(-1)!)).toEqual([
      'esperava um número ou "(", e o texto acabou',
      'não conheço "$" na posição 2',
      'esperava o fim, veio "3" na posição 2',
      'esperava ")", e o texto acabou',
    ]);
  });

  it("(()) sai do S, abc leva 8 passos em duas pilhas, e o para erra nas duas respostas", () => {
    const d = "o-mapa-do-que-da-e-do-que-nao-da";
    const cyk = passos(d, "cyk").at(-1)!;
    expect([1, 2, 3].map((k) => detalhes(cyk, k))).toEqual([["ninguém", "S", "ninguém"], ["ninguém", "C"], ["S"]]);
    expect(saidas(d, "pilhas", 1)).toEqual(["0", "1", "2", "3", "5", "8"]);
    expect(saidas(d, "lambda").at(-1)).toBe("6");
    expect(saidas(d, "teimoso")).toEqual(["…", "0", "0", "0"]);
  });

  it("o −2 está no lugar 4, 1010 fica fora da fila, e três setas viram seis", () => {
    const d = "infinitos-de-tamanhos-diferentes";
    expect(detalhes(passos(d, "inteiros").at(-1)!)).toEqual(["0", "1", "−1", "2", "−2", "3", "−3"]);
    const pares = passos(d, "pares").at(-1)!;
    expect(pares.fileiras.flatMap((f) => f.itens.map((i) => i.detalhe))).toEqual(Array.from({ length: 10 }, (_, i) => `lugar ${i}`));
    const diagonal = passos(d, "diagonal").at(-1)!;
    const nova = diagonal.saida[1]!.valor;
    expect(nova).toBe("1010");
    diagonal.fileiras.forEach((_, i) => expect(nomes(diagonal, i)[i]).not.toBe(nova[i]));
    expect(saidas(d, "fecho")).toEqual(["3", "4", "5", "6"]);
  });

  it("nenhuma arrumação muda a contagem de textos", () => {
    const d = "arrumar-a-gramatica";
    expect(saidas(d, "limpar")).toEqual(["…", "16", "16", "16", "16"]);
    expect(saidas(d, "formas")).toEqual(Array(4).fill("16"));
    expect(saidas(d, "esquerda")).toEqual(["…", "4", "4", "4"]);
    expect(detalhes(passos(d, "ordem").at(-1)!)).toEqual(["1.023 regras", "até 27 regras"]);
  });

  it("n+n tem 13 passos para baixo, n+n*n tem 14 para cima, e com * se empilha", () => {
    const d = "a-tabela-que-le-o-programa";
    expect(saidas(d, "ll", 1).at(-1)).toBe("13 de 13");
    expect(saidas(d, "lr", 1).at(-1)).toBe("14 de 14");
    expect(saidas(d, "lr")[4]).toBe("empilha *");
    expect(saidas(d, "erro")).toEqual(["…", "esperava n ou (, veio *", "…", "esperava ), veio $"]);
    expect(detalhes(passos(d, "conflito").at(-1)!, 1)).toEqual(["dá 14", "dá 20"]);
  });
});

describe("Inteligência Computacional", () => {
  interface Foto {
    texto: string;
    saida: { nome: string; valor: string }[];
    fileiras: { nome: string; itens: { nome: string; detalhe: string; estado: string }[] }[];
    desenho: { ligacoes: { estado: string }[] } | null;
  }
  const passos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as { fotos: Foto[] }).fotos;
  const saidas = (slug: string, nome: string, qual = 0) => passos(slug, nome).map((f) => f.saida[qual]?.valor);
  const nomes = (f: Foto, fileira = 0) => f.fileiras[fileira]!.itens.map((i) => i.nome);
  const detalhes = (f: Foto, fileira = 0) => f.fileiras[fileira]!.itens.map((i) => i.detalhe);
  const com = (estado: string, f: Foto, fileira = 0) => f.fileiras[fileira]!.itens.filter((i) => i.estado === estado).map((i) => i.nome);
  const slugs = () =>
    (lab.temas.find((t: { nome: string }) => t.nome === "Inteligência Computacional")!.demonstracoes as { slug: string }[]).map(
      (d) => d.slug,
    );

  it("são oito demonstrações, e o texto de cada passo cabe no celular", () => {
    expect(slugs()).toHaveLength(8);
    let quantos = 0;
    for (const slug of slugs())
      for (const cena of motorDe(slug).cenas)
        for (const f of passos(slug, cena)) {
          quantos++;
          expect(f.texto.length, f.texto).toBeLessThanOrEqual(110);
        }
    expect(quantos).toBeGreaterThan(150);
  });

  it("cinco pontos dão 12 rotas, e a rota sem cruzamento é a menor das três", () => {
    const d = "quarenta-e-tres-bilhoes-de-caminhos";
    expect(saidas(d, "contar")).toEqual(["…", "…", "…", "…", "24", "12", "43.589.145.600"]);
    expect(com("pronto", passos(d, "testar").at(-1)!)).toEqual(["0 A B C"]);
    expect(detalhes(passos(d, "guardar").at(-1)!, 1)).toEqual(["33", "2.305", "114.689"]);
  });

  it("o guloso dá 3 moedas, anda 26, leva 30 e gasta 8", () => {
    const d = "o-guloso-e-quando-ele-paga-caro";
    expect(nomes(passos(d, "troco").at(-1)!)).toEqual(["4", "1", "1"]);
    expect(saidas(d, "troco", 1).at(-1)).toBe("3");
    expect([saidas(d, "rua").at(-1), saidas(d, "rua", 1).at(-1)]).toEqual(["26", "20"]);
    expect(saidas(d, "carga", 1)).toEqual(["0", "30", "30", "48"]);
    expect(saidas(d, "cabo")).toEqual(["0", "4", "8", "7"]);
    expect(
      passos(d, "cabo")
        .at(-1)!
        .desenho!.ligacoes.filter((l) => l.estado === "usada"),
    ).toHaveLength(3);
  });

  it("a folga abre a lista, e a mesma semente dá os mesmos números", () => {
    const d = "um-pouco-de-sorte-de-proposito";
    expect(passos(d, "lista").map((f) => com("atual", f).length)).toEqual([0, 1, 2, 3, 4]);
    expect(saidas(d, "melhor", 1).slice(1)).toEqual(["550,0", ...Array(6).fill("467,8")]);
    expect(detalhes(passos(d, "chances").at(-1)!)).toEqual(["10%", "41%", "65%", "88%", "99%"]);
    const fim = passos(d, "semente").at(-1)!;
    expect(nomes(fim, 0)).toEqual(nomes(fim, 1));
    expect(nomes(fim, 0)).not.toEqual(nomes(fim, 2));
  });

  it("a busca para em 5 ou em 9, o ganho bate com a rota, e a troca chega a 52", () => {
    const d = "preso-no-morro-errado";
    expect(saidas(d, "morro")).toEqual(["1", "3", "5", "5", "2", "6", "9"]);
    const numero = (t?: string) => Number(t!.replace(",", "."));
    const rota = saidas(d, "cruzamento").map(numero);
    expect(rota[0]! - rota.at(-1)!).toBeCloseTo(numero(saidas(d, "ganho").at(-1)), 6);
    expect(saidas(d, "depositos")).toEqual(["…", "68", "56", "56", "52"]);
  });

  it("o VND para em 393,0, e a sacudida chega a 373,5", () => {
    const d = "sacudir-sem-estragar";
    expect(saidas(d, "vnd")).toEqual(["427,4", "397,8", "397,8", "393,0", "393,0", "393,0", "393,0"]);
    expect(nomes(passos(d, "pedacos").at(-1)!).join(" ")).toBe("0 1 2 6 7 3 4 5 8 9");
    expect(saidas(d, "ils").at(-1)).toBe("373,5");
    expect(saidas(d, "forca")).toEqual(["1", "2", "3", "1", "2", "3", "1"]);
  });

  it("frio quase não aceita piora, a lista tabu chega ao 9, e o calor da metade é 1,7", () => {
    const d = "esfriar-lembrar-e-seguir-o-rastro";
    expect([0, 1, 2].map((k) => detalhes(passos(d, "calor").at(-1)!, k))).toEqual([
      ["85%", "51%"],
      ["61%", "14%"],
      ["0,7%", "quase 0%"],
    ]);
    expect(saidas(d, "tabu")).toEqual(["1", "3", "5", "5", "5", "6", "9"]);
    expect(detalhes(passos(d, "esfriar").at(-1)!)).toEqual(["30", "7,2", "1,7", "0,42", "0,1"]);
    expect(
      passos(d, "cheiro")
        .slice(1)
        .map((f) => detalhes(f)[0]),
    ).toEqual(["67 vão", "78 vão", "86 vão", "91 vão"]);
  });

  it("a medida troca o vencedor, e só um mapa passa no limite dividido", () => {
    const d = "ganhou-mesmo";
    const medidas = passos(d, "medidas").at(-1)!;
    expect([com("pronto", medidas), com("pronto", medidas, 1)]).toEqual([["GRASP"], ["ILS"]]);
    expect(com("marcado", passos(d, "moedas").at(-1)!)).toEqual(["AAA", "BBB"]);
    expect(saidas(d, "moedas").at(-1)).toBe("25%");
    expect(passos(d, "limite").map((f) => com("pronto", f).length)).toEqual([0, 0, 2, 1]);
    expect([saidas(d, "media").at(-1), saidas(d, "media", 1).at(-1)]).toEqual(["12", "17"]);
  });

  it("cada regra ganha na sua nota, e o piso de 10 horas é alcançado", () => {
    const d = "quem-vai-primeiro-na-maquina";
    expect(
      passos(d, "regras")
        .slice(1)
        .map((f) => f.saida.map((x) => x.valor)),
    ).toEqual([
      ["36", "9", "2"],
      ["55", "5", "4"],
      ["43", "9", "1"],
    ]);
    expect(nomes(passos(d, "tirar").at(-1)!)).toEqual(["cartaz", "convite", "banner", "crachá", "livro"]);
    expect(saidas(d, "duas")).toEqual(["…", "3 h", "8 h", "12 h", "11 h", "10 h"]);
    expect(com("marcado", passos(d, "duas")[3]!)).toEqual(["6 h"]);
    expect(saidas(d, "etapas")).toEqual(["…", "27 h", "23 h", "22 h"]);
  });
});

describe("Cálculo I", () => {
  interface Foto {
    texto: string;
    saida: { nome: string; valor: string }[];
    fileiras: { nome: string; itens: { nome: string; detalhe: string; estado: string }[] }[];
    desenho: { ligacoes: { estado: string }[] } | null;
  }
  const passos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as { fotos: Foto[] }).fotos;
  const saidas = (slug: string, nome: string, qual = 0) => passos(slug, nome).map((f) => f.saida[qual]?.valor);
  const nomes = (f: Foto, fileira = 0) => f.fileiras[fileira]!.itens.map((i) => i.nome);
  const detalhes = (f: Foto, fileira = 0) => f.fileiras[fileira]!.itens.map((i) => i.detalhe);
  const com = (estado: string, f: Foto, fileira = 0) => f.fileiras[fileira]!.itens.filter((i) => i.estado === estado).map((i) => i.nome);
  const slugs = () =>
    (lab.temas.find((t: { nome: string }) => t.nome === "Cálculo I")!.demonstracoes as { slug: string }[]).map((d) => d.slug);

  it("são doze demonstrações, e o texto de cada passo cabe no celular", () => {
    expect(slugs()).toHaveLength(12);
    let quantos = 0;
    for (const slug of slugs())
      for (const cena of motorDe(slug).cenas)
        for (const f of passos(slug, cena)) {
          quantos++;
          expect(f.texto.length, f.texto).toBeLessThanOrEqual(110);
        }
    expect(quantos).toBeGreaterThan(150);
  });

  it("a folga passa duas peças, o quadro marca só o trecho do meio, e virar o sinal acerta tudo", () => {
    const d = "distancia-nao-tem-sinal";
    expect(com("pronto", passos(d, "folga").at(-1)!)).toEqual(["50,1", "49,8"]);
    expect(nomes(passos(d, "quadro").at(-1)!, 2)).toEqual(["+", "−", "+"]);
    expect(saidas(d, "virar")).toEqual(["…", "…", "1 de 6", "6 de 6"]);
    expect(com("pronto", passos(d, "pedacos").at(-1)!)).toEqual(["−1", "0", "6", "7"]);
  });

  it("os dois lados vão a 4, a cópia vai a 3 reais, e a tabela mente no fim", () => {
    const d = "perto-nao-e-igual";
    const fim = passos(d, "buraco").at(-1)!;
    expect([detalhes(fim), detalhes(fim, 1)]).toEqual([
      ["dá 3,9", "dá 3,99", "dá 3,999"],
      ["dá 4,1", "dá 4,01", "dá 4,001"],
    ]);
    expect(saidas(d, "lados").at(-1)).toBe("não existe");
    expect(detalhes(passos(d, "longe").at(-1)!)).toEqual(["103", "13", "4", "3,1", "3,01"]);
    expect(detalhes(passos(d, "mentira").at(-1)!)).toEqual(["11,0000", "10,0001", "0"]);
  });

  it("cinco cortes chegam perto de 1,516, e a diferença da serra troca de sinal", () => {
    const d = "sem-tirar-o-lapis";
    expect(nomes(passos(d, "metades").at(-1)!)).toEqual(["1,5", "1,5313"]);
    expect(saidas(d, "metades").slice(0, 6)).toEqual(["1", "0,5", "0,25", "0,125", "0,0625", "0,0313"]);
    const serra = detalhes(passos(d, "serra").at(-1)!);
    expect([serra[0], serra[3], serra[4], serra[6]]).toEqual(["−1.200", "−150", "300", "1.200"]);
    expect([saidas(d, "faixas").at(-1), saidas(d, "faixas", 1).at(-1)]).toEqual(["0,20", "100,20"]);
    expect(saidas(d, "furada").at(-1)).toBe("não");
  });

  it("a média do download vai a 24, o bico discorda, e a pessoa 51 traz 50 duplas", () => {
    const d = "a-velocidade-de-agora";
    expect(detalhes(passos(d, "download").at(-1)!)).toEqual(["27", "25,5", "24,3", "24,03"]);
    const bico = passos(d, "bico").at(-1)!;
    expect([detalhes(bico)[2], detalhes(bico, 1)[2]]).toEqual(["−1", "1"]);
    expect([saidas(d, "pessoa").at(-1), saidas(d, "pessoa", 1).at(-1)]).toEqual(["49,5", "50"]);
  });

  it("as tiras vão a 6, a roda gira 6, e o par acaba em 256 e 1.536", () => {
    const d = "as-regras-do-jogo";
    expect(saidas(d, "tiras").slice(-2)).toEqual(["6,1", "6,001"]);
    expect(nomes(passos(d, "engrenagens").at(-1)!)).toEqual(["pedal", "engrenagem", "roda"]);
    expect(detalhes(passos(d, "engrenagens").at(-1)!)).toEqual(["5", "15", "30"]);
    expect(detalhes(passos(d, "pares").at(-1)!).at(-1)).toBe("256 e 1.536");
    expect(com("pronto", passos(d, "conferir").at(-1)!)).toEqual(["4x³ · cos(x⁴)"]);
  });

  it("a diagonal cresce cada vez mais depressa, e a reta encosta com −3/8 e 2/3", () => {
    const d = "uma-coisa-puxa-a-outra";
    expect(detalhes(passos(d, "barra").at(-1)!)).toEqual(["0 px/s", "1,8 px/s", "2,77 px/s", "2,94 px/s"]);
    expect(saidas(d, "barra").slice(1)).toEqual(["40 px", "50 px", "104 px", "202 px"]);
    expect(saidas(d, "circulo").slice(-2)).toEqual(["−3/8", "2/3"]);
    expect(detalhes(passos(d, "freada").at(-1)!)).toEqual(["4,125", "4,0125", "4,0012"]);
  });

  it("a melhor velocidade custa 3,20, a ponta ganha do topo, e o lucro pede 30 reais", () => {
    const d = "o-melhor-ponto";
    expect(detalhes(passos(d, "van").at(-1)!)).toEqual(["4", "3,33", "3,2", "3,28", "3,71"]);
    expect(com("pronto", passos(d, "curva").at(-1)!)).toEqual(["7"]);
    const precos = passos(d, "precos").at(-1)!;
    expect([com("pronto", precos), com("pronto", precos, 1)]).toEqual([["25 reais"], ["30 reais"]]);
    expect(saidas(d, "descanso")).toEqual(["…", "um fundo", "…", "nada"]);
  });

  it("a reta erra mais longe, o expoente multiplica o erro, e a exponencial ganha", () => {
    const d = "a-reta-que-faz-conta-de-cabeca";
    const raiz = passos(d, "raiz").at(-1)!;
    expect([detalhes(raiz), detalhes(raiz, 1)]).toEqual([
      ["4,05", "4,5", "6,5"],
      ["0,0003", "0,0279", "0,5"],
    ]);
    expect(detalhes(passos(d, "erro").at(-1)!)).toEqual(["+1%", "+2,01%", "+3,03%"]);
    expect(detalhes(passos(d, "corrida").at(-1)!)).toEqual(["4,6", "100", "10.000", "44 algarismos"]);
    expect(detalhes(passos(d, "lhopital").at(-1)!)).toEqual(["0/0", "2/2"]);
  });

  it("o mês tem dois donos, o recorte tira três entradas, e o arco-seno devolve 0,1416", () => {
    const d = "toda-funcao-tem-volta";
    expect(com("marcado", passos(d, "donos").at(-1)!)).toEqual(["março"]);
    expect(com("nada", passos(d, "recorte").at(-1)!)).toEqual(["−3", "−2", "−1"]);
    expect(nomes(passos(d, "desfazer").at(-1)!, 1)).toEqual(["18", "12", "4"]);
    expect(nomes(passos(d, "arco").at(-1)!)).toEqual(["3", "0,1411", "0,1416"]);
  });

  it("a função presa vai a 0, os juros param em 2,7183, e a curva vai a 2", () => {
    const d = "espremer-entre-dois";
    expect(detalhes(passos(d, "confronto").at(-1)!)).toEqual(
      [0.5, 0.1, 0.01, 0.001].map((x) => (x * x * Math.cos(5 / x)).toLocaleString("pt-BR", { maximumFractionDigits: 7 }).replace("-", "−")),
    );
    expect(detalhes(passos(d, "juros").at(-1)!)).toEqual(["2", "2,25", "2,5937", "2,7048", "2,7169", "2,7183"]);
    const retas = passos(d, "assintotas").at(-1)!;
    expect([detalhes(retas), detalhes(retas, 1)]).toEqual([
      ["2,030303", "2,0003", "2,000003"],
      ["16", "151", "1.501"],
    ]);
  });

  it("a escada tem cinco degraus, Rolle dá 2, e o valor médio, 1,73", () => {
    const d = "por-que-vale";
    expect(passos(d, "escada").map((f) => nomes(f).length)).toEqual([1, 2, 3, 4, 5]);
    expect(com("pronto", passos(d, "rolle").at(-1)!)).toEqual(["2"]);
    expect(com("pronto", passos(d, "medio").at(-1)!)).toEqual(["1,73"]);
    expect(com("marcado", passos(d, "condicao").at(-1)!)).toEqual(["com derivada"]);
  });

  it("o grau 5 acerta em 0,5, a soma vai ao número e, e longe a imitação piora", () => {
    const d = "a-curva-que-imita-a-outra";
    expect(detalhes(passos(d, "seno").at(-1)!)).toEqual(["0,5", "0,4792", "0,4794"]);
    expect(saidas(d, "euler")).toEqual(["…", "0,7183", "0,2183", "0,0516", "0,0099", "0,0016"]);
    expect(detalhes(passos(d, "piora").at(-1)!, 1)).toEqual(["2", "0", "2,667", "−1,333", "−19,314"]);
    expect(saidas(d, "voltas").at(-1)).toBe(saidas(d, "voltas", 1).at(-1));
  });
});

describe("Cálculo II", () => {
  interface Foto {
    texto: string;
    saida: { nome: string; valor: string }[];
    fileiras: { nome: string; itens: { nome: string; detalhe: string; estado: string }[] }[];
    desenho: { ligacoes: { estado: string }[]; descricao: string } | null;
  }
  const passos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as { fotos: Foto[] }).fotos;
  const fim = (slug: string, nome: string) => passos(slug, nome).at(-1)!;
  const saidas = (f: Foto) => f.saida.map((s) => s.valor);
  const detalhes = (f: Foto, fileira = 0) => f.fileiras[fileira]!.itens.map((i) => i.detalhe);
  const com = (estado: string, f: Foto, fileira = 0) => f.fileiras[fileira]!.itens.filter((i) => i.estado === estado).map((i) => i.nome);
  const slugs = () =>
    (lab.temas.find((t: { nome: string }) => t.nome === "Cálculo II")!.demonstracoes as { slug: string }[]).map((d) => d.slug);
  /* Todo número com vírgula dito no texto de um passo tem de estar na tela daquele passo. */
  const naTela = (f: Foto, codigo: string[]) =>
    [...codigo, ...f.fileiras.flatMap((x) => [x.nome, ...x.itens.flatMap((i) => [i.nome, i.detalhe])]), ...saidas(f)].join(" ");

  it("são dez demonstrações, o texto cabe no celular, e os números ditos estão na tela", () => {
    expect(slugs()).toHaveLength(10);
    let quantos = 0;
    const soltos: string[] = [];
    for (const slug of slugs())
      for (const cena of motorDe(slug).cenas) {
        const { codigo } = motorDe(slug).rodar(cena) as unknown as { codigo: string[] };
        for (const f of passos(slug, cena)) {
          quantos++;
          expect(f.texto.length, f.texto).toBeLessThanOrEqual(110);
          for (const [n] of f.texto.matchAll(/\d+,\d+/g)) if (!naTela(f, codigo).includes(n)) soltos.push(`${cena}: ${n}`);
        }
      }
    expect(quantos).toBeGreaterThan(160);
    expect(soltos).toEqual([]);
  });

  it("as fatias apertam 5/6, o seno dá 0, a viagem dá 40 km, e a média é 3", () => {
    const d = "somar-fatias";
    expect([detalhes(fim(d, "fatias")), detalhes(fim(d, "fatias"), 1)]).toEqual([
      ["0,375", "0,5938", "0,735", "0,8234"],
      ["1,375", "1,0938", "0,935", "0,8434"],
    ]);
    expect(saidas(fim(d, "sinal"))).toEqual(["0", "4"]);
    expect(saidas(fim(d, "viagem"))).toEqual(["40 km"]);
    expect(detalhes(fim(d, "media"))).toEqual(["9", "3", "3"]);
  });

  it("a taxa da área é a altura, o atalho dá 34, e o buraco diverge", () => {
    const d = "o-atalho";
    expect([detalhes(fim(d, "acumular")), saidas(fim(d, "acumular"))]).toEqual([
      ["5", "4,1", "4,01"],
      ["4", "4"],
    ]);
    expect([detalhes(fim(d, "subtrair")), detalhes(fim(d, "subtrair"), 1)]).toEqual([
      ["36", "2"],
      ["43", "9"],
    ]);
    expect(detalhes(fim(d, "buraco"))).toEqual(["9", "99", "999"]);
    expect(saidas(fim(d, "idaevolta"))).toEqual(["5", "13"]);
  });

  it("as pontas certas dão 32,67, e as duas respostas diferem por ln(4)/4", () => {
    const d = "desfazer-as-regras";
    expect(saidas(fim(d, "dentro"))).toEqual(["sen(x² + 5x)"]);
    expect(detalhes(fim(d, "pontas"), 1)).toEqual(["32,67", "2,67"]);
    expect(com("marcado", fim(d, "partes"), 1)).toEqual(["sobra integrar"]);
    expect(detalhes(fim(d, "duas"), 2)).toEqual(["0,3466", "0,3466", "0,3466"]);
  });

  it("a média é 1/2, o ângulo refaz o círculo, e as somas cercam 0,747", () => {
    const d = "quando-nada-encaixa";
    expect(detalhes(fim(d, "quadrado"))).toEqual(["0", "0,5", "1", "0,5", "0"]);
    expect([detalhes(fim(d, "raiz")), detalhes(fim(d, "raiz"), 1)]).toEqual([
      ["−2", "−1,41", "0", "1,41", "2"],
      ["0", "1,41", "2", "1,41", "0"],
    ]);
    expect(detalhes(fim(d, "fracoes"))).toEqual(["−4", "9"]);
    expect([detalhes(fim(d, "semformula")).at(-1), detalhes(fim(d, "semformula"), 1).at(-1)]).toEqual(["0,7471", "0,7465"]);
  });

  it("uma cauda para e a outra não, e a corneta enche sem se pintar", () => {
    const d = "ate-o-infinito";
    expect([detalhes(fim(d, "caudas")), detalhes(fim(d, "caudas"), 1)]).toEqual([
      ["0,9", "0,999", "0,999999"],
      ["2,3", "6,9", "13,8"],
    ]);
    expect(detalhes(fim(d, "fuga"))).toEqual(["1,8", "1,98", "1,998"]);
    expect(detalhes(fim(d, "corneta"))).toEqual(["2,83", "3,11", "3,14"]);
    expect(detalhes(fim(d, "elevador"))).toEqual(["10", "0", "10", "0"]);
  });

  it("os discos vão a 36π, os tubos vão a 4π/15, e a estrada, a 14/3", () => {
    const d = "girar-e-medir";
    expect(detalhes(fim(d, "esfera"))).toEqual(["40,5π", "36,5π", "36,005π"]);
    expect(detalhes(fim(d, "arruela"))).toEqual(["2,25π", "π", "1,25π", "0,25π"]);
    expect(detalhes(fim(d, "casca"), 1)).toEqual(["0,8698", "0,8378"]);
    expect(detalhes(fim(d, "estrada"))).toEqual(["4,583", "4,647", "4,666"]);
  });

  it("os níveis apertam para fora, e os caminhos discordam", () => {
    const d = "o-mapa-das-altitudes";
    expect(detalhes(fim(d, "niveis"))).toEqual(["1", "2", "3", "4"]);
    expect(detalhes(fim(d, "aperta"), 1)).toEqual(["0,83", "0,64", "0,54"]);
    expect(detalhes(fim(d, "caminhos"))).toEqual(["0", "1", "0,59"]);
    expect([detalhes(fim(d, "parabola")), detalhes(fim(d, "parabola"), 1)]).toEqual([
      ["0,009999", "0,0001", "0,000001"],
      ["0,5", "0,5", "0,5"],
    ]);
  });

  it("os passos sobem, a seta é a melhor direção, e o passo grande explode", () => {
    const d = "para-que-lado-subir";
    expect(passos(d, "neblina").map((f) => f.saida[0]!.valor)).toEqual(["94", "96,72", "98,1", "99,3", "99,89", "99,89"]);
    expect(detalhes(fim(d, "direcoes"))).toEqual(["5,66", "−4", "−5,6", "0"]);
    expect(saidas(fim(d, "sela"))).toEqual(["−4", "sela"]);
    expect(detalhes(fim(d, "passo"), 2)).toEqual(["1", "−1,5", "2,25", "−3,375"]);
  });

  it("a diferencial chega perto, o erro do plano some mais depressa, e a conta cai 0,50", () => {
    const d = "o-plano-que-encosta";
    expect(saidas(fim(d, "forma"))).toEqual(["300", "311,38"]);
    expect(detalhes(fim(d, "encosta"), 1)).toEqual(["0,707", "0,141", "0,014"]);
    expect(com("marcado", fim(d, "mentem"), 1)).toEqual(["x = 0,1", "x = 0,001"]);
    expect([detalhes(fim(d, "conta"), 1), saidas(fim(d, "conta"))]).toEqual([["−0,6", "−0,51", "−0,501"], ["−0,50"]]);
  });

  it("o melhor é 150, com as setas alinhadas em 5, e o maior do disco está na borda", () => {
    const d = "preso-na-trilha";
    expect(detalhes(fim(d, "orcamento"))).toEqual(["0", "96", "150", "96", "0"]);
    expect([0, 1, 2].map((i) => detalhes(fim(d, "setas"), i))).toEqual([
      ["8", "2"],
      ["2", "8"],
      ["5", "5"],
    ]);
    expect([detalhes(fim(d, "afrouxar")), detalhes(fim(d, "afrouxar"), 1)]).toEqual([
      ["150", "155,04", "160,17"],
      ["150", "155", "160"],
    ]);
    expect(saidas(fim(d, "disco"))).toEqual(["−1", "8"]);
  });
});

describe("Cálculo Numérico", () => {
  interface Foto {
    texto: string;
    saida: { nome: string; valor: string }[];
    fileiras: { nome: string; itens: { nome: string; detalhe: string; estado: string }[] }[];
    desenho: { ligacoes: { estado: string }[]; descricao: string } | null;
  }
  const passos = (slug: string, nome: string) => (motorDe(slug).rodar(nome) as unknown as { fotos: Foto[] }).fotos;
  const fim = (slug: string, nome: string) => passos(slug, nome).at(-1)!;
  const saidas = (f: Foto) => f.saida.map((s) => s.valor);
  const detalhes = (f: Foto, fileira = 0) => f.fileiras[fileira]!.itens.map((i) => i.detalhe);
  const com = (estado: string, f: Foto, fileira = 0) => f.fileiras[fileira]!.itens.filter((i) => i.estado === estado).map((i) => i.nome);
  const slugs = () =>
    (lab.temas.find((t: { nome: string }) => t.nome === "Cálculo Numérico")!.demonstracoes as { slug: string }[]).map((d) => d.slug);
  /* Todo número com vírgula dito no texto de um passo tem de estar na tela daquele passo. */
  const naTela = (f: Foto, codigo: string[]) =>
    [...codigo, ...f.fileiras.flatMap((x) => [x.nome, ...x.itens.flatMap((i) => [i.nome, i.detalhe])]), ...saidas(f)].join(" ");

  it("são dez demonstrações, o texto cabe no celular, e os números ditos estão na tela", () => {
    expect(slugs()).toHaveLength(10);
    let quantos = 0;
    const soltos: string[] = [];
    for (const slug of slugs())
      for (const cena of motorDe(slug).cenas) {
        const { codigo } = motorDe(slug).rodar(cena) as unknown as { codigo: string[] };
        for (const f of passos(slug, cena)) {
          quantos++;
          expect(f.texto.length, f.texto).toBeLessThanOrEqual(110);
          for (const [n] of f.texto.matchAll(/\d+,\d+/g)) if (!naTela(f, codigo).includes(n)) soltos.push(`${cena}: ${n}`);
        }
      }
    expect(quantos).toBeGreaterThan(160);
    expect(soltos).toEqual([]);
  });

  it("dez vezes 0,1 não dá 1, a base 2 não acaba, e a ordem muda a soma", () => {
    const d = "o-computador-arredonda";
    expect([detalhes(fim(d, "dez")), saidas(fim(d, "dez"))]).toEqual([
      ["0,30000000000000004", "0,7999999999999999", "0,9999999999999999"],
      ["não", "sim"],
    ]);
    expect(detalhes(fim(d, "base"))).toEqual(["0,2", "0,4", "0,8", "1,6", "1,2", "0,4"]);
    expect(saidas(fim(d, "base"))).toEqual(["0,000110…"]);
    expect([detalhes(fim(d, "ordem")), detalhes(fim(d, "ordem"), 1)]).toEqual([
      ["100", "100"],
      ["0,8", "101"],
    ]);
    expect(detalhes(fim(d, "limites"))).toEqual(["9.990", "0,00001", "não cabe", "0"]);
  });

  it("a carga erra 133%, o produto salva a raiz, e um sopro leva a (2; 0)", () => {
    const d = "quanto-erro-cabe-na-conta";
    expect(saidas(fim(d, "balanca"))).toEqual(["0,05%", "133%"]);
    expect([detalhes(fim(d, "raizes")), detalhes(fim(d, "raizes"), 1)]).toEqual([
      ["100", "100"],
      ["0", "0,01"],
    ]);
    expect([detalhes(fim(d, "soma")), detalhes(fim(d, "soma"), 1), saidas(fim(d, "soma"))]).toEqual([
      ["1.859.624", "21.277.210", "4.442"],
      ["6,1", "2,1"],
      ["2,1"],
    ]);
    expect(detalhes(fim(d, "retas"))).toEqual(["(1; 1)", "(2; 0)"]);
  });

  it("quatro termos bastam perto do zero, Horner dá 5, e o melhor passo é o do meio", () => {
    const d = "trocar-a-funcao-por-um-polinomio";
    expect([detalhes(fim(d, "seno")), saidas(fim(d, "seno"))]).toEqual([
      ["1", "0,83333", "0,84167", "0,84147"],
      ["0,84147", "−30,16"],
    ]);
    expect([detalhes(fim(d, "horner")), saidas(fim(d, "horner"))]).toEqual([
      ["2", "0", "2", "5"],
      ["3", "6"],
    ]);
    expect([detalhes(fim(d, "metades")).at(-1), detalhes(fim(d, "metades"), 1)[1], saidas(fim(d, "metades"))[0]]).toEqual([
      "−0,625",
      "2,1 × 10⁻⁹",
      "2,1 × 10⁻⁹",
    ]);
    expect(detalhes(fim(d, "passo"))).toEqual(["1,4 × 10⁻²", "1,4 × 10⁻⁴", "6,6 × 10⁻⁹", "4,3 × 10⁻⁴", "2,7"]);
    expect(com("pronto", fim(d, "passo"))).toEqual(["10⁻⁸"]);
  });

  it("os cortes fecham em 1,52, uma ponta fica presa, e f pequena engana", () => {
    const d = "cercar-a-raiz";
    expect(fim(d, "meio").fileiras[0]!.itens.map((i) => i.nome)).toEqual(["1,5", "1,75", "1,625", "1,5625", "1,53125"]);
    expect([detalhes(fim(d, "falsa")), saidas(fim(d, "falsa"))]).toEqual([
      ["1,33333", "1,46269", "1,50402", "1,51633", "1,51992"],
      ["0,0015", "0,0099"],
    ]);
    expect([com("marcado", fim(d, "engana")), saidas(fim(d, "engana"))]).toEqual([["x = 0,1"], ["0,1"]]);
    expect([detalhes(fim(d, "encosta")), saidas(fim(d, "encosta"))]).toEqual([["1", "0", "1"], ["não começa"]]);
  });

  it("só um jeito serve, a tangente chega em quatro passos, e o vai e vem é avisado", () => {
    const d = "saltar-ate-a-raiz";
    expect([detalhes(fim(d, "fixo")), detalhes(fim(d, "fixo"), 1)]).toEqual([
      ["1,51829", "1,52094", "1,52132"],
      ["1,38", "0,6", "−1,78"],
    ]);
    expect(detalhes(fim(d, "tangente")).at(-1)).toBe("1,5213797");
    const corrida = passos(d, "corrida");
    const chegou = (i: number) => corrida[i]!.fileiras.filter((x) => x.itens[1]!.detalhe === "7 ou mais").map((x) => x.nome);
    expect([chegou(2), chegou(3), chegou(5)]).toEqual([[], ["Newton"], ["Secante", "Newton"]]);
    expect([detalhes(fim(d, "roda")), saidas(fim(d, "roda"))]).toEqual([["0", "2", "0", "2", "0"], ["não chegou"]]);
  });

  it("o pivô pequeno responde (0, 1), a troca conserta, e L e U servem duas vezes", () => {
    const d = "eliminar-sem-se-queimar";
    expect([saidas(fim(d, "queima")), saidas(fim(d, "troca"))]).toEqual([
      ["1", "0"],
      ["1", "1"],
    ]);
    const x = passos(d, "guardar").filter((f) => f.fileiras[3]!.itens[0]!.detalhe !== "?");
    expect(x.map((f) => detalhes(f, 3))).toEqual([
      ["1", "1", "1"],
      ["1", "2", "3"],
    ]);
    expect([detalhes(fim(d, "cholesky")), com("marcado", fim(d, "cholesky"), 1)]).toEqual([["3", "1", "2"], ["raiz de 1 − 4"]]);
  });

  it("Jacobi e Seidel fecham em 1, 2 e 3, e a ordem das linhas decide", () => {
    const d = "chutar-e-melhorar";
    expect([detalhes(fim(d, "jacobi"), 2), detalhes(fim(d, "seidel"), 2)]).toEqual([
      ["1,065", "2,0906", "3,0708"],
      ["0,9842", "1,9979", "3,0038"],
    ]);
    expect([detalhes(fim(d, "ordem"))[2], detalhes(fim(d, "ordem"), 1)[2]]).toEqual(["(433; −1.727)", "(1,0017; 0,9994)"]);
    expect([detalhes(fim(d, "criterios")), detalhes(fim(d, "criterios"), 1), saidas(fim(d, "criterios"))]).toEqual([
      ["0,25", "1,5"],
      ["0,25", "0,375"],
      ["Seidel chega"],
    ]);
  });

  it("a parábola passa por 2,875, e mudar os pontos de lugar acalma a curva", () => {
    const d = "a-curva-que-passa-por-todos";
    expect(saidas(fim(d, "tres"))).toEqual(["2,875"]);
    expect([0, 1, 2, 3].map((i) => detalhes(fim(d, "tabela"), i))).toEqual([
      ["1", "3", "2", "4"],
      ["2", "−1", "2"],
      ["−1,5", "1,5"],
      ["1"],
    ]);
    expect([detalhes(fim(d, "runge")), detalhes(fim(d, "pontas"))]).toEqual([
      ["0,43", "1,92", "59,82"],
      ["0,56", "0,11", "0,02"],
    ]);
  });

  it("a média ganha, a parábola erra 0,8, e um ponto errado triplica a subida", () => {
    const d = "a-curva-que-passa-perto";
    expect([detalhes(fim(d, "constante")), saidas(fim(d, "constante"))]).toEqual([["29", "29", "26"], ["6"]]);
    expect(detalhes(fim(d, "grau"))).toEqual(["4,3", "0,8", "0"]);
    expect(saidas(fim(d, "logaritmo"))).toEqual(["0,717 + 0,394x", "2,05 · exp(0,394x)", "+48%"]);
    expect([saidas(passos(d, "engano")[1]!), saidas(fim(d, "engano"))]).toEqual([
      ["6", "36"],
      ["2", "20"],
    ]);
  });

  it("o carro andou 68,5 ou 69,7 metros, e o erro cai por 4 e por 16", () => {
    const d = "a-area-por-amostras";
    expect(saidas(fim(d, "carro"))).toEqual(["68,5 m", "69,7 m"]);
    expect([detalhes(fim(d, "dobrar")), detalhes(fim(d, "dobrar"), 1), saidas(fim(d, "dobrar"))]).toEqual([
      ["0,035649", "0,00894", "0,002237"],
      ["0,000579", "0,000037", "0,000002"],
      ["4", "15,9"],
    ]);
    expect(detalhes(fim(d, "gauss"))).toEqual(["1,859141", "1,717896", "1,718281"]);
    expect([detalhes(fim(d, "sobra"), 1), saidas(fim(d, "sobra"))]).toEqual([["69,7", "25"], ["94,7 m"]]);
  });
});
