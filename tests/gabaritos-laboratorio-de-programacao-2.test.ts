/* gabaritos-laboratorio-de-programacao-2.test.ts — as respostas de Laboratório de Programação II refeitas a partir do enunciado. */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { br, conferir, exercicio, numeros, type Caso } from "./gabaritos";

const LAB = "laboratorio-de-programacao-2";
const confere = (capitulo: string, casos: Caso[]) => conferir(LAB, capitulo, casos);
const pagina = (capitulo: string) =>
  fs.readFileSync(path.resolve(__dirname, `../content/learn-tech/disciplinas-paginas/${LAB}/${capitulo}/exercicios.md`), "utf8");
const inteiro = (capitulo: string, n: number) =>
  pagina(capitulo)
    .split(/^### /m)
    .find((t) => t.startsWith(`${n}. `))!;
function naPagina(capitulo: string, n: number, ...trechos: string[]) {
  const texto = inteiro(capitulo, n);
  for (const t of trechos) expect(texto, `${capitulo}, exercício ${n}`).toContain(t);
}
const ate = (n: number, inicio = 0) => Array.from({ length: n }, (_, i) => i + inicio);
const soma = (l: number[]) => l.reduce((s, x) => s + x, 0);
const e = (l: (string | number)[]) => (l.length > 1 ? `${l.slice(0, -1).join(", ")} e ${l.at(-1)}` : String(l[0]));
const codigos = (texto: string) => [...texto.matchAll(/`([^`]+)`/g)].map((m) => m[1]!);
const lista = (texto: string, depoisDe: string) =>
  numeros(texto.slice(texto.indexOf(depoisDe) + depoisDe.length).match(/^\D*?(\d+(?:(?:, | e )\d+)*)/)![1]!);
const entreChaves = (texto: string) =>
  [...texto.matchAll(/\{([^}]+)\}/g)].map((m) => m[1]!.replace(/−/g, "-").match(/-?\d+/g)!.map(Number));

describe("Os gabaritos de Laboratório de Programação II", () => {
  it("árvores: mudar, medir, achar", () => {
    const ARV = "arvores-mudar-medir-achar";
    type No = { v: number; e: No | null; d: No | null };
    /* O desenho vira árvore: a coluna dá a ordem da esquerda para a direita, e a linha, o nível. */
    function ler(desenho: string): No {
      const achados = desenho
        .split("\n")
        .flatMap((l, linha) => [...l.matchAll(/\d+/g)].map((m) => ({ linha, coluna: m.index + m[0].length / 2, v: Number(m[0]) })));
      const montar = (l: typeof achados): No | null => {
        if (!l.length) return null;
        const i = l.findIndex((x) => x.linha === Math.min(...l.map((y) => y.linha)));
        return { v: l[i]!.v, e: montar(l.slice(0, i)), d: montar(l.slice(i + 1)) };
      };
      return montar(achados.sort((a, b) => a.coluna - b.coluna))!;
    }
    const desenho = (texto: string, marca: string) => texto.slice(texto.indexOf(marca)).split("```")[1]!;
    /* As de busca saem da ordem de leitura: cada número entra à esquerda ou à direita do que já está lá. */
    const por = (n: No | null, v: number): No =>
      !n ? { v, e: null, d: null } : v < n.v ? { ...n, e: por(n.e, v) } : { ...n, d: por(n.d, v) };
    const deBusca = (texto: string) => texto.match(/\d+/g)!.map(Number).reduce<No | null>(por, null)!;
    const A = ler(desenho(pagina(ARV), "A **árvore A**"));
    const B = deBusca(desenho(pagina(ARV), "A **árvore B**"));
    const resposta = (n: number) => desenho(inteiro(ARV, n), "**Resposta:**");
    const espelhar = (n: No | null): No | null => n && { v: n.v, e: espelhar(n.d), d: espelhar(n.e) };
    const niveis = (l: No[]): number[][] =>
      l.length ? [l.map((n) => n.v), ...niveis(l.flatMap((n) => [n.e, n.d]).filter((n): n is No => !!n))] : [];
    const folhas = (n: No | null): number[] => (!n ? [] : !n.e && !n.d ? [n.v] : [...folhas(n.e), ...folhas(n.d)]);
    const caminho = (n: No | null, v: number): number[] | null => {
      if (!n) return null;
      const abaixo = n.v === v ? [] : (caminho(n.e, v) ?? caminho(n.d, v));
      return abaixo && [n.v, ...abaixo];
    };
    const comum = (a: number, b: number) => {
      const [x, y] = [caminho(A, a)!, caminho(A, b)!];
      return x.filter((v, i) => v === y[i]);
    };
    const tirarMenor = (n: No): No | null => (n.e ? { ...n, e: tirarMenor(n.e) } : n.d);
    const menor = (n: No): number => (n.e ? menor(n.e) : n.v);
    const tirarMaior = (n: No): No | null => (n.d ? { ...n, d: tirarMaior(n.d) } : n.e);
    const maior = (n: No): number => (n.d ? maior(n.d) : n.v);
    const preencher = (p: number, q: number): No | null => {
      const meio = p + Math.trunc((q - p) / 2);
      return p > q ? null : { v: meio, e: preencher(p, meio - 1), d: preencher(meio + 1, q) };
    };
    expect(ler(resposta(1))).toEqual(espelhar(A));
    expect(deBusca(resposta(10))).toEqual({ v: maior(B.e!), e: tirarMaior(B.e!), d: B.d });
    expect(deBusca(resposta(11))).toEqual(
      preencher(...(lista(inteiro(ARV, 11).replace("a 15", "e 15"), "números de") as [number, number])),
    );
    for (const [, a, b, x, y, fim] of inteiro(ARV, 6).matchAll(/\| (\d) e (\d) \| ([\d, ]+) e ([\d, ]+) \| \*\*(\d)\*\* \|/g)) {
      expect([x, y]).toEqual([a, b].map((v) => caminho(A, Number(v))!.join(", ")));
      expect(Number(fim)).toBe(comum(Number(a), Number(b)).at(-1));
    }
    const saem: number[] = [];
    for (let n: No | null = B; n; n = tirarMenor(n)) saem.push(menor(n));
    naPagina(ARV, 9, `**em ordem crescente**: ${saem.join(", ")}.`);
    confere(ARV, [
      [
        3,
        () => {
          const linhas = niveis([A]).map((l) => [l.join(", "), l.length, soma(l), soma(l) / l.length]);
          naPagina(ARV, 3, ...linhas.map((l) => `| ${l.join(" | ")} |`));
          return [`${e(linhas.map((l) => l[3]!))}.`];
        },
      ],
      [4, () => [`${folhas(A).join(" + ")} = **${soma(folhas(A))}**`]],
      [
        5,
        ([v]) => {
          const passa = caminho(A, v!)!;
          const pares = passa.filter((x) => x % 2 === 0);
          return [`${passa.join(", ")}. Só o ${pares.join(" e o ")} é par: **${pares.length}**`];
        },
      ],
      [
        7,
        (_, texto) => {
          const [a, b] = texto
            .match(/o (\d) e o (\d)/)!
            .slice(1)
            .map(Number) as [number, number];
          const conta = [caminho(A, a)!.length, caminho(A, b)!.length, comum(a, b).length] as const;
          naPagina(ARV, 7, `${conta[0]} + ${conta[1]} - 2 × ${conta[2]} =`);
          return [`**${conta[0] + conta[1] - 2 * conta[2]}**`];
        },
      ],
      [8, () => [`o **${tirarMenor(B)!.e!.e!.v}**`]],
    ]);
  });

  it("do pseudocódigo ao C++", () => {
    const CPP = "do-pseudocodigo-ao-cpp";
    const [a, b] = inteiro(CPP, 1)
      .match(/a = (\d+), b = (\d+)/)!
      .slice(1)
      .map(Number) as [number, number];
    naPagina(
      CPP,
      1,
      `| \`a / b\` | ${Math.trunc(a / b)} |`,
      `| \`a % b\` | ${a % b} |`,
      `| \`a / 2.0\` | ${br(a / 2)} |`,
      `| \`-a / b\` | ${br(Math.trunc(-a / b))} |`,
      `| \`-a % b\` | ${br(-a % b)} |`,
    );
    /* Os três laços, com o começo, o teste e o passo lidos do enunciado. */
    for (const [, letra, inicio, sinal, fim, passo] of inteiro(CPP, 3).matchAll(
      /([abc])\) `for \(int v = (\d+); v (>=|<|>) (\d+); v(--| [-+]= \d+)\)`/g,
    )) {
      const anda = passo === "--" ? -1 : Number(passo!.replace(/[= ]/g, ""));
      const roda = (v: number) => (sinal === ">=" ? v >= Number(fim) : sinal === "<" ? v < Number(fim) : v > Number(fim));
      const valores: number[] = [];
      for (let v = Number(inicio); roda(v); v += anda) valores.push(v);
      naPagina(
        CPP,
        3,
        valores.length
          ? `**${letra})** ${valores.join(", ")}: **${valores.length} voltas**`
          : `**${letra})** ${inicio} não é maior que ${fim}: **nenhuma**`,
      );
    }
    const divisoes = (n: number): number[] => (Math.trunc(n / 10) ? [Math.trunc(n / 10), ...divisoes(Math.trunc(n / 10))] : [0]);
    naPagina(
      CPP,
      4,
      `Com 407: ${divisoes(407).join(", ")}. São ${divisoes(407).length}.`,
      `−1000 passa por ${e(divisoes(-1000).map((n) => br(n)))}.`,
    );
    let digitados = 0;
    for (const x of [30, 40, 40]) if (digitados < 100) digitados += x;
    naPagina(CPP, 2, `Com \`30 40\`, a soma termina em ${digitados}, e não em ${30 + 40}.`);
    naPagina(CPP, 9, `\`${(3.14159).toPrecision(3)}\``, `\`${(2.5).toFixed(2)}\``, `\`${"7".padStart(4)}7\``);
    for (const [, nome, casas, texto] of codigos(inteiro(CPP, 10).split("**Resposta.**")[0]!)
      .filter((c) => c.startsWith("char"))
      .map((c) => c.match(/char (\w)\[(\d*)\] = "(\w*)"/)!))
      naPagina(CPP, 10, `| \`${nome}\` | ${texto!.length} | ${casas || texto!.length + 1} |`);
    confere(CPP, [
      [
        7,
        (_, texto) => {
          const dias: number[] = [];
          for (const x of codigos(texto)[0]!.split(" ").map(Number)) {
            if (x < 0) break;
            dias.push(x);
            naPagina(CPP, 7, `| ${x} | ${dias.length} | ${soma(dias)} | ${Math.max(...dias)} | ${dias.filter((d) => !d).length} |`);
          }
          const secos = dias.filter((d) => !d).length;
          return [
            `média ${soma(dias)} / ${dias.length} = **${br(soma(dias) / dias.length)} mm**, maior **${Math.max(...dias)} mm**, dias secos ${secos} / ${dias.length} = **${(100 * secos) / dias.length}%**`,
          ];
        },
      ],
    ]);
    const pedacos = codigos(inteiro(CPP, 12))[0]!.split(";");
    naPagina(CPP, 12, `São ${pedacos.length - 1} separadores, portanto ${pedacos.length} pedaços: \`sol\`, vazio, \`mar\` e vazio.`);
    expect(pedacos).toEqual(["sol", "", "mar", ""]);
  });

  it("listas: partir, ordenar, percorrer", () => {
    const LISTAS = "listas-partir-e-ordenar";
    function intercalar(x: number[], y: number[]) {
      const [a, b, saiu] = [[...x], [...y], [] as number[]];
      while (a.length && b.length) saiu.push(b[0]! < a[0]! ? b.shift()! : a.shift()!);
      return { saiu: [...saiu, ...a, ...b], comparacoes: saiu.length };
    }
    function ordenar(v: number[]): { saiu: number[]; comparacoes: number } {
      if (v.length < 2) return { saiu: v, comparacoes: 0 };
      const meio = Math.ceil(v.length / 2);
      const [a, b] = [ordenar(v.slice(0, meio)), ordenar(v.slice(meio))];
      const juntas = intercalar(a.saiu, b.saiu);
      return { saiu: juntas.saiu, comparacoes: a.comparacoes + b.comparacoes + juntas.comparacoes };
    }
    const bolha = (n: number) => (n * (n - 1)) / 2;
    const pior = (n: number): number => (n < 2 ? 0 : 2 * pior(n / 2) + n - 1);
    const partir = lista(inteiro(LISTAS, 2), "Parta");
    const corte = partir.indexOf(lista(inteiro(LISTAS, 2), "no valor")[0]!);
    for (const [nome, l] of [
      ["antiga", partir.slice(0, corte)],
      ["nova", partir.slice(corte)],
    ] as [string, number[]][])
      naPagina(LISTAS, 2, `| ${nome} | ${l[0]} | ${l.at(-1)} | ${l.length} |`);
    const doExemplo = lista(inteiro(LISTAS, 12), "**Exemplo.** Em");
    naPagina(LISTAS, 12, `o resultado é o ${doExemplo.at(-3)}.`);
    confere(LISTAS, [
      [
        1,
        (_, texto) => {
          const v = lista(texto, "nós:");
          let [lento, rapido] = [0, 1];
          while (rapido < v.length) {
            rapido += 2;
            if (rapido <= v.length) lento++;
            else break;
          }
          return [`para no ${v[lento]}. A primeira metade tem ${lento + 1} nós, e a segunda, ${v.length - lento - 1}.`];
        },
      ],
      [
        5,
        (_, texto) => {
          const { saiu, comparacoes } = intercalar(lista(texto, "Intercale"), lista(texto, "com"));
          naPagina(LISTAS, 5, `| ${saiu.join(", ")} |`);
          return [`**${comparacoes}** comparações`];
        },
      ],
      [
        6,
        (_, texto) => {
          const v = lista(texto, "Ordene");
          return [`${ordenar(v).comparacoes} comparações. A bolha, sem parar cedo, faria ${bolha(v.length)}.`];
        },
      ],
      [7, ([n]) => [`= **${pior(n!)}**. A bolha faria ${bolha(n!)}.`]],
      [
        8,
        (_, texto) => {
          const v = lista(texto, "Ordene");
          let trocas = 0;
          for (let i = 0; i < v.length; i++) {
            const j = v.indexOf(Math.min(...v.slice(i)));
            if (j === i) continue;
            [v[i], v[j]] = [v[j]!, v[i]!];
            trocas++;
            naPagina(LISTAS, 8, `| ${i + 1} | ${v[i]} | ${v[j]} | ${v.join(", ")} |`);
          }
          return [`**${trocas}** trocas. As comparações são ${bolha(v.length)},`];
        },
      ],
      [
        10,
        (_, texto) => {
          const v = lista(texto, "repetidos de");
          return [`${[...new Set(v)].join(", ")}, com **${v.length - new Set(v).size}** nós a menos`];
        },
      ],
      [11, (_, texto) => [`${[...new Set(lista(texto, "repetidos de"))].join(", ")}. Com um`]],
      [
        13,
        (_, texto) => {
          const v = lista(texto, "Na lista");
          const volta = v.indexOf(lista(texto, "volta para o")[0]!);
          const anda = (i: number) => (i === v.length - 1 ? volta : i + 1);
          let [lento, rapido, voltas] = [0, 0, 0];
          do {
            [lento, rapido] = [anda(lento), anda(anda(rapido))];
            naPagina(LISTAS, 13, `| ${++voltas} | ${v[lento]} | ${v[rapido]} |`);
          } while (lento !== rapido);
          expect(voltas).toBe(3);
          return [`no **${v[lento]}**, na terceira volta`];
        },
      ],
    ]);
  });

  it("pilhas e filas em uso", () => {
    const PILHAS = "pilhas-e-filas-em-uso";
    const contas: Record<string, (a: number, b: number) => number> = {
      "+": (a, b) => a + b,
      "-": (a, b) => a - b,
      "*": (a, b) => a * b,
      "/": (a, b) => a / b,
    };
    function calcular(posfixa: string) {
      const pilha: number[] = [];
      for (const parte of posfixa.split(" ")) {
        const b = contas[parte] ? pilha.pop()! : 0;
        pilha.push(contas[parte] ? contas[parte](pilha.pop()!, b) : Number(parte));
      }
      return pilha[0]!;
    }
    const peso = (op: string) => (op === "(" ? 0 : "+-".includes(op) ? 1 : 2);
    function paraPosfixa(conta: string) {
      const [saida, pilha] = [[] as string[], [] as string[]];
      for (const p of conta.match(/\d+|[-+*/()]/g)!) {
        if (/\d/.test(p)) saida.push(p);
        else if (p === "(") pilha.push(p);
        else {
          while (pilha.length && pilha.at(-1) !== "(" && (p === ")" || peso(pilha.at(-1)!) >= peso(p))) saida.push(pilha.pop()!);
          if (p === ")") pilha.pop();
          else pilha.push(p);
        }
      }
      return [...saida, ...pilha.reverse()].join(" ");
    }
    confere(PILHAS, [
      [1, (_, texto) => [`**${calcular(texto.match(/Calcule (.+?),/)![1]!)}**`]],
      [
        2,
        (_, texto) => {
          const comum = exercicio(LAB, PILHAS, 2).resposta.split(", depois")[0]!;
          expect(paraPosfixa(comum)).toBe(texto.match(/Escreva (.+?) na forma/)![1]);
          return [comum];
        },
      ],
      [
        3,
        (_, texto) => {
          const posfixa = paraPosfixa(texto.match(/Traduza (.+?) para/)![1]!);
          return [`${posfixa}, que vale ${calcular(posfixa)}.`];
        },
      ],
      [
        6,
        (_, texto) => {
          const fila = lista(texto, "trabalhos");
          fila.unshift(lista(texto, "O ")[0]!);
          fila.shift();
          fila.push(lista(texto, "entra o")[0]!);
          return [`${fila.join(", ")}. Pôr na frente`];
        },
      ],
      [
        7,
        (_, texto) => {
          const filas = [lista(texto, "senhas"), lista(texto, "internet,")];
          const passaram: number[] = [];
          for (let vez = 0; filas.some((f) => f.length); vez = 1 - vez) {
            const senha = filas[vez]!.shift();
            if (senha !== undefined && !passaram.includes(senha)) passaram.push(senha);
          }
          return [`${passaram.join(", ")}. Função`];
        },
      ],
      [
        8,
        (_, texto) => {
          const chegam = [...texto.matchAll(/([A-E]) com (?:grau )?(\d)/g)].map((m) => [m[1]!, Number(m[2])] as const);
          expect(chegam).toHaveLength(5);
          return [
            `${chegam
              .sort((a, b) => b[1] - a[1])
              .map((x) => x[0])
              .join(", ")}. Classe`,
          ];
        },
      ],
      [
        10,
        (_, texto) => {
          const pilha = lista(texto, "a pilha é");
          const leva = lista(texto, "Leve o")[0]!;
          return [`**${[leva, ...pilha.filter((x) => x !== leva)].join(", ")}**`];
        },
      ],
    ]);
    const [, fila, sai, fica] = inteiro(PILHAS, 9).match(/Em ([\d, ]+), quem desiste é o (\d)\. A fila termina ([\d, ]+):/)!;
    expect(
      fila!
        .split(", ")
        .filter((x) => x !== sai)
        .join(", "),
    ).toBe(fica);
  });

  it("recursão, ponteiros e memória", () => {
    const REC = "recursao-ponteiros-e-memoria";
    const intervalo = (a: number, b: number, passo: number): number[] =>
      (passo > 0 ? a > b : a < b) ? [] : [a, ...intervalo(a + passo, b, passo)];
    naPagina(
      REC,
      1,
      `De 1 a 10, passo 4: \`${intervalo(1, 10, 4).join(" ")}\``,
      `De 3 a 0, passo −1: \`${intervalo(3, 0, -1).join(" ")}\``,
    );
    expect(intervalo(5, 1, 2)).toEqual([]);
    const v = entreChaves(inteiro(REC, 2))[0]!;
    v.forEach((x, i) =>
      naPagina(REC, 2, `| n = ${v.length - i} | ${x} |`, `${x} + ${soma(v.slice(i + 1))} = ${i ? "" : "**"}${soma(v.slice(i))}`),
    );
    naPagina(REC, 2, `São **${v.length + 1}** chamadas para ${v.length} valores.`);
    const metades = entreChaves(inteiro(REC, 3))[0]!;
    const menorDe = (l: number[]) => Math.min(...l);
    naPagina(
      REC,
      3,
      `a esquerda dá ${menorDe(metades.slice(0, 2))}, a direita dá ${menorDe(metades.slice(2))}, e a resposta é ${menorDe(metades)}.`,
    );
    const pares = entreChaves(inteiro(REC, 4))[0]!.filter((x) => x % 2 === 0);
    naPagina(REC, 4, `tem ${pares.length} pares: ${e(pares.map((x) => br(x)))}.`);
    const n = numeros(exercicio(LAB, REC, 5).enunciado)[0]!;
    const altura = (x: number): number => (x === 1 ? 1 : 1 + altura(Math.ceil(x / 2)));
    const chamadas = (x: number): number => (x === 1 ? 1 : 1 + chamadas(Math.floor(x / 2)) + chamadas(Math.ceil(x / 2)));
    naPagina(
      REC,
      5,
      `vetor vazio: **${n + 1}**`,
      `a altura também é **${n + 1}**`,
      `= **${chamadas(n)}** chamadas`,
      `a altura é **${altura(n)}**`,
    );
    const [x, y] = entreChaves(inteiro(REC, 9)) as [number[], number[]];
    naPagina(REC, 9, `= **${soma(x.map((a, i) => a * y[i]!))}**`);
    let [casas, guardados] = [0, 0];
    for (const [, chega, antes, copia, depois] of inteiro(REC, 10).matchAll(/^\| (\d) \| (\d) \| (\d) \| (\d) \|$/gm)) {
      const cheio = guardados === casas;
      expect([antes, copia], `chega o ${chega}`).toEqual([String(casas), String(cheio ? guardados : 0)]);
      if (cheio) casas = casas ? 2 * casas : 1;
      guardados++;
      expect(depois).toBe(String(casas));
    }
    expect(guardados).toBe(4);
    const copias = (total: number, crescer: (c: number) => number) => {
      let [c, copiou] = [0, 0];
      for (let i = 0; i < total; i++) if (i === c) [copiou, c] = [copiou + i, crescer(c)];
      return br(copiou);
    };
    const total = numeros(exercicio(LAB, REC, 11).enunciado)[0]!;
    naPagina(REC, 11, `= **${copias(total, (c) => c + 1)}**`, `= **${copias(total, (c) => 2 * c || 1)}**`);
    /* Depois de trocar os ponteiros, p aponta para y. */
    const [, um, dois, novo] = inteiro(REC, 7).match(/x = (\d+), y = (\d+);[\s\S]*\*p = (\d+);/)!;
    const memoria = { x: um, y: dois };
    let [p, q] = ["x", "y"] as ("x" | "y")[] as ["x" | "y", "x" | "y"];
    [p, q] = [q, p];
    memoria[p] = novo;
    expect(q).toBe("x");
    naPagina(REC, 7, `**Resposta:** \`${memoria.x} ${memoria.y}\``);
  });

  it("matrizes e medidas", () => {
    const TADS = "tads-que-cuidam-de-memoria";
    const notas = lista(inteiro(TADS, 2), "maior nota:");
    notas.forEach((nota, i) => {
      const lidas = notas.slice(0, i + 1);
      naPagina(TADS, 2, `| ${nota} | ${soma(lidas)} | ${Math.min(...lidas)} | ${Math.max(...lidas)} |`);
    });
    const [menor, maior] = [Math.min(...notas), Math.max(...notas)];
    naPagina(
      TADS,
      2,
      `(${soma(notas)} − ${menor} − ${maior}) / ${notas.length - 2} = **${br((soma(notas) - menor - maior) / (notas.length - 2))}**`,
    );
    confere(TADS, [
      [
        11,
        ([linhas, colunas], texto) => {
          const m = codigos(texto)[0]!.split(" ");
          const nova = ate(colunas!).flatMap((c) => ate(linhas!).map((l) => m[l * colunas! + c]!));
          const [antes, depois] = [m.indexOf("9"), nova.indexOf("9")];
          return [`\`${nova.join(" ")}\`. O 9 estava na posição 1 × ${colunas} + 0 = ${antes} e foi para 0 × ${linhas} + 1 = ${depois}.`];
        },
      ],
      [
        12,
        (_, texto) => {
          const [tudo, vetor] = texto.match(/\{([^}]+)\} por \{([^}]+)\}/)!.slice(1) as [string, string];
          const matriz = tudo.split(";").map(numeros);
          const vezes = matriz.map((l) => soma(l.map((x, i) => x * numeros(vetor)[i]!)));
          vezes.forEach((r) => naPagina(TADS, 12, `= **${r}**`));
          return [`{${vezes.join(", ")}}. São ${matriz.flat().length} multiplicações`];
        },
      ],
    ]);
  });
});
