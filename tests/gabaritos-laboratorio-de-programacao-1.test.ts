/* gabaritos-laboratorio-de-programacao-1.test.ts — as respostas de Laboratório de Programação I refeitas, e os programas em C rodados. */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { telasDeC } from "./c-simples";
import { br, conferir, exercicio, numeros, type Caso } from "./gabaritos";

const LAB = "laboratorio-de-programacao-1";
const PASTA = path.resolve(__dirname, `../content/learn-tech/disciplinas-paginas/${LAB}`);
const confere = (capitulo: string, casos: Caso[]) => conferir(LAB, capitulo, casos);
function naPagina(capitulo: string, n: number, ...trechos: string[]) {
  const partes = fs.readFileSync(path.join(PASTA, capitulo, "exercicios.md"), "utf8").split(/^### /m);
  const texto = partes.find((t) => t.startsWith(`${n}. `))!;
  for (const t of trechos) expect(texto, `${capitulo}, exercício ${n}`).toContain(t);
}
const ate = (n: number, inicio = 0) => Array.from({ length: n }, (_, i) => i + inicio);
const soma = (l: number[]) => l.reduce((s, x) => s + x, 0);
const e = (l: (string | number)[]) => `${l.slice(0, -1).join(", ")} e ${l.at(-1)}`;
const crescente = (l: number[]) => [...l].sort((a, b) => a - b);
const lista = (texto: string, depoisDe: string) =>
  numeros(texto.slice(texto.indexOf(depoisDe) + depoisDe.length).match(/^\D*?(\d+(?:(?:, | e )\d+)*)/)![1]!);
const ordens = <T>(l: T[]): T[][] => (l.length ? l.flatMap((x, i) => ordens(l.filter((_, j) => j !== i)).map((r) => [x, ...r])) : [[]]);

describe("Os gabaritos de Laboratório de Programação I", () => {
  it("cada programa em C mostra a tela que está na página", () => {
    let quantos = 0;
    for (const capitulo of fs.readdirSync(PASTA))
      for (const arquivo of ["resumo", "exercicios"])
        for (const [saiu, tela] of telasDeC(fs.readFileSync(path.join(PASTA, capitulo, `${arquivo}.md`), "utf8"))) {
          expect(saiu, `${capitulo}/${arquivo}`).toBe(tela);
          quantos++;
        }
    expect(quantos).toBe(27);
  });

  it("contagem, radix e hash perfeito", () => {
    const CONTAR = "contagem-e-radix";
    const doUm = () => lista(exercicio(LAB, CONTAR, 1).enunciado, "Ordene");
    confere(CONTAR, [
      [
        1,
        () => {
          const v = crescente(doUm());
          naPagina(
            CONTAR,
            1,
            `| Quantos | ${ate(5, 1)
              .map((x) => v.filter((y) => y === x).length)
              .join(" | ")} |`,
          );
          return [`${v.join(" ")}. A soma dos contadores é ${v.length},`];
        },
      ],
      [2, () => [`${e(ate(5, 1).map((x) => doUm().filter((y) => y < x).length))}. O 2 e o 3`]],
      [
        4,
        ([valores, , ate120, outros]) => {
          naPagina(
            CONTAR,
            4,
            `perto de ${br(valores! + ate120! + 1)} passos`,
            `perto de ${Math.round((valores! * Math.log2(valores!)) / 1e6)} milhões`,
          );
          return [`${outros} × ${Math.ceil(Math.log2(outros!))} = ${outros! * Math.ceil(Math.log2(outros!))} comparações`];
        },
      ],
    ]);
    let radix = lista(exercicio(LAB, CONTAR, 3).enunciado, "Ordene");
    for (const [i, casa] of ["unidades", "dezenas", "centenas"].entries()) {
      const algarismo = (x: number) => Math.trunc(x / 10 ** i) % 10;
      radix = [...radix].sort((a, b) => algarismo(a) - algarismo(b));
      naPagina(CONTAR, 3, `| ${casa} | ${radix.join(" ")} |`);
    }
    const HASH = "hash-perfeito";
    const lugares = (chaves: number[], a: number, primo: number, m: number) => chaves.map((k) => ((a * k) % primo) % m);
    const separa = (l: number[]) => new Set(l).size === l.length;
    confere(HASH, [
      [
        1,
        ([a, b, c, m]) => {
          const tentativas = ate(3, 1).map((x) => lugares([a!, b!, c!], x, 31, m!));
          tentativas.forEach((l, i) => naPagina(HASH, 1, `| ${i + 1} | ${l.join(" | ")} |`));
          return [`o ${tentativas.findIndex(separa) + 1}. Com 1 e com 2`];
        },
      ],
      [
        2,
        (_, texto) => {
          const grupos = lista(texto, "grupos de");
          return [`${soma(grupos.map((g) => g * g))} lugares, contra ${soma(grupos) ** 2}.`];
        },
      ],
      [3, () => [`${e([5, 25].map((m) => `${br(100 * ate(5).reduce((p, i) => p * ((m - i) / m), 1), 2, 2)}%`))}.`]],
      [7, ([primo, a, b]) => [a! % primo! === b! % primo! ? "não. O primo precisa ser maior" : "dá"]],
      [
        10,
        ([a, b, c, m, serve]) => {
          expect(ate(serve!, 1).find((x) => separa(lugares([a!, b!, c!], x, 10007, m!)))).toBe(serve);
          return [`com ${serve}, o produto é ${br(serve! * 12)}, e o resto passa a ser ${(serve! * 12) % 10007}`];
        },
      ],
    ]);
  });

  it("grafos em uso", () => {
    const GRAFOS = "grafos-em-uso";
    const setas = (n: number) =>
      [...exercicio(LAB, GRAFOS, n).enunciado.matchAll(/(\d) → (\d)/g)].map((m) => [Number(m[1]), Number(m[2])] as const);
    const alcanca = (l: (readonly [number, number])[], de: number) => {
      const visto = [de];
      for (const x of visto) for (const [a, b] of l) if (a === x && !visto.includes(b)) visto.push(b);
      return visto.length;
    };
    confere(GRAFOS, [
      [
        1,
        ([tarefas]) => {
          const falta = Object.fromEntries(ate(tarefas!, 1).map((t) => [t, setas(1).filter(([, b]) => b === t).length]));
          const fila = ate(tarefas!, 1).filter((t) => !falta[t]);
          for (const t of fila) for (const [a, b] of setas(1)) if (a === t && !--falta[b]!) fila.push(b);
          return [`${fila.join(" ")}. Também`];
        },
      ],
      [
        2,
        (_, texto) => {
          const cabos = [...texto.matchAll(/(\d)–(\d) por (\d)/g)]
            .map((m) => m.slice(1).map(Number) as [number, number, number])
            .sort((a, b) => a[2] - b[2]);
          const grupo = ate(6);
          const compra = cabos.filter(([a, b]) => {
            const [x, y] = [grupo[a]!, grupo[b]!];
            grupo.forEach((g, i) => (grupo[i] = g === x ? y : g));
            return x !== y;
          });
          expect(compra).toHaveLength(4);
          return [`quatro cabos, com total ${soma(compra.map((c) => c[2]))}.`];
        },
      ],
      [
        4,
        () => {
          const ruas = setas(4).slice(0, 5);
          const todas = (l: typeof ruas) => ate(4, 1).every((v) => alcanca(l, v) === 4);
          expect([todas(ruas), todas(ruas.slice(0, -1))]).toEqual([true, false]);
          return ["dá. Sem a 4 → 2, não"];
        },
      ],
      [7, ([a, b]) => [`São precisos até ${a! * b!} lugares`]],
      [10, ([, grupos]) => [`${grupos! - 1}. É por isso`]],
      [
        11,
        () => {
          const horas = (t: number): number =>
            1 +
            Math.max(
              0,
              ...setas(1)
                .filter(([, b]) => b === t)
                .map(([a]) => horas(a)),
            );
          return [`${Math.max(...ate(5, 1).map(horas))} horas.`];
        },
      ],
    ]);
    const mapa = fs
      .readFileSync(path.join(PASTA, GRAFOS, "exercicios.md"), "utf8")
      .match(/```\n(E[\s\S]*?)\n```/)![1]!
      .split("\n");
    const passos: Record<string, number> = { "0,0": 0 };
    const fila = [[0, 0]] as [number, number][];
    for (const [l, c] of fila)
      for (const [a, b] of [
        [l - 1, c],
        [l, c + 1],
        [l + 1, c],
        [l, c - 1],
      ] as [number, number][]) {
        if (!mapa[a]?.[b] || mapa[a][b] === "#" || `${a},${b}` in passos) continue;
        passos[`${a},${b}`] = passos[`${l},${c}`]! + 1;
        fila.push([a, b]);
      }
    mapa.forEach((linha, l) => naPagina(GRAFOS, 3, `| **${l}** | ${[...linha].map((_, c) => passos[`${l},${c}`] ?? "#").join(" | ")} |`));
    naPagina(GRAFOS, 3, `**Resposta:** ${passos["1,4"]} passos.`);
  });

  it("maior e menor", () => {
    const MAIOR = "maior-e-menor";
    const comElse = (v: number[]) => {
      let [maior, menor, comparou] = [v[0]!, v[0]!, 0];
      for (const x of v.slice(1)) {
        comparou++;
        if (x > maior) maior = x;
        else {
          comparou++;
          if (x < menor) menor = x;
        }
      }
      return comparou;
    };
    const contas = ordens([1, 2, 3, 4]).map(comElse);
    const recordes = (n: number) => soma(ate(n - 1, 2).map((i) => 1 / i));
    naPagina(MAIOR, 4, `são ${soma(contas)} comparações`);
    naPagina(MAIOR, 5, `a) ${999}; b) ${br(2 * 999)}; c) ${br((3 * 1000) / 2)} − 2 = ${br((3 * 1000) / 2 - 2)}.`);
    confere(MAIOR, [
      [4, () => [`de ${Math.min(...contas)} a ${Math.max(...contas)}, com média de ${br(soma(contas) / contas.length, 2)}`]],
      [
        6,
        (_, texto) => {
          const v = lista(texto, "pares com");
          return [`${1 + 3 * (v.length / 2 - 1)} comparações`, `O menor é ${Math.min(...v)}, e o maior é ${Math.max(...v)}.`];
        },
      ],
      [9, () => [`com 4, cerca de ${br(recordes(4), 2)}. Com 1.000, cerca de ${br(recordes(1000), 1)}.`]],
      [
        10,
        ([jogadores]) => {
          const rodadas = Math.log2(jogadores!);
          return [`${jogadores! - 1} e ${jogadores! - 1 + rodadas - 1}.`];
        },
      ],
    ]);
  });

  it("quicksort externo", () => {
    const EXTERNO = "quicksort-externo";
    /* O maior trecho de cada volta, se as pontas saem do mesmo tamanho. */
    const trechos = (n: number, m: number): number[] => (n <= m ? [n] : [n, ...trechos(Math.ceil((n - (m - 1)) / 2), m)]);
    /* Uma passada: a área guarda o miolo, e o que passa dos limites vai para as pontas. */
    function passada(disco: number[], m: number) {
      const [esq, dir, area] = [[] as number[], [] as number[], [] as number[]];
      let [i, j, menor, maior, daEsquerda] = [0, disco.length - 1, -Infinity, Infinity, true];
      while (i <= j) {
        const livreEsq = i - esq.length;
        const livreDir = disco.length - 1 - j - dir.length;
        if (area.length >= m - 1) daEsquerda = livreEsq === livreDir ? daEsquerda : livreEsq < livreDir;
        const x = daEsquerda ? disco[i++]! : disco[j--]!;
        daEsquerda = !daEsquerda;
        if (x > maior) dir.unshift(x);
        else if (x < menor) esq.push(x);
        else {
          area.push(x);
          area.sort((a, b) => a - b);
          if (area.length < m) continue;
          if (esq.length <= dir.length) esq.push((menor = area.shift()!));
          else dir.unshift((maior = area.pop()!));
        }
      }
      return [esq, area, dir];
    }
    confere(EXTERNO, [
      [
        1,
        ([...v], texto) => {
          const disco = texto
            .match(/`([\d ]+)`/)![1]!
            .split(" ")
            .map(Number);
          const [esq, area, dir] = passada(disco, v.at(-1)!);
          return [`\`${esq!.join(" ")}\`, depois \`${area!.join(" ")}\`, já no lugar, e depois \`${dir!.join(" ")}\``];
        },
      ],
      [2, ([, area]) => [`${area! - 1} com certeza`]],
      [
        3,
        ([n, m]) => {
          const l = trechos(n!, m!);
          l.forEach((t, i) => naPagina(EXTERNO, 3, `| ${i + 1} | ${t} |`));
          return [`${l.length}. O trecho de ${l.at(-1)} cabe na área`];
        },
      ],
      [
        10,
        () => {
          const [n, memoria, bloco] = [1_000_000, 10_000, 100];
          const porVolta = (2 * n) / bloco / 100;
          const voltas = trechos(n, memoria).length;
          const juntas = 1 + Math.ceil(Math.log(n / memoria) / Math.log(memoria / bloco - 1));
          const s = voltas * porVolta;
          return [
            `com ${voltas} voltas, leva até ${br(s)} segundos, ou ${Math.floor(s / 60)} minutos e ${s % 60} segundos. A intercalação, com ${juntas}, leva ${juntas * porVolta} segundos, ou ${(juntas * porVolta) / 60} minutos.`,
          ];
        },
      ],
    ]);
  });

  it("os k primeiros e o sorteio justo", () => {
    const K = "so-os-k-primeiros-e-o-sorteio-justo";
    function fila(chegam: number[], k: number) {
      const linhas: [number, number[], number][] = [];
      const f: number[] = [];
      for (const x of chegam) {
        let [i, contas] = [f.length, 0];
        while (i > 0) {
          contas++;
          if (x <= f[i - 1]!) break;
          i--;
        }
        if (i < k) f.splice(i, 0, x);
        f.length = Math.min(f.length, k);
        linhas.push([x, [...f], contas]);
      }
      return linhas;
    }
    const total = (l: ReturnType<typeof fila>) => soma(l.map((x) => x[2]));
    const caminhos: Record<string, number> = {};
    for (const s of ate(27)) {
      const v = [1, 2, 3];
      [s % 3, Math.trunc(s / 3) % 3, Math.trunc(s / 9)].forEach((j, i) => ([v[i], v[j]] = [v[j]!, v[i]!]));
      caminhos[v.join("")] = (caminhos[v.join("")] ?? 0) + 1;
    }
    const ordem = Object.keys(caminhos).sort();
    naPagina(K, 7, `| Ordem | ${ordem.join(" | ")} |`, `| Caminhos | ${ordem.map((o) => caminhos[o]).join(" | ")} |`);
    const fatorial = (n: number) => ate(n, 1).reduce((a, b) => a * b, 1);
    naPagina(K, 10, `há ${br(fatorial(12))} ordens`, `são ${br(fatorial(13))}.`);
    const SEMENTES = 2_147_483_646;
    expect([fatorial(12) < SEMENTES, fatorial(13) > SEMENTES]).toEqual([true, true]);
    confere(K, [
      [
        1,
        (_, texto) => {
          const linhas = fila(lista(texto, "Chegam"), 2);
          for (const [x, f, contas] of linhas) naPagina(K, 1, `| ${f.join(" ")} | ${contas} |`, `| ${x} |`);
          return [`${linhas.at(-1)![1].join(" e ")}, com ${total(linhas)} comparações`];
        },
      ],
      [
        2,
        ([n, k]) => {
          const contas = ordens(ate(n!)).map((o) => total(fila(o, k!)));
          const [desce, sobe] = [total(fila(ate(n!).reverse(), k!)), total(fila(ate(n!), k!))];
          expect([desce, sobe]).toEqual([Math.min(...contas), Math.max(...contas)]);
          return [`decrescente, com ${desce}; crescente, com ${sobe}.`];
        },
      ],
      [5, ([n]) => [`${br((n! * (n! - 1)) / 2)} comparações`]],
      [
        9,
        (_, texto) => {
          const v = lista(texto, "mediana de");
          naPagina(K, 9, `a média iria de ${br(soma(v) / v.length)} para ${br((soma(v) + 900 - 9) / v.length)}.`);
          return [`${crescente(v)[2]}. Um valor`];
        },
      ],
      [
        11,
        ([ganham, chegam]) => {
          const fica = ate(chegam! - ganham!, ganham! + 1).reduce((p, m) => p * ((m - 1) / m), 1);
          expect(fica).toBeCloseTo(ganham! / chegam!, 10);
          return [`${ganham} em ${chegam} para as duas`];
        },
      ],
      [12, ([cartas, k]) => [`${k} sorteios bastam, e não ${cartas! - 1}`]],
    ]);
  });

  it("tentar e voltar atrás", () => {
    const TENTAR = "tentar-e-voltar-atras";
    const SALTOS = [
      [2, 1],
      [1, 2],
      [-1, 2],
      [-2, 1],
      [-2, -1],
      [-1, -2],
      [1, -2],
      [2, -1],
    ] as const;
    /* Quantas casas o programa pisa até desistir, sem nenhum passeio no fim. */
    function pisa(lado: number, l0: number, c0: number) {
      const visto = new Uint8Array(lado * lado);
      let [casas, inteiros] = [0, 0];
      const entrar = (l: number, c: number, faltam: number) => {
        casas++;
        if (!faltam) inteiros++;
        visto[l * lado + c] = 1;
        for (const [dl, dc] of SALTOS) {
          const [a, b] = [l + dl, c + dc];
          if (a >= 0 && a < lado && b >= 0 && b < lado && !visto[a * lado + b]) entrar(a, b, faltam - 1);
        }
        visto[l * lado + c] = 0;
      };
      entrar(l0, c0, lado * lado - 1);
      expect(inteiros, "não há passeio").toBe(0);
      return casas;
    }
    const chamadas = (v: number[], falta: number, corta: boolean): number =>
      (corta && falta < 0) || !v.length ? 1 : 1 + chamadas(v.slice(1), falta - v[0]!, corta) + chamadas(v.slice(1), falta, corta);
    const rainhas = ordens([0, 1, 2, 3]).filter((o) =>
      o.every((c, l) => o.every((d, m) => l === m || Math.abs(c - d) !== Math.abs(l - m))),
    );
    confere(TENTAR, [
      [2, ([a, b, alvo]) => [`${chamadas([a!, b!], alvo!, true)} chamadas`]],
      [
        3,
        ([, a, b]) => {
          expect(chamadas(ate(a!, 1), 0, false)).toBe(2 ** (a! + 1) - 1);
          return [`com ${a}, ${br(2 ** (a! + 1) - 1)}. Com ${b}, ${br(2 ** (b! + 1) - 1)}.`];
        },
      ],
      [4, () => [`pisando em casas ${pisa(3, 0, 0)} vezes`]],
      [5, () => [`pisaria em casas ${br(pisa(5, 0, 1))} vezes`]],
      [6, () => [`as colunas são ${e(rainhas[0]!)}. A outra resposta é o espelho: ${e(rainhas[1]!)}.`]],
      [7, () => [`saem as 6: ${e(ordens([1, 2, 3]).map((o) => o.join("")))}.`]],
    ]);
    expect(rainhas).toHaveLength(2);
  });
});
