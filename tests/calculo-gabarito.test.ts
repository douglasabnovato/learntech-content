/* calculo-gabarito.test.ts — as contas de Cálculo I refeitas por número: derivadas, limites, inversas, desigualdades e tabelas. */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { condicao, derivada, type Funcao, funcao, mesmaDerivada, numero, PONTOS, tabelaDe } from "./calculo";
import { type Caso, br, conferir, exercicio, programa } from "./gabaritos";

const DISCIPLINA = "calculo-1";
const PASTA = path.resolve(__dirname, `../content/learn-tech/disciplinas-paginas/${DISCIPLINA}`);
const CAPITULOS = [
  "distancia-nao-tem-sinal",
  "perto-nao-e-igual",
  "sem-tirar-o-lapis",
  "a-velocidade-de-agora",
  "as-regras-do-jogo",
  "uma-coisa-puxa-a-outra",
  "o-melhor-ponto",
  "a-reta-que-faz-conta-de-cabeca",
  "toda-funcao-tem-volta",
  "espremer-entre-dois",
  "por-que-vale",
  "a-curva-que-imita-a-outra",
] as const;
const [DISTANCIA, PERTO, LAPIS, VELOCIDADE, REGRAS, PUXA, MELHOR, RETA, VOLTA, ESPREMER, PROVAS, IMITA] = CAPITULOS;
const ler = (capitulo: string, arquivo: string) =>
  fs.readFileSync(path.join(PASTA, capitulo, `${arquivo}.md`), "utf8").replaceAll("\r", "");
const tudo = CAPITULOS.flatMap((c) => ["resumo", "exercicios", "usos-praticos"].map((a) => ler(c, a))).join("\n");
const resposta = (capitulo: string, n: number) => exercicio(DISCIPLINA, capitulo, n).resposta;

const tabela = (capitulo: string, cabecalho: string) => tabelaDe(ler(capitulo, "resumo"), cabecalho);

describe("Gabarito de Cálculo I", () => {
  it("o leitor de contas entende a escrita da página", () => {
    expect(funcao("−2x · exp(−x²)")(1)).toBeCloseTo(-2 / Math.E, 12);
    expect(funcao("5cos(5x)")(0)).toBe(5);
    expect(funcao("24x · (3x² + 1)³")(1)).toBe(1536);
    expect(funcao("1/(2raiz(x))")(4)).toBe(0.25);
    expect(funcao("3ˣ · ln(3)")(2)).toBeCloseTo(9 * Math.log(3), 12);
    expect([0, 1, 2].map(condicao("x < 1 ou x > 1,5"))).toEqual([true, false, true]);
  });

  it("cada derivada escrita bate com a medida por número", () => {
    const frases = [...tudo.matchAll(/`([^`]+)` tem derivada `([^`]+)`/g)];
    expect(frases).toHaveLength(15);
    for (const [, conta, dita] of frases) mesmaDerivada(conta!, dita!);
    const linhas = [REGRAS, ESPREMER].flatMap((c) => tabela(c, "| Função | Derivada |"));
    expect(linhas).toHaveLength(19);
    for (const [conta, dita] of linhas) mesmaDerivada(conta!, dita!);
    mesmaDerivada("0,02 · v + 128/v", "0,02 − 128/v²", "v");
    mesmaDerivada("x³ − 6x²", "3x² − 12x");
    mesmaDerivada("3x² − 12x", "6x − 12");
    for (const conta of ["`0,02 · v + 128/v`", "`0,02 − 128/v²`", "`x³ − 6x²`", "`3x² − 12x`", "`6x − 12`"])
      expect(ler(MELHOR, "resumo")).toContain(conta);
  });

  it("cada limite escrito bate com a vizinhança, dos dois lados", () => {
    const frases = [...tudo.matchAll(/limite de `([^`]+)` em (\d+) é `([^`]+)`/g)];
    expect(frases).toHaveLength(11);
    for (const [, conta, ponto, dito] of frases)
      for (const lado of [-1e-4, 1e-4])
        expect(Math.abs(funcao(conta!)(Number(ponto) + lado) - funcao(dito!)(0)), `limite de ${conta}`).toBeLessThan(1e-3);
    expect(ler(PERTO, "resumo")).toContain("`((5 + x²)² − 25)/x²`, cujo limite em 0 é 10");
    expect(funcao("((5 + x²)² − 25)/x²")(0.001)).toBeCloseTo(10, 4);
  });

  it("cada desigualdade e a sua resposta aceitam os mesmos números", () => {
    const frases = [...tudo.matchAll(/`([^`]+)`(?: é|,) o mesmo que `([^`]+)`/g)];
    expect(frases).toHaveLength(10);
    for (const [, antes, depois] of frases) {
      const [a, b] = [condicao(antes!), condicao(depois!)];
      /* As pontas entram no teste, e os vizinhos delas também. Perto de um decimal, o computador erra na 15ª casa. */
      const pontas = [...depois!.matchAll(/−?\d+(?:,\d+)?/g)].map((m) => numero(m[0]));
      const inteiras = pontas.filter(Number.isInteger);
      const xs = [...pontas.flatMap((p) => [p - 0.01, p + 0.01]), ...inteiras, ...Array.from({ length: 121 }, (_, i) => i - 60 + 0.3)];
      expect(
        xs.filter((x) => a(x) !== b(x)),
        antes,
      ).toEqual([]);
      expect(new Set(xs.map(b)).size, depois).toBe(2);
    }
    expect([0, 49.7, 50, 50.3].some(condicao("50,2 < x < 49,8"))).toBe(false);
  });

  it("cada inversa desfaz a ida", () => {
    const frases = [...tudo.matchAll(/inversa de `([^`]+)` é `([^`]+)`/g)];
    expect(frases).toHaveLength(9);
    for (const [, ida, volta] of frases)
      for (const x of [0.3, 0.9, 1.7]) expect(funcao(volta!)(funcao(ida!)(x)), `${ida} em ${x}`).toBeCloseTo(x, 9);
  });

  it("as tabelas dos resumos", () => {
    const f = (x: number) => (x * x - 4) / (x - 2);
    const [buraco] = tabela(PERTO, "| x | 1,9 | 1,99 | 2 | 2,01 | 2,1 |");
    expect(buraco!.slice(1)).toEqual([1.9, 1.99, 2, 2.01, 2.1].map((x) => (x === 2 ? "não existe" : br(f(x), 2))));

    const mentira = (x: number) => ((5 + x * x) ** 2 - 25) / (x * x);
    for (const [x, dito] of tabela(PERTO, "| x | o computador diz |")) expect(mentira(numero(x!)), x).toBeCloseTo(numero(dito!), 4);
    expect(mentira(1e-8)).toBe(0);

    let [a, b] = [1, 2];
    const g = (x: number) => x ** 3 + x - 5;
    for (const [passo, de, ate] of tabela(LAPIS, "| Passo | De | Até |")) {
      const meio = (a + b) / 2;
      if (g(meio) > 0) b = meio;
      else a = meio;
      expect([de, ate], `passo ${passo}`).toEqual([br(a), br(b)]);
    }

    for (const [h, media] of tabela(VELOCIDADE, "| Intervalo depois do 4 | Velocidade média |"))
      expect(media).toBe(`${br((3 * (4 + numero(h!)) ** 2 - 48) / numero(h!), 2)} MB/s`);

    for (const [y, d, v] of tabela(PUXA, "| Altura (px) | Diagonal (px) | Cresce a (px/s) |")) {
      const reta = Math.hypot(40, numero(y!));
      expect([d, v], y).toEqual([br(reta), br((numero(y!) * 3) / reta, 2, 2)]);
    }

    for (const [x, reta, certo, erro] of tabela(RETA, "| x | Pela reta | De verdade | Erro |")) {
      const [r, c] = [4 + 0.125 * (numero(x!) - 16), Math.sqrt(numero(x!))];
      expect([reta, certo, erro], x).toEqual([br(r, 4, 4), br(c, 4, 4), br(r - c, 4, 4)]);
    }

    const corrida = tabela(RETA, "| x | ln(x) | x | x² | exp(x) |");
    expect(corrida.map((l) => l.slice(1, 4))).toEqual([10, 100].map((x) => [br(Math.log(x), 1), br(x), br(x * x)]));
    expect(corrida.map((l) => l[4])).toEqual([br(Math.exp(10), 0), `${br(Math.exp(100) / 1e43, 1)} × 10⁴³`]);

    for (const [vezes, vira] of tabela(ESPREMER, "| Vezes no ano | Vira |")) {
      const n = Number(vezes!.replaceAll(".", ""));
      expect(vira, vezes).toBe(br((1 + 1 / n) ** n, 5, 5));
    }
  });

  it("a van, a imitação e os programas das páginas", () => {
    const custo = (v: number) => 0.02 * v + 128 / v;
    const linha = (v: number) => [`${br(v)} km/h`, `${br(3600 / v, 1, 1)} s`, `${br(custo(v), 2, 2)} reais`];
    const melhor = Math.sqrt(128 / 0.02);
    expect(tabela(MELHOR, "| \\ | Velocidade | Tempo de 1 km | Custo de 1 km |").map((l) => l.slice(1))).toEqual([
      linha(melhor),
      linha(100),
    ]);
    for (let v = 20; v <= 200; v++) expect(custo(v), `${v} km/h`).toBeGreaterThanOrEqual(custo(80));
    expect(ler(MELHOR, "resumo")).toContain(`${br(0.02 * 80, 2, 2)} de combustível e ${br(128 / 80, 2, 2)} de tempo`);
    expect(ler(MELHOR, "resumo")).toContain(`custa só ${br(100 * (custo(100) / custo(melhor) - 1), 1)}% a mais`);
    expect(ler(MELHOR, "resumo")).toContain(`60 km/h, a ${br(custo(60), 2)} reais`);
    expect(ler(MELHOR, "resumo")).toContain(`em 4, um fundo, de valor **${br(funcao("x³ − 6x²")(4))}**`);
    expect(ler(MELHOR, "resumo")).toContain(`Em 7, ela vale **${funcao("x³ − 6x²")(7)}**`);
    /* A elipse x² + 4y² = 100: a inclinação do texto contra a do ramo, por número. */
    const ramo = (x: number) => Math.sqrt((100 - x * x) / 4);
    expect([ramo(6), ramo(8)]).toEqual([4, 3]);
    expect(derivada(ramo, 6)).toBeCloseTo(-3 / 8, 6);
    expect(-derivada(ramo, 8)).toBeCloseTo(2 / 3, 6);
    expect(ler(PUXA, "resumo")).toContain("Em (6, 4): **−3/8**. Em (8, −3): 2/3.");

    let [soma, termo] = [1, 1];
    for (const [grau, valor, falta] of tabela(IMITA, "| Até o grau | Valor | Falta |")) {
      termo /= Number(grau);
      soma += termo;
      expect([valor, falta], grau).toEqual([br(soma, 4, 4), br(Math.E - soma, 4, 4)]);
    }
    const [piora] = tabela(IMITA, "| Até o grau | 1 | 2 | 3 | 4 |");
    let s = 0;
    expect(piora!.slice(1)).toEqual([1, 2, 3, 4].map((n) => br((s += ((-1) ** (n + 1) * 2 ** n) / n), 3, 3)));

    /* Perto de 0, o que falta na imitação é menor que o termo seguinte. */
    const imitacoes = tabela(IMITA, "| Função | Imitação perto de 0 |");
    expect(imitacoes).toHaveLength(3);
    for (const [conta, dita] of imitacoes) {
      const imitacao = dita!.replace(/ [+−] …$/, "");
      expect(Math.abs(funcao(conta!)(0.1) - funcao(imitacao)(0.1)), conta).toBeLessThan(conta === "ln(1 + x)" ? 0.1 ** 4 / 4 : 1e-8);
      expect(Math.sign(funcao(conta!)(0.1) - funcao(imitacao)(0.1)), conta).toBe(/− …$/.test(dita!) ? -1 : 1);
    }

    const { seno } = programa(DISCIPLINA, IMITA, ["seno"]) as { seno: (x: number, termos: number) => number };
    expect([seno(0.5, 2).toFixed(5), seno(0.5, 4).toFixed(5)]).toEqual(["0.47917", "0.47943"]);
    expect(ler(IMITA, "resumo")).toContain("0.47917\nconsole.log(seno(0.5, 4).toFixed(5)); // 0.47943");
    const { a } = programa(DISCIPLINA, LAPIS, ["a"]) as { a: number };
    expect(ler(LAPIS, "resumo")).toContain(`// ${a.toFixed(5)}\n`);
    expect(Math.abs(a ** 3 + a - 5)).toBeLessThan(1e-4);
    const { dentro, quarta } = programa(DISCIPLINA, REGRAS, ["dentro", "quarta"]) as {
      dentro: number[];
      quarta: (par: number[]) => number[];
    };
    expect(ler(REGRAS, "resumo")).toContain(`// [ ${[...dentro].join(", ")} ]`);
    expect(ler(REGRAS, "resumo")).toContain(`// [ ${[...quarta(dentro)].join(", ")} ]`);
    expect([...quarta(dentro)]).toEqual([funcao("(3x² + 1)⁴")(1), funcao("24x · (3x² + 1)³")(1)]);
  });

  /* Um número do enunciado que muda derruba a resposta. */
  const CASOS: Record<string, Caso[]> = {
    [DISTANCIA]: [
      [1, ([a]) => [`**${a} e −${a}**`]],
      [7, (_v, t) => [`**${Math.sqrt(Number(/x² − (\d+)/.exec(t)![1]))} e −2**`]],
      [8, ([a, b]) => [`O meio é ${(a! + b!) / 2}, e a distância, ${(b! - a!) / 2}`]],
    ],
    [PERTO]: [
      [5, (_v, t) => [`**${/\((\d)x²/.exec(t)![1]}**`]],
      [6, () => [`**${br(funcao("x/(x² + 1)")(1e9), 3)}**`]],
      [7, () => [`Pela direita, 4x/x = ${3 + 1}. Pela esquerda, 2x/x = ${3 - 1}. **Não existe**`]],
    ],
    [LAPIS]: [
      [1, () => [`Pela esquerda, ${2 + 1}. Pela direita, ${5 - 2}.`, "**Sim**"]],
      [2, () => [`3a = ${3 + 6}`, `**a = ${(3 + 6) / 3}**`]],
      [5, () => [`**${Math.ceil(Math.log2(1000))}** cortes`, `2¹⁰ = ${br(2 ** 10)}`]],
      [6, () => [`**${br(1000 * 0.1 + 1 * 0.2, 2, 2)}**`]],
      [7, () => [br(1001 * 0.2, 2, 2)]],
    ],
    [VELOCIDADE]: [
      [
        1,
        () => [
          `**${br(
            derivada((x) => x * x, 3),
            6,
          )}**`,
        ],
      ],
      [
        2,
        () => [
          `y = 9 + ${br(
            derivada((x) => x * x, 3),
            6,
          )}(x − 3)`,
          "**6x − 9**",
        ],
      ],
      [
        3,
        () => [
          `**${br(
            derivada((x) => (x * (x - 1)) / 2, 50),
            6,
          )} duplas por pessoa**`,
        ],
      ],
      [4, () => [`Com 51 são ${br((51 * 50) / 2)} duplas, e com 50, ${br((50 * 49) / 2)}: **${(51 * 50) / 2 - (50 * 49) / 2}**`]],
    ],
    [PUXA]: [
      [
        1,
        () => [
          `**${br(
            derivada((t) => 5 * (3 + 0.2 * t) ** 2, 0),
            6,
          )} watts por segundo**`,
        ],
      ],
      [
        2,
        () => [
          `**${br(
            derivada((t) => (80 + 5 * t) ** 2 / 200, 0),
            6,
          )} metros por segundo**`,
        ],
      ],
      [3, ([a, v]) => [`**${br(3 * a! ** 2 * v!)} por segundo**`]],
      [4, () => [`**cai ${br(-derivada((t) => 600 / (200 + 4 * t), 0), 6)} g/cm³ por minuto**`]],
      [5, () => [`**−${br(-derivada((t) => (600 + 30 * t) / (20 + 2 * t), 0), 6)}**`]],
      [6, (_v, t) => [`**−${/\((\d), (\d)\)/.exec(t)![2]}/3**`]],
    ],
    [MELHOR]: [
      [1, () => [`x = 3. Ali o valor é **${br(funcao("x² − 6x + 5")(3))}**`]],
      [2, () => [`x = ${Math.sqrt(400)}`, `**20**, a ${20 + 400 / 20} milissegundos`]],
      [3, () => [`x = ${Math.sqrt(48 / 3)}`, `**${3 * 4 + 48 / 4}**`]],
      [4, () => [`**${100 / 4} reais**`, `a receita é ${br(25 * (100 - 50))}`]],
      [5, () => [`**${(100 / 2 + 10) / 2} reais**`, `lucro de ${(30 - 10) * (100 - 60)}`]],
      [
        8,
        () => [
          `Valores: ${[0, 4, 6]
            .map((x) => br(funcao("x³ − 6x²")(x)))
            .join(", ")
            .replace(/, (?=[^,]*$)/, " e ")}`,
          "**0**",
        ],
      ],
    ],
    [RETA]: [
      [1, ([x]) => [`**${br(3 + (x! - 9) / 6, 4)}**`, br(Math.sqrt(x!), 4)]],
      [2, ([x, n]) => [`**${br(1 + n! * (x! - 1), 2, 2)}**`, br(x! ** n!, 3)]],
      [3, ([x]) => [`**${br(x!)}**`, br(Math.sin(x!), 4)]],
      [6, ([p]) => [`**${3 * p!}%**`]],
      [7, ([p]) => [`**${br(70 / p!)} meses**`, br(Math.LN2 / Math.log(1 + p! / 100), 1)]],
      [8, ([p]) => [`cerca de **${2 ** 2}**`, `exata: ${br((1 + p! / 100) ** 36, 1)}`]],
    ],
    [ESPREMER]: [
      [4, (_v, t) => [`**${br(Math.exp(Number(/\(1 \+ (\d)\/n\)/.exec(t)![1])), 2)}**`]],
      [5, (_v, t) => [`**x = ${/x − (\d)/.exec(t)![1]}**`, `**y = ${/curva (\d)/.exec(t)![1]}**`]],
    ],
    [PROVAS]: [
      [1, () => [`vale ${br(2 ** 2 - 10 * 2)} nas duas pontas`, `x = **${(2 + 8) / 2}**`]],
      [2, () => [`**${br(Math.sqrt(27 / 3 / 3), 2)}**`]],
      [3, () => [`em 2 vale ${br(Math.log(2) + 2 - 3, 2)}, em 3 vale ${br(Math.log(3), 2, 2)}`]],
    ],
    [IMITA]: [
      [1, ([x]) => [`**${br(1 + x! + x! ** 2 / 2, 5)}**`, br(Math.exp(x!), 5)]],
      [2, (v) => [`**${br(1 - Math.min(...v) ** 2 / 2, 5)}**`, br(Math.cos(0.2), 5)]],
      [3, () => [`Em 0,1: ${br(1 + 0.1 / 2 - 0.01 / 8, 5)}`, br(Math.sqrt(1.1), 5)]],
      [4, () => [`Com 5, ${br(3 / 720, 4)}. Com **6**, ${br(3 / 5040, 4)}`]],
      [8, () => [`**${br(100 - 30 * Math.PI, 3)}**`, br(100 - 32 * Math.PI, 3)]],
    ],
  };
  it.each(Object.entries(CASOS))("os exercícios de %s", (capitulo, casos) => conferir(DISCIPLINA, capitulo, casos));

  it("as respostas que pedem mais que uma conta", () => {
    const par = (f: Funcao, s: number) => PONTOS.every((x) => Math.abs(f(-x) - s * f(x)) < 1e-9);
    const tipo = (f: Funcao) => (par(f, 1) ? "**par**" : par(f, -1) ? "**ímpar**" : "**nenhuma das duas**");
    const [p, i, n] = /duas: (.+), (.+) e (.+)\.$/m
      .exec(exercicio(DISCIPLINA, VOLTA, 1).enunciado)!
      .slice(1)
      .map((conta) => tipo(funcao(conta)));
    expect(resposta(VOLTA, 1)).toBe(`A primeira é ${p}, a segunda é ${i}, e a terceira, ${n}.`);
    expect(resposta(VOLTA, 2)).toContain("A cada **π**");
    for (const x of PONTOS) {
      expect(Math.sin(2 * (x + Math.PI))).toBeCloseTo(Math.sin(2 * x), 9);
      expect(Math.cosh(x) ** 2 - Math.sinh(x) ** 2).toBeCloseTo(1, 9);
      if (x > 0) expect(Math.atan(x) + Math.atan(1 / x)).toBeCloseTo(Math.PI / 2, 12);
    }
    expect(resposta(VOLTA, 7)).toContain("= **1**");
    expect(resposta(PROVAS, 4)).toContain("Sempre **π/2**");
    expect(ler(VOLTA, "resumo")).toContain(`**${br(Math.asin(Math.sin(3)), 4)}**`);
    expect(resposta(REGRAS, 8)).toContain("**−sen(x)**");
    mesmaDerivada("cos(x)", "−sen(x)");
    /* (x − sen(x)) ÷ x³ vai a 1/6. */
    expect((0.01 - Math.sin(0.01)) / 0.01 ** 3).toBeCloseTo(1 / 6, 5);
    expect(resposta(IMITA, 6)).toContain("**1/6**");
  });

  it("as contas dos usos práticos", () => {
    const uso = (capitulo: string, ...trechos: string[]) => {
      for (const t of trechos) expect(ler(capitulo, "usos-praticos"), capitulo).toContain(t);
    };
    const lote = (q: number) => (10_000 / q) * 40 + (5 * q) / 2;
    uso(MELHOR, `custam ${br(lote(400))} por ano`, `custam ${br(lote(500))}`, `custa ${br(100 * (lote(500) / lote(400) - 1))}% a mais`);
    uso(MELHOR, `topo em ${180 / 4} reais, com ${180 - 90} pessoas e ${br(45 * 90)} reais`, `60 × ${180 - 120} = ${br(60 * 60)}`);
    const dobra = (i: number) => br(Math.LN2 / Math.log(1 + i), 2, 2);
    uso(RETA, `72 ÷ 8 = ${72 / 8} anos, e a conta exata dá ${dobra(0.08)}`, `70 ÷ 2 = ${70 / 2} anos, e a conta exata dá ${dobra(0.02)}`);
    uso(
      RETA,
      `1,03⁴, que dá ${br(1.03 ** 4, 3)}: ${br(100 * (1.03 ** 4 - 1), 1)}% a mais`,
      `1,03⁸ dá ${br(1.03 ** 8, 3)}: ${br(100 * (1.03 ** 8 - 1), 1)}% a mais`,
    );
    uso(
      ESPREMER,
      `${br(100 * 0.999 ** 1000, 1)}%`,
      `1,01¹² dá ${br(1.01 ** 12, 4)}: ${br(100 * (1.01 ** 12 - 1), 2)}% a mais`,
      `${br(100 * (Math.exp(0.12) - 1), 2)}%`,
    );
    uso(IMITA, `o erro é de ${br(100 * (0.1 / Math.sin(0.1) - 1), 1)}%`, `passa a ${br(100 * (0.5 / Math.sin(0.5) - 1), 1)}%`);
    uso(IMITA, `que dá ${br(100 / 1.05, 2)}`, `o certo é ${br(100 / 1.3, 2)}`, `dá ${br(100 * (1 - 0.3 + 0.09))}.`);
    uso(REGRAS, `1,10 × 0,95 = ${br(1.1 * 0.95)}`, `4 × 4 × 3 = ${4 * 4 * 3}`);
    uso(PUXA, `a diferença é de ${br(100 * (1 - Math.cos(Math.PI / 18)), 1)}%`, `1,10² = ${br(1.1 ** 2)}`);
    uso(VELOCIDADE, `duram ${(500 * 0.2) / 2} dias`, `duram ${(500 * 0.4) / 20}.`);
  });

  /* O teste não sabe ler uma prova. Ele guarda as frases em que o argumento se apoia, na ordem em que aparecem:
     quem mudar uma delas tem de reler a prova inteira e acertar a lista aqui. */
  const DEGRAUS: [titulo: string, frases: string[]][] = [
    [
      "1. O limite é um só",
      [
        "Suponha dois limites, L e M, diferentes",
        "uma folga menor que a metade da distância entre eles",
        "a menos dessa folga de L e de M",
        "a menos de duas folgas um do outro, menos que a própria distância",
        "Impossível. Logo, L = M",
      ],
    ],
    [
      "2. Quem tem derivada é contínua",
      [
        "Para h diferente de zero",
        "f(a + h) − f(a) = [(f(a + h) − f(a)) ÷ h] × h",
        "O colchete vai à derivada, um número. O h vai a 0. O produto vai a 0",
        "f(a + h) vai a f(a), e isso é ser contínua",
      ],
    ],
    [
      "3. A regra do produto",
      [
        "Some e tire o mesmo termo, u(a)·v(a + h)",
        "u(a+h)v(a+h) − u(a)v(a) = [u(a+h) − u(a)]·v(a+h) + u(a)·[v(a+h) − v(a)]",
        "Divida por h",
        "O primeiro pedaço vai a u'v, e aqui se usa que v é contínua, pelo degrau 2",
        "O segundo vai a uv'",
      ],
    ],
    [
      "4. No topo, a derivada é zero",
      [
        "um topo, dentro do trecho, com derivada",
        "À direita, a função não sobe: as inclinações são ≤ 0",
        "À esquerda, são ≥ 0",
        "A derivada é o limite dos dois lados. Só pode ser 0",
      ],
    ],
    [
      "5. Rolle: saiu e voltou à mesma altura",
      [
        "f é contínua em [a, b], tem derivada dentro, e f(a) = f(b)",
        "há um ponto, dentro, com derivada zero",
        "contínua num trecho fechado tem um maior e um menor valor",
        "um teorema que não provamos, o de Weierstrass",
        "Se um deles está dentro, é o degrau 4",
        "Se os dois estão nas pontas, que são iguais, a função é constante",
      ],
    ],
    [
      "6. O valor médio",
      [
        "f é contínua em [a, b] e tem derivada dentro",
        "a derivada é igual à inclinação média",
        "Tire de f a reta que liga as pontas. O que sobra vale 0 nas duas",
        "Continua contínua e com derivada dentro",
        "Use Rolle",
        "a derivada do que sobra é zero, e a de f é a da reta",
      ],
    ],
    [
      "7. O que se queria",
      [
        "Derivada zero num intervalo inteiro, função constante nele",
        "Pegue dois pontos quaisquer do intervalo",
        "Pelo degrau 6, a inclinação média entre eles é a derivada em algum lugar do meio: 0",
        "os dois valores são iguais",
        "Derivada positiva num intervalo, função crescente nele",
        "vale 0 para x negativo e 1 para x positivo tem derivada zero em todo o domínio, e não é constante",
        "Há um buraco em 0, e o valor médio não o atravessa",
      ],
    ],
  ];
  const semMarcas = (t: string) => t.replaceAll("**", "").replace(/\s+/g, " ");
  /* A primeira frase que falta, ou que está fora da ordem. */
  const falta = (texto: string, frases: string[]) => {
    let de = 0;
    return frases.find((frase) => {
      const onde = texto.indexOf(frase, de);
      de = onde + frase.length;
      return onde < 0;
    });
  };

  it.each(DEGRAUS)("a prova %s mantém as frases em que se apoia", (titulo, frases) => {
    const partes = ler(PROVAS, "resumo").split(`\n## ${titulo}\n`);
    expect(partes).toHaveLength(2);
    expect(falta(semMarcas(partes[1]!.split("\n## ")[0]!), frases)).toBeUndefined();
  });

  it("a escada tem 7 provas, e as respostas que provam mantêm o argumento", () => {
    expect([...ler(PROVAS, "resumo").matchAll(/^## (\d\. .+)$/gm)].map((m) => m[1])).toEqual(DEGRAUS.map(([titulo]) => titulo));
    expect(falta(semMarcas(ler(PROVAS, "resumo")), ["O módulo de x, de −1 a 1", "Falta a derivada em 0"])).toBeUndefined();
    const respostas: [number, string[]][] = [
      [3, ["o valor intermediário garante", "Rolle daria um ponto positivo com 1/x + 1 = 0, que não existe"]],
      [4, ["A derivada é zero: constante"]],
      [5, ["Se a = b, as duas distâncias são 0", "pelo valor médio", "é 1/(1 + c²), para algum c, e isso fica entre 0 e 1."]],
      [6, ["Não.", "|x| em 0: contínua, e com um bico"]],
      [7, ["Não: −1 < 1, e 1/(−1) < 1/1", "buraco em 0, e o valor médio não o atravessa"]],
      [8, ["v(a + h) vai a v(a), quando h vai a zero"]],
    ];
    for (const [n, frases] of respostas) expect(falta(semMarcas(resposta(PROVAS, n)), frases), `exercício ${n}`).toBeUndefined();
  });
});
