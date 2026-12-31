/* formais-gabarito.test.ts — as respostas de Linguagens Formais e Autômatos refeitas com máquinas e gramáticas lidas das páginas. */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { br, exercicio, numeros, programa } from "./gabaritos";

const DISCIPLINA = "linguagens-formais";
const [LETRA, CAMINHOS, CONFERIR, MEMORIA, ARVORE, MAPA, INFINITOS, ARRUMAR, TABELA] = [
  "a-maquina-que-le-uma-letra-por-vez",
  "seguir-todos-os-caminhos",
  "conferir-a-maquina-antes-de-ligar",
  "o-que-falta-quando-falta-memoria",
  "da-regra-a-arvore",
  "o-mapa-do-que-da-e-do-que-nao-da",
  "infinitos-de-tamanhos-diferentes",
  "arrumar-a-gramatica",
  "a-tabela-que-le-o-programa",
] as [string, string, string, string, string, string, string, string, string];
const resposta = (capitulo: string, n: number) => exercicio(DISCIPLINA, capitulo, n).resposta;
const enunciado = (capitulo: string, n: number) => exercicio(DISCIPLINA, capitulo, n).enunciado;
const resumo = (capitulo: string) =>
  fs
    .readFileSync(path.resolve(__dirname, `../content/learn-tech/disciplinas-paginas/${DISCIPLINA}/${capitulo}/resumo.md`), "utf8")
    .replaceAll("\r", "");
const blocos = (capitulo: string, tipo: string) =>
  [...resumo(capitulo).matchAll(/```(\w+)\n([\s\S]*?)\n```/g)].filter((m) => m[1] === tipo).map((m) => m[2]!);
const crases = (texto: string) => [...texto.matchAll(/`([^`]+)`/g)].map((m) => m[1]!);
/* A tabela que vem depois de um trecho do texto. A barra dentro de `código` não separa. */
function tabela(capitulo: string, trecho: string) {
  const texto = resumo(capitulo);
  const onde = texto.indexOf(trecho);
  expect(onde, trecho).toBeGreaterThanOrEqual(0);
  const linhas = /(?:^\|.*\n)+/m.exec(texto.slice(onde))![0].trim().split("\n");
  return [linhas[0]!, ...linhas.slice(2)].map((l) =>
    l
      .replace(/\*\*/g, "")
      .split(/(?<!\\)\|/)
      .slice(1, -1)
      .map((c) => c.trim()),
  );
}
const textos = (letras: string, max: number) => {
  let ultimos = [""];
  const todos = [""];
  for (let n = 0; n < max; n++) todos.push(...(ultimos = ultimos.flatMap((t) => [...letras].map((l) => t + l))));
  return todos;
};

/* Máquinas finitas. '' é o passo sem ler nada. */
interface Maquina {
  letras: string;
  inicial: string;
  finais: string[];
  passos: Record<string, Record<string, string[]>>;
}
const le = (m: Maquina, lista: string[], c: string) => [...new Set(lista.flatMap((e) => m.passos[e]?.[c] ?? []))].sort();
const aceita = (m: Maquina, t: string) => [...t].reduce((l, c) => le(m, l, c), [m.inicial]).some((e) => m.finais.includes(e));
function semApostas(m: Maquina): Maquina {
  const nome = (l: string[]) => l.join(",") || "nenhum";
  const listas = new Map([[m.inicial, [m.inicial]]]);
  const passos: Maquina["passos"] = {};
  for (const [n, l] of listas) {
    passos[n] = {};
    for (const c of m.letras) {
      const d = le(m, l, c);
      listas.set(nome(d), d);
      passos[n]![c] = [nome(d)];
    }
  }
  return { ...m, finais: [...listas].filter(([, l]) => l.some((e) => m.finais.includes(e))).map(([n]) => n), passos };
}
const alcanca = (m: Maquina, de = m.inicial) => {
  const v = new Set([de]);
  for (const e of v) for (const l of Object.values(m.passos[e] ?? {})) l.forEach((d) => v.add(d));
  return [...v];
};
/* Quantos estados tem a menor máquina: os grupos que nenhum final separa. */
function menor(m: Maquina) {
  const vivos = alcanca(m);
  let grupo: Record<string, string> = Object.fromEntries(vivos.map((e) => [e, String(m.finais.includes(e))]));
  for (let antes = 0; ;) {
    const agora = new Set(Object.values(grupo)).size;
    if (agora === antes) return agora;
    antes = agora;
    const marca = Object.fromEntries(vivos.map((e) => [e, [grupo[e], ...[...m.letras].map((c) => grupo[m.passos[e]![c]![0]!])].join()]));
    const ids = [...new Set(Object.values(marca))];
    grupo = Object.fromEntries(vivos.map((e) => [e, String(ids.indexOf(marca[e]!))]));
  }
}
/* Lê a tabela da página: a primeira coluna é o estado, "(final)" marca os finais, "–" é caminho morto. */
function maquina(capitulo: string, trecho: string, letras: string): Maquina {
  const linhas = tabela(capitulo, trecho).slice(1);
  const estado = (c: string) => c.replace(/ \((inicial e final|final|inicial)\)/, "");
  return {
    letras,
    inicial: estado(linhas[0]![0]!),
    finais: linhas.filter((l) => /final\)/.test(l[0]!)).map((l) => estado(l[0]!)),
    passos: Object.fromEntries(
      linhas.map(([e, ...d]) => [estado(e!), Object.fromEntries(d.map((x, i) => [letras[i]!, x === "–" ? [] : x.split(" ou ")]))]),
    ),
  };
}

/* Gramáticas, escritas como na página. [] é a regra vazia. */
type Gramatica = Record<string, string[][]>;
const gramatica = (linhas: string[]): Gramatica =>
  Object.fromEntries(
    linhas.map((l) => {
      const [n, r] = l.split("→").map((x) => x.trim()) as [string, string];
      return [n, r.split(" | ").map((x) => x.split(/\s+/).filter((s) => s && s !== "ε"))];
    }),
  );
const daPagina = (bloco: string) => gramatica(bloco.split("\n"));
function gera(g: Gramatica, inicio: string, max: number) {
  const t: Record<string, Set<string>> = Object.fromEntries(Object.keys(g).map((n) => [n, new Set<string>()]));
  for (let mudou = true; mudou;) {
    mudou = false;
    for (const n in g)
      for (const r of g[n]!) {
        let f = [""];
        for (const s of r) f = f.flatMap((a) => (s in g ? [...t[s]!] : [s]).map((b) => a + b)).filter((x) => x.length <= max);
        for (const x of f)
          if (!t[n]!.has(x)) {
            t[n]!.add(x);
            mudou = true;
          }
      }
  }
  return [...t[inicio]!].sort();
}
const somem = (g: Gramatica) => {
  const v = new Set<string>();
  for (let antes = -1; antes !== v.size;) {
    antes = v.size;
    for (const n in g) if (g[n]!.some((r) => r.every((s) => v.has(s)))) v.add(n);
  }
  return v;
};
/* As letras com que uma sequência pode começar, e se ela pode sumir. */
function comeco(g: Gramatica, seq: string[], p: Record<string, Set<string>>): [Set<string>, boolean] {
  const v = somem(g);
  const l = new Set<string>();
  for (const s of seq) {
    if (s in g) p[s]!.forEach((x) => l.add(x));
    else l.add(s);
    if (!v.has(s)) return [l, false];
  }
  return [l, true];
}
function primeirosESeguintes(g: Gramatica, inicio: string) {
  const vazios = () => Object.fromEntries(Object.keys(g).map((n) => [n, new Set<string>()])) as Record<string, Set<string>>;
  const [p, f] = [vazios(), vazios()];
  f[inicio]!.add("$");
  const tamanho = () => [...Object.values(p), ...Object.values(f)].reduce((s, x) => s + x.size, 0);
  for (let antes = -1; antes !== tamanho();) {
    antes = tamanho();
    for (const n in g)
      for (const r of g[n]!) {
        comeco(g, r, p)[0].forEach((x) => p[n]!.add(x));
        r.forEach((s, i) => {
          if (!(s in g)) return;
          const [l, some] = comeco(g, r.slice(i + 1), p);
          l.forEach((x) => f[s]!.add(x));
          if (some) f[n]!.forEach((x) => f[s]!.add(x));
        });
      }
  }
  return { p, f };
}
function tabelaLL(g: Gramatica, inicio: string) {
  const { p, f } = primeirosESeguintes(g, inicio);
  const t: Record<string, string[]> = {};
  for (const n in g)
    for (const r of g[n]!) {
      const [l, some] = comeco(g, r, p);
      for (const x of new Set([...l, ...(some ? f[n]! : [])])) (t[`${n} com ${x}`] ??= []).push(r.join(" ") || "ε");
    }
  return { t, conflitos: Object.keys(t).filter((k) => t[k]!.length > 1) };
}
function tabelaSLR(g: Gramatica, inicio: string) {
  const regras: [string, string[]][] = [
    ["S'", [inicio]],
    ...Object.entries(g).flatMap(([n, l]) => l.map((r): [string, string[]] => [n, r])),
  ];
  const { f } = primeirosESeguintes(g, inicio);
  const fechar = (itens: string[]) => {
    const s = new Set(itens);
    for (const x of s) {
      const [k, ponto] = x.split(".").map(Number) as [number, number];
      const depois = regras[k]![1][ponto];
      if (depois !== undefined && depois in g) regras.forEach(([n], j) => n === depois && s.add(`${j}.0`));
    }
    return [...s].sort();
  };
  const estados = [fechar(["0.0"])];
  const casas: Record<string, string>[] = [];
  let conflitos = 0;
  for (let e = 0; e < estados.length; e++) {
    const casa: Record<string, string> = (casas[e] = {});
    const por = (c: string, a: string) => {
      if (casa[c] && casa[c] !== a) conflitos++;
      else casa[c] = a;
    };
    const saem: Record<string, string[]> = {};
    for (const x of estados[e]!) {
      const [k, ponto] = x.split(".").map(Number) as [number, number];
      const s = regras[k]![1][ponto];
      if (s !== undefined) (saem[s] ??= []).push(`${k}.${ponto + 1}`);
    }
    for (const s in saem) {
      const novo = fechar(saem[s]!);
      let d = estados.findIndex((q) => q.join() === novo.join());
      if (d < 0) d = estados.push(novo) - 1;
      por(s, s in g ? String(d) : `e${d}`);
    }
    for (const x of estados[e]!) {
      const [k, ponto] = x.split(".").map(Number) as [number, number];
      if (ponto === regras[k]![1].length)
        if (k === 0) por("$", "aceita");
        else f[regras[k]![0]]!.forEach((c) => por(c, `r${k}`));
    }
  }
  const itens = estados.map((q) =>
    q.map((x) => {
      const [k, ponto] = x.split(".").map(Number) as [number, number];
      const [n, r] = regras[k]!;
      return `${n} → ${[...r.slice(0, ponto), "·", ...r.slice(ponto)].join(" ")}`;
    }),
  );
  return { regras, casas, itens, conflitos };
}

describe("os gabaritos de Linguagens Formais e Autômatos", () => {
  const preco = maquina(LETRA, "## Exemplo completo: 12.5", "DP");
  const tipos = (t: string) => t.replace(/\d/g, "D").replace(/\./g, "P");
  const terminaEm110 = maquina(CAMINHOS, "Então a máquina aposta:", "01");

  it("a máquina de preço: a tabela, o programa e os textos do capítulo 1", () => {
    for (const t of textos("DP", 8)) expect(aceita(preco, t), t).toBe(/^D+(PD+)?$/.test(t));
    const p = programa(DISCIPLINA, LETRA, ["passos", "finais", "aceita"]);
    expect(Object.keys(p.passos)).toEqual(Object.keys(preco.passos));
    for (const [e, s] of Object.entries(preco.passos)) for (const c of "DP") expect(p.passos[e][c], e).toBe(s[c]![0]);
    expect([...p.finais]).toEqual(preco.finais);
    expect(["12.5", "3.", ".5"].map((t) => p.aceita(t))).toEqual([true, false, false]);
    const [t1] = crases(enunciado(LETRA, 1)) as [string];
    expect(resposta(LETRA, 1)).toMatch(aceita(preco, tipos(t1)) ? /aceita/ : /recusa/);
    const trocada = { ...preco, finais: Object.keys(preco.passos).filter((e) => !preco.finais.includes(e)) };
    const citados = crases(resposta(LETRA, 4));
    expect(citados).toEqual(["3.", ".5", "1.2.3"]);
    for (const t of [...citados, ""]) expect(aceita(trocada, tipos(t)), t).toBe(true);
    for (const t of textos("DP", 6)) expect(aceita(trocada, t)).toBe(!aceita(preco, t));
  });

  it("as contas com linguagens, as duas máquinas de uma vez e os restos", () => {
    const L = ["a", "ab"];
    const M = ["b", ""];
    const junta = (x: string[], y: string[]) =>
      [...new Set(x.flatMap((a) => y.map((b) => a + b)))].sort((a, b) => a.length - b.length || (a < b ? -1 : 1));
    const conjunto = (x: string[]) => `{${x.map((t) => t || "ε").join(", ")}}`;
    const contas = Object.fromEntries(tabela(LETRA, "Com L = {a, ab}").map(([c, , r]) => [c!, r!]));
    expect(contas["L ∪ M"]).toBe(conjunto([...L, ...M]));
    expect(contas["L · M"]).toBe(conjunto(junta(L, M)));
    expect(contas["M · M"]).toBe(conjunto(junta(M, M)));
    const duas = maquina(LETRA, "O estado da máquina nova é o **par**", "01");
    const par = (t: string) => t.split("0").length % 2 === 1;
    for (const t of textos("01", 8)) expect(aceita(duas, t), t).toBe(par(t) && t.endsWith("1"));
    const [t5] = crases(enunciado(LETRA, 5)) as [string];
    expect(aceita(duas, t5)).toBe(true);
    expect(resposta(LETRA, 5)).toMatch(/^Sim\. Dois zeros/);
    expect(par("")).toBe(true);
    const [k] = numeros(enunciado(LETRA, 3)) as [number];
    const resto: Maquina = {
      letras: "a",
      inicial: "0",
      finais: ["0"],
      passos: Object.fromEntries(Array.from({ length: k }, (_, i) => [String(i), { a: [String((i + 1) % k)] }])),
    };
    expect(menor(resto)).toBe(3);
    expect(resposta(LETRA, 3)).toMatch(/^Três: resto 0, resto 1 e resto 2/);
    const um: Maquina = { letras: "01", inicial: "n", finais: ["v"], passos: { n: { 0: ["n"], 1: ["v"] }, v: { 0: ["v"], 1: ["v"] } } };
    for (const t of textos("01", 7)) expect(aceita(um, t)).toBe(t.includes("1"));
    expect(resposta(LETRA, 2)).toMatch(/Dois estados.*com `0` fica, com `1` vai/);
  });

  it("todos os caminhos juntos, sem apostas e o preço de cada um", () => {
    for (const t of textos("01", 8)) expect(aceita(terminaEm110, t), t).toBe(t.endsWith("110"));
    const listas = (t: string) => [...t].reduce((l, c) => [...l, le(terminaEm110, l.at(-1)!, c)], [["a"]]);
    const li = tabela(CAMINHOS, "## Exemplo completo: 0110").slice(1);
    expect(li.map((l) => l[1])).toEqual(listas("0110").map((l) => l.join(", ")));
    expect([...programa(DISCIPLINA, CAMINHOS, ["todosJuntos"]).todosJuntos("0110")]).toEqual(["a", "d"]);
    const [t1] = crases(enunciado(CAMINHOS, 1)) as [string];
    expect(resposta(CAMINHOS, 1)).toBe(
      `${listas(t1)
        .map((l) => `{${l.join(", ")}}`)
        .join(", ")}. Aceita. No meio, também havia um final, mas só conta onde o texto acaba.`,
    );
    const semTabela = tabela(CAMINHOS, "## A lista também é um estado").slice(1);
    const sem = semApostas(terminaEm110);
    expect(resumo(INFINITOS)).toContain(`| termina em \`110\` | ${menor(sem)} |`);
    expect(semTabela.map(([e, a, b]) => [e!.replace(/ \(final\)/, ""), a, b])).toEqual(
      Object.entries(sem.passos).map(([e, s]) => [e, s[0]![0]!, s[1]![0]!].map((x) => `{${x.replace(/,/g, ", ")}}`)),
    );
    const doFim = (n: number): Maquina => ({
      letras: "01",
      inicial: "0",
      finais: [String(n)],
      passos: Object.fromEntries(
        Array.from({ length: n + 1 }, (_, i) => {
          const segue = i < n ? [String(i + 1)] : [];
          return [String(i), i ? { 0: segue, 1: segue } : { 0: ["0"], 1: ["0", "1"] }];
        }),
      ),
    });
    const estados = Object.keys(semApostas(doFim(8)).passos).length;
    expect(menor(semApostas(doFim(8)))).toBe(estados);
    expect(resumo(CAMINHOS)).toContain(`pede ${Object.keys(doFim(8).passos).length} estados com apostas. Sem apostas, **${br(estados)}**`);
    expect(resposta(CAMINHOS, 4)).toContain(`seriam ${br(2 ** 20)} estados`);
    expect(resposta(CAMINHOS, 4)).toContain(`no máximo ${Object.keys(doFim(20).passos).length} itens`);
    const tenta = (n: number) => {
      let k = 0;
      const grupo = (r: number) => {
        for (let g = r; g >= 1; g--) {
          k++;
          grupo(r - g);
        }
      };
      grupo(n);
      return k;
    };
    for (const [n, k] of tabela(CAMINHOS, "são 2ⁿ − 1 tentativas").slice(1)) expect(k).toBe(br(tenta(Number(n))));
  });

  it("contém 010, as expressões e o contrário que não funciona", () => {
    const contem: Maquina = {
      letras: "01",
      inicial: "a",
      finais: ["d"],
      passos: { a: { 0: ["a", "b"], 1: ["a"] }, b: { 0: [], 1: ["c"] }, c: { 0: ["d"], 1: [] }, d: { 0: ["d"], 1: ["d"] } },
    };
    for (const t of textos("01", 8)) expect(aceita(contem, t), t).toBe(t.includes("010"));
    expect(resposta(CAMINHOS, 2)).toMatch(
      /com `1`, fica em a; com `0`, a ou b\. No b: com `1`, vai para c\. No c: com `0`, vai para d\. O d é final/,
    );
    const sem = semApostas(contem);
    const r3 = resposta(CAMINHOS, 3);
    for (const l of Object.keys(sem.passos)) expect(r3).toContain(`{${l.replace(/,/g, ", ")}}`);
    expect([Object.keys(sem.passos).length, menor(sem)]).toEqual([6, 4]);
    expect(r3).toMatch(/dá seis listas.*As três últimas.*todas têm o d\. Bastam \*\*quatro\*\*/s);
    const [errada] = crases(enunciado(CAMINHOS, 5)) as [string];
    const certa = crases(resposta(CAMINHOS, 5)).at(-1)!;
    expect([new RegExp(errada).test("3."), new RegExp(certa).test("3.")]).toEqual([true, false]);
    for (const t of textos("1.", 7)) expect(new RegExp(certa).test(t), t).toBe(aceita(preco, tipos(t)));
    const [lenta] = crases(enunciado(CAMINHOS, 6)) as [string];
    const [rapida] = crases(resposta(CAMINHOS, 6)) as [string];
    for (const t of textos("1a", 6)) expect(new RegExp(rapida).test(t), t).toBe(new RegExp(lenta).test(t));
    const trocada = { ...terminaEm110, finais: ["a", "b", "c"] };
    for (const t of textos("01", 6)) expect(aceita(trocada, t)).toBe(true);
    expect(resposta(CAMINHOS, 7)).toMatch(/^Não dá\./);
    const par = gramatica(blocos(CAMINHOS, "text")[1]!.split("\n"));
    const [expressao] = blocos(CAMINHOS, "text") as [string];
    const daGramatica = new Set(gera(par, "par", 7));
    for (const t of textos("01", 7)) {
      expect(new RegExp(`^${expressao}$`).test(t), t).toBe(t.split("0").length % 2 === 1);
      expect(daGramatica.has(t), t).toBe(t.split("0").length % 2 === 1);
    }
  });

  it("o validador responde o que a página mostra, e a menor diferença é 3.", () => {
    const { validar, ruim } = programa(DISCIPLINA, CONFERIR, ["validar", "ruim"]);
    expect([...validar(ruim)].join("\n")).toBe(blocos(CONFERIR, "tela")[0]);
    expect(validar(ruim)).toHaveLength(5);
    expect(validar(ruim, true)).toHaveLength(3);
    const p = { alfabeto: ["x"], estados: ["p", "q"], inicial: "p", finais: ["q"], passos: { p: { x: ["q"] }, q: {} } };
    expect([...validar(p)]).toEqual(['falta dizer para onde "q" vai com "x"']);
    expect([...validar(p, true)]).toEqual([]);
    expect(resposta(CONFERIR, 1)).toContain("falta dizer para onde q vai com `x`");
    const s0 = { alfabeto: [], estados: ["S0", "S1"], inicial: "s0", finais: [], passos: {} };
    expect(resposta(CONFERIR, 2)).toContain(`${validar(s0)[0][0].toUpperCase()}${validar(s0)[0].slice(1)}`);
    const [a, b] = crases(enunciado(CONFERIR, 4)).map((x) => new RegExp(x)) as [RegExp, RegExp];
    const discordam = textos("1.", 4).filter((t) => a.test(t) !== b.test(t));
    expect(tipos(discordam[0]!)).toBe("DP");
    expect(resposta(CONFERIR, 4)).toMatch(/^Dígito e ponto, como `3\.`/);
    const gorda = maquina(CONFERIR, "## Menos estados", "01");
    expect(Object.keys(gorda.passos).filter((e) => !alcanca(gorda).includes(e))).toEqual(["z"]);
    expect(menor(gorda)).toBe(2);
    for (const t of textos("01", 8)) expect(aceita(gorda, t)).toBe(t.split("0").length % 2 === 1);
  });

  it("a pilha, os três níveis, o contador e as quantidades de 01 e 10", () => {
    const { fecha } = programa(DISCIPLINA, MEMORIA, ["fecha"]);
    for (const [t, r] of tabela(MEMORIA, "ficou aberto na posição ${").slice(1)) expect(fecha(crases(t!)[0]!)).toBe(r);
    const erro = fecha(crases(enunciado(MEMORIA, 1))[1]!) as string;
    expect(resposta(MEMORIA, 1).toLowerCase()).toContain(erro);
    expect(resposta(MEMORIA, 2)).toContain(`"${fecha(crases(enunciado(MEMORIA, 2))[1]!)}"`);
    const [niveis] = numeros(enunciado(MEMORIA, 3)) as [number];
    const nivel = (n: number) => (n < 0 || n > niveis ? "erro" : String(n));
    const tres: Maquina = {
      letras: "()",
      inicial: "0",
      finais: ["0"],
      passos: {
        erro: { "(": ["erro"], ")": ["erro"] },
        ...Object.fromEntries(Array.from({ length: niveis + 1 }, (_, n) => [String(n), { "(": [nivel(n + 1)], ")": [nivel(n - 1)] }])),
      },
    };
    expect(menor(tres)).toBe(5);
    expect(resposta(MEMORIA, 3)).toMatch(/Quatro estados, um por nível, e mais um de erro/);
    const contador = (t: string) => {
      let n = 0;
      for (const c of t) if ((n += "([".includes(c) ? 1 : -1) < 0) return false;
      return n === 0;
    };
    for (const t of textos("()", 8)) expect(contador(t), t).toBe(fecha(t) === "certo");
    const engana = crases(resposta(MEMORIA, 4))[0]!;
    expect([contador(engana), fecha(engana) === "certo"]).toEqual([true, false]);
    for (const t of textos("01", 10)) expect(t.split("01").length === t.split("10").length, t).toBe(t === "" || t[0] === t.at(-1));
    const [estados, letras] = numeros(enunciado(MEMORIA, 8)).filter((n) => n > 1) as [number, number];
    expect(resposta(MEMORIA, 8)).toContain(`Ler ${letras} letras passa por ${letras + 1} estados`);
    expect(resposta(MEMORIA, 8)).toContain(`Com só ${estados}, algum se repete`);
  });

  it("a calculadora, as árvores e as mensagens de erro", () => {
    const { arvore, calcular } = programa(DISCIPLINA, ARVORE, ["arvore", "calcular"]);
    const v = (t: string) => calcular(arvore(t)) as number;
    const lista = (t: string) => JSON.stringify(arvore(t)).replace(/,/g, ", ");
    const falha = (t: string) => {
      try {
        arvore(t);
      } catch (e) {
        return (e as Error).message;
      }
      return "certo";
    };
    expect(["2+3*4", "(2+3)*4", "8-3-2", "-2*3", "2--3"].map(v)).toEqual([14, 20, 3, -6, 5]);
    expect(resumo(ARVORE)).toContain(`\`${lista("2+3*4")}\``);
    for (const [t, r] of tabela(ARVORE, "## Metade do trabalho").slice(1)) expect(falha(crases(t!)[0]!)).toBe(r);
    /* Quantas árvores: escolhe-se qual sinal fica em cima, e o resto se divide. */
    const arvores = (sinais: number): number =>
      sinais ? Array.from({ length: sinais }, (_, i) => arvores(i) * arvores(sinais - 1 - i)).reduce((a, b) => a + b) : 1;
    const sinais = (t: string) => t.split("+").length - 1;
    expect([arvores(sinais(crases(enunciado(ARVORE, 1))[0]!)), arvores(sinais("n+n+n+n"))]).toEqual([2, 5]);
    expect(resposta(ARVORE, 1)).toMatch(/^Duas:/);
    expect(resposta(ARVORE, 1)).toContain(`\`8-3-2\` daria ${v("8-3-2")} ou ${v("8-(3-2)")}`);
    const t2 = crases(enunciado(ARVORE, 2))[0]!;
    expect(resposta(ARVORE, 2)).toBe(`Fica \`${lista(t2)}\`. A conta é 10 − 6, e dá **${v(t2)}**.`);
    const potencia = Function(`return ${crases(enunciado(ARVORE, 3))[0]}`)() as number;
    expect(enunciado(ARVORE, 3)).toContain(`é ${potencia}, e não ${(2 ** 3) ** 2}`);
    const m = falha(crases(enunciado(ARVORE, 4))[0]!);
    expect(resposta(ARVORE, 4)).toContain(`${m[0]!.toUpperCase()}${m.slice(1)}`);
    const L = gramatica([crases(resposta(ARVORE, 8))[0]!]);
    const certas = gera(L, "L", 7);
    expect(certas).toEqual(["n", "n,n", "n,n,n", "n,n,n,n"]);
  });

  it("a tabela CYK, as duas pilhas e os números feitos de funções", () => {
    const linhas = blocos(MAPA, "text")[0]!.split(/\n|\s{4,}/);
    const g = gramatica(linhas.filter(Boolean));
    const cyk = (t: string) => {
      const casas: Record<string, string[]> = {};
      const quem = (x: string) => Object.keys(g).filter((n) => g[n]!.some((r) => r.join(" ") === x));
      for (let n = 1; n <= t.length; n++)
        for (let i = 0; i + n <= t.length; i++) {
          const s = new Set(n === 1 ? quem(t[i]!) : []);
          for (let k = 1; k < n; k++)
            for (const x of casas[`${i},${k}`]!) for (const y of casas[`${i + k},${n - k}`]!) quem(`${x} ${y}`).forEach((q) => s.add(q));
          casas[`${i},${n}`] = [...s];
        }
      return (i: number, n: number) => casas[`${i},${n}`]!.join();
    };
    const { fecha } = programa(DISCIPLINA, MEMORIA, ["fecha"]);
    for (const t of textos("()", 8).slice(1)) expect(cyk(t)(0, t.length).includes("S"), t).toBe(fecha(t) === "certo");
    const q = cyk("(())");
    expect(tabela(MAPA, "Agora preencha por tamanho").map((l) => l[2])).toEqual(["Quem gera", "A, A, B, B", q(1, 2), q(1, 3), q(0, 4)]);
    const dois = cyk(crases(enunciado(MAPA, 2))[0]!);
    expect([dois(0, 2), dois(1, 2), dois(2, 2), dois(0, 3), dois(1, 3), dois(0, 4)]).toEqual(["S", "", "S", "", "", "S"]);
    expect(resposta(MAPA, 2)).toMatch(/dão S; o meio, `\)\(`, nada\..*dá \*\*S\*\*\. Aceito/);
    const falta = cyk(crases(enunciado(MAPA, 3))[0]!);
    expect([falta(0, 2), falta(1, 2), falta(0, 3)]).toEqual(["", "S", ""]);
    expect(resposta(MAPA, 3)).toMatch(/só o `\(\)` do fim dá S\..*Recusado/);
    const [, antes, depois] = numeros(enunciado(MAPA, 5)) as [number, number, number];
    const vezes = (depois / antes) ** 3;
    expect(resposta(MAPA, 5)).toContain(
      `${depois / antes}³ = ${br(vezes)}. São perto de **${br(vezes)}** segundos, uns ${Math.round(vezes / 60)} minutos`,
    );
    const p = programa(DISCIPLINA, MAPA, ["duasPilhas", "ver", "soma", "vezes", "dois", "tres"]);
    for (const t of textos("abc", 6)) {
      const m = /^(a*)(b*)(c*)$/.exec(t);
      expect(p.duasPilhas(t).aceita, t).toBe(!!m && m[1]!.length === m[2]!.length && m[2]!.length === m[3]!.length);
    }
    expect(resumo(MAPA)).toContain(`Ele aceita \`aaabbbccc\` em **${p.duasPilhas("aaabbbccc").passos}** passos`);
    expect(resumo(MAPA)).toContain(`\`ver(soma(dois)(tres))\` é **${p.ver(p.soma(p.dois)(p.tres))}**`);
    expect(resumo(MAPA)).toContain(`\`ver(vezes(dois)(tres))\` é **${p.ver(p.vezes(p.dois)(p.tres))}**`);
  });

  it("as filas, a diagonal, as relações e o fecho", () => {
    const p = programa(DISCIPLINA, INFINITOS, ["lugarDoPar", "parNoLugar", "lugarDoTexto", "textoNoLugar"]);
    const fila = textos("ab", 6);
    fila.forEach((t, i) => expect([p.lugarDoTexto(t, "ab"), p.textoNoLugar(i, "ab")]).toEqual([i, t]));
    const pares = Array.from({ length: 12 }, (_, s) => Array.from({ length: s + 1 }, (_, y) => [s - y, y])).flat();
    pares.forEach(([x, y], i) => expect([p.lugarDoPar(x, y), ...p.parNoLugar(i)]).toEqual([i, x, y]));
    for (const [, conta, valor] of resumo(INFINITOS).matchAll(/`((?:lugar|par|texto)\w+\([^`]*\))` dá `?(\[[^\]]+\]|\d+)/g))
      expect(JSON.stringify(Function("p", `return p.${conta}`)(p)).replace(",", ", "), conta).toBe(valor);
    const [x, y] = numeros(enunciado(INFINITOS, 4)) as [number, number];
    expect(resposta(INFINITOS, 4)).toContain(`\`lugarDoPar(${x}, ${y})\` dá ${pares.findIndex(([a, b]) => a === x && b === y)}`);
    const [n] = numeros(enunciado(INFINITOS, 5)) as [number];
    expect(resposta(INFINITOS, 5)).toContain(`"${fila[n]}": \`textoNoLugar(${n}, 'ab')\``);
    expect(resposta(INFINITOS, 5)).toContain(`1 + 2 + 4 = ${textos("ab", 2).length} textos de até duas letras`);
    const troca = (linhas: string[]) => linhas.map((l, i) => (l[i] === "1" ? "0" : "1")).join("");
    const linhas = enunciado(INFINITOS, 6).match(/\b[01]{3}\b/g)!;
    expect(linhas).toHaveLength(3);
    expect(resposta(INFINITOS, 6)).toContain(
      `A diagonal é ${linhas.map((l, i) => l[i]).join("")}. Com tudo trocado, a sequência de fora é **${troca(linhas)}**`,
    );
    const quadro = tabela(INFINITOS, "Suponha que alguém pôs")
      .slice(1)
      .map((l) => l.slice(1).join(""));
    expect(resumo(INFINITOS)).toContain(`Leia a diagonal, ${quadro.map((l, i) => l[i]).join("")}, e troque tudo: **${troca(quadro)}**`);
    type Par = [string, string];
    const fecho = (r: Par[]) => {
      const f = [...r];
      const tem = (a: string, b: string) => f.some(([c, d]) => a === c && b === d);
      for (let antes = -1; antes !== f.length;) {
        antes = f.length;
        for (const [a, b] of [...f]) for (const [c, d] of [...f]) if (b === c && !tem(a, d)) f.push([a, d]);
      }
      return f;
    };
    const circulo = [...enunciado(INFINITOS, 3).matchAll(/(\w) → (\w)/g)].map((m): Par => [m[1]!, m[2]!]);
    expect(resposta(INFINITOS, 3)).toContain(`São **${fecho(circulo).length}** pares`);
    const linha = fecho([
      ["a", "b"],
      ["b", "c"],
      ["c", "d"],
    ]);
    expect(resumo(INFINITOS)).toContain(`as 3 setas viram **${linha.length}**`);
    expect(resumo(INFINITOS)).toContain(`aqui, **${linha.length + 4}** pares`);
    const perto = (a: number, b: number) => Math.abs(a - b) <= 1;
    const cinco = [1, 2, 3, 4, 5];
    expect(cinco.every((a) => perto(a, a) && cinco.every((b) => perto(a, b) === perto(b, a)))).toBe(true);
    expect([perto(1, 2), perto(2, 3), perto(1, 3)]).toEqual([true, true, false]);
    expect(resposta(INFINITOS, 2)).toMatch(/^Reflexiva e simétrica\. Transitiva, não: 1 com 2, 2 com 3, e 1 sem 3/);
  });

  it("cada arrumação gera os mesmos textos, com a forma prometida", () => {
    const etapas = blocos(ARRUMAR, "text")
      .filter((b) => b.startsWith("S →"))
      .map(daPagina);
    expect(etapas).toHaveLength(6);
    const certos = gera(etapas[0]!, "S", 7);
    expect(certos.length).toBeGreaterThan(10);
    for (const g of etapas) expect(gera(g, "S", 7)).toEqual(certos);
    const [chomsky, greibach] = etapas.slice(-2) as [Gramatica, Gramatica];
    for (const r of Object.values(chomsky).flat())
      expect(r.length === 1 ? !(r[0]! in chomsky) : r.length === 2 && r.every((s) => s in chomsky)).toBe(true);
    for (const r of Object.values(greibach).flat()) expect(r.map((s) => s in greibach)).toEqual(r.map((_, i) => i > 0));
    const mesmos = (a: string[], b: string[], inicio: string, tira: string[] = []) =>
      expect(gera(gramatica(b), inicio, 7), b.join("; ")).toEqual(gera(gramatica(a), inicio, 7).filter((t) => !tira.includes(t)));
    const nomes = crases(enunciado(ARRUMAR, 1))[0]!.split("→")[1]!.trim().split(" ").length;
    expect(resposta(ARRUMAR, 1)).toContain(
      `2³ = ${2 ** nomes}. Menos a que ficou vazia: **${2 ** nomes - 1}**. Com dez nomes, seriam ${br(2 ** 10 - 1)}`,
    );
    mesmos(crases(enunciado(ARRUMAR, 2)), [crases(resposta(ARRUMAR, 2)).at(-2)!], "S");
    const tresNomes = gramatica(crases(resposta(ARRUMAR, 3)).slice(0, 3));
    for (const n of ["A", "B", "C"]) expect(gera(tresNomes, n, 2)).toEqual(gera(gramatica(crases(enunciado(ARRUMAR, 3))), n, 2));
    const r4 = crases(resposta(ARRUMAR, 4)).filter((c) => c.includes("→"));
    mesmos([crases(enunciado(ARRUMAR, 4))[0]!], r4.slice(0, 2), "L");
    mesmos([crases(enunciado(ARRUMAR, 4))[0]!], r4.slice(2), "L");
    const e5 = crases(enunciado(ARRUMAR, 5));
    const r5 = crases(resposta(ARRUMAR, 5)).filter((c) => c.includes("→"));
    mesmos(e5, [e5[0]!, r5[0]!], "S");
    mesmos(e5, [e5[0]!, ...r5.slice(1)], "S");
    const [letras] = numeros(enunciado(ARRUMAR, 6)) as [number];
    expect(resposta(ARRUMAR, 6)).toContain(`2 × ${letras} − 1 = **${2 * letras - 1}** trocas`);
    const e7 = crases(enunciado(ARRUMAR, 7));
    const [sem, comeca] = crases(resposta(ARRUMAR, 7)) as [string, string];
    mesmos(e7, [sem], "S", [""]);
    expect(gera(gramatica([comeca, sem]), "I", 7)).toEqual(gera(gramatica(e7), "S", 7));
  });

  it("primeiros, seguintes e a tabela LL(1), com o programa", () => {
    const [desce] = blocos(TABELA, "text") as [string];
    const g = daPagina(desce);
    const { p, f } = primeirosESeguintes(g, "E");
    const letras = (c: string) => crases(c).sort();
    for (const [n, a, some, b] of tabela(TABELA, "Duas perguntas sobre cada nome").slice(1)) {
      const nome = crases(n!)[0]!;
      expect([letras(a!), some, letras(b!)], nome).toEqual([
        [...p[nome]!].sort(),
        somem(g).has(nome) ? "sim" : "não",
        [...f[nome]!].sort(),
      ]);
    }
    const { t, conflitos } = tabelaLL(g, "E");
    expect(conflitos).toEqual([]);
    const [cabeca, ...linhas] = tabela(TABELA, "Se ela pode sumir, marque também");
    for (const [n, ...casas] of linhas)
      casas.forEach((c, i) => {
        const onde = `${crases(n!)[0]} com ${crases(cabeca![i + 1]!)[0]}`;
        expect(c === "–" ? undefined : crases(c)[0], onde).toBe(t[onde]?.[0]);
      });
    const { ler } = programa(DISCIPLINA, TABELA, ["ler"]);
    const certos = new Set(gera(g, "E", 6));
    for (const x of textos("n+*()", 6)) expect(ler(x) === "certo", x).toBe(certos.has(x));
    expect(resposta(TABELA, 1)).toContain(`"${ler(crases(enunciado(TABELA, 1))[0]!)}"`);
    const lista = gramatica(crases(enunciado(TABELA, 2)));
    const dois = primeirosESeguintes(lista, "L");
    const escreve = (s: Record<string, Set<string>>) => ["L", "I", "R"].map((n) => `\`${[...s[n]!].join()}\``).join("; ");
    expect(resposta(TABELA, 2)).toContain(`Primeiros: ${escreve(dois.p)}. Seguintes: ${escreve(dois.f)}.`);
    expect(tabelaLL(lista, "L").conflitos).toEqual([]);
    const esquerda = gramatica([crases(enunciado(TABELA, 3))[0]!, "T → n | ( E )"]);
    expect(tabelaLL(esquerda, "E").conflitos.sort()).toEqual(["E com (", "E com n"]);
    expect(resposta(TABELA, 3)).toMatch(/^Não\..*`n` e `\(` ficam com duas regras cada/);
    const resto = ["E → n", "L → n"];
    expect(tabelaLL(gramatica([crases(enunciado(TABELA, 4))[0]!, ...resto]), "C").conflitos).toEqual(["C com x"]);
    expect(tabelaLL(gramatica([...crases(resposta(TABELA, 4)).slice(0, 2), ...resto]), "C").conflitos).toEqual([]);
    const senao = gramatica(crases(enunciado(TABELA, 5)).slice(0, 2));
    expect(tabelaLL(senao, "S").conflitos).toEqual(["R com e"]);
    expect(resposta(TABELA, 5)).toMatch(/^Conflito em `R` com `e`/);
  });

  it("as duas leituras passo a passo e a tabela dos doze estados", () => {
    const [desce, sobe] = blocos(TABELA, "text") as [string, string];
    const g = daPagina(desce);
    const { t } = tabelaLL(g, "E");
    const passos: string[][] = [];
    const entrada = [..."n+n", "$"];
    for (const pilha = ["E", "$"]; pilha.length;) {
      const antes = [pilha.join(" "), entrada.join("")];
      const topo = pilha.shift()!;
      if (topo in g) {
        const regra = t[`${topo} com ${entrada[0]}`]![0]!;
        passos.push([...antes, `${topo} → ${regra}`]);
        if (regra !== "ε") pilha.unshift(...regra.split(" "));
      } else {
        expect(entrada.shift()).toBe(topo);
        passos.push([...antes, topo === "$" ? "fim" : `confere ${topo}`]);
      }
    }
    expect(tabela(TABELA, "A leitura, com o topo da pilha à esquerda").slice(1)).toEqual(passos.map((l) => l.map((c) => `\`${c}\``)));

    const s = tabelaSLR(daPagina(sobe), "E");
    expect(s.conflitos).toBe(0);
    expect(resumo(TABELA)).toContain(`São **${s.casas.length}** estados`);
    for (const [, k, regra] of resumo(TABELA).matchAll(/(\d) `([A-Z] → [^`]+)`/g))
      expect(`${s.regras[Number(k)]![0]} → ${s.regras[Number(k)]![1].join(" ")}`).toBe(regra);
    const [cabeca, ...linhas] = tabela(TABELA, "a tabela inteira é esta");
    expect(linhas).toHaveLength(s.casas.length);
    for (const [e, ...casas] of linhas)
      casas.forEach((c, i) => expect(c === "–" ? undefined : c, `${e} ${cabeca![i + 1]}`).toBe(s.casas[Number(e)]![cabeca![i + 1]!]));
    expect(s.itens[9]!.join("\n")).toBe(blocos(TABELA, "text")[2]);
    const feitos: string[][] = [];
    const [estados, pilha, falta] = [[0], [] as string[], [..."n+n*n", "$"]];
    for (let a = ""; a !== "aceita";) {
      a = s.casas[estados.at(-1)!]![falta[0]!]!;
      const antes = [pilha.join(" "), falta.join("")];
      if (a === "aceita") feitos.push([...antes, a]);
      else if (a[0] === "e") {
        feitos.push([...antes, `empilha ${falta[0]}`]);
        estados.push(Number(a.slice(1)));
        pilha.push(falta.shift()!);
      } else {
        const [n, r] = s.regras[Number(a.slice(1))]!;
        feitos.push([...antes, `reduz ${n} → ${r.join(" ")}`]);
        estados.splice(-r.length);
        pilha.splice(-r.length);
        estados.push(Number(s.casas[estados.at(-1)!]![n]));
        pilha.push(n);
      }
    }
    expect(tabela(TABELA, "Com o topo da pilha à direita").slice(1)).toEqual(feitos.map((l) => l.map((c) => (c ? `\`${c}\`` : "(nada)"))));
    expect(resposta(TABELA, 7)).toMatch(new RegExp(`^\\*\\*${feitos.filter((l) => l[2]!.startsWith("reduz")).length}\\*\\*, `));
    const ambigua = tabelaSLR(gramatica(["E → E + E | E * E | n"]), "E");
    expect(ambigua.conflitos).toBe(4);
    expect(resumo(TABELA)).toContain("Ela tem **quatro**");
  });
});
