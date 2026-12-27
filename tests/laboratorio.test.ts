/* laboratorio.test.ts — as demonstrações viram páginas do site, com todas as cenas certas e sem sobra de rascunho. */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { describe, it, expect } from "vitest";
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
  linha: number;
  texto: string;
  falha: string | null;
  /* Cada motor desenha a memória do seu jeito: em partes ou em nós. */
  partes: { titulo: string; blocos: { valor: string; quem: string }[] }[];
  nos: { valor: string; perdido?: boolean }[];
  saida: { nome: string; valor: string }[];
}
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
        expect(fotos.length, nome).toBeGreaterThanOrEqual(3);
        for (const f of fotos) {
          expect(codigo[f.linha], `${nome}: ${f.texto}`).toBeDefined();
          expect(f.texto.length, nome).toBeGreaterThan(5);
        }
      }
    }
  });

  it("não sobra código de disciplina, link para rascunho nem capítulo", () => {
    for (const s of saidas) expect(s.texto, s.arquivo).not.toMatch(/HC-?\d|DCC\d|rascunho|cap[ií]tulo/i);
  });

  it("todo link e script interno chega a um arquivo que existe, sem endereço relativo", () => {
    const doSite = new Set(["/", "/aprender", "/programs", "/trilhas", "/conheca", "/terms", "/privacy"]);
    for (const m of menu) doSite.add(m.path);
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

/* Fim de laboratorio.test.ts */
