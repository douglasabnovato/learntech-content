/* calculo-2-gabarito.test.ts — as contas de Cálculo II refeitas por número: primitivas, integrais, volumes, parciais e pontos presos. */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { derivada, falta, type Funcao, funcao, integral, mesmaDerivada, numero, semMarcas, tabelaDe } from "./calculo";
import { type Caso, br, conferir, exercicio, numeros, programa } from "./gabaritos";

const DISCIPLINA = "calculo-2";
const PASTA = path.resolve(__dirname, `../content/learn-tech/disciplinas-paginas/${DISCIPLINA}`);
const CAPITULOS = [
  "somar-fatias",
  "o-atalho",
  "desfazer-as-regras",
  "quando-nada-encaixa",
  "ate-o-infinito",
  "girar-e-medir",
  "o-mapa-das-altitudes",
  "para-que-lado-subir",
  "o-plano-que-encosta",
  "preso-na-trilha",
] as const;
const [FATIAS, ATALHO, REGRAS, NADA, INFINITO, GIRAR, MAPA, SUBIR, PLANO, TRILHA] = CAPITULOS;
const ler = (capitulo: string, arquivo = "resumo") =>
  fs.readFileSync(path.join(PASTA, capitulo, `${arquivo}.md`), "utf8").replaceAll("\r", "");
const tudo = CAPITULOS.flatMap((c) => ["resumo", "exercicios", "usos-praticos"].map((a) => ler(c, a))).join("\n");
const tabela = (capitulo: string, cabecalho: string) => tabelaDe(ler(capitulo), cabecalho);
const resposta = (capitulo: string, n: number) => exercicio(DISCIPLINA, capitulo, n).resposta;
const contem = (texto: string, ...trechos: string[]) => trechos.forEach((t) => expect(texto).toContain(t));
const resumo = (capitulo: string, ...trechos: string[]) => contem(ler(capitulo), ...trechos);
const uso = (capitulo: string, ...trechos: string[]) => contem(ler(capitulo, "usos-praticos"), ...trechos);

type Duas = (x: number, y: number) => number;
const { PI, SQRT2, sqrt, exp, sin, cos, log, hypot, abs } = Math;
/* As contas de duas letras: potências são escritas como na página. */
const duas = (conta: string, letras = "x, y") =>
  funcao(conta.replace(/(?<=[\dxy²³⁴])(?=[xy])/g, " · "), letras) as unknown as (...v: number[]) => number;
const parciais = (f: Duas, x: number, y: number) => [derivada((t) => f(t, y), x), derivada((t) => f(x, t), y)] as const;
function segundas(f: Duas, x: number, y: number, h = 1e-3) {
  const c = f(x, y);
  const xx = (f(x + h, y) - 2 * c + f(x - h, y)) / h ** 2;
  const yy = (f(x, y + h) - 2 * c + f(x, y - h)) / h ** 2;
  const xy = (f(x + h, y + h) - f(x + h, y - h) - f(x - h, y + h) + f(x - h, y - h)) / (4 * h * h);
  return { xx, yy, xy, D: xx * yy - xy * xy };
}
const tipo = (f: Duas, x: number, y: number) => {
  const { xx, D } = segundas(f, x, y);
  return abs(D) < 1e-4 ? "a conta não decide" : D < 0 ? "sela" : xx > 0 ? "fundo" : "topo";
};
const igual = (medido: number, escrito: number, folga = 1e-6) =>
  expect(abs(medido - escrito) / Math.max(1, abs(escrito)), `${medido} e ${escrito}`).toBeLessThan(folga);

describe("Gabarito de Cálculo II", () => {
  it("cada primitiva escrita, derivada, volta à função", () => {
    const frases = [...tudo.matchAll(/`([^`]+)` tem primitiva `([^`]+)`/g)].map((m) => [m[1]!, m[2]!]);
    expect(frases).toHaveLength(20);
    const linhas = tabela(ATALHO, "| Função | Uma primitiva |");
    expect(linhas).toHaveLength(6);
    for (const [conta, dita] of [...frases, ...linhas]) mesmaDerivada(dita!, conta!);
    mesmaDerivada("ln(x)/4", "1/(4x)");
    mesmaDerivada("ln(4x)/4", "1/(4x)");
  });

  it("cada integral escrita bate com a soma das fatias", () => {
    const frases = [...tudo.matchAll(/integral de `([^`]+)` de (\S+) a (\S+) é `([^`]+)`/g)];
    expect(frases).toHaveLength(28);
    const valor = (t: string) => funcao(t.replaceAll("`", ""))(0);
    for (const [, conta, de, ate, dito] of frases)
      igual(integral(funcao(conta!, /\by\b/.test(conta!) ? "y" : "x"), valor(de!), valor(ate!)), valor(dito!));
  });

  it("as fatias da tabela, o programa e o que não tem fórmula", () => {
    const f = (x: number) => x * x + x;
    const soma = (n: number, lado: number) => Array.from({ length: n }, (_, i) => f((i + lado) / n) / n).reduce((a, b) => a + b, 0);
    const linhas = tabela(FATIAS, "| Fatias | Pela esquerda | Pela direita |");
    expect(linhas.map((l) => numero(l[0]!))).toEqual([10, 100, 1000]);
    for (const [n, e, d] of linhas) expect([e, d]).toEqual([0, 1].map((lado) => br(soma(numero(n!), lado), 4, 4)));
    const { area } = programa(DISCIPLINA, FATIAS, ["area"]) as { area: (f: Funcao, a: number, b: number, n: number) => number[] };
    resumo(FATIAS, `// ${[...area(f, 0, 1, 1000)].map((x) => x.toFixed(4)).join(" ")}\n`);
    igual(area(f, 1, 3, 20000)[0]!, 26 / 3 + 4, 1e-3);
    const sino = integral((x) => exp(-x * x), 0, 1);
    const quarta = integral((x) => 1 / (1 + x ** 4), 0, 1);
    contem(resposta(FATIAS, 6), `de 1 a ${br(1 / (1 + 1))}`, `entre **${br(1 / 2)} e 1**`, `O valor é ${br(quarta, 3)}`);
    resumo(NADA, `a de \`exp(−x²)\` é ${br(sino, 4)}`);
  });

  it("o atalho, o buraco e a troca das pontas", () => {
    const F = funcao("x³ + x²");
    resumo(ATALHO, `Em 3, vale ${F(3)}. Em 1, vale ${F(1)}. A diferença é ${F(3) - F(1)}`, "Em 1, −1; em −1, 1. A subtração dá **−2**");
    resumo(REGRAS, `com u = x² + 9, vai de ${0 + 9} a ${16 + 9}`);
    igual(
      integral((u) => sqrt(u) / 2, 9, 25),
      98 / 3,
    );
    resumo(NADA, "resolve: **2π**", "π·2²/2");
    igual(
      integral((t) => 4 * cos(t) ** 2, -PI / 2, PI / 2),
      2 * PI,
    );
    resumo(NADA, `Em x = −1: ${br(5 * -1 + 1)} = A. Em x = −2: ${br(5 * -2 + 1)} = −B, e B = ${-(5 * -2 + 1)}.`);
  });

  it("as integrais sem fim", () => {
    const linhas = tabela(INFINITO, "| Até | Área sob 1/x² | Área sob 1/x |");
    expect(linhas.map((l) => l[0])).toEqual(["10", "1.000", "1.000.000", "sem fim"]);
    for (const [ate, q, l] of linhas.slice(0, 3)) expect([q, l]).toEqual([br(1 - 1 / numero(ate!), 6), br(log(numero(ate!)), 1)]);
    expect(linhas[3]!.slice(1)).toEqual(["1", "não para"]);
    igual(
      integral((x) => 1 / (x * x), 1, 10),
      0.9,
    );
    resumo(INFINITO, "dá 2 − 2·raiz(b), e vai a **2**", `são ${br(PI, 2)} litros`);
    igual(
      integral((x) => 1 / sqrt(x), 1e-4, 1, 400_000),
      2 - 2 * sqrt(1e-4),
      1e-4,
    );
    for (const x of [1, 1.1, 2, 5]) expect(exp(-x * x)).toBeLessThanOrEqual(exp(-x));
    expect(resposta(INFINITO, 1)).toContain("−2/x³");
    mesmaDerivada("0 − 2/x³", "6/x⁴");
    igual(
      integral((x) => 6 * x ** -4, 1, 400, 400_000),
      2,
      1e-4,
    );
    contem(resposta(INFINITO, 1), "2 − 2/b³", "**2**");
    contem(resposta(INFINITO, 2), "raiz(2b + 7) − 3", "**diverge**");
    mesmaDerivada("raiz(2x + 7)", "1/raiz(2x + 7)");
    expect(sqrt(2 * 1 + 7)).toBe(3);
    contem(resposta(INFINITO, 4), "1/b − 1", "**diverge**");
    contem(resposta(INFINITO, 5), "arctg(5b) ÷ 5", "**π/10**", br(PI / 10, 3));
    mesmaDerivada("arctg(5x)/5", "1/(1 + 25x²)");
    contem(resposta(INFINITO, 6), "9 − (3b + 9)·exp(−b/3)", "**9**");
    for (const b of [1, 3, 20])
      igual(
        integral((x) => x * exp(-x / 3), 0, b),
        9 - (3 * b + 9) * exp(-b / 3),
      );
    contem(resposta(INFINITO, 7), "**Diverge**", `entre 0 e ${2 * 5} metros`);
  });

  it("volumes, superfícies e comprimento", () => {
    resumo(GIRAR, `\`14/3\`: ${br(14 / 3, 2)} de estrada`, "2π × 3 × 6 = **36π**");
    igual(
      integral((x) => sqrt(1 + derivada((t) => (2 / 3) * t ** 1.5, x) ** 2), 0.001, 3),
      14 / 3,
      1e-3,
    );
    const esfera = (x: number) => sqrt(9 - x * x);
    for (const x of [-2, 0.5, 2.7]) igual(esfera(x) * sqrt(1 + derivada(esfera, x) ** 2), 3);
    contem(resposta(GIRAR, 2), "inclinação é x/2", `**${br(2 * sqrt(5) + Math.asinh(2), 2)}**`, `mede ${br(hypot(4, 4), 2)}`);
    contem(resposta(GIRAR, 3), "reta x/3", `**${br(8 * PI, 1)}**`);
    contem(resposta(GIRAR, 6), `**${br(PI * SQRT2, 2)}**`);
    contem(resposta(GIRAR, 7), `tem ${4 * 4}π`, "**metade**");
    const [raio, altura] = numeros(exercicio(DISCIPLINA, GIRAR, 3).enunciado) as [number, number];
    igual((PI * raio ** 2 * altura) / 3, 8 * PI);
  });

  it("superfícies, coordenadas e caminhos", () => {
    const linhas = tabela(MAPA, "| Equação | Corte deitado | Corte em pé | É |");
    expect(linhas).toHaveLength(8);
    expect(linhas[0]!.slice(0, 1).concat(linhas[0]![3]!)).toEqual(["x² + y² + z² = 9", `esfera, de raio ${sqrt(9)}`]);
    /* Um ponto de cada superfície, achado pela figura, cai na equação. */
    const pontos: [number, number, number][] = [
      [1, 2, 2],
      [1, 2, 5],
      [3, 4, 5],
      [3, 2, 5],
      [0, 0, 2],
      [1, 7, 7],
      [2, 2, 3],
      [0.6, 0.8, 9],
    ];
    linhas.forEach(([equacao], i) => {
      const [a, b] = equacao!.split("=") as [string, string];
      igual(duas(a.trim(), "x, y, z")(...pontos[i]!), duas(b.trim(), "x, y, z")(...pontos[i]!));
    });
    resumo(MAPA, "Nos níveis 1, 4, 9 e 16, os raios são 1, 2, 3 e 4");
    const ponto = [1, 1, SQRT2] as const;
    resumo(
      MAPA,
      `r = ${br(hypot(1, 1), 2)} e θ = 45°. E ρ = ${br(hypot(...ponto), 6)}, com φ = ${br((Math.acos(SQRT2 / 2) * 180) / PI, 6)}°`,
    );

    const f: Duas = (x, y) => (5 * x * y) / (x * x + 4 * y * y);
    const g: Duas = (x, y) => (x ** 3 * y) / (x ** 6 + y * y);
    resumo(MAPA, "pelo eixo x: 0;", "pela diagonal y = x: **1**", "pela curva y = x³, dá **1/2**");
    for (const t of [0.1, 0.001]) {
      igual(f(t, 0), 0);
      igual(f(t, t), 1);
      igual(g(t, t ** 3), 1 / 2);
      igual(f(t, 2 * t), 10 / 17);
    }
    for (const m of [1, -2, 7]) expect(abs(g(1e-5, m * 1e-5))).toBeLessThan(1e-4);
    contem(resposta(MAPA, 4), "10x² ÷ 17x² = **10/17**");
  });

  it("o gradiente, as direções e a conta D", () => {
    const morro: Duas = (x, y) => 100 - x * x - 2 * y * y;
    const [a, b] = parciais(morro, 2, 1);
    resumo(
      SUBIR,
      "Altura = 100 − x² − 2y². Você está em (2, 1)",
      `−2x = **${br(a, 4)}**`,
      `−4y = **${br(b, 4)}**`,
      `de tamanho **${br(hypot(a, b), 2)}**`,
    );
    resumo(SUBIR, `**${br(a * 0.6 + b * 0.8, 4)}**`);
    const { altura } = programa(DISCIPLINA, SUBIR, ["altura"]) as { altura: number };
    resumo(SUBIR, `// ${altura.toFixed(4)}\n`);
    expect(altura).toBeGreaterThan(99.99);

    /* As quatro linhas da conta D, com uma função de exemplo para cada. */
    const linhas = tabela(SUBIR, "| D | Segunda derivada em x | É |").map((l) => l[2]);
    const exemplos: Duas[] = [(x, y) => x * x + y * y, (x, y) => -x * x - y * y, (x, y) => x * y, (x, y) => x ** 4 + y ** 4];
    expect(linhas).toEqual(exemplos.map((f) => tipo(f, 0, 0)));

    const parado = (conta: string, x: number, y: number) => {
      const f = duas(conta);
      parciais(f, x, y).forEach((p) => igual(p, 0));
      return { valor: br(f(x, y), 6), tipo: tipo(f, x, y), D: segundas(f, x, y).D };
    };
    const vale = parado(/\*\*Exemplo completo\.\*\* (x² \+ y² − .*?)\. Parciais/.exec(ler(SUBIR))![1]!, 2, 3);
    resumo(SUBIR, `D = 2 × 2 − 0 = ${br(vale.D, 3)}, com 2 positivo: **${vale.tipo}**, de valor **${vale.valor}**`);
    const dois = parado(/Em que ponto (.+) tem as duas/.exec(exercicio(DISCIPLINA, SUBIR, 2).enunciado)![1]!, 2, -1);
    contem(resposta(SUBIR, 2), "**(2, −1)**", `de valor ${dois.valor}`);
    contem(resposta(SUBIR, 3), `D = 2 × 2 − 1² = ${br(dois.D, 3)}`, `**${dois.tipo}**`);
    contem(resposta(SUBIR, 4), `−1: **${tipo((x, y) => x * y, 0, 0)}**`);
  });

  it("o suco, a reta e a estimativa", () => {
    const suco = duas(/foi (.+?), com x colheres/.exec(exercicio(DISCIPLINA, SUBIR, 5).enunciado)![1]!) as Duas;
    parciais(suco, 3, 2).forEach((p) => igual(p, 0));
    expect(tipo(suco, 3, 2)).toBe("topo");
    contem(resposta(SUBIR, 5), "x = 3 e y = 2", `D = ${br(segundas(suco, 3, 2).D, 3)}`, `Nota **${br(suco(3, 2))}**`);
    const pontos = [...exercicio(DISCIPLINA, SUBIR, 6).enunciado.matchAll(/\((\d), (\d)\)/g)].map(
      (m) => [Number(m[1]), Number(m[2])] as const,
    );
    const [mx, my] = [0, 1].map((i) => pontos.reduce((s, p) => s + p[i]!, 0) / pontos.length) as [number, number];
    const k = pontos.reduce((s, [x, y]) => s + (x - mx) * (y - my), 0) / pontos.reduce((s, [x]) => s + (x - mx) ** 2, 0);
    contem(resposta(SUBIR, 6), `inclinação **${br(k, 2)}** e altura **${br(my - k * mx, 2)}**`);
    const f: Duas = (x, y) => x * x * y;
    const [a, b] = parciais(f, 1, 3);
    contem(resposta(SUBIR, 1), `vale **${br(a, 4)}**`, `vale **${br(b, 4)}**`);
    contem(resposta(SUBIR, 7), `= **${br(3 + a * 0.1 - b * 0.1, 4)}**. O certo é ${br(f(1.1, 2.9), 3)}`);
  });

  it("o plano, a forma de bolo, a cadeia e a implícita", () => {
    const forma: Duas = (l, h) => l * l * h;
    const [l, h] = parciais(forma, 20, 5);
    resumo(
      PLANO,
      `2Lh × 0,5 + L² × 0,5 = ${br(l * 0.5, 3)} + ${br(h * 0.5, 3)} = ${br((l + h) * 0.5, 3)}`,
      `São **${br((l + h) * 0.5, 3)} cm³**. A conta exata dá ${br(forma(20.5, 5.5) - forma(20, 5), 1)}`,
    );
    igual(h / l, 2);
    const morro: Duas = (x, y) => 100 - x * x - 2 * y * y;
    for (const t of [0.3, 1, 4])
      igual(
        derivada((s) => morro(cos(s), sin(s)), t),
        -sin(2 * t),
      );
    resumo(PLANO, "**−sen(2t)**", "a primeira dá 2r, e a segunda, **0**", "em (1, 2, 2): −x/z = **−1/2**");
    igual(
      derivada((x) => sqrt(9 - x * x - 4), 1),
      -1 / 2,
    );
    const tigela: Duas = (x, y) => x * x + y * y;
    const [a, b] = parciais(tigela, 1, 2);
    contem(resposta(PLANO, 1), `**z = ${br(a, 4)}x + ${br(b, 4)}y − ${br(a + 2 * b - tigela(1, 2), 4)}**`);
    const s = segundas((x, y) => x ** 3 * y ** 2, 2, 3);
    contem(resposta(PLANO, 2), "xx: 6xy². yy: 2x³. As misturadas: **6x²y**");
    igual(s.xx, 6 * 2 * 9);
    igual(s.yy, 2 * 8);
    igual(s.xy, 6 * 4 * 3, 1e-5);
    for (let k = 0; k < 40; k++) {
      const [x, y] = [cos(k) / 1000, sin(k) / 1000];
      const [v, w] = [(5 * y ** 3) / (x * x + y * y), (x ** 4 + y ** 4) / (x * x + y * y)];
      expect(abs(v)).toBeLessThanOrEqual(5 / 1000);
      expect(w).toBeGreaterThanOrEqual(0);
      expect(w).toBeLessThanOrEqual(1.000001e-6);
    }
    contem(resposta(PLANO, 4), "vai a **0**");
    contem(resposta(PLANO, 5), "Num eixo, 1. No outro, 3. **Não existe**");
    const inclina = derivada((x) => Math.cbrt(9 - x ** 3), 1);
    contem(resposta(PLANO, 8), `**−1/${br(-1 / inclina, 3)}**`);
    igual(1 + 2 ** 3, 9);
    contem(exercicio(DISCIPLINA, PLANO, 8).enunciado, "x³ + y³ = 9 no ponto (1, 2)");
  });

  it("os melhores pontos, andando pela trilha", () => {
    const volta = (f: Duas, r: number) => {
      const v = Array.from({ length: 80_000 }, (_, i) => f(r * cos((i * PI) / 40_000), r * sin((i * PI) / 40_000)));
      return [v.reduce((a, b) => Math.min(a, b)), v.reduce((a, b) => Math.max(a, b))].map((x) => br(x, 3));
    };
    const conta = duas("x² + y² − 2x");
    const [menor, maior] = volta(conta, 2);
    resumo(
      TRILHA,
      `Vai de ${menor}, em (2, 0), a **${maior}**, em (−2, 0)`,
      `em (1, 0), com valor **${br(conta(1, 0))}**`,
      `Menor: ${br(conta(1, 0))}. Maior: ${maior}.`,
    );
    const raio = sqrt(Number(/= (\d+)\?/.exec(exercicio(DISCIPLINA, TRILHA, 1).enunciado)![1]));
    const [baixo, alto] = volta((x, y) => x + y, raio);
    contem(resposta(TRILHA, 1), `(2, 2), que vale **${alto}**, e (−2, −2), que vale ${baixo}`);
    const [min, max] = volta((x, y) => x * y, sqrt(Number(/= (\d+)\?/.exec(exercicio(DISCIPLINA, TRILHA, 5).enunciado)![1])));
    contem(resposta(TRILHA, 5), `**${max}**, em (2, 2) e (−2, −2)`, `**${min}**, em (2, −2) e (−2, 2)`);

    const melhor = (m: number) => {
      let [x, v] = [0, 0];
      for (let t = 0; t <= m / 2; t += 0.001) if ((t * (m - 2 * t)) / 3 > v) [x, v] = [t, (t * (m - 2 * t)) / 3];
      return [x, v] as const;
    };
    const [x, v] = melhor(60);
    resumo(TRILHA, `λ = ${br(x / 3, 2)}.`, `**x = ${br(x, 2)}, y = ${br((60 - 2 * x) / 3, 2)}**, com satisfação de ${br(v, 2)}`);
    resumo(TRILHA, `Com 61 reais, o melhor passa a ${br(melhor(61)[1], 2)}. Subiu perto de **5**`);
    contem(resposta(TRILHA, 7), `= **${v + 2 * 5 > 159.99 ? 160 : 0}**. A conta exata: ${br(melhor(62)[1], 2)}`);
    contem(exercicio(DISCIPLINA, TRILHA, 7).enunciado, "com 62");
  });

  /* Um número do enunciado que muda derruba a resposta. */
  const CASOS: Record<string, Caso[]> = {
    [FATIAS]: [
      [1, ([v, a, b]) => [`${b! - a!} por ${v}`, `**${v! * (b! - a!)}**`]],
      [2, ([, b]) => [`base ${b} e altura ${b}`, `é \`${b! ** 2 / 2}\``]],
      [
        3,
        () => [
          `(0,125 + 1 + 3,375 + 8) × 0,5 = **${br([0.5, 1, 1.5, 2].reduce((s, x) => s + x ** 3 * 0.5, 0))}**`,
          `O certo é ${2 ** 4 / 4}`,
        ],
      ],
      [4, ([m, v, n, u]) => [`${(m! * v!) / 60} km no primeiro`, `${(n! * u!) / 60} km no segundo`, `**${(m! * v! + n! * u!) / 60} km**`]],
      [7, (v) => [`é \`${v.at(-1)! ** 3 / 3}\``, `Dividida por ${v.at(-1)}: **${v.at(-1)! ** 2 / 3}**`]],
    ],
    [ATALHO]: [
      [2, () => [`Em 2, ela vale ${2 * 8} − ${2 * 4} + 2`, `é \`${br(integral(funcao("6x² − 4x + 1"), 0, 2))}\``]],
      [4, () => [`**${br(Math.E - 1, 3)}**`]],
      [6, (v) => [`**${(v[0]! * v.at(-1)! ** 2) / 2} metros**`]],
      [
        8,
        (v) => {
          const [a, b, fim] = [v[0]!, v[1]!, v.at(-1)!];
          const zero = a / b;
          const [ida, volta] = [(a * zero) / 2, ((fim - zero) * (b * fim - a)) / 2];
          return [
            `sinal em ${zero}`,
            `entraram ${ida} e saíram ${volta}`,
            `**${ida + volta} litros**`,
            `é \`${ida - volta}\``,
            `ganhou **${ida - volta} litros**`,
          ];
        },
      ],
    ],
    [REGRAS]: [[7, () => ["Ninguém", "por **ln(4)/4**"]]],
    [NADA]: [
      [6, () => [`Em −1: A = ${-1 + 3}. Em −2: B = ${br((-2 + 3) / (-2 + 1))}.`]],
      [7, () => ["**1/2**"]],
      [8, () => ["primeira, **por partes**", "segunda, **substituição**", "terceira, **nenhuma**"]],
    ],
    [INFINITO]: [
      [3, (_v, t) => [`(1 − exp(−${/−(\d)x/.exec(t)![1]}b)) ÷ 2`, `**1/${/−(\d)x/.exec(t)![1]}**`]],
      [8, ([a, k]) => [`${a} ÷ ${br(k!)}`, `**${br(a! / k!)} metros**`]],
    ],
    [MAPA]: [
      [1, () => ["x ≥ |y|", "**cunha** aberta para a direita, com o bico em (0, 0)"]],
      [3, ([n]) => [`x² + y² = ${n}`, `raio **${sqrt(n!)}**`]],
      [6, () => ["**duas retas**, y = x e y = −x"]],
    ],
    [PLANO]: [
      [3, ([p]) => [`**${2 * p!}%**`]],
      [6, () => [`= −${br(0.9 * 5, 2, 2)} + ${br(200 * 0.02, 2, 2)}: ela **cai R$ ${br(0.9 * 5 - 200 * 0.02, 2, 2)} por mês**`]],
    ],
    [TRILHA]: [
      [2, (v) => [`em (3, 4) e vale ${v.at(-1)! ** 2 / 25}`, `**${v.at(-1)! / hypot(3, 4)}**`]],
      [3, (v) => [`(${v.at(-1)! / 2}, ${v.at(-1)! / 2})`, `**${2 * (v.at(-1)! / 2) ** 2}**`]],
      [4, () => [`**${30 / 3} copos cada um**`, `${br(3 * sqrt(10), 2)} cm`, `daria ${br(sqrt(30), 2)}`]],
      [6, () => [`(1, 1): **${1 + 1}**`]],
    ],
  };
  it.each(Object.entries(CASOS))("os exercícios de %s", (capitulo, casos) => conferir(DISCIPLINA, capitulo, casos));

  it("a conta da resposta é a mesma do enunciado", () => {
    let pares = 0;
    for (const c of CAPITULOS)
      for (let n = 1; n <= 8; n++) {
        const { enunciado, resposta: r } = exercicio(DISCIPLINA, c, n);
        const pedida = /primitiva de `([^`]+)`/.exec(enunciado)?.[1];
        if (pedida) {
          pares++;
          /* No exercício 1 de O atalho, a mesma função volta no exercício 2. */
          contem(r, `\`${pedida}\` tem primitiva`);
        }
        const soma = /integral de `([^`]+)`, de (\S+) (?:a|até) (\S+?)[?,.]/.exec(enunciado);
        const escrita = /integral de `([^`]+)` de (\S+) a (\S+) é/.exec(r);
        if (soma && escrita) {
          pares++;
          expect(escrita.slice(1), `${c}, exercício ${n}`).toEqual(soma.slice(1));
        }
      }
    expect(pares).toBeGreaterThanOrEqual(15);
  });

  /* As contas acima partem destes dados. Se um deles mudar na página, a resposta tem de mudar junto. */
  const DADOS: Record<string, Record<number, string>> = {
    [FATIAS]: {
      2: "de `x`, de 0 a 4",
      3: "de `x³`, de 0 a 2, com 4 fatias",
      6: "de `1/(1 + x⁴)`, de 0 a 1",
      7: "de `x²` no trecho de 0 a 3",
    },
    [ATALHO]: {
      2: "do exercício 1 e calcule a integral de 0 a 2",
      5: "de `1/x`, de 1 até",
      7: "exp(−t²), de t = 0",
      8: "6 − 2x litros por minuto, de x = 0 a x = 5",
    },
    [REGRAS]: { 5: "produto por 1, e o v pode ser x + 4.", 8: "de 0 a 1, com a troca u = x²" },
    [NADA]: { 1: "cosseno do dobro", 7: "de `sen(x)²` numa volta inteira, de 0 a `2π`" },
    [INFINITO]: {
      1: "de 6/x⁴, de 1 ao",
      2: "de 1/raiz(2x + 7), de 1 ao",
      3: "de exp(−2x), de 0 ao",
      4: "de 1/x², de 0 a 1,",
      5: "de 1/(1 + 25x²), de 0 ao",
      6: "de x · exp(−x/3), de 0 ao",
      7: "por 5 segundos a 2 metros por segundo, desce por 5 segundos com a mesma rapidez",
    },
    [GIRAR]: {
      1: "de 0 a 1: a que fica entre x e x⁵, e a que fica entre x² e x⁵",
      2: "parábola x²/4, de x = 0 a x = 4",
      4: "raiz(3x), de 0 a 2",
      5: "sob x², de 0 a 1,",
      6: "raio 1 e altura 1,",
      7: "curva x² gira em volta do eixo y, até a altura 4",
      8: "entre a reta 1 + x/2 e a reta x, de 0 a 2,",
    },
    [MAPA]: {
      1: "raiz(x − |y|)",
      2: "z = x + 2y",
      4: "5xy ÷ (x² + 4y²), chegue a (0, 0) pelo caminho y = 2x",
      6: "z = x² − y², como é a curva do nível 0",
      8: "x² + y² + z² = 9",
    },
    [SUBIR]: {
      1: "x²y no ponto (1, 3)",
      3: "do exercício 2 é",
      4: "xy tem as duas parciais zero em (0, 0)",
      7: "x²y em (1,1; 2,9), a partir do valor e das parciais em (1, 3)",
    },
    [PLANO]: {
      1: "z = x² + y² no ponto (1, 2)",
      2: "x³y²",
      4: "(x⁴ + y⁴) ÷ (x² + y²) em (0, 0)",
      5: "(|x| + 3|y|) ÷ (|x| + |y|) em (0, 0)",
      6: "gasta 200 kWh por mês, e o gasto cai 5 kWh por mês. O kWh custa R$ 0,90, e sobe R$ 0,02 por mês",
      7: "gradiente (0, 0)",
    },
    [TRILHA]: {
      1: "círculo x² + y² = 8",
      2: "à reta 3x + 4y = 25",
      5: "círculo x² + y² = 8",
      6: "x² + y² no quadrado de 0 a 1",
      4: "raiz(x) centímetros. Há 30 copos para três vasos iguais",
      7: "dos 60 reais, estime o melhor valor com 62",
    },
  };
  it.each(Object.entries(DADOS))("os dados dos exercícios de %s", (capitulo, dados) => {
    for (const [n, dado] of Object.entries(dados)) contem(exercicio(DISCIPLINA, capitulo, Number(n)).enunciado, dado);
  });

  it("os passos escritos no meio das contas", () => {
    contem(resposta(INFINITO, 3), "De 0 até b, dá (1 − exp(−2b)) ÷ 2, que vai a **1/2**");
    contem(resposta(INFINITO, 2), "De 1 até b, dá raiz(2b + 7) − 3");
    contem(resposta(INFINITO, 4), "De b até 1, dá 1/b − 1. Com b indo a 0");
    contem(resposta(INFINITO, 6), "de 0 até b, dá");
    contem(resposta(GIRAR, 6), "raio x, inclinação 1.");
    contem(resposta(SUBIR, 2), "2x + y = 3 e x + 2y = 0");
    contem(resposta(SUBIR, 4), "D = 0 − 1 = −1");
    contem(resposta(SUBIR, 7), "3 + 6 × 0,1 + 1 × (−0,1)");
    contem(resposta(SUBIR, 1), "Em x: 2xy", "Em y: x²");
    contem(resposta(PLANO, 1), "5 + 2(x − 1) + 4(y − 2)");
    contem(resposta(PLANO, 8), "F_x é 3x² e F_y é 3y². A inclinação é −3x² ÷ 3y²");
    contem(resposta(TRILHA, 7), "150 + 2 × 5 =");
    resumo(
      INFINITO,
      "2π vezes a integral de (1/x)·raiz(1 + inclinação²), como no [capítulo 6](/disciplinas/calculo-2/girar-e-medir). A raiz é sempre pelo menos 1.",
      "integral de 1/x²: **π**",
      "maior que 2π vezes a integral de 1/x: **infinita**",
    );
    resumo(
      GIRAR,
      "a 4πr² da escola",
      "uma fita de comprimento 2π·raio. A área é 2π vezes",
      "Na esfera de raio 3, esse produto é sempre 3",
      "raiz(1 + inclinação²)",
    );
    resumo(
      NADA,
      "Meio círculo de raio 2:",
      "a metade de um círculo de raio 2",
      "a raiz vira 2·cos(t), e dx, 2·cos(t) dt. As pontas passam a −π/2 e π/2",
      "`raiz(4 − x²)`, de −2 a 2. Com x = 2·sen(t)",
      "Sobra 4·cos²",
    );
    resumo(
      MAPA,
      "Com x³y ÷ (x⁶ + y²), toda reta dá 0",
      "o cilindro é **r = 1**, a esfera é **ρ = 3**, a tigela é z = r², e o cone de cima é **φ = 45°**",
    );
    resumo(SUBIR, "Para (3/5, 4/5): −4 × 0,6 − 4 × 0,8 =");
    resumo(
      PLANO,
      "um limite em (0, 0), use",
      "Em 5y³ ÷ (x² + y²): y² não passa de r²",
      "entre −5r e 5r",
      "Vai a **0**, por qualquer caminho",
    );
    resumo(TRILHA, "se a trilha afrouxar 1.", "x² + y² = 4, e a função vira 4 − 2x", "parciais 2x − 2 e 2y");
  });

  it("as contas dos usos práticos", () => {
    uso(FATIAS, `Com as leituras 1, 2 e 3, devolve ${(1 + 2) / 2 + (2 + 3) / 2}`);
    uso(
      FATIAS,
      "separadas por **1**",
      "a cada 10 segundos",
      "sai dez vezes menor",
      "A base são 5 máquinas por 24 horas",
      "A torre são 40 por 2 horas",
      "economiza 24 por dia",
    );
    uso(FATIAS, "usa 5 máquinas o dia todo. Das 20h às 22h, liga mais 40", `24 horas: ${5 * 24} máquinas-hora`, `2 horas: ${40 * 2}.`);
    uso(
      FATIAS,
      "12 litros por minuto, ficou 20 minutos",
      "marcando 18",
      `dá ${12 * 20} litros`,
      `das duas, ${(12 + 18) / 2}, dá ${15 * 20}`,
    );
    uso(ATALHO, "de 980 a 1.000, reiniciou e chegou a 30", `dá ${br(30 - 980)}`, `são ${1000 - 980} antes e 30 depois: ${20 + 30}`);
    uso(ATALHO, "120, 200, 350, 410 e 560", `560 menos 200, ou seja, ${560 - 200}`);
    uso(ATALHO, "do dia 3 ao dia 5?", "subtrair o próprio dia 3", "fez 5 menos 4.812", "voltou ao zero");
    uso(ATALHO, "era 4.812", "em 4.820", "marcava 5", `${4820 - 4812} no aparelho antigo e 5 no novo. O consumo foi de ${8 + 5} `);
    uso(REGRAS, "forno de 2 quilowatts fica ligado por 1,5 hora", `Gasta ${2 * 1.5} quilowatts-hora`, `0 e ${1.5 * 60}`, `disse ${2 * 90}`);
    uso(
      REGRAS,
      "é 1/60 de hora. Dividindo por 60, volta o 3",
      "de média 5 minutos",
      "parou em 10 minutos",
      "até 10 é 5 menos 15 vezes exp(−2)",
      "mais de 10 minutos",
    );
    uso(REGRAS, `Deu ${br(5 - 15 * exp(-2), 2)}`, `são só ${br(100 * exp(-2), 1)}%`.replace("são", "São"));
    igual(
      integral((x) => (x / 5) * exp(-x / 5), 0, 10),
      5 - 15 * exp(-2),
    );
    uso(NADA, "até 150 volts, para uma tomada de 127", "perto de 180 volts");
    expect(Math.round((127 * SQRT2) / 10) * 10).toBe(180);
    uso(
      NADA,
      "O 127 é o valor eficaz",
      "é 127 vezes a raiz de 2",
      "via 180 muitas",
      "somava 1/(n² + n), com n de 1 a 1 milhão",
      "é 1/n menos 1/(n + 1)",
      "que é 1 menos `math.erf`",
      "tão perto de 1",
    );
    uso(NADA, "sobra 1 menos 1/1.000.001");
    for (const n of [1, 7]) igual(1 / (n * n + n), 1 / n - 1 / (n + 1));
    uso(
      INFINITO,
      `até 10, a média dá ${br(log(10) / (1 - 1 / 10), 1)}. Com arquivos de até 1.000, ${br(log(1000) / (1 - 1 / 1000), 1)}`,
      "mediana, que é 2",
    );
    igual(1 - 1 / 2, 1 / 2);
    const nota = (dias: number) => Array.from({ length: dias }, (_, i) => 1 / (i + 1)).reduce((a, b) => a + b, 0);
    expect(br(2 - 2 ** -9, 1)).toBe("2");
    uso(
      INFINITO,
      "parecia 1/x², de 1 em diante. A área total é 1",
      "x vezes 1/x², que é 1/x",
      "a cada dia: 1, 1/2, 1/4",
      "é 1 dividido pela idade: 1, 1/2, 1/3",
    );
    /* O exemplo do manual do SciPy. */
    uso(INFINITO, "um degrau de área 1. Entre −1 e 1, a função acerta. Entre −1 e 10.000, devolve 0, com erro estimado também 0");
    uso(
      INFINITO,
      "chega perto de 2 e para",
      `Com dez dias, a nota é ${br(nota(10), 1)}. Com mil, ${br(nota(1000), 1)}, e continua subindo`,
      "dez dias e mil dias dão quase o mesmo: 2.",
    );
    uso(GIRAR, "em 12 pedaços", '"25% cheio"');
    uso(GIRAR, `dá ${br((100 * (Math.acos(0.5) - 0.5 * sqrt(0.75))) / PI, 1)}% do volume`);
    const discos = Array.from({ length: 150 }, (_, i) => PI * (20 * (1 - i / 150)) ** 2 * 0.2).reduce((a, b) => a + b, 0) / 1000;
    const cone = (PI * 400 * 30) / 3 / 1000;
    uso(
      GIRAR,
      "20 milímetros de raio e 30 de altura, em 150 camadas de 0,2",
      `dá ${br(cone, 2)} centímetros cúbicos`,
      `discos, ${br(discos, 2)}: ${br(100 * (discos / cone - 1), 0)}% a mais`,
    );
    const vale = (passo: number) => [1, 2, 3].map((n) => br((1 - 2 * passo) ** n, 3));
    uso(SUBIR, "o fundo de x², a partir de 1, ande contra a inclinação, que é 2x. Com passo de 0,1", "Com passo de 1,1");
    uso(SUBIR, "tirou nota 6.", "a mesma água, 6.", "o mesmo pó, 6.", "nota 7");
    uso(SUBIR, "vai de 0 a 1 e outra, de 0 a 100.000");
    uso(MAPA, "em 200 milissegundos", "cache, 190.", "conexões, 185.", "foi a 420", "às 10h, com 48 pedidos");
    uso(
      SUBIR,
      `são ${vale(0.1)
        .join(", ")
        .replace(/, (?=[^ ]*$)/, " e ")}: vai ao fundo`,
      `são ${vale(1.1)
        .join(", ")
        .replace(/, (?=[^ ]*$)/, " e ")}.`,
    );
    uso(
      PLANO,
      "de 3 por 4 metros, com incerteza de 0,01",
      `são ${br(3 * 0.01)} e ${br(4 * 0.01)}. O resultado é ${br(hypot(0.03, 0.04), 4)}`,
      `as duas: ${br(0.03 + 0.04, 4)}`,
    );
    uso(
      PLANO,
      "3 centímetros de raio e 12 de altura",
      `em ${br(2 * PI * 3 * 12 * 0.1, 1)} mililitros`,
      `na altura, em ${br(PI * 9 * 0.1, 1)}`,
      "oito vezes mais",
    );
    uso(PLANO, "erra até 1 milímetro", "O preço sobe 0,50 por mês, e as vendas caem 6 peças", "traz 0,50 vezes 300", "leva 6 vezes 20");
    uso(
      PLANO,
      "300 peças por mês a 20 reais",
      `ou ${0.5 * 300} reais`,
      `ou ${6 * 20}.`,
      `sobe ${150 - 120} reais`,
      `mês dá ${br(20.5 * 294 - 6000)}`,
    );
    const visitas = (x: number) => 40 * sqrt(x) + 20 * sqrt(100 - x);
    igual(derivada(visitas, 80), 0);
    uso(
      TRILHA,
      "traz 40 vezes a raiz",
      "traz 20 vezes a raiz. Há 100 reais",
      "tem 64 GB de memória e usa 40",
      '"128 GB"',
      "sempre em 100%",
    );
    /* O exemplo do manual do SciPy: −22 mais −1 vezes 0,05. */
    uso(TRILHA, `marginal −1. Afrouxada em 0,05, o melhor valor passa de −22 para ${br(-22 - 0.05)}`);
    uso(
      TRILHA,
      `no melhor traz ${visitas(100)} visitas`,
      `Dá 80 reais no primeiro e ${100 - 80} no segundo, com ${br(visitas(80), 0)} visitas`,
    );
  });

  /* Frases em que cada argumento se apoia, na ordem da página. Quem mudar uma delas relê o argumento inteiro e acerta a lista. */
  const ARGUMENTOS: [capitulo: string, titulo: string, frases: string[]][] = [
    [
      INFINITO,
      "A ideia central: vá até b, e depois empurre b",
      [
        "quando o trecho é infinito, ou quando a função foge para o infinito dentro dele",
        "Calcula-se até um ponto b e se toma o limite",
        "Se o limite é um número, ela converge. Senão, diverge",
      ],
    ],
    [INFINITO, "Exemplo completo: duas curvas parecidas", ["Ir a zero não basta", "de 1 ao infinito", "converge se, e só se, p > 1."]],
    [
      INFINITO,
      "A fuga no meio",
      [
        "dá 2 − 2·raiz(b), e vai a 2",
        "Perto do zero, a fronteira se inverte",
        "converge se, e só se, p < 1.",
        "O 1/x não passa em nenhum dos dois testes",
        "Quebre em 0. Cada lado diverge",
        'A resposta é "diverge", e não −2',
      ],
    ],
    [
      INFINITO,
      "A corneta",
      [
        "volume: π vezes a integral de 1/x²: π",
        "superfície: 2π vezes a integral de (1/x)·raiz(1 + inclinação²)",
        "A raiz é sempre pelo menos 1",
        "a área é maior que 2π vezes a integral de 1/x: infinita",
      ],
    ],
    [
      INFINITO,
      "Comparar em vez de calcular",
      [
        "exp(−x²) não tem primitiva escrita com as funções comuns",
        "é positiva e, de 1 em diante, não passa de exp(−x), que converge",
        "Logo, ela também converge",
      ],
    ],
    [INFINITO, "Passo a passo: imprópria", ["para ter um em cada pedaço", "Um pedaço divergiu? Tudo diverge. Não cancele infinitos"]],
    [
      MAPA,
      "A ideia central: uma superfície, vista por cortes",
      ["cortes deitados, a uma altura fixa", "Linhas de nível juntas: subida forte. Afastadas: quase plano", "nunca se cruzam"],
    ],
    [MAPA, "Exemplo completo: reconhecer pelos cortes", ["fica mais íngreme para fora", "x² + y² = 1 não é um círculo", "É um tubo"]],
    [
      MAPA,
      "Limite: agora há infinitos caminhos",
      [
        "O limite só existe se todos concordam",
        "ache dois que discordam",
        "pelo eixo x: 0",
        "pela diagonal y = x: 1.",
        "Não há limite",
        "Todas as retas concordarem não basta",
        "toda reta dá 0. E pela curva y = x³, dá 1/2. Também não há limite",
        "Para mostrar que existe, é preciso prender a função: algo que valha para todos os caminhos de uma vez",
      ],
    ],
    [
      PLANO,
      "A ideia central: diferenciável é parecer plano de perto",
      [
        "o erro desse plano some mais depressa que a distância ao ponto",
        "Se as parciais existem em volta e são contínuas, está garantido",
        "Ter as duas parciais não basta",
        "Nos eixos, ela é sempre 0, e as duas parciais dão 0",
        "pela diagonal ela vale 1. Nem contínua é. As parciais só olham dois caminhos",
      ],
    ],
    [
      PLANO,
      "Continuidade e um truque para limites",
      [
        "o limite existe, por todos os caminhos, e é igual ao valor",
        "y² não passa de r², e |y| não passa de r. A função fica entre −5r e 5r. Vai a 0, por qualquer caminho",
      ],
    ],
    [PLANO, "A regra da cadeia, com caminhos", ["a função é diferenciável ali", "Some-os", "(parcial em x)·x' + (parcial em y)·y'"]],
    [PLANO, "Implícita, com duas e com três letras", ["y' = −F_x ÷ F_y, onde F_y não é zero", "é −F_x ÷ F_z, onde F_z não é zero"]],
    [PLANO, "Derivar de novo", ["são iguais sempre que são contínuas", "Schwarz"]],
    [
      TRILHA,
      "Existe um melhor?",
      [
        "uma função contínua, numa região fechada (com a borda) e limitada",
        "tem um maior e um menor valor",
        "sem a borda, a função x não tem maior valor: chega perto de 1, e nunca é",
        "pontos críticos de dentro, e a borda",
      ],
    ],
    [
      TRILHA,
      "A ideia central: na borda, as setas se alinham",
      [
        "a trilha encosta na curva de nível de f",
        "As duas têm a mesma tangente, e os gradientes, perpendiculares a ela, ficam alinhados",
        "gradiente de f = λ × gradiente de g",
        "Vale onde o gradiente de g não é zero",
      ],
    ],
    [
      TRILHA,
      "Exemplo completo: 60 reais",
      ["Nas pontas da trilha, sem um dos dois produtos, ela vale 0. Então 150 é mesmo o maior", "se a trilha afrouxar 1"],
    ],
    [TRILHA, "Passo a passo: com restrição", ["A região é fechada e limitada? Então há resposta", "São candidatos também"]],
  ];

  it.each(ARGUMENTOS)("%s, %s: o argumento mantém as frases em que se apoia", (capitulo, titulo, frases) => {
    const partes = ler(capitulo).split(`\n## ${titulo}\n`);
    expect(partes).toHaveLength(2);
    expect(falta(semMarcas(partes[1]!.split("\n## ")[0]!), frases)).toBeUndefined();
  });

  it("a abertura de Preso na trilha e as respostas que argumentam", () => {
    const abertura = semMarcas(ler(TRILHA).split("\n## ")[0]!);
    expect(
      falta(abertura, ["encosta numa curva de nível sem cruzá-la", "Se cruzasse, bastava andar mais um pouco para subir"]),
    ).toBeUndefined();
    const respostas: [string, number, string[]][] = [
      [INFINITO, 2, ["cresce sem parar: diverge"]],
      [INFINITO, 4, ["Com b indo a 0, isso cresce sem parar: diverge"]],
      [INFINITO, 7, ["Diverge: a altura fica entre 0 e 10 metros, e nunca assenta", "Divergir não é só ir ao infinito"]],
      [MAPA, 4, ["O valor depende da reta: não há limite"]],
      [MAPA, 8, ["Não: cada ponto do chão, dentro do círculo de raio 3, tem duas alturas"]],
      [PLANO, 4, ["O de cima não passa de (x² + y²)². A função fica entre 0 e r²", "vai a 0"]],
      [PLANO, 5, ["Num eixo, 1. No outro, 3. Não existe"]],
      [PLANO, 7, ["Implica, e o contrário não vale. O plano fica deitado"]],
      [TRILHA, 6, ["Lagrange em cada lado não a acharia"]],
      [TRILHA, 8, ["A trilha não atrapalha", "O gradiente de f já era zero ali"]],
    ];
    for (const [capitulo, n, frases] of respostas)
      expect(falta(semMarcas(resposta(capitulo, n)), frases), `${capitulo}, exercício ${n}`).toBeUndefined();
  });

  it("na forma de bolo, quantas vezes a altura pesa mais que o lado", () => {
    const texto = semMarcas(ler(PLANO));
    const [, l, h] = /lado L = (\d+) cm e altura h = (\d+) cm: cabe L²h\. As duas medidas aumentam 0,5/.exec(texto)!.map(Number);
    const vezes = derivada((x) => l! * l! * x, h!) / derivada((x) => x * x * h!, l!);
    igual(vezes, Math.round(vezes));
    const extenso = ["zero", "o mesmo", "o dobro", "o triplo"][Math.round(vezes)];
    expect(texto).toContain(`cada centímetro de altura pesa ${extenso} de cada centímetro de lado`);
  });
});
