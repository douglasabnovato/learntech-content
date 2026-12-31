/* calculo-numerico-gabarito.test.ts — as contas de Cálculo Numérico refeitas: máquina, raízes, sistemas, curvas e áreas por amostras. */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { falta, integral, numero, semMarcas, tabelaDe } from "./calculo";
import { type Caso, br, conferir, exercicio, programa } from "./gabaritos";

const DISCIPLINA = "calculo-numerico";
const PASTA = path.resolve(__dirname, `../content/learn-tech/disciplinas-paginas/${DISCIPLINA}`);
const CAPITULOS = [
  "o-computador-arredonda",
  "quanto-erro-cabe-na-conta",
  "trocar-a-funcao-por-um-polinomio",
  "cercar-a-raiz",
  "saltar-ate-a-raiz",
  "eliminar-sem-se-queimar",
  "chutar-e-melhorar",
  "a-curva-que-passa-por-todos",
  "a-curva-que-passa-perto",
  "a-area-por-amostras",
] as const;
const [MAQUINA, ERRO, POLINOMIO, CERCAR, SALTAR, ELIMINAR, CHUTAR, TODOS, PERTO, AREA] = CAPITULOS;
const ler = (capitulo: string, arquivo = "resumo") =>
  fs.readFileSync(path.join(PASTA, capitulo, `${arquivo}.md`), "utf8").replaceAll("\r", "");
const tudo = CAPITULOS.flatMap((c) => ["resumo", "exercicios", "usos-praticos"].map((a) => ler(c, a))).join("\n");
const resposta = (capitulo: string, n: number) => exercicio(DISCIPLINA, capitulo, n).resposta;
const contem = (texto: string, ...trechos: string[]) => trechos.forEach((t) => expect(texto).toContain(t));
const resumo = (capitulo: string, ...trechos: string[]) => contem(ler(capitulo), ...trechos);
const uso = (capitulo: string, ...trechos: string[]) => contem(ler(capitulo, "usos-praticos"), ...trechos);
const fixo = (x: number, casas: number) => br(x, casas, casas);

type F = (x: number) => number;
type M = number[][];
const { sqrt, exp, sin, cos, log, abs, PI, E, max } = Math;

/* A máquina de poucos algarismos: arredonda cada resultado. */
const guarda = (x: number, algarismos = 3) => Number(x.toPrecision(algarismos));
const SOBRE = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const potencia = (e: number) => `10${[...String(e)].map((c) => (c === "-" ? "⁻" : SOBRE[Number(c)])).join("")}`;
const cientifico = (x: number) => {
  const [a, e] = x.toExponential(1).split("e") as [string, string];
  return `${a.replace(".", ",")} × ${potencia(Number(e))}`;
};
/* A base 2, dobrando a parte depois da vírgula. */
function binario(x: number, casas = 20): string {
  let resto = Math.round((x % 1) * 2 ** 40) / 2 ** 40;
  let digitos = "";
  while (resto > 0 && digitos.length < casas) {
    resto *= 2;
    digitos += Math.trunc(resto);
    resto %= 1;
  }
  return Math.trunc(x).toString(2) + (digitos ? `,${digitos}` : "");
}
const taylorExp = (x: number, grau: number) => {
  let [termo, soma] = [1, 1];
  for (let k = 1; k <= grau; k++) {
    termo *= x / k;
    soma += termo;
  }
  return soma;
};
const seno = (termos: number) => (x: number) => {
  let [termo, soma] = [x, x];
  for (let k = 1; k < termos; k++) {
    termo *= -(x * x) / (2 * k * (2 * k + 1));
    soma += termo;
  }
  return soma;
};
const horner = (c: number[], x: number) => c.reduce<number[]>((l, a) => [...l, (l.at(-1) ?? 0) * x + a], []);
const repete = (g: F, x: number, n: number) => Array.from({ length: n }).reduce<number[]>((l) => [...l, g(l.at(-1) ?? x)], []);
const newton = (f: F, d: F, x: number, n: number) => repete((v) => v - f(v) / d(v), x, n);
function bissecao(f: F, a: number, b: number, n: number) {
  return Array.from({ length: n }, () => {
    const passo = { a, b, meio: (a + b) / 2 };
    if (f(a) * f(passo.meio) < 0) b = passo.meio;
    else a = passo.meio;
    return passo;
  });
}
function falsaPosicao(f: F, a: number, b: number, n: number) {
  return Array.from({ length: n }, () => {
    const x = (a * f(b) - b * f(a)) / (f(b) - f(a));
    if (f(a) * f(x) < 0) b = x;
    else a = x;
    return { x, a, b };
  });
}
function secante(f: F, a: number, b: number, n: number) {
  return Array.from({ length: n }, () => {
    const x = b - (f(b) * (b - a)) / (f(b) - f(a));
    [a, b] = [b, x];
    return x;
  });
}
/* Eliminação com a conta de cada passo passada por `r`, que pode arredondar. */
function gauss(A: M, b: number[], pivo = true, r: F = (x) => x): number[] {
  const m = A.map((l, i) => [...l, b[i]!]);
  const n = m.length;
  for (let k = 0; k < n; k++) {
    if (pivo) {
      const melhor = m.slice(k).reduce((p, l, i) => (abs(l[k]!) > abs(m[p]![k]!) ? k + i : p), k);
      [m[k], m[melhor]] = [m[melhor]!, m[k]!];
    }
    for (let i = k + 1; i < n; i++) {
      const fator = r(m[i]![k]! / m[k]![k]!);
      m[i] = m[i]!.map((v, j) => (j <= k ? 0 : r(v - r(fator * m[k]![j]!))));
    }
  }
  const x = Array<number>(n).fill(0);
  for (let i = n - 1; i >= 0; i--) x[i] = r(m[i]!.slice(i + 1, n).reduce((s, a, j) => r(s - r(a * x[i + 1 + j]!)), m[i]![n]!) / m[i]![i]!);
  return x;
}
const vezes = (A: M, B: M): M => A.map((l) => B[0]!.map((_, j) => l.reduce((s, a, k) => s + a * B[k]![j]!, 0)));
/* "[1 1/2; 3 4]" vira lista de linhas. */
const fracao = (t: string) => {
  const [a, b = "1"] = t.replaceAll("−", "-").replaceAll(",", ".").split("/");
  return Number(a) / Number(b);
};
const matriz = (t: string): M =>
  t
    .replace(/[[\]|]/g, " ")
    .split(";")
    .map((l) => l.trim().split(/\s+/).map(fracao));
const volta = (A: M, b: number[], x: number[], novo: boolean) => {
  const v = [...x];
  for (let i = 0; i < A.length; i++) v[i] = (b[i]! - A[i]!.reduce((s, a, j) => (j === i ? s : s + a * (novo ? v : x)[j]!), 0)) / A[i]![i]!;
  return v;
};
const voltas = (A: M, b: number[], n: number, novo: boolean, x = b.map(() => 0)) => {
  const l: M = [];
  for (let k = 0; k < n; k++) l.push(volta(A, b, l.at(-1) ?? x, novo));
  return l;
};
const linhas = (A: M) => A.map((l, i) => l.reduce((s, a, j) => (j === i ? s : s + abs(a)), 0) / abs(l[i]!));
const sassenfeld = (A: M) =>
  A.reduce<number[]>((b, l, i) => [...b, l.reduce((s, a, j) => (j === i ? s : s + abs(a) * (b[j] ?? 1)), 0) / abs(l[i]!)], []);
type Ponto = [number, number];
const lagrange = (P: Ponto[], x: number) =>
  P.reduce((s, [a, y], i) => s + P.reduce((q, [b], j) => (j === i ? q : (q * (x - b)) / (a - b)), y), 0);
const divididas = (P: Ponto[]) => {
  const t = [P.map((p) => p[1])];
  for (let k = 1; k < P.length; k++) t.push(t[k - 1]!.slice(1).map((v, i) => (v - t[k - 1]![i]!) / (P[i + k]![0] - P[i]![0])));
  return t;
};
/* As equações normais: as casas da matriz e o lado direito, para as formas dadas. */
function normais(P: Ponto[], formas: F[]) {
  const A = formas.map((f) => formas.map((g) => P.reduce((s, [x]) => s + f(x) * g(x), 0)));
  const b = formas.map((f) => P.reduce((s, [x, y]) => s + f(x) * y, 0));
  const c = gauss(A, b);
  const y: F = (x) => formas.reduce((s, f, i) => s + c[i]! * f(x), 0);
  return { A, b, c, y, erro: P.reduce((s, [x, v]) => s + (v - y(x)) ** 2, 0) };
}
const um: F = () => 1;
const x1: F = (x) => x;
const x2: F = (x) => x * x;
const pesos = (n: number, regra: "trapezio" | "simpson") =>
  Array.from({ length: n + 1 }, (_, i) => (i === 0 || i === n ? 1 : regra === "simpson" && i % 2 ? 4 : 2));
const tabelada = (y: number[], h: number, regra: "trapezio" | "simpson") =>
  (pesos(y.length - 1, regra).reduce((s, p, i) => s + p * y[i]!, 0) * h) / (regra === "simpson" ? 3 : 2);
const amostras = (f: F, a: number, b: number, n: number) => Array.from({ length: n + 1 }, (_, i) => f(a + ((b - a) * i) / n));
const area = (f: F, a: number, b: number, n: number, regra: "trapezio" | "simpson") => tabelada(amostras(f, a, b, n), (b - a) / n, regra);
const GAUSS: Record<number, Ponto[]> = {
  2: [
    [-1 / sqrt(3), 1],
    [1 / sqrt(3), 1],
  ],
  3: [
    [-sqrt(3 / 5), 5 / 9],
    [0, 8 / 9],
    [sqrt(3 / 5), 5 / 9],
  ],
};
const quadratura = (f: F, a: number, b: number, n: 2 | 3) =>
  (GAUSS[n]!.reduce((s, [t, w]) => s + w * f((a + b) / 2 + ((b - a) / 2) * t), 0) * (b - a)) / 2;
const igual = (medido: number, escrito: number, folga = 1e-9) =>
  expect(abs(medido - escrito) / max(1, abs(escrito)), `${medido} e ${escrito}`).toBeLessThan(folga);

const f: F = (x) => x ** 3 - x - 2;
const df: F = (x) => 3 * x * x - 1;
const RAIZ = newton(f, df, 1.5, 8).at(-1)!;

describe("Gabarito de Cálculo Numérico", () => {
  it("o computador arredonda: a soma, as bases, a ordem e os limites", () => {
    const soma = Array.from({ length: 10 }).reduce<number>((s) => s + 0.1, 0);
    resumo(MAQUINA, `Dá ${String(soma).replace(".", ",")}.`, br(2 ** 31 - 1), `**${binario(6.625)}**`, `**${binario(0.1, 15)}…**`);
    resumo(MAQUINA, "0,2; 0,4; 0,8; 1,6; 1,2; 0,4…", "0,625 × 2 = **1**,25; 0,25 × 2 = **0**,5; 0,5 × 2 = **1**,0");
    resumo(
      MAQUINA,
      `1/3 vira ${br(guarda(1 / 3))}. E 2/3 vira ${br(guarda(2 / 3))}`,
      `truncado dá ${br(Math.trunc((2 / 3) * 1000) / 1000)}, e arredondado dá ${br(guarda(2 / 3))}`,
    );
    const a = guarda(100 + 0.4);
    resumo(
      MAQUINA,
      `100 + 0,4 = 100,4, que vira **${a}**`,
      `(100 + 0,4) + 0,4 = ${guarda(a + 0.4)}.`,
      `100 + (0,4 + 0,4) = 100,8, que vira **${guarda(100 + guarda(0.8))}**`,
    );
    resumo(MAQUINA, "Em F(10, 3, −4, 4)", `0,999 × 10⁴ = **${br(0.999 * 10 ** 4)}**`, `0,100 × 10⁻⁴ = **${br(0.1 * 10 ** -4)}**`);
    expect([1 + 2 ** -53, 1 + 2 ** -52 > 1, Number.EPSILON]).toEqual([1, true, 2 ** -52]);
    resumo(
      MAQUINA,
      "F(2, 53, −1021, 1024)",
      `cerca de ${cientifico(Number.MAX_VALUE)}`,
      "1 + 2⁻⁵³ dá 1",
      `2⁻⁵², ou ${cientifico(2 ** -52)}`,
      "cerca de 16 decimais",
    );
    igual((1 - 2 ** -53) * 2 ** 1023 * 2, Number.MAX_VALUE);
    expect(53 * Math.log10(2)).toBeCloseTo(16, 0);
    resumo(MAQUINA, `Numa estrada de 100 km, ${br((1 / 100_000) * 100)}%`);
  });

  it("quanto erro cabe na conta: o caminhão, a raiz perdida, a soma de gigantes e as retas", () => {
    const d = guarda(sqrt(100 ** 2 - 4));
    resumo(ERRO, "x² − 100x + 1 = 0", `100² − 4 = ${br(100 ** 2 - 4)} é ${br(sqrt(9996), 2)}, que vira **${d}**`);
    resumo(
      ERRO,
      `(100 + ${d})/2 = **${(100 + d) / 2}**. Certo: ${br(50 + sqrt(2499), 2)}`,
      `(100 − ${d})/2 = **${(100 - d) / 2}**. Certo: ${br(50 - sqrt(2499), 6)}`,
      `1/100 = **${br(guarda(1 / 100))}**`,
    );
    resumo(ERRO, "erra 10 kg em 20 toneladas", "carga é de 15 kg");
    const [soma, , certo] = tabelaDe(ler(ERRO), "| Conta | Resultado |");
    expect([soma![1], certo![1]]).toEqual([cientifico(taylorExp(-20, 200)), cientifico(exp(-20))]);
    resumo(ERRO, `| 1 dividido por exp(20) | ${cientifico(1 / taylorExp(20, 200))} |`, `1 − 20 + 200 − ${br(Math.trunc(20 ** 3 / 6))}…`);
    expect(max(...Array.from({ length: 40 }, (_, k) => abs(taylorExp(-20, k + 1) - taylorExp(-20, k))))).toBeGreaterThan(4e7);
    const A = [
      [1, 1],
      [1, 1.0001],
    ];
    const [p, q] = [gauss(A, [2, 2.0001]), gauss(A, [2, 2])].map((v) => v.map((x) => Math.round(x * 1e6) / 1e6 + 0));
    resumo(
      ERRO,
      "x + y = 2 e x + 1,0001·y = 2,0001",
      `tem solução (${p!.join(", ")})`,
      `uma mudança de ${br((0.0001 / 2.0001) * 100, 3)}%`,
      `passa a ser **(${q!.join(", ")})**`,
    );
    contem(
      resposta(ERRO, 4),
      `= **${guarda(sqrt(10001), 5) - 100}**`,
      `1/200 = **${br(guarda(1 / (guarda(sqrt(10001), 5) + 100), 5))}**`,
      `Certo: ${br(sqrt(10001) - 100, 7)}`,
    );
    let s = 1;
    for (let i = 0; i < 1e6; i++) s += 1e-16;
    contem(resposta(ERRO, 6), `Dá **${s}**`, `Certo: ${br(1 + 1e6 * 1e-16, 10)}`);
    for (const x of [0.3, 0.01]) igual(sqrt(1 + x * x) - 1, (x * x) / (sqrt(1 + x * x) + 1), 1e-12);
  });

  it("trocar por um polinômio: o grau, Horner, longe do centro e a derivada", () => {
    const x = PI / 4;
    resumo(
      POLINOMIO,
      `até ${br(x, 4)}`,
      `| x⁵/120 | ${br(x ** 5 / 120, 4)} |`,
      `| x⁷/5040 | ${br(x ** 7 / 5040, 6)} |`,
      `| x⁹/362880 | ${br(x ** 9 / 362880, 8)} |`,
    );
    const pior = (n: number) => max(...amostras((t) => abs(seno(n)(t) - sin(t)), -x, x, 200));
    expect([pior(4) < 1e-6, pior(3) < 1e-6]).toEqual([true, false]);
    resumo(POLINOMIO, "Bastam **quatro** termos: x − x³/6 + x⁵/120 − x⁷/5040");
    const h = horner([2, -6, 2, -1], 3);
    resumo(
      POLINOMIO,
      "2x³ − 6x² + 2x − 1",
      "((2x − 6)x + 2)x − 1",
      `Em x = 3: 2·3 − 6 = ${h[1]}; 0·3 + 2 = ${h[2]}; 2·3 − 1 = **${h[3]}**`,
    );
    const longe = tabelaDe(ler(POLINOMIO), "| Até o grau | Dá |");
    expect(longe.map((l) => numero(l[0]!))).toEqual([10, 20, 40]);
    for (const [grau, da] of longe) expect(da).toBe(br(taylorExp(-20, numero(grau!)), 0));
    resumo(POLINOMIO, `O certo é ${br(exp(-20), 9)}`);
    let [t, k] = [-20, 0];
    while (abs(t) >= 1) [t, k] = [t / 2, k + 1];
    igual(taylorExp(t, 20) ** (2 ** k) / exp(-20), 1, 1e-10);
    const erro = (e: number) => abs((exp(1 + 10 ** e) - E) / 10 ** e - E);
    const l = tabelaDe(ler(POLINOMIO), "| h | Erro |");
    expect(l).toHaveLength(5);
    [-2, -4, -8, -12, -16].forEach((e, i) =>
      expect(l[i]!.map((c) => c.replaceAll("*", ""))).toEqual([potencia(e), e === -16 ? br(erro(e), 1) : cientifico(erro(e))]),
    );
    expect(1 + 1e-16).toBe(1);
    resumo(POLINOMIO, `Com h = 10⁻², ${cientifico(abs((exp(1.01) - exp(0.99)) / 0.02 - E))}`, "Até 10⁻⁸ melhora");
    const certo = abs(log(1.2) - (0.2 - 0.2 ** 2 / 2 + 0.2 ** 3 / 3));
    expect(certo).toBeLessThan(0.2 ** 4 / 4);
    contem(resposta(POLINOMIO, 5), `0,2⁴/4 = **${br(0.2 ** 4 / 4)}**`);
    igual(sin((400 * PI) / 180), cos((50 * PI) / 180), 1e-12);
  });

  it("cercar a raiz: a tabela de sinais, a bisseção e a falsa posição", () => {
    resumo(CERCAR, `| x³ − x − 2 | ${[-1, 0, 1, 2].map((x) => br(f(x))).join(" | ")} |`, "em 1 a conta dá −2, e em 2 dá 4");
    const passos = bissecao(f, 1, 2, 12);
    const l = tabelaDe(ler(CERCAR), "| Passo | a | b | meio | f(meio) |");
    expect(l).toHaveLength(5);
    l.forEach((linha, i) => {
      const p = passos[i]!;
      expect(linha).toEqual([String(i + 1), br(p.a), br(p.b), br(p.meio), fixo(f(p.meio), 4)]);
    });
    const p = falsaPosicao(f, 1, 2, 8);
    resumo(
      CERCAR,
      `A raiz é ${br(RAIZ, 5)}`,
      `**${p
        .slice(0, 5)
        .map((v) => br(v.x, 5))
        .join("; ")}**`,
    );
    resumo(
      CERCAR,
      `No quinto passo, erra perto de ${br(RAIZ - p[4]!.x, 4)}`,
      `A bisseção, no quinto, erra perto de ${br(abs(passos[4]!.meio - RAIZ), 4)}`,
    );
    expect(p.every((v) => v.b === 2)).toBe(true);
    const cortes = (tamanho: number, folga: number) => {
      let n = 0;
      while (tamanho / 2 ** n >= folga) n++;
      return n;
    };
    resumo(CERCAR, `**${cortes(1, 0.001)} cortes**`, "2ⁿ > 1.000");
    contem(resposta(CERCAR, 4), `2ⁿ > ${4 / 0.01}`, `são **${cortes(4, 0.01)}**`, `2⁸ é ${2 ** 8} e 2⁹ é ${2 ** 9}`);
    uso(CERCAR, "2 × 10⁻¹²", `**${cortes(1, 2e-12)}** cortes`);
    const g: F = (x) => x * x - 5;
    const b = bissecao(g, 2, 3, 2);
    contem(resposta(CERCAR, 1), `Em 2, vale ${br(g(2))}. Em 3, vale ${g(3)}`);
    contem(
      resposta(CERCAR, 2),
      `${br(b[0]!.meio)} dá ${br(g(b[0]!.meio))}: fica [2; 2,5]`,
      `**${br(b[1]!.meio)}** dá ${br(g(b[1]!.meio))}: fica [2; 2,25]`,
    );
    contem(resposta(CERCAR, 3), "(2 × 4 + 3 × 1) ÷ 5", `**${br(falsaPosicao(g, 2, 3, 1)[0]!.x)}**`, `A raiz é ${br(sqrt(5), 3)}`);
    const c: F = (x) => x ** 3 - 3 * x + 1;
    contem(resposta(CERCAR, 8), `Em −2, −1, 0, 1 e 2: ${[-2, -1, 0, 1].map((x) => br(c(x))).join(", ")} e ${c(2)}`);
    for (const [, de, ate] of resposta(CERCAR, 8).matchAll(/\[(−?\d), (−?\d)\]/g)) expect(c(numero(de!)) * c(numero(ate!))).toBeLessThan(0);
    expect([...resposta(CERCAR, 8).matchAll(/\[(−?\d), (−?\d)\]/g)]).toHaveLength(3);
  });

  it("saltar até a raiz: ponto fixo, Newton, secante e a ordem", () => {
    const g = repete((x) => Math.cbrt(x + 2), 1.5, 4);
    resumo(
      SALTAR,
      `**${g.map((x) => br(x, 5)).join("; ")}**`,
      `g' vale ${br(1 / (3 * RAIZ ** 2), 3)} na raiz. Na segunda, ${br(3 * RAIZ ** 2, 1)}`,
    );
    expect(abs(repete((x) => x ** 3 - 2, 1.5, 7).at(-1)!)).toBeGreaterThan(100);
    const [n, s] = [newton(f, df, 1.5, 4), secante(f, 1, 2, 7)];
    const l = tabelaDe(ler(SALTAR), "| Passo | Newton, de 1,5 | Secante, de 1 e 2 |");
    expect(l).toHaveLength(7);
    l.forEach((linha, i) => {
      expect([linha[0], linha[2]]).toEqual([String(i + 1), fixo(s[i]!, 10)]);
      if (i < 4) expect(linha[1]).toBe(fixo(n[i]!, 10));
      else expect(linha[1]).not.toMatch(/\d/);
    });
    const casas = [1.5, ...n.slice(0, 3)].map((x) => Math.floor(-Math.log10(2 * abs(x - RAIZ))));
    expect(casas.slice(0, 3)).toEqual([1, 3, 6]);
    const [C, e1, e2] = [(6 * RAIZ) / (2 * df(RAIZ)), n[0]! - RAIZ, n[1]! - RAIZ];
    resumo(
      SALTAR,
      `aqui, ${br(C, 3)}`,
      `depois do passo 1 é ${br(e1, 6)}`,
      `${br(C, 3)} × ${br(e1, 6)}² = ${br(C * e1 ** 2, 9)}. Veio **${br(e2, 9)}**`,
      `| secante | ${br((1 + sqrt(5)) / 2, 3)} |`,
    );
    const dupla = newton(
      (x) => (x - 1) ** 2,
      (x) => 2 * (x - 1),
      2,
      3,
    );
    resumo(SALTAR, `de 2, vai a ${dupla.map((x) => br(x)).join("; ")}`);
    expect(
      newton(
        (x) => x ** 3 - 8 * x + 16,
        (x) => 3 * x * x - 8,
        0,
        4,
      ),
    ).toEqual([2, 0, 2, 0]);
    resumo(SALTAR, "x³ − 8x + 16, partindo de 0: vai a 2, volta a 0, vai a 2…", "| bisseção | 1, em média |", "| Newton | **2** |");
    const codigo = programa(DISCIPLINA, SALTAR, ["raiz", "newton"]) as { raiz: number; newton: (f: F, d: F, x: number) => number | null };
    resumo(SALTAR, `// ${codigo.raiz.toFixed(10)}\n`);
    igual(codigo.raiz, RAIZ, 1e-12);
    expect(
      codigo.newton(
        (x) => x ** 3 - 8 * x + 16,
        (x) => 3 * x * x - 8,
        0,
      ),
    ).toBeNull();
    const [a, b, c] = repete((x) => (x + 2 / x) / 2, 1, 3);
    contem(resposta(SALTAR, 1), `${br(a!)}; ${br(b!, 5)}; **${br(c!, 5)}**`);
    contem(
      resposta(SALTAR, 2),
      `**${
        newton(
          (x) => 2 * x - 6,
          () => 2,
          17,
          1,
        )[0]
      }**`,
    );
    const fixoCos = repete(cos, 1, 200).at(-1)!;
    contem(resposta(SALTAR, 4), `sen(${br(fixoCos, 3)}) = **${br(sin(fixoCos), 3)}**`);
    contem(resposta(SALTAR, 5), `${[1, ...repete((x) => 2 / x, 1, 3)].join(", ")}…`);
    contem(
      resposta(SALTAR, 7),
      "f vale −1, e f' vale 4",
      `**${br(
        newton(
          (x) => x * x - 5,
          (x) => 2 * x,
          2,
          1,
        )[0]!,
      )}**`,
    );
  });

  it("eliminar: com 3 algarismos, o pivô, L e U e Cholesky", () => {
    const [A, b] = [matriz("[0,0001 1; 1 1]"), [1, 2]];
    resumo(
      ELIMINAR,
      "0,0001x + y = 1 e x + y = 2",
      `responde (${gauss(A, b, false, guarda).join(", ")})`,
      `1 ÷ 0,0001 = ${br(1 / 0.0001)}`,
      "**x = 0.**",
    );
    expect(gauss(A, b, true, guarda)).toEqual([1, 1]);
    expect(gauss(A, b).every((x) => abs(x - 1) < 2e-4)).toBe(true);
    const produtos = [...tudo.matchAll(/`(\[[^`]+\])` = `(\[[^`]+\])` × `(\[[^`]+\])`/g)];
    expect(produtos).toHaveLength(4);
    for (const [, a, l, u] of produtos) {
      const [L, U] = [matriz(l!), matriz(u!)];
      expect(vezes(L, U), a).toEqual(matriz(a!));
      const espelho = JSON.stringify(L[0]!.map((_, j) => L.map((x) => x[j]!))) === JSON.stringify(U);
      expect(espelho || L.every((x, i) => x[i] === 1), a).toBe(true);
      L.forEach((x, i) => x.slice(i + 1).forEach((v) => expect(v).toBe(0)));
      U.forEach((x, i) => x.slice(0, i).forEach((v) => expect(v).toBe(0)));
    }
    resumo(ELIMINAR, "com b = (4, 12, 23)", "y = 4; 12 − 8 = 4; 23 − 12 − 8 = 3", "subindo: 1, 1, 1");
    gauss(matriz("[2 1 1; 4 5 3; 6 9 8]"), [4, 12, 23]).forEach((x) => igual(x, 1));
    resumo(ELIMINAR, `entre ${Math.trunc(1000 ** 3 / 3 / 1e6)} milhões e ${1000 ** 2 / 1e6} milhão`);
    contem(exercicio(DISCIPLINA, ELIMINAR, 2).enunciado, "b = (3, 11)");
    const x = gauss(matriz("[2 1; 6 5]"), [3, 11]);
    contem(resposta(ELIMINAR, 2), "y é 3 e 11 − 9 = 2", `(${x.map((v) => br(v)).join(", ")})`, `a primeira, **${br(x[0]!)}**`);
    contem(resposta(ELIMINAR, 3), `**${2 * 5 - 1 * 6}**`);
    contem(resposta(ELIMINAR, 7), `1 − 4 = ${br(1 - 2 ** 2)}`);
    uso(ELIMINAR, "(2, 0)", "a segunda erra 0,0001", "A solução é (1, 1)");
    igual(abs(2 - 2.0001), 0.0001, 1e-9);
    const [toda, guardada] = [(500 * 1000 ** 3) / 3, 1000 ** 3 / 3 + 500 * 1000 ** 2];
    uso(
      ELIMINAR,
      "500 vezes 333 milhões",
      `perto de ${br(toda / 1e9, 0)} bilhões`,
      `${br(guardada / 1e6, 0)} milhões`,
      `**${br(toda / guardada, 0)} vezes**`,
    );
  });

  it("chutar e melhorar: as duas tabelas, os critérios e a ordem das linhas", () => {
    const [A, b] = [matriz("[10 2 1; 1 8 2; 2 1 9]"), [17, 23, 31]];
    resumo(CHUTAR, "`[10 2 1; 1 8 2; 2 1 9]` com b = (17, 23, 31)", "A solução é (1, 2, 3)");
    const [j, s] = [voltas(A, b, 5, false), voltas(A, b, 5, true)];
    for (let i = 0; i < 5; i++) resumo(CHUTAR, `| ${i + 1} | ${[...j[i]!, ...s[i]!].map((v) => fixo(v, 4)).join(" | ")} |`);
    gauss(A, b).forEach((v, i) => igual(v, i + 1));
    const l = linhas(A);
    resumo(CHUTAR, `No exemplo: ${fixo(l[0]!, 3)}; ${fixo(l[1]!, 3)} e ${fixo(l[2]!, 3)}. O maior é **${br(max(...l), 3)}**`);
    sassenfeld(A).forEach((v, i) => expect(ler(CHUTAR)).toMatch(new RegExp(`β${"₁₂₃"[i]} = [^\\n]*\\*\\*${fixo(v, 4)}\\*\\*`)));
    const B = matriz("[4 1; 3 2]");
    resumo(CHUTAR, `a segunda linha dá ${br(linhas(B)[1]!)}`, `Sassenfeld dá ${br(sassenfeld(B)[0]!)} e **${br(sassenfeld(B)[1]!)}**`);
    const par = (v: number[], casas = 4) => `(${v.map((x) => br(x, casas)).join("; ")})`;
    const mau = voltas(matriz("[1 3; 4 1]"), [4, 5], 3, true);
    resumo(CHUTAR, `${mau.map((v) => `(${v.map((x) => br(x)).join(", ")})`).join(", ")}…`, "x + 3y = 4 e 4x + y = 5");
    resumo(
      CHUTAR,
      `${voltas(matriz("[4 1; 1 3]"), [5, 4], 3, true)
        .map((v) => par(v))
        .join(", ")}…`,
    );
    const { saida } = programa(DISCIPLINA, CHUTAR, ["saida"]) as { saida: string };
    expect(saida).toBe(s[4]!.map((v) => v.toFixed(4)).join(" "));
    resumo(CHUTAR, `// ${saida}\n`);
    const [D, d] = [matriz("[5 1; 1 4]"), [6, 5]];
    for (const n of [1, 2, 3, 4]) contem(exercicio(DISCIPLINA, CHUTAR, n).enunciado, n === 1 ? "5x + y = 6 e x + 4y = 5" : "exercício 1");
    contem(resposta(CHUTAR, 1), `**${par(voltas(D, d, 1, false)[0]!)}**`);
    contem(resposta(CHUTAR, 2), `O x é ${br(6 / 5)}`, `**${br(voltas(D, d, 1, true)[0]![1]!)}**`);
    contem(resposta(CHUTAR, 3), "1/5 e 1/4", `**${br(max(...linhas(D)))}**`);
    contem(resposta(CHUTAR, 4), `ou ${br(sassenfeld(D)[0]!)}`, `**${br(sassenfeld(D)[1]!)}**`);
    const [direta, trocada] = [linhas(matriz("[1 2; 3 1]")), linhas(matriz("[3 1; 1 2]"))];
    contem(resposta(CHUTAR, 5), `Não: ${direta.join(" e ")}.`, "1/3 e **1/2**");
    expect(trocada).toEqual([1 / 3, 1 / 2]);
    const bonus = repete((x) => 0.1 * (1100 - x), 0, 4);
    uso(CHUTAR, `Com 1.100 antes do desconto`, `as voltas dão ${bonus.map((x) => br(x, 2)).join("; ")}. Vai a **${br(1100 / 11)}**`);
    const setores = voltas(
      [
        [1, -0.2],
        [-0.1, 1],
      ],
      [100, 50],
      3,
      true,
    );
    uso(CHUTAR, `De zeros, com Seidel: ${setores.map((v) => par(v, 2)).join(", ")}`);
    const novo = [18, 23, 31];
    const alvo = gauss(A, novo);
    const conta = (inicio: number[]) => {
      let [v, n] = [inicio, 0];
      while (v.some((x, i) => abs(x - alvo[i]!) >= 0.001)) [v, n] = [volta(A, novo, v, true), n + 1];
      return n;
    };
    uso(
      CHUTAR,
      "passou de 17 para 18",
      `Seidel leva ${conta([0, 0, 0])} passos`,
      `Partindo da resposta de ontem, leva ${conta([1, 2, 3])}`,
    );
  });

  it("passar por todos: Lagrange, as diferenças, o teto do erro e Runge", () => {
    const P: Ponto[] = [
      [0, 1],
      [1, 3],
      [2, 2],
    ];
    const p: F = (x) => 1 + 3.5 * x - 1.5 * x * x;
    resumo(
      TODOS,
      "os pontos (0, 1), (1, 3) e (2, 2)",
      "**p(x) = 1 + 3,5x − 1,5x²**",
      "p(x) = 1 + 2x − 1,5·x(x − 1)",
      "p = 1 + 2s − 3·s(s − 1)/2",
    );
    const Q: Ponto[] = [...P, [3, 4]];
    for (const x of [0, 0.4, 1.5, 5]) {
      igual(lagrange(P, x), p(x));
      igual(1 + 2 * x - 1.5 * x * (x - 1), p(x));
      igual(1 + 2 * x - (3 * x * (x - 1)) / 2, p(x));
      igual(lagrange(Q, x), p(x) + x * (x - 1) * (x - 2));
    }
    resumo(TODOS, "Ponto novo, (3, 4)?", "some 1·x(x − 1)(x − 2)");
    const partes = P.map(([x, y], k) => {
      const w = lagrange(
        P.map(([a], i) => [a, Number(i === k)] as Ponto),
        1.5,
      );
      resumo(TODOS, `| (${x}, ${y}) | ${fixo(w, 3)} | ${fixo(w * y, 3)} |`);
      return w * y;
    });
    resumo(TODOS, `Soma: **${br(partes.reduce((a, b) => a + b, 0))}**`, `Em 1,5: 1 + 3 − ${br(1.5 * 1.5 * 0.5)} = ${br(p(1.5))}`);
    const t = divididas(P);
    resumo(
      TODOS,
      `| 0 | **${t[0]![0]}** | **${t[1]![0]}** | **${br(t[2]![0]!)}** |`,
      `| 1 | 3 | ${br(t[1]![1]!)} |`,
      "as **diferenças ordinárias**, 2 e −3",
    );
    const S: Ponto[] = [0, 0.5, 1].map((x) => [x, sin(x)]);
    resumo(TODOS, `= **${br((0.25 * 0.25 * 0.75) / 6, 4)}**`, `O erro de verdade é **${fixo(abs(lagrange(S, 0.25) - sin(0.25)), 4)}**`);
    const R: F = (x) => 1 / (1 + 25 * x * x);
    const pior = (n: number, no: (i: number) => number) => {
      const nos = Array.from({ length: n + 1 }, (_, i): Ponto => [no(i), R(no(i))]);
      return max(...amostras((x) => abs(lagrange(nos, x) - R(x)), -1, 1, 2000));
    };
    const l = tabelaDe(ler(TODOS), "| Grau | Maior erro |");
    expect(l.map((x) => x[0])).toEqual(["5", "10", "20"]);
    for (const [n, e] of l)
      expect(e).toBe(
        br(
          pior(Number(n), (i) => -1 + (2 * i) / Number(n)),
          2,
        ),
      );
    resumo(
      TODOS,
      "1/(1 + 25x²)",
      `cerca de ${br(
        pior(20, (i) => cos(((2 * i + 1) * PI) / 42)),
        3,
      )}`,
    );
    const d = divididas([
      [1, 2],
      [2, 5],
      [4, 11],
    ]);
    contem(exercicio(DISCIPLINA, TODOS, 4).enunciado, "(1, 2), (2, 5) e (4, 11)");
    contem(resposta(TODOS, 4), `${d[1]!.join(" e ")}; depois, **${d[2]![0]}**`);
    const [q1, q2] = [
      [3, 5, 7, 9],
      [2, 2, 2],
    ];
    expect([1, 4, 9, 16].map((v, i) => (i + 2) ** 2 - v)).toEqual(q1);
    contem(resposta(TODOS, 6), `${q1!.join(", ")}; depois **${q2!.join(", ")}**`);
    uso(TODOS, "20 graus às 8h, nada às 9h, 28 às 12h", `no meio: ${(20 + 28) / 2}`, `**${20 + (28 - 20) / 4}**`);
    const porta: Ponto[] = [
      [0, 0],
      [1, 0],
      [2, 10],
      [3, 10],
    ];
    uso(TODOS, `No instante 0,5, a porta está em ${br(lagrange(porta, 0.5))}`, `No 2,5, em ${br(lagrange(porta, 2.5))}`);
    const vendas: Ponto[] = [
      [1, 10],
      [2, 12],
      [3, 17],
    ];
    uso(TODOS, "10, 12 e 17 unidades", `Ela diz ${br(lagrange(vendas, 4))} para abril e **${br(lagrange(vendas, 12))}** para dezembro`);
  });

  it("passar perto: cada sistema escrito, a parábola, o logaritmo e os usos", () => {
    const sistemas = [...tudo.matchAll(/sistema `(\[[^`]+\])` tem solução `\(([^`]+)\)`/g)];
    expect(sistemas).toHaveLength(3);
    for (const [, m, dita] of sistemas) {
      const A = matriz(m!);
      gauss(
        A.map((l) => l.slice(0, -1)),
        A.map((l) => l.at(-1)!),
      ).forEach((v, i) => igual(v, fracao(dita!.split("; ")[i]!)));
    }
    const escrito = ({ A, b }: { A: M; b: number[] }) => `[${A.map((l, i) => `${l.join(" ")} | ${b[i]}`).join("; ")}]`;
    const P: Ponto[] = [
      [0, 1],
      [1, 2],
      [2, 2],
      [3, 5],
      [4, 8],
    ];
    const [reta, parabola] = [normais(P, [um, x1]), normais(P, [um, x1, x2])];
    resumo(
      PERTO,
      "(0, 1), (1, 2), (2, 2), (3, 5) e (4, 8)",
      escrito(parabola),
      `é **${br(parabola.erro)}**`,
      `y = ${br(reta.c[0]!)} + ${br(reta.c[1]!)}x, é **${br(reta.erro)}**`,
      "**y = 1,2 − 0,3x + 0,5x²**",
    );
    [1.2, -0.3, 0.5].forEach((v, i) => igual(parabola.c[i]!, v));
    igual(
      integral((x) => (x - 1 / 6 - x * x) * x, 0, 1),
      0,
      1e-6,
    );
    igual(
      integral((x) => x - 1 / 6 - x * x, 0, 1),
      0,
      1e-6,
    );
    resumo(PERTO, "de x², de 0 a 1:", "**y = x − 1/6.**");
    const [xs] = tabelaDe(ler(PERTO), "| x | 0 | 1 | 2 | 3 |");
    expect(xs).toEqual(["y", "2,1", "2,9", "4,6", "6,7"]);
    const [a, b] = normais(
      xs!.slice(1).map((y, x): Ponto => [x, log(numero(y))]),
      [um, x1],
    ).c as [number, number];
    resumo(
      PERTO,
      `inclinação ${br(b, 3)} e ln(a) = ${br(a, 3)}`,
      `**y = ${br(exp(a), 2)}·exp(${br(b, 3)}x)**`,
      `cresce **${br((exp(b) - 1) * 100, 0)}%**`,
    );
    const E2 = normais(
      [
        [0, 1],
        [1, 1],
        [2, 4],
      ],
      [um, x1],
    );
    contem(exercicio(DISCIPLINA, PERTO, 2).enunciado, "(0, 1), (1, 1) e (2, 4)");
    contem(resposta(PERTO, 2), escrito(E2), `(${E2.c.map((v) => br(v)).join("; ")})`);
    const balanca = normais(
      [
        [1, 0],
        [11, 10],
        [22, 20],
      ],
      [um, x1],
    );
    uso(
      PERTO,
      "0, 10 e 20 quilos. Marcou 1, 11 e 22",
      `certo = ${br(balanca.c[1]!, 3)} × marcado − ${br(-balanca.c[0]!, 3)}`,
      `marcar 15, são perto de **${br(balanca.y(15), 1)}**`,
    );
    const dias = (ultimo: number) =>
      normais(
        [10, 12, 14, 16, ultimo].map((y, i): Ponto => [i + 1, y]),
        [um, x1],
      );
    uso(
      PERTO,
      "10, 12, 14, 16 e 38",
      `sobe ${br(dias(38).c[1]!)} por dia, e prevê ${br(dias(38).y(6))}`,
      "O 38 era 18",
      `sobe ${br(dias(18).c[1]!)} por dia e prevê ${br(dias(18).y(6))}`,
    );
  });

  it("a área por amostras: o carro, os erros, os pedaços e Gauss", () => {
    const [medidas] = tabelaDe(ler(AREA), "| Segundo | 0 | 1 | 2 | 3 | 4 |");
    const v = medidas!.slice(1).map(numero);
    expect(v).toEqual([0, 12, 20, 24, 25]);
    const parcelas = (regra: "trapezio" | "simpson") =>
      pesos(4, regra)
        .map((p, i) => p * v[i]!)
        .join(" + ");
    resumo(
      AREA,
      `1/2 × (${parcelas("trapezio")}) = **${br(tabelada(v, 1, "trapezio"))} m**`,
      `1/3 × (${parcelas("simpson")}) = **${br(tabelada(v, 1, "simpson"), 1)} m**`,
    );
    const l = tabelaDe(ler(AREA), "| Pedaços | Trapézio | Simpson |");
    expect(l.map((x) => x[0])).toEqual(["2", "4", "8"]);
    for (const [n, t, s] of l)
      expect([t, s]).toEqual([fixo(area(exp, 0, 1, Number(n), "trapezio"), 6), fixo(area(exp, 0, 1, Number(n), "simpson"), 6)]);
    resumo(AREA, `que vale ${br(E - 1, 6)}`);
    const minimo = (ordem: number, divisor: number, passo: number) => {
      let n = passo;
      while (E / n ** ordem / divisor > 0.0001) n += passo;
      return n;
    };
    resumo(
      AREA,
      `são **${minimo(2, 12, 1)}** pedaços`,
      `Com Simpson, **${minimo(4, 180, 2)}**`,
      `h² tem de ser menor que ${br(0.0001 * 12)}/2,718`,
    );
    resumo(
      AREA,
      `f(−${br(1 / sqrt(3), 5)}) + f(${br(1 / sqrt(3), 5)})`,
      `| −${fixo(sqrt(3 / 5), 5)} | 5/9 |`,
      `| ${fixo(sqrt(3 / 5), 5)} | 5/9 |`,
      "| 0 | 8/9 |",
    );
    resumo(AREA, `2 pontos: **${br(quadratura(exp, 0, 1, 2), 6)}**`, `3 pontos: **${br(quadratura(exp, 0, 1, 3), 6)}**`);
    for (const [n, grau] of [
      [2, 3],
      [3, 5],
    ] as const) {
      for (let k = 0; k <= grau; k++)
        igual(
          quadratura((x) => x ** k, -1, 1, n),
          k % 2 ? 0 : 2 / (k + 1),
        );
      expect(abs(quadratura((x) => x ** (grau + 1), -1, 1, n) - 2 / (grau + 2))).toBeGreaterThan(0.01);
    }
    resumo(AREA, "É exata até grau **3**", "Com 3 pontos, até grau **5**");
    const { area: pronta } = programa(DISCIPLINA, AREA, ["area"]) as { area: number };
    resumo(AREA, `// ${pronta.toFixed(6)}\n`);
    igual(pronta, area(exp, 0, 1, 4, "simpson"), 1e-12);
    contem(resposta(AREA, 1), `(0 + 4) = **${area(x2, 0, 2, 1, "trapezio")}**`, "8/3");
    igual(area(x2, 0, 2, 2, "simpson"), 8 / 3);
    contem(resposta(AREA, 2), "(0 + 4 + 4) = **8/3**");
    contem(resposta(AREA, 3), `(0 + 4 + 8) = **${area((x) => x ** 3, 0, 2, 2, "simpson")}**`);
    contem(resposta(AREA, 4), `**${br(abs(quadratura((x) => x ** 3, -1, 1, 2)))}**`);
    igual(
      quadratura((x) => x ** 4, -1, 1, 2),
      2 / 9,
    );
    contem(resposta(AREA, 5), "2 × 1/9 = **2/9**. O certo é 2/5");
    igual(
      quadratura((x) => x ** 4, -1, 1, 3),
      2 / 5,
    );
    contem(resposta(AREA, 6), `2 × 5/9 × ${br(0.6 ** 2)} = **2/5**`);
    uso(
      AREA,
      "100, 160, 120, 100 e 100 watts",
      `**${br(tabelada([100, 160, 120, 100, 100], 1 / 6, "trapezio"))} watts-hora**`,
      "50 + 160 + 120 + 100 + 50, que dá 480",
    );
    const rio = [0, 1.2, 1.8, 1, 0];
    const secao = tabelada(rio, 2, "trapezio");
    uso(
      AREA,
      "0; 1,2; 1,8; 1 e 0",
      `tem ${br(secao)} metros quadrados, e passam ${br(secao * 0.5)} metros cúbicos`,
      `daria ${br(tabelada(rio, 2, "simpson"), 2)}`,
    );
  });

  it("os usos dos cinco primeiros capítulos", () => {
    uso(
      MAQUINA,
      `é ${br(0.0005 * 3000)} ponto por dia, e em 20 dias úteis, ${br(0.0005 * 3000 * 20)}`,
      "524,811",
      "1.098,892",
      "cobra 33,33 de cada uma",
      `recebe ${br(33.33 * 3)}`,
      "resto 1",
      `o valor é ${String([...Array(10)].reduce((s: number) => s + 0.1, 0)).replace(".", ",")}`,
    );
    const variancia = (v: number[]) => (v.reduce((s, x) => s + x * x, 0) - v.reduce((s, x) => s + x, 0) ** 2 / v.length) / (v.length - 1);
    const base = [4, 7, 13, 16];
    uso(
      ERRO,
      "A de 4, 7, 13 e 16",
      `é ${variancia(base)}.`,
      `responde ${br(variancia(base.map((x) => x + 1e9)), 2)}`,
      `Com cem milhões, ${br(variancia(base.map((x) => x + 1e8)), 2)}`,
    );
    uso(
      ERRO,
      `O lucro é ${br(1e6 - 980_000)}`,
      "10.000 mais 9.800",
      `com ${br(1e4 + 9800)} para mais`,
      `foram ${3 * 60} metros, com os mesmos 10 de erro: ${br((10 / 180) * 100, 1)}%`,
    );
    const valor = (i: number, n: number) => horner([...Array<number>(n).fill(100), 0], 1 / (1 + i)).at(-1)!;
    uso(
      POLINOMIO,
      `perto de ${br(sqrt(2 ** -52) * 1e8, 2)} × 10⁻⁸`,
      "a 2% ao mês",
      `Dá ${br(valor(0.02, 3), 2)}`,
      `os quatro termos dão ${br(seno(4)(2 * PI), 2)}`,
    );
    uso(
      CERCAR,
      `A 2% ao mês, as parcelas valem hoje ${br(valor(0.02, 12), 2)}. A 3%, ${fixo(valor(0.03, 12), 2)}`,
      `A 2,5%, dá ${br(valor(0.025, 12), 2)}`,
    );
    const taxa = bissecao((i) => valor(i, 12) - 1000, 0.02, 0.03, 40).at(-1)!.meio;
    uso(CERCAR, `**${br(taxa * 100, 2)}%** ao mês`, "500 passa, 700 cai, 600 passa, 650 cai", "entre 600 e 650");
    const lado = (14 + 200 / 14) / 2;
    uso(SALTAR, `14 × 14 = ${14 * 14}`, `Dá ${br(lado, 6)}. O certo é ${br(sqrt(200), 6)}`);
    expect(lado - sqrt(200)).toBeLessThan(0.001);
  });

  /* As parcelas escritas de cada conta. O resultado é refeito acima, e as igualdades, no teste das igualdades das páginas. */
  it("as parcelas de cada conta estão escritas na página", () => {
    contem(ler(MAQUINA, "exercicios"), "a base é 10. A máquina de brinquedo tem 3 algarismos");
    contem(resposta(MAQUINA, 7), "**potência de 2**");
    uso(MAQUINA, "Em janeiro de 1982", "Em novembro de 1983", "**igual** a 1.", "já passou de 1.", "maior ou igual a 1 menos uma folga");
    uso(ERRO, "O lucro é 20.000, com 19.800");
    resumo(ERRO, "na máquina de 3 algarismos. A raiz", "1 − 20 + 200");
    resumo(CERCAR, "Em x³ − x − 2 = 0", "**1. Isolar:**");
    resumo(
      MAQUINA,
      "**0,1:** 0,2;",
      "já não é 0,1.",
      "**6,625:** 6 é 110.",
      "±0,d₁d₂…dₜ",
      "Somar 1 dá a volta",
      "numa base em que 0,1 não cabe",
      "Some dez vezes 0,1",
      "A distância de 1 até",
      "soma dez vezes 0,1, converte 0,1 para a base 2",
    );
    resumo(
      MAQUINA,
      "Com 32 bits e sinal",
      "como 1/3 na base 10",
      "Entre 0 e 1 há infinitos números",
      "Base 10, **3 algarismos**",
      "O 0,4 sumiu",
      "2/3 = 0,6666…",
      "Errar 1 metro",
      "o de 64 bits",
      "A parte inteira se divide por 2. A de depois da vírgula se **multiplica** por 2",
    );
    contem(resposta(MAQUINA, 1), "13 = 8 + 4 + 1. Na base 2");
    contem(resposta(MAQUINA, 2), "Os inteiros são 0, 1 e 1:");
    contem(resposta(MAQUINA, 3), "4 + 1 + 1/4 =");
    contem(resposta(MAQUINA, 4), "0,5 e 0,25 são potências de 2", "Já 0,1 e 0,2 não têm fim na base 2");
    contem(resposta(MAQUINA, 5), "2 ÷ 200");
    contem(resposta(MAQUINA, 6), "tem 4 algarismos. Com 3, vira", "o 4 sumiu");
    uso(
      MAQUINA,
      "começou em 1.000",
      "cerca de 3.000 vezes por dia",
      "perto de 25 pontos por mês",
      "Em 3.000 cortes",
      "dividem 100 reais",
      "10.000 centavos por 3 dão 3.333",
      "paga 33,34. O total volta a 100",
      "soma 0,1 a cada quadro",
      "de 0 a 10, e divida por 10",
    );
    resumo(
      ERRO,
      "Troque o último número por 2,",
      "O produto das raízes é 1.",
      "mesma máquina de 3 algarismos",
      "Com 200 termos",
      "Com x = 20, tudo é positivo",
      "Aqui, −b é 100",
    );
    contem(resposta(ERRO, 2), "A diferença é 2,");
    contem(resposta(ERRO, 3), "**1 ÷ (raiz(x + 1) + raiz(x))**");
    contem(resposta(ERRO, 4), "100,00 − 100,00 =");
    contem(resposta(ERRO, 5), "**x² ÷ (raiz(1 + x²) + 1)**");
    contem(resposta(ERRO, 7), "São 15 kg");
    const medidas = [4, 7, 13, 16];
    const media = medidas.reduce((a, x) => a + x, 0) / medidas.length;
    const quadrados = medidas.reduce((a, x) => a + (x - media) ** 2, 0);
    uso(
      ERRO,
      `A de 4, 7, 13 e 16, dividindo por ${medidas.length - 1}, que é um a menos que o número de medidas, é ${quadrados / (medidas.length - 1)}.`,
    );
    contem(resposta(SALTAR, 6), "ou cai em 0, onde a derivada é zero. O limite de passos e o teste da derivada salvam");
    const passoDeNewton = (x: number) => x - (x * x + 1) / (2 * x);
    expect(passoDeNewton(1)).toBe(0);
    uso(PERTO, "o **logaritmo** de y, e, na de potência, também o de x");
    uso(
      ERRO,
      "em até 5 metros",
      "pode errar 10. Em 1 segundo, quem corre andou 3 metros: 3, com 10 de erro",
      "Em 1 minuto",
      "1.000.000 de receita e 980.000 de custo, cada um com até 1% de erro. O lucro é 20.000",
      "a variância continua 30",
    );
    resumo(
      POLINOMIO,
      "entre −π/4 e π/4",
      "menos de 0,000001, corte a partir do x⁹",
      "Com exp(x) em 1",
      "(f(x + h) − f(x − h))/(2h)",
      "em x = −20",
      "exp(x/2) × exp(x/2). Divida x por 2 várias vezes, até ficar, sem o sinal, menor que 1",
      "São 3 multiplicações, e não 6",
      "Quanto vale em 0,7854",
    );
    contem(resposta(POLINOMIO, 2), "4·2 + 0 = 8; 8·2 + 1");
    contem(resposta(POLINOMIO, 4), "Some exp(20)", "**1 ÷ exp(20)**");
    contem(resposta(POLINOMIO, 6), "Tire 360: seno de 40, que é o **cosseno de 50**. Use o de 40, perto de 0");
    contem(resposta(POLINOMIO, 7), "(9,61 − 9)/0,1", "Erro 0,1.");
    contem(resposta(POLINOMIO, 8), "(9,61 − 8,41)/0,2", "até grau 2.");
    uso(
      POLINOMIO,
      "Três parcelas de 100 reais",
      "v de 1 ÷ 1,02. A conta é 100v + 100v² + 100v³",
      "((100v + 100)v + 100)v. São 3 multiplicações",
      "Com 60 parcelas",
      "some 100, multiplique por v",
      "O ângulo dele era 2π, perto de 6,28, e não 0. O seno certo é 0",
      "troca por 10⁻¹⁵",
    );
    resumo(
      CERCAR,
      "| x | −1 | 0 | 1 | 2 |",
      "Há raiz entre 1 e 2. A derivada, 3x² − 1",
      "menor que 0,001, com trecho 1:",
      "−2 está mais perto de zero que 4",
      "o 2 nunca sai do lugar",
    );
    contem(resposta(CERCAR, 7), "A raiz é 0:");
    contem(resposta(CERCAR, 8), "**[−2, −1], [0, 1] e [1, 2]**");
    resumo(CERCAR, "o trecho mede (b − a)/2ⁿ");
    resumo(MAQUINA, "têm 53 algarismos **binários**", "O equivalente ao 0,4", "**IEEE 754**");
    resumo(ERRO, "exp(−20) é uma soma infinita");
    uso(
      CERCAR,
      "custa 1.000 reais à vista, ou 12 parcelas de 100",
      "O certo é 1.000",
      "entre 2,5% e 3%",
      "num trecho de tamanho 1,",
      "limite padrão é de 100 passos",
      "Com 100 acessos",
      "Com 900, cai. Testar de 10 em 10",
    );
    resumo(
      SALTAR,
      "| falsa posição, ponto fixo comum | 1 | o erro é multiplicado por um número menor que 1 |",
      "Reescreva f(x) = 0",
      "K, menor que 1",
      "O erro depois do passo 1 é",
      "/(2f')|",
    );
    resumo(ELIMINAR, "elimina com 3 algarismos");
    contem(ler(ELIMINAR, "exercicios"), "`[1 2; 3 4]`: o ponto e vírgula");
    contem(ler(PERTO, "exercicios"), "`[3 3 | 6; 3 5 | 9]`: depois da barra");
    resumo(TODOS, "**1. Por sistema.**");
    resumo(
      SALTAR,
      "g(x) = raiz cúbica de (x + 2)",
      "g(x) = x³ − 2",
      "De x³ − x − 2 = 0",
      "Com 1,5 na primeira",
      "dobram** a cada passo: 1, 3, 7, 14",
      "Numa raiz dupla, como a de (x − 1)², Newton só divide o erro por 2",
      "A previsão para o passo 2",
      "g' vale **0** na raiz",
      "não passa de um número menor que 1",
    );
    contem(resposta(SALTAR, 1), "(x + 2/x) ÷ 2: 1,5;");
    contem(resposta(SALTAR, 3), "**x − cos(x) = 0**");
    contem(resposta(SALTAR, 5), "|g'| vale 1.");
    contem(resposta(SALTAR, 7), "2 + 1/4 =");
    uso(
      SALTAR,
      "deste capítulo: 0, 1, 0, 1.",
      "200 metros quadrados",
      "Chute 14,",
      "média entre 14 e 200 ÷ 14",
      "parte de 10%",
      "erro de 0,00001%",
      "em 20 tentativas",
      "o programa para em 50",
    );
    resumo(
      ELIMINAR,
      "O multiplicador é 1 ÷ 0,0001 = 10.000. A segunda linha vira (1 − 10.000)y = 2 − 10.000. Com 3 algarismos, os dois lados dão −10.000: y = 1. Voltando: 0,0001x = 1 − 1 = 0. **x = 0.** O 2 da conta",
    );
    resumo(
      ELIMINAR,
      "O multiplicador é 0,0001. A segunda vira 1·y = 1, e x = 2 − 1 = **1**",
      "quase (1, 1). Um programa correto, com 3 algarismos",
      "fica entre −1 e 1",
      "cerca de n³/3",
      "Com 1.000 letras",
      "**L** tem 1 na diagonal",
      "para todo x que não seja zero",
      "com x = (1, 0, …)",
    );
    contem(resposta(ELIMINAR, 1), "6 ÷ 2 = 3:");
    contem(resposta(ELIMINAR, 2), "a segunda letra é 1,");
    contem(resposta(ELIMINAR, 5), "o primeiro pivô é 0.");
    contem(resposta(ELIMINAR, 6), "A raiz de 9 é 3, 3 ÷ 3 é 1, e a raiz de 5 − 1 é 2:");
    contem(resposta(ELIMINAR, 8), "2³ é 8:");
    uso(
      ELIMINAR,
      "x + y = 2 e x + 1,0001y = 2,0001",
      "500 sistemas com a mesma matriz de 1.000 letras",
      "O erro é de 1 em cada letra",
      "500 substituições de 1 milhão",
      "é o capítulo 2 falando",
    );
    resumo(
      CHUTAR,
      "x = (17 − 2y − z)/10",
      "y = (23 − x − 2z)/8",
      "z = (31 − 2x − y)/9",
      "β₁ = (2 + 1)/10",
      "β₂ = (1 × 0,3 + 2)/8",
      "β₃ = (2 × 0,3 + 1 × 0,2875)/9",
      "O maior é 0,3. Menor que 1:",
      "Solução (1, 1)",
      "Em `[4 1; 3 2]`",
      "é menor que 1, os dois métodos convergem",
      "no lugar do 1:",
    );
    contem(resposta(CHUTAR, 1), "x é 6 ÷ 5, e y é 5 ÷ 4");
    contem(resposta(CHUTAR, 2), "y = (5 − 1,2)/4");
    contem(resposta(CHUTAR, 4), "O primeiro é 1/5, ou 0,2. O segundo é 0,2 × 1/4 =");
    uso(
      CHUTAR,
      "gasta 100 por mês e paga 20% do custo do pessoal. O pessoal gasta 50 e paga 10%",
      "ontem: (1, 2, 3)",
      "em 100 voltas, ou quando nada muda mais que 0,001",
      "o bônus é 10% do lucro",
      "A diagonal vale 1, e os de fora, 0,2 e 0,1",
    );
    resumo(
      TODOS,
      "p(x) = c + bx + ax²",
      "vale 1 nele e 0 nos outros. Em x = 1,5:",
      "| Ponto | O dele, em 1,5 |",
      "com 1 no fim:",
      "em 0, 0,5 e 1, lido em x = 0,25. A terceira derivada, sem sinal, não passa de 1. O teto é 1/6 × 0,25 × 0,25 × 0,75",
    );
    resumo(
      TODOS,
      "ordem n + 1, em c) ÷ (n + 1)! ×",
      "p = y₀ + s·Δ + s(s − 1)/2!·Δ² + s(s − 1)(s − 2)/3!·Δ³",
      "A função nunca passa de 1.",
      "com grau 20,",
      "às 8h, às 9h e às 10h. Quanto era às 9h30",
      "Por n + 1 pontos",
      "teria n + 1 raízes",
      "25x²), de −1 a 1",
      "| 2 | 2 | – | – |",
      "| x | y | 1ª | 2ª |",
      "x − x₁ = (s − 1)·h",
    );
    contem(resposta(TODOS, 3), "O grau é **1**, ou 0,", 'O "até 4"');
    contem(resposta(TODOS, 5), "**1**: é o que interpola a função sempre 1");
    contem(resposta(TODOS, 6), ": grau 2.");
    contem(resposta(TODOS, 7), "2100 está fora");
    uso(TODOS, "fica em 0 nos instantes 0 e 1, e em 10 nos instantes 2 e 3");
    resumo(PERTO, "1,2 − 0,3x + 0,5x² é linear", "Formas 1, x e x²", "**formas**: 1, x, x²", "| y = 1/(a + bx) | 1/y contra x |");
    contem(resposta(PERTO, 3), "as formas são 1 e 1/x");
    contem(resposta(PERTO, 6), "ln(4) ÷ ln(2)");
    contem(resposta(PERTO, 8), "**1/y = a + bx²**. É uma reta se o eixo deitado levar **x²**, e não x");
    uso(PERTO, "Vale entre 1 e 22", "R² perto de 1.");
    resumo(
      AREA,
      "x = (a + b)/2 + (b − a)/2 · t, e multiplique tudo por (b − a)/2. Para exp(x), de 0 a 1:",
      "até o número e, 2,718.",
      "2n escolhas",
      "Na integral de exp(x), de 0 a 1, que vale",
    );
    resumo(
      AREA,
      "| reta, 2 pontos | h/2 × (f₀ + f₁) |",
      "| parábola, 3 pontos | h/3 × (f₀ + 4f₁ + f₂) |",
      "as pontas valem 1, e o meio, 2. Vezes h/2",
      "1, 4, 2, 4, 2, …, 4, 1. Vezes h/3",
      "Com 2 pontos bem escolhidos, em [−1, 1]",
      "1 ÷ raiz(3)",
      "até grau 2n − 1",
      "Dividir h por 2 divide o erro do trapézio por perto de 4, e o de Simpson, por perto de **16**",
      "(b − a)·h²/12 ×",
      "(b − a)·h⁴/180 ×",
      "menos de 0,0001",
      "| grau 1 |",
      "| grau **3** |",
      "de 0 a 1",
    );
    contem(resposta(AREA, 1), "2/2 × (0 + 4)");
    contem(resposta(AREA, 2), "1/3 × (0 + 4 + 4)");
    contem(resposta(AREA, 3), "1/3 × (0 + 4 + 8)");
    contem(resposta(AREA, 5), "passou do grau 3");
    contem(resposta(AREA, 6), "O ponto do meio vale 0");
    contem(resposta(AREA, 8), "o erro por perto de 4");
    uso(
      AREA,
      "até grau 3. Se o espaço entre elas é desigual, só até grau 2",
      "do 2 para o 3",
      "a cada 10 minutos",
      "nesses 40 minutos",
      "Cada intervalo é 1/6 de hora",
      "e divide por 6",
      "O pico de 160",
      "tem 8 metros de largura. A profundidade, a cada 2 metros",
      "a 0,5 metro por segundo",
    );
  });

  const CASOS: Record<string, Caso[]> = {
    [MAQUINA]: [
      [1, ([n]) => [`**${binario(n!)}**`]],
      [2, ([n]) => [`${br(n! * 2)}; 1,5; 1,0`, `**${binario(n!)}**`]],
      [
        3,
        (_v, t) => {
          const [i, d] = /número ([01]+),([01]+)/.exec(t)!.slice(1) as [string, string];
          return [`**${br(parseInt(i + d, 2) / 2 ** d.length)}**`];
        },
      ],
      [5, ([certo, saiu]) => [`**${certo! - saiu!}**`, `**${br(((certo! - saiu!) / certo!) * 100)}%**`]],
      [6, ([, a, b]) => [`A soma, ${br(a! + b!)}`, `**${br(guarda(a! + b!))}**`]],
    ],
    [ERRO]: [
      [1, (v) => [`**${2 * v[1]!}%**`]],
      [
        2,
        (_v, t) => {
          const [a, ea, b, eb] = /(\d+) ± (\d+) menos (\d+) ± (\d+)/.exec(t)!.slice(1).map(Number) as [number, number, number, number];
          return [`**${a - b} ± ${ea + eb}**`, `São ${((ea + eb) / (a - b)) * 100}% de erro`];
        },
      ],
      [
        7,
        (_v, t) => {
          const [a, ea, b, eb] = /([\d.]+) ± (\d+) kg, e vazio, ([\d.]+) ± (\d+)/.exec(t)!.slice(1).map(numero) as [
            number,
            number,
            number,
            number,
          ];
          return [`${a - b} ± **${ea + eb}** kg`];
        },
      ],
    ],
    [POLINOMIO]: [
      [1, () => ["**((4x + 0)x + 1)x − 7**"]],
      [
        2,
        (v) => {
          const h = horner([4, 0, 1, -7], v.at(-1)!);
          return [`= ${h[1]}; ${h[1]}·2 + 1 = ${h[2]}; ${h[2]}·2 − 7 = **${h[3]}**`];
        },
      ],
      [7, (v) => [`**${br(((v.at(-1)! + v[0]!) ** 2 - v.at(-1)! ** 2) / v[0]!)}**`]],
      [8, () => [`**${br((3.1 ** 2 - 2.9 ** 2) / 0.2)}**`]],
    ],
    [CERCAR]: [[7, (_v, t) => [`**${/x = (0,1)/.exec(t)![1]}**`]]],
    [SALTAR]: [[8, ([e]) => [`${br(e! ** 2, 8)} no primeiro`, `**${br(e! ** 4, 8)}**`]]],
    [ELIMINAR]: [
      [
        4,
        (_v, t) => {
          const c = /tem (\d+), (−\d+) e (\d+)/.exec(t)!.slice(1);
          return [`**${c.sort((a, b) => abs(numero(b)) - abs(numero(a)))[0]}**`];
        },
      ],
      [8, () => [`**${2 ** 3}** vezes`]],
    ],
    [TODOS]: [
      [
        1,
        (_v, t) => {
          const [a, b, min] = /fazia (\d+) graus\. Às 10h, (\d+)\. Quanto fazia às 9h(\d+)/.exec(t)!.slice(1).map(Number) as [
            number,
            number,
            number,
          ];
          return [`${a} + ${b - a}/3`, `**${a + ((b - a) * min) / 60}**`];
        },
      ],
      [2, ([n]) => [`**${n! - 1}**`]],
    ],
    [PERTO]: [
      [1, ([a, b, c]) => [`${a! + b! + c!} ÷ 3`, `**${(a! + b! + c!) / 3}**`]],
      [5, () => [`**${log(2) / log(2)}**`]],
      [6, () => [`= **${log(4) / log(2)}**`]],
    ],
    [AREA]: [
      [7, ([n]) => [`${n! - 1} pedaços`, `Use em ${n! - 2}`]],
      [8, ([, e]) => [`**${br(e! / 4)}**`]],
    ],
  };
  it.each(Object.entries(CASOS))("os exercícios de %s", (capitulo, casos) => conferir(DISCIPLINA, capitulo, casos));

  /* As contas acima partem destes dados. Se um deles mudar na página, a resposta tem de mudar junto. */
  const DADOS: Record<string, Record<number, string>> = {
    [MAQUINA]: {
      1: "número 13 na base 2, dividindo por 2",
      2: "0,375 na base 2, multiplicando por 2",
      3: "101,01 está na base 2. Quanto ele vale na base 10",
      4: "0,5 + 0,25 é exata no computador, e 0,1 + 0,2 não é",
      6: "com 3 algarismos, quanto dá 1.000 + 4",
      7: "na base 2",
      8: "π = 3,14 e somou só 10 termos",
    },
    [ERRO]: {
      4: "x = 10.000 e 5 algarismos, quanto dá a primeira forma do exercício 3",
      3: "raiz(x + 1) − raiz(x)",
      5: "raiz(1 + x²) − 1",
      6: "Some 1 com um milhão de parcelas de 10⁻¹⁶",
    },
    [POLINOMIO]: {
      1: "4x³ + x − 7",
      2: "exercício 1 e calcule o polinômio em x = 2",
      4: "exp(−20)",
      5: "ln(1,2) por x − x²/2 + x³/3, com x = 0,2",
      6: "400 graus",
      7: "h = 0,1, para a derivada de x² no ponto 3",
    },
    [CERCAR]: {
      1: "x² − 5 tem raiz entre 2 e 3",
      2: "x² − 5, começando no trecho [2, 3]",
      3: "x² − 5, no trecho [2, 3]",
      5: "(x − 1)² tem uma raiz em 1",
      4: "tamanho 4. Quantos cortes até ele ficar menor que 0,01",
      7: "x⁴, em x = 0,1, |f(x)| é 0,0001",
      8: "x³ − 3x + 1",
    },
    [SALTAR]: {
      1: "de 2 por Newton, em três passos, partindo de 1",
      2: "2x − 6",
      4: "perto de 0,739",
      3: "x = cos(x) na forma f(x) = 0",
      5: "x = 2/x, partindo de 1, para achar a raiz de 2",
      6: "x² + 1",
      8: "a ordem é 2, com constante perto de 1",
      7: "x² − 5, partindo de x = 2",
    },
    [ELIMINAR]: {
      1: "`[2 1; 6 5]`",
      2: "do exercício 1",
      3: "do exercício 1",
      4: "tem 3, −7 e 2.",
      5: "`[0 1; 1 0]`",
      6: "`[9 3; 3 5]`",
      7: "`[1 2; 2 1]`",
    },
    [CHUTAR]: { 5: "`[1 2; 3 1]`" },
    [TODOS]: {
      1: "Às 9h, fazia 20 graus. Às 10h, 26. Quanto fazia às 9h20",
      6: "1, 4, 9, 16 e 25",
      7: "de 1990, 2000 e 2010, dá para interpolar a de 2100",
    },
    [PERTO]: {
      7: "grau 5 é ajustado a seis pontos",
      8: "y = 1/(a + bx²)",
      5: "de 1 a 2 quando a entrada foi de 100 a 200, e chegou a 4 com 400",
      6: "de 1 para 4, e depois para 16",
    },
    [AREA]: {
      6: "do exercício 5 por Gauss com 3",
      7: "6 medidas",
      1: "x², de 0 a 2",
      2: "x² de 0 a 2, com Simpson e 2",
      3: "x³, de 0 a 2, com Simpson e 2",
      4: "x³, de −1 a 1, por Gauss com 2",
      5: "x⁴, de −1 a 1, por Gauss com 2",
      8: "10 pedaços errou 0,08. Quanto deve errar com 20",
    },
  };
  it("os dados dos enunciados são os das contas", () => {
    for (const [capitulo, dados] of Object.entries(DADOS))
      for (const [n, trecho] of Object.entries(dados)) contem(exercicio(DISCIPLINA, capitulo, Number(n)).enunciado, trecho);
  });

  /* Frases em que cada argumento se apoia, na ordem da página. Quem mudar uma delas relê o argumento inteiro e acerta a lista. */
  const ARGUMENTOS: [capitulo: string, titulo: string, frases: string[]][] = [
    [
      MAQUINA,
      "A ideia central: a régua tem poucas marcas",
      [
        "Todo o resto vira o vizinho guardado mais próximo",
        "ele acontece em cada conta",
        "Inteiros são exatos, até o limite",
        "A quantidade de algarismos é fixa, e o ponto anda",
      ],
    ],
    [
      MAQUINA,
      "Converter com vírgula",
      ["A parte inteira se divide por 2. A de depois da vírgula se multiplica por 2", "sem fim, como 1/3 na base 10"],
    ],
    [
      MAQUINA,
      "Exemplo completo: uma máquina de brinquedo",
      [
        "A soma deixou de ser associativa: a ordem muda o resultado. Some primeiro os pequenos",
        "Passou do maior: overflow",
        "Ficou abaixo do menor: underflow. Vira zero, ou perde algarismos aos poucos",
      ],
    ],
    [
      MAQUINA,
      "Dois jeitos de medir o erro",
      ["Absoluto: |valor certo − valor obtido|. Tem unidade", "Relativo: o absoluto dividido pelo certo. Não tem unidade"],
    ],
    [
      MAQUINA,
      "Dois jeitos de errar",
      [
        "Arredondamento: da máquina, por ter poucas casas",
        "Truncamento: do método, por parar uma conta sem fim",
        "Truncar um número é cortar os algarismos que sobram, sem olhar para eles",
        "O corte erra até uma unidade na última casa, e o arredondamento, até meia",
        "Truncar um método é parar antes do fim",
        "Nenhum método conserta esses dois",
      ],
    ],
    [
      MAQUINA,
      "Passo a passo: desconfiar de um número",
      ["Não mais que os do dado", "Compare reais com tolerância, e nunca com igual", "Some do menor para o maior"],
    ],
    [
      ERRO,
      "A ideia central: cada operação trata o erro de um jeito",
      [
        "| soma e subtração | os erros absolutos |",
        "| produto e divisão | os erros relativos, em primeira conta |",
        "| potência n | n vezes o relativo |",
        "A do produto despreza δx·δy, que é o pequeno vezes o pequeno",
        "São os piores casos: às vezes um erro cancela o outro. Mas não se pode contar com isso",
      ],
    ],
    [
      ERRO,
      "O perigo tem nome: cancelamento",
      ["Subtraia dois números quase iguais. O erro absoluto fica do mesmo tamanho, e o resultado fica minúsculo. O relativo explode"],
    ],
    [
      ERRO,
      "Exemplo completo: a fórmula da escola falha",
      [
        "O conserto não é usar mais casas. É trocar a conta",
        "calcule primeiro a raiz em que −b e a raiz quadrada têm o mesmo sinal, e nada se cancela",
        "−b é 100: use o mais. A outra vem do produto, c/a",
      ],
    ],
    [
      ERRO,
      "Outro caso: a soma que dá errado",
      ["com sinais trocados, para chegar a algo quase zero", "Com x = 20, tudo é positivo, e nada se perde"],
    ],
    [
      ERRO,
      "A culpa é do problema ou do método?",
      [
        "Problema mal condicionado: um sopro no dado muda muito a resposta, até com conta perfeita. Trocar de método não salva",
        "Método instável: o problema é bom, e o caminho aumenta o erro. Troque de caminho",
        "São duas retas quase paralelas",
      ],
    ],
    [
      POLINOMIO,
      "A ideia central: três cuidados",
      ["Escolha o grau pelo erro que se aceita, antes de calcular", "Traga o x para perto do centro"],
    ],
    [
      POLINOMIO,
      "Longe do centro",
      ["exp(x) = exp(x/2) × exp(x/2)", "até ficar, sem o sinal, menor que 1. Calcule. Eleve ao quadrado o mesmo número de vezes"],
    ],
    [
      POLINOMIO,
      "Derivada no computador",
      [
        "Até 10⁻⁸ melhora: é o truncamento caindo. Depois piora: é o cancelamento",
        "x + h é igual a x para o computador, e a derivada dá zero",
        "o melhor h está no meio",
        "erra bem menos: por Taylor, os termos em h se cancelam",
      ],
    ],
    [POLINOMIO, "Passo a passo: aproximar uma função", ["Teste nas pontas do intervalo, onde é pior"]],
    [
      CERCAR,
      "A ideia central: primeiro isolar, depois refinar",
      [
        "f contínua e sinais opostos nas pontas garantem pelo menos uma",
        "Se a derivada não muda de sinal nem se anula no trecho, é uma só",
        "daria um ponto de derivada zero entre elas",
        "é positiva ali: uma só",
      ],
    ],
    [
      CERCAR,
      "Exemplo completo: bisseção",
      ["Fique com a metade em que o sinal troca", "não depende de f. É lenta e, se f é contínua e troca de sinal, nunca falha"],
    ],
    [
      CERCAR,
      "Falsa posição",
      [
        "liga os dois pontos por uma reta e corta onde ela cruza o zero",
        "Uma ponta fica presa, e o trecho não encolhe até zero",
        "Se a curva é muito dobrada, isso a deixa mais lenta que a bisseção",
      ],
    ],
    [
      CERCAR,
      "Quando parar?",
      [
        "Bom para a bisseção, inútil na falsa posição",
        "uma curva quase deitada é pequena longe da raiz",
        "Engana quando o método anda devagar",
        "limite de passos: sempre",
      ],
    ],
    [CERCAR, "Passo a passo: cercar", ["Confira que f é contínua ali. 1/x troca de sinal em 0, e não tem raiz"]],
    [
      SALTAR,
      "A ideia central: um ponto que não se mexe",
      [
        "As duas estão certas, e só uma serve",
        "perto da raiz, |g'(x)| não passa de um número menor que 1, e se o chute está perto o bastante",
        "O erro novo é g(x) − g(r)",
        "isso é g'(c)·(x − r), com c entre os dois",
        "cada passo multiplica o erro por K, no máximo, e o ponto não sai de perto",
      ],
    ],
    [SALTAR, "Newton-Raphson", ["Siga a tangente até o zero", "g' vale 0 na raiz: por isso é tão rápido"]],
    [
      SALTAR,
      "Exemplo completo: quatro passos",
      ["a inclinação entre os dois últimos pontos. Não pede derivada", "mas sem cercar: joga fora sempre o mais velho"],
    ],
    [
      SALTAR,
      "Ordem de convergência",
      [
        "erro novo ≈ C × (erro velho)ᵖ",
        "o erro novo é parecido com o quadrado do velho",
        "Valem perto de uma raiz simples",
        "Numa raiz dupla",
        "Newton só divide o erro por 2",
      ],
    ],
    [
      SALTAR,
      "Quando Newton falha",
      ["a tangente vai longe demais", "cerque com bisseção, e depois solte Newton. Se ele sair do trecho, volte a cortar"],
    ],
    [
      ELIMINAR,
      "A ideia central: o pivô grande protege",
      ["casa a zerar ÷ pivô", "Pivô pequeno dá multiplicador enorme, e ele aumenta o arredondamento"],
    ],
    [
      ELIMINAR,
      "Exemplo completo: com 3 algarismos",
      [
        "use como pivô o maior número, sem o sinal, da diagonal para baixo. Todo multiplicador fica entre −1 e 1",
        "é mais seguro, mais caro, e pouco usado",
        "Pivô zero obriga a troca. Pivô pequeno também deveria",
      ],
    ],
    [
      ELIMINAR,
      "LU: guarde o trabalho",
      [
        "U é o resultado da eliminação. L tem 1 na diagonal e os multiplicadores embaixo",
        "Ly = b, descendo",
        "Ux = y, subindo",
        "fica PA = LU, em que P anota as trocas",
      ],
    ],
    [
      ELIMINAR,
      "Cholesky: quando é simétrica",
      [
        "Se A é simétrica e positiva definida",
        "dá positivo para todo x que não seja zero",
        "É a metade do trabalho, e não precisa de pivô",
        "o que sobra ainda é simétrico e positivo definido",
        "nada pode crescer",
        "Que o que sobra continua positivo definido fica aqui sem prova",
        "ela não era positiva definida",
        "se as colunas são independentes",
      ],
    ],
    [
      ELIMINAR,
      "Passo a passo: resolver um sistema",
      ["Resíduo pequeno não garante erro pequeno, se o problema é mal condicionado", "Não calcule a inversa para resolver"],
    ],
    [
      CHUTAR,
      "A ideia central: cada linha cuida de uma letra",
      ["Gauss-Jacobi: calcule todas com os valores do passo anterior", "Gauss-Seidel: use cada valor novo assim que sai"],
    ],
    [
      CHUTAR,
      "Exemplo completo: três letras",
      ["Costuma ser assim, mas não é lei", "as contas do mesmo passo são independentes, e podem ser feitas ao mesmo tempo"],
    ],
    [
      CHUTAR,
      "Vai convergir? Pergunte antes",
      [
        "some os números de fora da diagonal, sem sinal, e divida pelo da diagonal",
        "Se o maior resultado é menor que 1, os dois métodos convergem, de qualquer chute",
        "Critério de Sassenfeld, para Seidel",
        "cada resultado entra na linha seguinte",
        "Os dois critérios ficam aqui sem prova",
        "São garantias, e não exigências",
        "O método ainda pode convergir",
        "Ele só garante Seidel, e nada diz de Jacobi",
      ],
    ],
    [CHUTAR, "A ordem das linhas decide", ["Procure deixar o maior número de cada linha na diagonal"]],
    [
      TODOS,
      "A ideia central: um só polinômio",
      [
        "com x todos diferentes, passa um e só um polinômio de grau até n",
        "a diferença teria n + 1 raízes, e grau até n: só pode ser zero",
      ],
    ],
    [
      TODOS,
      "O erro",
      [
        "Se f é lisa",
        "A fórmula fica aqui sem prova",
        "O erro é zero nos pontos, cresce perto das pontas e dispara fora delas",
        "Usa-se o maior valor da derivada no trecho, e sai um teto",
        "extrapola-se. É aposta",
      ],
    ],
    [
      TODOS,
      "Mais grau não é melhor",
      [
        "com pontos igualmente espaçados",
        "pontos mais juntos perto das pontas",
        "vários polinômios de grau baixo, emendados",
        "A coluna em que os números ficam quase iguais diz o grau. As seguintes são ruído",
      ],
    ],
    [
      PERTO,
      "A ideia central: escolha a família, e a conta acha os números",
      [
        "a soma dos quadrados dos erros ser a menor possível",
        "Erros de sinais opostos não se cancelam, os grandes pesam mais, e a conta vira um sistema linear",
        "A matriz é simétrica: Cholesky",
      ],
    ],
    [
      PERTO,
      "Exemplo completo: uma parábola (caso discreto)",
      ["O erro nunca sobe com mais formas. Com cinco, ele zera, e volta-se à interpolação", "teste em pontos que não entraram na conta"],
    ],
    [
      PERTO,
      "O caso contínuo",
      ["Troque a soma pela integral", "Não é a tangente: ela erra pouco no trecho todo, e não só perto de um ponto"],
    ],
    [
      PERTO,
      "O caso não linear",
      [
        "os números procurados entram sem expoente nem função",
        "os erros medidos são os do logaritmo. Os valores pequenos ganham peso. Não é a mesma resposta",
        "Serve bem quando o erro é uma porcentagem",
      ],
    ],
    [
      AREA,
      "A ideia central: integre o polinômio, e não a função",
      ["Em vez de subir o grau, que dá o problema de Runge, repita a regra em muitos pedaços", "O número de pedaços tem de ser par"],
    ],
    [
      AREA,
      "Exemplo completo: a velocidade",
      ["concavidade para baixo, como um arco, e as retas passam por baixo dela: o trapézio dá menos"],
    ],
    [AREA, "Os erros", ["maior segunda derivada | grau 1 |", "maior quarta derivada | grau 3 |", "as duas fórmulas ficam sem prova"]],
    [
      AREA,
      "Quadratura de Gauss",
      [
        "são n lugares e n pesos, 2n escolhas. Essa conta de escolhas é o motivo, e não a prova",
        "é preciso poder calcular f onde se quiser. Com a tabela do carro, não dá",
      ],
    ],
    [
      AREA,
      "Passo a passo: integrar",
      ["Espaço desigual: trapézio, trecho a trecho", "Há bico ou salto? Parta ali", "A diferença estima o erro"],
    ],
  ];
  it.each(ARGUMENTOS)("%s, %s: o argumento mantém as frases em que se apoia", (capitulo, titulo, frases) => {
    const partes = ler(capitulo).split(`\n## ${titulo}\n`);
    expect(partes).toHaveLength(2);
    expect(falta(semMarcas(partes[1]!.split("\n## ")[0]!), frases)).toBeUndefined();
  });

  it("a tabela de Jacobi e Seidel diz o método em cada coluna", () => {
    expect(tabelaDe(ler(CHUTAR), "| Passo | Jacobi x | Jacobi y | Jacobi z | Seidel x | Seidel y | Seidel z |")).toHaveLength(5);
  });
});
