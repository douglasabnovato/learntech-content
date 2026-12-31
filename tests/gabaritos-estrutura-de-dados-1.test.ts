/* gabaritos-estrutura-de-dados-1.test.ts — as respostas com conta de Estrutura de Dados I refeitas a partir do enunciado.
   O exercício 6 de recursividade já é conferido em exercicios-das-disciplinas.test.ts. */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { br } from "./gabaritos";

const PASTA = path.resolve(__dirname, "../content/learn-tech/disciplinas-paginas/estrutura-de-dados-1");
const ler = (capitulo: string) => fs.readFileSync(path.join(PASTA, capitulo, "exercicios.md"), "utf8");
function exercicio(capitulo: string, n: number) {
  const texto = ler(capitulo)
    .split(/^### /m)
    .find((t) => t.startsWith(`${n}. `))!
    .split(/^## /m)[0]!;
  const corte = texto.search(/^\*\*(?:Resolução|Resposta)/m);
  expect(corte).toBeGreaterThan(0);
  return { enunciado: texto.slice(0, corte), resposta: texto.slice(corte).replaceAll("**", "") };
}
/* O que a resposta precisa ter, sem olhar o negrito. */
const tem = (capitulo: string, n: number, ...trechos: string[]) => {
  for (const t of trechos) expect(exercicio(capitulo, n).resposta, `${capitulo}, exercício ${n}`).toContain(t);
};
const enunciado = (capitulo: string, n: number) => exercicio(capitulo, n).enunciado;
const nums = (texto: string) => [...texto.matchAll(/\d+/g)].map((m) => Number(m[0]));
const ate = (n: number, inicio = 0) => Array.from({ length: n }, (_, i) => i + inicio);
const soma = (l: number[]) => l.reduce((s, x) => s + x, 0);
const e = (l: (string | number)[]) => `${l.slice(0, -1).join(", ")} e ${l.at(-1)}`;
const linha = (...l: (string | number)[]) => `| ${l.join(" | ")} |`;

describe("Os gabaritos de Estrutura de Dados I", () => {
  it("complexidade", () => {
    const C = "introducao-e-complexidade";
    const x = Number(enunciado(C, 1).match(/int x = (\d+)/)![1]);
    tem(
      C,
      1,
      `Resposta: \`${Math.trunc(x / 5) + (x % 5) / 2} ${Number(x / 5 > 3)} ${String.fromCharCode(65 + 2)}\`.`,
      `o A é 65, e apareceria ${65 + 2}`,
    );
    tem(
      C,
      2,
      `O valor certo é ${2 ** 20}, com ${String(2 ** 20).length} algarismos`,
      `\`${(2 ** 20).toExponential(5).replace("e+6", "e+06")}\``,
    );
    const etiqueta = (t: string, largura: number) => (t.length <= largura ? t : `${t.slice(0, largura - 3)}...`);
    tem(
      C,
      4,
      `\`${etiqueta("Caixa de parafusos", 10)}\``,
      `\`${etiqueta("Fitas crepe", 10)}\``,
      `"Fita crepe" tem ${"Fita crepe".length} letras`,
    );
    const aGanha = ate(1000, 2).find((n) => 100 * n < 2 * n * n)!;
    const cGanha =
      ate(1000, 2)
        .filter((n) => 20 * n * Math.log2(n) >= n * n)
        .at(-1)! + 1;
    tem(C, 5, `o A ganha a partir de n = ${aGanha}, e o C, a partir de n = ${cGanha}.`);
    for (const n of [100, 143, 144, 1000]) tem(C, 5, `| ${br(n)} | ${br(20 * Math.log2(n), 1)} |`);
    const n = 100;
    const conta = { a: 0, b: 0, c: 0, d: 0, e: 0 };
    for (let i = 1; i <= n; i *= 3) conta.a++;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) conta.b++;
    for (let i = n; i > 0; i -= 5) conta.c++;
    for (let i = 0; i < n; i++) for (let j = 1; j < n; j *= 2) conta.d++;
    for (let i = 0; i * i < n; i++) conta.e++;
    for (const [trecho, vezes] of Object.entries(conta))
      expect(exercicio(C, 6).resposta).toMatch(new RegExp(`^\\| ${trecho} \\| [^|]+ \\| ${br(vezes).replace(".", "\\.")} \\|`, "m"));
    tem(C, 7, `Total: 1.001 · 1.000 = ${br(1001 * 1000)}.`);
    const maior = (f: (n: number) => number, limite: number) => {
      let [bom, ruim] = [1, limite + 1];
      while (ruim - bom > 1) {
        const meio = Math.floor((bom + ruim) / 2);
        if (f(meio) <= limite) bom = meio;
        else ruim = meio;
      }
      return br(bom);
    };
    const ordens: [string, (n: number) => number][] = [
      ["n", (v) => v],
      ["n²", (v) => v ** 2],
      ["n³", (v) => v ** 3],
      ["2ⁿ", (v) => 2 ** v],
    ];
    for (const [nome, f] of ordens) tem(C, 8, linha(nome, maior(f, 1e9), maior(f, 1e10)));
    const medidas = [...enunciado(C, 9).matchAll(/^\| ([A-D]) \| (\d+) \| (\d+) \| (\d+) \|$/gm)];
    expect(medidas).toHaveLength(4);
    for (const [, nome, ...m] of medidas) {
      const [a, b, c] = m.map(Number) as [number, number, number];
      const somando = b / a !== c / b;
      const fim = somando ? c + 2 * (c - b) : c * (c / b) ** 2;
      expect(exercicio(C, 9).resposta).toMatch(
        new RegExp(`^\\| ${nome} \\| ${somando ? `soma ${c - b}` : `${c / b} vezes`} \\| [^|]+ \\| ${br(fim).replace(".", "\\.")} ms`, "m"),
      );
    }
    const pares = (k: number) => (k * (k - 1)) / 2;
    tem(
      C,
      11,
      `= ${br(pares(200))} pares, ou ${br(pares(200) / 1000)} segundos`,
      `= ${br(pares(2000))} pares, ou ${br(pares(2000) / 1000)} segundos: ${Math.floor(pares(2000) / 60000)} minutos e ${Math.floor(pares(2000) / 1000) % 60} segundos`,
    );
    expect(pares(20000) / 3.6e6).toBeGreaterThan(27);
    tem(
      C,
      12,
      `${98} · 98 = ${br(98 ** 2)} quadrados. Cada um lê 9 pontos: ${br(98 ** 2 * 9)} leituras`,
      `= ${br(51 ** 2)} · ${br(50 ** 2)} = ${br(51 ** 2 * 50 ** 2)}.`,
    );
    tem(C, 13, `Para 30 dias, ${br(soma(ate(30, 1)) / 30)}.`);
    const chuva = exercicio(C, 14)
      .resposta.match(/^\| Chuva \| – \| (.+) \|$/m)![1]!
      .split(" | ")
      .map(Number);
    const acumulado = [0, ...chuva.map((_, i) => soma(chuva.slice(0, i + 1)))];
    tem(
      C,
      14,
      linha("Acumulado", ...acumulado),
      `Do dia 2 ao 4: ${acumulado[4]} − ${acumulado[1]} = ${acumulado[4]! - acumulado[1]!}. Confira: ${chuva.slice(1, 4).join(" + ")} = ${soma(chuva.slice(1, 4))}.`,
      `${br(1000 * 365)} somas`,
      `${br(1000 + 365)} contas`,
    );
    const precos = nums(enunciado(C, 15).match(/crescente: ([^.]+)\./)![1]!);
    const dedos = (vale: number) => {
      let [i, j] = [0, precos.length - 1];
      const somas: number[] = [];
      while (i < j) {
        somas.push(precos[i]! + precos[j]!);
        if (somas.at(-1) === vale) return { somas, par: [precos[i]!, precos[j]!] };
        if (somas.at(-1)! < vale) i++;
        else j--;
      }
      return { somas, par: null };
    };
    tem(
      C,
      15,
      `${dedos(19).par!.join(" + ")} = 19. Achou`,
      `Com um vale de 20: ${dedos(20).somas.slice(0, 3).join(", ")} e ${dedos(20).somas[3]} de novo`,
      `Foram ${dedos(20).somas.length} somas`,
    );
    expect(dedos(20).par).toBeNull();
  });

  it("recursividade", () => {
    const R = "recursividade";
    const apertos = (n: number): number => (n === 1 ? 0 : apertos(n - 1) + n - 1);
    tem(R, 1, `${ate(6).join(" + ")} = ${apertos(6)}.`, `Para 30 pessoas, ${apertos(30)}.`);
    const algarismos = (n: number): number => (n < 10 ? n : algarismos(Math.trunc(n / 10)) + (n % 10));
    tem(R, 2, `999.999 → ${algarismos(999999)} → ${algarismos(algarismos(999999))}.`);
    let chamadas = 0;
    const caminhos = (l: number, c: number): number => (chamadas++, l === 1 || c === 1 ? 1 : caminhos(l - 1, c) + caminhos(l, c - 1));
    for (const l of [1, 2, 3, 4]) tem(R, 4, linha(l, ...[1, 2, 3, 4].map((c) => caminhos(l, c))));
    tem(R, 4, `Resposta: ${caminhos(3, 3)} e ${caminhos(4, 4)}.`);
    const inverter = (n: number): number => (n <= 1 ? 1 : 1 + inverter(n - 2));
    tem(R, 5, `Para 5 elementos, ${inverter(5)}: duas trocas e o caso base. Para 1.000, ${inverter(1000)}.`);
    let [a, b] = nums(enunciado(R, 7).match(/para \((\d+, \d+)\)/)![1]!) as [number, number];
    const produto = a * b;
    const entram: number[] = [];
    for (; b; a *= 2, b = Math.trunc(b / 2)) {
      if (b % 2) entram.push(a);
      tem(R, 7, linha(a, b, b % 2 ? "sim" : "não", b % 2 ? a : "–"));
    }
    expect(soma(entram)).toBe(produto);
    tem(R, 7, `${entram.join(" + ")} = ${produto}, que é 7 · 13`);
    const metades = (n: number): number => (n === 0 ? 1 : 1 + metades(Math.trunc(n / 2)));
    const tres = (n: number) => 1 + Math.ceil(n / 3);
    tem(R, 7, `para 13, são ${metades(13)}. Para 1.000, são ${metades(1000)}.`);
    tem(
      R,
      8,
      `São ${tres(10)}.`,
      `Também são ${metades(10)}.`,
      `${br(tres(1e6))} registros`,
      `São ${metades(1e6)} registros`,
      `${tres(10) - 1} e ${metades(10) - 1} com n = 10`,
    );
    const g = (n: number): number => (n === 0 ? 5 : 2 * g(n - 1) - 3);
    tem(R, 9, `${e(ate(5).map(g))}. A primeira`);
    const chega = ate(30, 1).filter((n) => {
      while (n < 10) n += 3;
      return n === 10;
    });
    tem(R, 10, `\`p\` só para ${e(chega)}.`);
    chamadas = 0;
    const total = caminhos(10, 10);
    tem(R, 11, `${br(chamadas)} chamadas sem a tabela`, `Para juntar ${br(total)} em uma, são ${br(total - 1)}.`);
    const feito = new Map<string, number>();
    chamadas = 0;
    const anotando = (l: number, c: number): number => {
      chamadas++;
      if (l === 1 || c === 1) return 1;
      const chave = `${l},${c}`;
      if (!feito.has(chave)) feito.set(chave, anotando(l - 1, c) + anotando(l, c - 1));
      return feito.get(chave)!;
    };
    expect(anotando(10, 10)).toBe(total);
    tem(R, 11, `Há ${feito.size} pares`, `e ${chamadas} com ela`);
  });

  it("matriz esparsa", () => {
    const M = "matriz-esparsa";
    const inferior = (i: number, j: number) => (i * (i + 1)) / 2 + j;
    for (const k of nums(enunciado(M, 1).split("está em")[1]!)) {
      const i = ate(100)
        .filter((l) => inferior(l, 0) <= k)
        .at(-1)!;
      tem(M, 1, `(${i}, ${k - inferior(i, 0)})`);
    }
    tem(M, 1, linha("Começa em", ...[4, 5, 6, 13, 14].map((i) => inferior(i, 0))));
    tem(M, 2, `O elemento (2, 4) está em 10 + 2 = ${(4 * 5) / 2 + 2}.`, `está em 10 − 1 + 2 = ${2 * 5 - (2 * 1) / 2 + (4 - 2)}.`);
    tem(
      M,
      3,
      `são 6 · 5 / 2 = ${(6 * 5) / 2}, em vez de ${6 ** 2}`,
      `(5, 2) fica em 10 + 2 = ${(5 * 4) / 2 + 2}.`,
      `${br((100 * 99) / 2)} valores no lugar de ${br(100 ** 2)}`,
    );
    tem(M, 4, `Para n = 100, ${br((100 * 101) / 2)} no lugar de`);
    const exemplo = exercicio(M, 4)
      .resposta.match(/\{([\d, ]+)\} e B em \{([\d, ]+)\}, a soma é \{([\d, ]+)\}/)!
      .slice(1)
      .map(nums) as [number[], number[], number[]];
    expect(exemplo[0].map((v, k) => v + exemplo[1][k]!)).toEqual(exemplo[2]);
    const cinco = exercicio(M, 5).resposta;
    const [vet, vezes] = [nums(cinco.match(/vetor é \{([^}]+)\}/)![1]!), nums(cinco.match(/x = \(([^)]+)\)/)![1]!)];
    for (const i of ate(3)) {
      const parcelas = ate(i + 1).map((j) => [vet[inferior(i, j)]!, vezes[j]!] as const);
      tem(M, 5, `linha ${i}: ${parcelas.map(([p, q]) => `${p} · ${q}`).join(" + ")} = ${soma(parcelas.map(([p, q]) => p * q))}`);
    }
    tem(
      M,
      6,
      `| principal | ${ate(5)
        .map((i) => 5 * i + i)
        .join(", ")} |`,
      `| secundária | ${ate(5)
        .map((i) => 5 * i + 4 - i)
        .join(", ")} |`,
    );
    const naFaixa = ate(6).flatMap((i) =>
      ate(6)
        .filter((j) => i - j < 3 && j - i < 2)
        .map((j) => i * 4 + (j - i + 2)),
    );
    const sobras = ate(24).filter((k) => !naFaixa.includes(k));
    tem(
      M,
      7,
      `O vetor tem 6 · 4 = ${6 * 4} posições`,
      `São ${naFaixa.length}, e sobram ${sobras.length}.`,
      `posições ${e(sobras.slice(0, 3))}.`,
      `posição ${sobras[3]}.`,
      `16 + 0 = ${4 * 4 + (2 - 4 + 2)}.`,
    );
    const damas = ate(4).flatMap((i) =>
      ate(4)
        .filter((j) => (i + j) % 2 === 0)
        .map((j) => [i, j] as const),
    );
    tem(
      M,
      8,
      linha("(i, j)", ...damas.map((p) => p.join(","))),
      linha("4i + j", ...damas.map(([i, j]) => 4 * i + j)),
      linha("k", ...damas.map(([i, j]) => Math.trunc((4 * i + j) / 2))),
    );
    expect(damas.map(([i, j]) => Math.trunc((4 * i + j) / 2))).toEqual(ate(8));
    tem(M, 8, `são ${8 ** 2 / 2} posições, e a casa (5, 3) está em 43 / 2 = ${Math.trunc((8 * 5 + 3) / 2)}.`);
    tem(
      M,
      9,
      `São 6 · 2 = ${6 * 2}, no lugar de 36`,
      `O (3, 2) está em 6 + 0 = ${2 * 3 + (2 % 2)}, e o (4, 5), em 8 + 1 = ${2 * 4 + (5 % 2)}.`,
    );
  });

  it("pilhas e filas", () => {
    const P = "pilhas-e-filas";
    const pessoas = [...enunciado(P, 2).matchAll(/([A-Z][a-z]+) (?:chega )?no (?:minuto )?(\d+)/g)].map(
      (m) => [m[1]!, Number(m[2])] as const,
    );
    expect(pessoas).toHaveLength(4);
    let livre = 0;
    const esperas = pessoas.map(([nome, chega]) => {
      const comeca = Math.max(chega, livre);
      livre = comeca + 3;
      tem(P, 2, linha(nome, chega, comeca, livre, comeca - chega));
      return comeca - chega;
    });
    tem(P, 2, `Resposta: ${e(esperas)} minutos, com média de ${br(soma(esperas) / 4)}.`);
    const casas = nums(enunciado(P, 3).match(/^\| Valor \| (.+)$/m)![1]!);
    const [comeco, quantos] = [4, 3];
    const fila = ate(quantos).map((i) => casas[(comeco + i) % 6]!);
    tem(
      P,
      3,
      `o ${fila[0]}, o ${fila[1]} e o ${fila[2]}.`,
      `(4 + 3) % 6 = ${(comeco + quantos) % 6}. O valor novo apaga o ${casas[(comeco + quantos) % 6]}`,
      `(4 + 2) % 6 = ${(comeco + 2) % 6}, e \`quantos\`, para ${quantos - 2}.`,
    );
    const k = 3;
    tem(
      P,
      6,
      `| 4 | ${[...ate(k, 1).reverse(), 4, 5].join(", ")} | vazia |`,
      `| 3 | ${[4, 5, ...ate(k, 1).reverse()].join(", ")} | vazia |`,
    );
    const copias = (n: number, cresce: (c: number) => number) => {
      let [cabe, copiou] = [1, 0];
      for (const tem of ate(n)) if (tem === cabe) [copiou, cabe] = [copiou + tem, cresce(cabe)];
      return copiou;
    };
    tem(
      P,
      8,
      `= ${copias(16, (c) => c + 1)}.`,
      `1 + 2 + 4 + 8 = ${copias(16, (c) => 2 * c)}.`,
      `seriam ${br(copias(1024, (c) => c + 1))} contra ${br(copias(1024, (c) => 2 * c))}.`,
    );
    const chegam = [...exercicio(P, 10).resposta.matchAll(/^\| (\d+) \| \d* ?\| [\d, ]+ \| \d* ?\|$/gm)].map((m) => Number(m[1]));
    expect(chegam).toHaveLength(5);
    const janelas = [2, 3, 4].map((i) => chegam.slice(i - 2, i + 1));
    janelas.forEach((j, i) => tem(P, 10, `| ${j.join(", ")} | ${soma(j)} |`, ...(i ? [`| ${chegam[i + 2]} | ${chegam[i - 1]} |`] : [])));
    tem(P, 10, `${soma(janelas[0]!) / 3}, ${soma(janelas[1]!) / 3} e cerca de ${br(soma(janelas[2]!) / 3, 1)}.`);
    const primeiroErro = (t: string) => {
      const abertos: number[] = [];
      for (const [i, c] of [...t].entries()) {
        if ("([{".includes(c)) abertos.push(i);
        const fecha = ")]}".indexOf(c);
        if (fecha >= 0 && t[abertos.pop() ?? -1] !== "([{"[fecha]) return i;
      }
      return abertos.at(-1) ?? -1;
    };
    for (const t of ["{[()]}", "a[i) = 2", "f(x))", "(a + b"]) tem(P, 11, `| \`${t}\` | ${br(primeiroErro(t))} |`);
    for (const [de, d] of [
      [3725, 5],
      [62, 2],
      [1, 1],
    ] as const) {
      expect(de % 60).toBe(d);
      tem(P, 12, `| ${br(de)} ÷ 60 = ${Math.trunc(de / 60)} | ${de % 60} |`);
    }
    const pastas: string[] = [];
    for (const parte of enunciado(P, 13)
      .match(/`(fotos[^`]+)`/)![1]!
      .split("/")) {
      if (parte === "..") pastas.pop();
      else if (parte !== ".") pastas.push(parte);
      expect(exercicio(P, 13).resposta).toContain(`| ${pastas.join(", ")} |`);
    }
    tem(P, 13, `Resposta: \`${pastas.join("/")}\``);
    const abertos = ["A", "B", "C", "A", "D"].reduce<string[]>((l, x) => [...l.filter((y) => y !== x), x].slice(-3), []);
    tem(P, 14, `Resposta: ${abertos.join(", ")},`);
  });

  it("listas e ponteiros", () => {
    const L = "listas";
    const v = nums(enunciado(L, 1).match(/lista é ([\d, ]+)\d/)![0]);
    const somas = [soma(v), soma(v.slice(0, -1)), soma(v.filter((_, i) => i % 2 === 0))];
    tem(L, 1, `Resposta: ${e(somas)}.`);
    const trilha = nums(exercicio(L, 2).resposta.match(/Em ([\d, ]+), os/)![1]!);
    const degraus = trilha.slice(1).map((x, i) => Math.abs(x - trilha[i]!));
    tem(L, 2, `os degraus são ${e(degraus)}. O maior é ${Math.max(...degraus)}`);
    let [tamanho, movidos] = [8, 0];
    for (const [nome, k] of [
      ["inserir na", 2],
      ["remover a", 0],
      ["inserir na", 8],
      ["remover a", 5],
    ] as const) {
      const move = nome === "inserir na" ? tamanho - k : tamanho - k - 1;
      expect(exercicio(L, 3).resposta).toMatch(new RegExp(`\\| ${nome} posição ${k} \\| ${tamanho} \\| [^|]+ \\| ${move} \\|`));
      movidos += move;
      tamanho += nome === "inserir na" ? 1 : -1;
    }
    tem(L, 3, `Resposta: ${movidos} valores`);
    tem(L, 4, `99 · 100 / 2 = ${br(soma(ate(100)))}.`);
    const [l1, l2] = [
      [2, 5, 8, 12],
      [5, 6, 12, 20],
    ];
    let [i, j, comparou] = [0, 0, 0];
    while (i < 4 && j < 4) {
      comparou++;
      const [p, q] = [l1[i]!, l2[j]!];
      if (p <= q) i++;
      if (q <= p) j++;
    }
    tem(L, 9, `: ${comparou} comparações`, `no exemplo, ${l1.length * l2.length}.`);
    const pulados = (chegada: number[]) => {
      const l: number[] = [];
      return chegada.map((x) => {
        const onde = !l.length || x >= l.at(-1)! ? -1 : l.findIndex((y) => y >= x);
        l.splice(onde < 0 ? l.length : onde, 0, x);
        return Math.max(onde, 0);
      });
    };
    for (const c of enunciado(L, 12).split("chegada: ")[1]!.split(";").map(nums))
      tem(L, 12, linha(c.join(", "), pulados(c).join(", "), soma(pulados(c))));
    tem(L, 12, `Para n = 1.000, são ${br(soma(pulados([1000, ...ate(999, 1)])))} nós`);
    const ordens = <T>(l: T[]): T[][] => (l.length ? l.flatMap((x, a) => ordens(l.filter((_, b) => b !== a)).map((r) => [x, ...r])) : [[]]);
    const servem = ordens([1, 2, 3, 4]).filter((o) => o.indexOf(4) > o.indexOf(2) && o.indexOf(4) > o.indexOf(3));
    tem(L, 13, `Resposta: ${servem.length} ordens`);
    const perto = ate(10).map((p) => Math.min(p, 9 - p));
    tem(
      L,
      14,
      `ou 9 − 7 = ${perto[7]} pelo fim`,
      `as posições custam ${perto.join(", ")}. A soma é ${soma(perto)}, e a média é ${soma(perto) / 10}.`,
      `= ${soma(ate(10))}, e a média é ${br(soma(ate(10)) / 10)}.`,
    );
    const roda = ate(5, 1);
    const passar = (vezes: number) => ate(vezes).forEach(() => roda.push(roda.shift()!));
    passar(7);
    const sai = roda.shift()!;
    passar(1002);
    tem(L, 15, `Resposta: a pessoa ${sai} e, depois, a pessoa ${roda[0]}.`, `4 · 250 + 2`);
    const no = (setas: number) => Math.ceil((4 + 8 * setas) / 8) * 8;
    tem(
      L,
      16,
      `| 1.024 · 4 | ${br(1024 * 4)} |`,
      `| 1.000 · ${no(1)} | ${br(1000 * no(1))} |`,
      `| 1.000 · ${no(2)} | ${br(1000 * no(2))} |`,
      `ou ${br(2048 * 4)} bytes`,
      `usaria ${br(1025 * no(1))}.`,
    );
    tem("ponteiros", 7, `\`a\` vale 9 e \`b\` vale ${9 + 9}.`);
  });

  it("árvores", () => {
    const A = "arvores";
    type No = { v: number; e?: No; d?: No };
    const M: No = { v: 12, e: { v: 7, e: { v: 9 }, d: { v: 2, e: { v: 15 } } }, d: { v: 20, d: { v: 5 } } };
    const pre = (n?: No): number[] => (n ? [n.v, ...pre(n.e), ...pre(n.d)] : []);
    const em = (n?: No): number[] => (n ? [...em(n.e), n.v, ...em(n.d)] : []);
    const pos = (n?: No): number[] => (n ? [...pos(n.e), ...pos(n.d), n.v] : []);
    const niveis = (n?: No): number[][] => {
      const l: number[][] = [];
      for (let agora = n ? [n] : []; agora.length; agora = agora.flatMap((x) => [x.e, x.d].filter((y) => y !== undefined)))
        l.push(agora.map((x) => x.v));
      return l;
    };
    const nomes = new Map(
      [
        [em(M), "em ordem"],
        [niveis(M).flat(), "em largura"],
        [pos(M), "pós-ordem"],
        [pre(M), "pré-ordem"],
      ].map(([l, nome]) => [String(l), nome as string]),
    );
    const pedidos = [...enunciado(A, 2).matchAll(/^- \([abc]\) (.+)$/gm)].map((m) => nomes.get(String(nums(m[1]!)))!);
    tem(A, 2, `Resposta: ${e(pedidos)}.`);
    const altura = ate(10).find((h) => 2 ** (h + 1) - 1 >= 25)!;
    const folhas = ate(25).filter((i) => 2 * i + 1 >= 25).length;
    tem(A, 3, `a altura é ${altura}.`, `${2 ** (altura + 1) - 1} − 25 = ${2 ** (altura + 1) - 1 - 25}.`, `= ${folhas}.`);
    tem(A, 4, linha("Árvore M", ...ate(5).map((k) => niveis(M)[k]?.length ?? 0)));
    const caminhos = (n: No, acima: number[] = []): number[][] => {
      const l = [...acima, n.v];
      const filhos = [n.e, n.d].filter((y) => y !== undefined);
      return filhos.length ? filhos.flatMap((f) => caminhos(f, l)) : [l];
    };
    for (const c of caminhos(M)) tem(A, 5, linha(c.at(-1)!, c.join(", "), soma(c)));
    tem(A, 5, `A resposta é ${Math.max(...caminhos(M).map(soma))}.`);
    tem(A, 6, `em ordem, sai ${em(M).join(", ")}. No espelho dela, sai ${em(M).reverse().join(", ")}:`);
    tem(A, 7, `A raiz devolve ${niveis(M).length}.`, `A altura da árvore M é ${niveis(M).length - 1}.`);
    const [pilha, visita] = [[M], [] as number[]];
    while (pilha.length) {
      const n = pilha.pop()!;
      visita.push(n.v);
      pilha.push(...[n.e, n.d].filter((y) => y !== undefined));
      tem(A, 8, linha(n.v, pilha.map((x) => x.v).join(", ") || "vazia"));
    }
    tem(A, 8, `Resposta: ${visita.join(", ")}.`);
    const inserir = (r: No | undefined, v: number): No =>
      !r ? { v } : v < r.v ? { ...r, e: inserir(r.e, v) } : { ...r, d: inserir(r.d, v) };
    const montar = (l: number[]) => l.reduce<No | undefined>(inserir, undefined)!;
    const formas = [...enunciado(A, 10).matchAll(/^- \(([abc])\) (.+)$/gm)].map(
      (m) => [m[1]!, JSON.stringify(niveis(montar(nums(m[2]!)))) + pre(montar(nums(m[2]!)))] as const,
    );
    const iguais = formas.filter(([, f]) => formas.filter(([, h]) => h === f).length > 1).map(([nome]) => `(${nome})`);
    tem(A, 10, `Resposta: ${iguais.join(" e ")}.`);
    const buscaPossivel = (l: number[]) => {
      let [min, max] = [-Infinity, Infinity];
      return l.slice(0, -1).every((v) => {
        const cabe = v > min && v < max;
        if (l.at(-1)! < v) max = v;
        else min = v;
        return cabe;
      });
    };
    const impossiveis = [...enunciado(A, 11).matchAll(/^- (\([abc]\)) (.+)$/gm)]
      .filter((m) => !buscaPossivel(nums(m[2]!)))
      .map((m) => m[1]);
    tem(A, 11, `Resposta: a ${impossiveis.join()}.`);
    const alto = (n?: No): number => (n ? 1 + Math.max(alto(n.e), alto(n.d)) : -1);
    const avl = (n?: No): boolean => !n || (Math.abs(alto(n.e) - alto(n.d)) <= 1 && avl(n.e) && avl(n.d));
    expect([5, 30, 70].filter((v) => !avl(montar([40, 20, 60, 10, v])))).toEqual([5]);
    tem(A, 12, "Resposta: o 5.");
    const sete = montar(nums(enunciado(A, 13).match(/recebeu ([\d, e]+)/)![1]!));
    tem(
      A,
      13,
      `as duas dão ${em(sete)
        .filter((v) => v !== 40)
        .join(", ")}.`,
    );
    tem(A, 14, `Resposta: ${em(sete).filter((v) => v < 55).length}.`);
    let [aqui, melhor] = [sete as No | undefined, sete.v];
    while (aqui) {
      if (Math.abs(aqui.v - 47) < Math.abs(melhor - 47)) melhor = aqui.v;
      tem(A, 15, linha(aqui.v, Math.abs(aqui.v - 47), melhor));
      aqui = 47 < aqui.v ? aqui.e : aqui.d;
    }
    tem(A, 18, `2²⁰ = ${br(2 ** Math.ceil(Math.log2(1e6)))}`);
    tem(A, 21, `6 − 12 = ${br(8 - 2 - 3 * 4)}.`, `que dá ${8 - (2 - 3 * 4)}.`);
  });

  it("grafos", () => {
    const G = "grafos";
    const arestas = ler(G)
      .match(/^- \*\*G\*\*[^:]*: (.+)\.$/m)![1]!
      .split(", ")
      .map((x) => nums(x) as [number, number]);
    const setasH = ler(G)
      .match(/^- \*\*H\*\*[^:]*: (.+)\.$/m)![1]!
      .split(", ")
      .map((x) => nums(x) as [number, number]);
    const vizinhos = (l: [number, number][], u: number) => l.flatMap(([a, b]) => (a === u ? [b] : b === u ? [a] : [])).sort();
    const distancias = (l: [number, number][], de: number) => {
      const d: Record<number, number> = { [de]: 0 };
      const fila = [de];
      for (const u of fila)
        for (const w of vizinhos(l, u)) {
          if (w in d) continue;
          d[w] = d[u]! + 1;
          fila.push(w);
        }
      return d;
    };
    const pedacos = (l: [number, number][], pontos: number[]) =>
      new Set(pontos.map((p) => Math.min(...Object.keys(distancias(l, p)).map(Number)))).size;
    tem(G, 2, `6 · 5 / 2 = ${(6 * 5) / 2}.`, `6 · 5 = ${6 * 5}.`, `: ${6 ** 2}, todas as casas`, `2⁶ = ${2 ** 6}.`);
    for (const u of ate(5))
      tem(
        G,
        3,
        linha(
          u,
          setasH
            .filter(([a]) => a === u)
            .map((x) => x[1])
            .join(", ") || "vazia",
          setasH
            .filter(([, b]) => b === u)
            .map((x) => x[0])
            .join(", ") || "vazia",
        ),
      );
    const m = (1000 * 1000 - 24 * 1000) / 8;
    tem(
      G,
      4,
      `e m = ${br(m)}.`,
      `Cabem no máximo ${br((1000 * 999) / 2)} arestas. O empate acontece com cerca de ${br((100 * m) / ((1000 * 999) / 2), 0)}%`,
      `${br((1000 * 50) / 2)} arestas, e as listas ocupam ${br(24000 + 8 * 25000)} bytes`,
    );
    const doisPassos = (u: number, v: number) => vizinhos(arestas, u).filter((w) => vizinhos(arestas, w).includes(v)).length;
    tem(
      G,
      5,
      `pelo 1 e pelo 2. São ${doisPassos(0, 3)}.`,
      `só pelo 2. É ${doisPassos(0, 4)}.`,
      `São ${doisPassos(0, 5)}.`,
      `São ${doisPassos(2, 2)}, o grau dele`,
    );
    const sem3 = arestas.filter((x) => !x.includes(3));
    tem(G, 6, `São ${arestas.length - sem3.length}, o grau dele`, `{0, 1, 2, 4}, {5} e {6}: ${pedacos(sem3, [0, 1, 2, 4, 5, 6])}.`);
    const graus = ate(7).map((u) => vizinhos(arestas, u).length);
    tem(
      G,
      7,
      `7 · 6 / 2 = ${(7 * 6) / 2} pares. G tem ${arestas.length}. Sobram ${21 - arestas.length}.`,
      linha("Em G", ...graus),
      linha("No grafo novo", ...graus.map((g) => 6 - g)),
      `A soma da última linha é ${soma(graus.map((g) => 6 - g))}`,
    );
    for (const u of ate(6)) {
      const d = ate(6).map((w) => distancias(arestas, u)[w]!);
      tem(G, 11, linha(u, d.join(", "), Math.max(...d)));
      if (u === 2 || u === 3) expect(soma(d)).toBe(7);
    }
    tem(G, 12, `2¹⁰ = ${br(2 ** 10)} vezes`);
    const todos = pedacos(arestas, ate(7));
    const fazemFalta = arestas.filter(
      (x) =>
        pedacos(
          arestas.filter((y) => y !== x),
          ate(7),
        ) > todos,
    );
    tem(G, 13, `G tem ${todos} pedaços`, `Resposta: ${fazemFalta.map((x) => x.join("–")).join(" e ")}.`);
    const trilhas = enunciado(G, 14)
      .split("trilhas: ")[1]!
      .split(". ")[0]!
      .split(/, | e /)
      .map((x) => nums(x) as [number, number]);
    const p = pedacos(trilhas, ate(10));
    tem(
      G,
      14,
      `São ${p}.`,
      `Para passar de ${p} a 1, são ${p - 1}.`,
      `Existem ${trilhas.length} trilhas, e sobra ${trilhas.length - (10 - p)}.`,
    );
    const dias = nums(enunciado(G, 15).match(/levam ([\d, e]+) dias/)![1]!);
    const comeca = (u: number): number => Math.max(0, ...setasH.filter(([, b]) => b === u).map(([a]) => comeca(a) + dias[a]!));
    for (const u of ate(5))
      expect(exercicio(G, 15).resposta).toMatch(
        new RegExp(`^\\| ${u} \\| [^|]+ \\| ${comeca(u)} \\| ${dias[u]} \\| ${comeca(u) + dias[u]!} \\|`, "m"),
      );
    tem(
      G,
      15,
      `Resposta: ${Math.max(...ate(5).map((u) => comeca(u) + dias[u]!))} dias. Uma pessoa sozinha levaria ${dias.join(" + ")} = ${soma(dias)}.`,
    );
    const vistas = ["000"];
    const mudar = (s: string, quais: number[]) => [...s].map((c, i) => (quais.includes(i) ? 1 - Number(c) : c)).join("");
    for (const s of vistas)
      for (const botao of [
        [0, 1],
        [1, 2],
      ])
        if (!vistas.includes(mudar(s, botao))) vistas.push(mudar(s, botao));
    expect(vistas).not.toContain("111");
    tem(G, 16, `alcança ${vistas.length} situações: ${e(vistas)}.`);
    const choques = [...enunciado(G, 17).matchAll(/([A-E])–([A-E])/g)].map((x) => [x[1]!, x[2]!] as const);
    const horario: Record<string, number> = {};
    for (const d of "ABCDE")
      horario[d] = [1, 2, 3, 4, 5].find((h) => !choques.some((c) => c.includes(d) && horario[c[0] === d ? c[1] : c[0]] === h))!;
    for (const h of [1, 2, 3]) tem(G, 17, linha(h, [..."ABCDE"].filter((d) => horario[d] === h).join(" e ")));
    const pesos = [...enunciado(G, 18).matchAll(/(\d) – (\d) \((\d)\)/g)].map((x) => x.slice(1).map(Number) as [number, number, number]);
    expect(pesos).toHaveLength(6);
    const d = ate(5).map((u) => (u === 4 ? 0 : Infinity));
    const saiu: number[] = [];
    while (saiu.length < 5) {
      const u = ate(5)
        .filter((x) => !saiu.includes(x))
        .sort((x, y) => d[x]! - d[y]!)[0]!;
      saiu.push(u);
      for (const [x, y, w] of pesos)
        for (const [de, para] of [
          [x, y],
          [y, x],
        ] as const)
          if (de === u) d[para] = Math.min(d[para]!, d[u]! + w);
      tem(G, 18, linha(u, ...d.map((x) => (x === Infinity ? "∞" : x))));
    }
    tem(G, 18, `A ordem de saída é ${saiu.join(", ")}.`, `= ${d[0]}.`);
  });

  it("heaps", () => {
    const H = "heaps";
    const B = nums(ler(H).match(/^\| Valor \| (.+)$/m)![1]!);
    const subir = (heap: number[], onde: number) => {
      let trocas = 0;
      for (let i = onde; i && heap[i]! > heap[(i - 1) >> 1]!; i = (i - 1) >> 1, trocas++)
        [heap[i], heap[(i - 1) >> 1]] = [heap[(i - 1) >> 1]!, heap[i]!];
      return trocas;
    };
    const remover = (heap: number[]) => {
      const sai = heap[0]!;
      const ultimo = heap.pop()!;
      if (heap.length) heap[0] = ultimo;
      for (let i = 0; ;) {
        const f = [2 * i + 1, 2 * i + 2].filter((x) => x < heap.length).sort((x, y) => heap[y]! - heap[x]!)[0];
        if (f === undefined || heap[f]! <= heap[i]!) return sai;
        [heap[i], heap[f]] = [heap[f]!, heap[i]!];
        i = f;
      }
    };
    const sobe = [22];
    while (sobe.at(-1)) sobe.push((sobe.at(-1)! - 1) >> 1);
    tem(
      H,
      1,
      `Resposta: ${e(sobe)}; não tem filhos; casa ${ate(40).find((i) => 2 * i + 1 >= 40)}.`,
      `São ${sobe.length - 1} trocas`,
      `2 × 22 + 1 = ${2 * 22 + 1}`,
    );
    const apagado = nums(enunciado(H, 2).match(/^\| Valor \| (.+)$/m)![1]!);
    const [min, max] = [Math.max(apagado[2]!, apagado[3]!), apagado[0]!];
    tem(H, 2, `de ${min} a ${max}: ${max - min + 1} possibilidades`);
    const nova = (v: number) => {
      const heap = [...B, v];
      return { trocas: subir(heap, 7), heap };
    };
    for (const [faixa, pontas, casa] of [
      ["até 35", [1, 35], 7],
      ["de 36 a 80", [36, 80], 3],
      ["de 81 a 95", [81, 95], 1],
      ["96 ou mais", [96, 500], 0],
    ] as const) {
      const [t1, t2] = pontas.map((v) => nova(v).trocas);
      expect(t1).toBe(t2);
      tem(H, 3, linha(faixa, t1!, casa));
    }
    tem(H, 3, `abaixo do 95: ${nova(85).heap.join(", ")}.`);
    const heap = [...B];
    const saem = [remover(heap)];
    tem(H, 4, `| ${heap.join(", ")} |`);
    while (saem.at(-1) !== 60) saem.push(remover(heap));
    tem(H, 4, `${e(saem)}. O 60`, `Resposta: ${saem.length} remoções`);
    const umPorUm = [1, 2, 3].reduce<number[]>((l, v) => (l.push(v), subir(l, l.length - 1), l), []);
    tem(H, 7, `(a) dá ${umPorUm.join(", ")}, e (b) dá 3, 2, 1`);
    let cordas = nums(enunciado(H, 9).match(/cordas de ([\d, e]+) metros/)![1]!);
    const juntar = (ordena: boolean) => {
      let l = [...cordas];
      const custos: number[] = [];
      while (l.length > 1) {
        if (ordena) l.sort((x, y) => x - y);
        const nova = l[0]! + l[1]!;
        if (ordena) tem(H, 9, `| ${l[0]} e ${l[1]} | ${nova} |`);
        custos.push(nova);
        l = [nova, ...l.slice(2)];
      }
      return `${custos.join(" + ")} = ${soma(custos)}`;
    };
    tem(H, 9, `Custo total: ${juntar(true)}.`, `custaria ${juntar(false)}.`);
    cordas = [];
    const agendas = [
      [9, 14, 18],
      [10, 11],
      [8, 20],
    ];
    tem(
      H,
      11,
      `Resposta: ${e(
        agendas
          .flat()
          .sort((x, y) => x - y)
          .slice(0, 4),
      )}.`,
    );
    const tira = [...B];
    tira[1] = 96;
    subir(tira, 1);
    tem(H, 12, `Ele sobe: ${tira.join(", ")};`);
    remover(tira);
    tem(H, 12, `e o 50 desce: ${tira.join(", ")}.`);
    const vistos: number[] = [];
    for (const v of [5, 1, 8, 3]) {
      vistos.push(v);
      const l = [...vistos].sort((x, y) => x - y);
      const corte = Math.ceil(l.length / 2);
      expect(exercicio(H, 13).resposta).toContain(`| ${v} | ${l.slice(0, corte).join(", ")} | ${l.slice(corte).join(", ")}`);
      expect(exercicio(H, 13).resposta).toMatch(new RegExp(`^\\| ${v} \\|.*\\| ${l[corte - 1]} \\|$`, "m"));
    }
  });

  it("ordenação", () => {
    const O = "introducao-a-ordenacao";
    const V = nums(ler(O).match(/o vetor é \*\*([\d ]+)\*\*/)![1]!);
    const metodos = {
      Bolha(v: number[]) {
        const passadas: { v: number[]; comparou: number; trocou: number }[] = [];
        for (let fim = v.length - 1; fim > 0; fim--) {
          let trocou = 0;
          for (let i = 0; i < fim; i++) {
            if (v[i]! <= v[i + 1]!) continue;
            [v[i], v[i + 1]] = [v[i + 1]!, v[i]!];
            trocou++;
          }
          passadas.push({ v: [...v], comparou: fim, trocou });
          if (!trocou) break;
        }
        return passadas;
      },
      Seleção: (v: number[]) =>
        ate(v.length - 1).map((i) => {
          const menor = v.indexOf(Math.min(...v.slice(i)), i);
          const trocou = Number(menor !== i);
          [v[i], v[menor]] = [v[menor]!, v[i]!];
          return { v: [...v], comparou: v.length - 1 - i, trocou };
        }),
      Inserção: (v: number[]) => comPasso(v, 1),
      Shell: (v: number[]) => [4, 1].flatMap((h) => comPasso(v, h)),
    };
    function comPasso(v: number[], h: number) {
      return ate(v.length - h, h).map((i) => {
        const pivo = v[i]!;
        let [j, comparou, trocou] = [i, 0, 0];
        for (; j >= h; j -= h, trocou++) {
          comparou++;
          if (v[j - h]! <= pivo) break;
          v[j] = v[j - h]!;
        }
        v[j] = pivo;
        return { v: [...v], comparou, trocou };
      });
    }
    const total = (l: { comparou: number; trocou: number }[], o: "comparou" | "trocou") => soma(l.map((x) => x[o]));
    const [bolha, selecao, insercao] = [metodos.Bolha([...V]), metodos.Seleção([...V]), metodos.Inserção([...V])];
    bolha.forEach((p, i) => tem(O, 1, linha(i + 1, p.v.join(" "), p.comparou, p.trocou)));
    tem(O, 1, `${total(bolha, "comparou")} comparações e ${total(bolha, "trocou")} trocas`);
    selecao.forEach((p) => tem(O, 2, `| ${p.v.join(" ")} | ${p.comparou} |`));
    tem(O, 2, `${total(selecao, "comparou")} comparações e só ${total(selecao, "trocou")} trocas`);
    insercao.forEach((p, i) => tem(O, 3, `| ${V[i + 1]} |`, `| ${p.v.join(" ")} | ${p.comparou} |`));
    tem(O, 3, `Total: ${total(insercao, "comparou")} comparações`);
    const oito = nums(enunciado(O, 4).match(/Ordene ([\d ]+) com/)![1]!);
    const v = [...oito];
    const [quatro, um] = [comPasso(v, 4), comPasso(v, 1)];
    const andou = [total(quatro, "trocou"), total(um, "trocou")] as const;
    tem(
      O,
      4,
      `→ ${quatro.at(-1)!.v.join(" ")}`,
      `termina: ${v.join(" ")}.`,
      `só com a inserção: ${total(metodos.Inserção([...oito]), "trocou")};`,
      `${andou[0]} no passo 4 e ${andou[1]} no passo 1, ${andou[0] + andou[1]} ao todo`,
    );
    for (const n of nums(enunciado(O, 5).split("para")[1]!)) {
      const passos = [1];
      while (passos[0]! < Math.trunc(n / 3)) passos.unshift(3 * passos[0]! + 1);
      tem(O, 5, `${n}: n/3 = ${Math.trunc(n / 3)}.`, `Passos: ${passos.join(", ")}.`);
    }
    tem(O, 7, `= ${br((2000 * 1999) / 2)}.`);
    for (const [nome, metodo] of Object.entries(metodos))
      tem(O, 8, linha(nome, total(metodo(ate(8, 1)), "comparou"), total(metodo(ate(8, 1).reverse()), "comparou")));
    const inversoes = V.flatMap((x, i) =>
      V.slice(i + 1)
        .filter((y) => y < x)
        .map((y) => `(${x}, ${y})`),
    );
    for (const par of inversoes) tem(O, 9, par);
    tem(O, 9, `São ${inversoes.length}.`);
    const alunos = [...exercicio(O, 11).resposta.matchAll(/([A-Z][a-z]+) \((\d), nota (\d+)\)/g)].map((x) => ({
      nome: x[1]!,
      turma: Number(x[2]),
      nota: Number(x[3]),
    }));
    const porNota = [...alunos].sort((x, y) => y.nota - x.nota);
    const porTurma = [...porNota].sort((x, y) => x.turma - y.turma);
    tem(O, 11, linha("Por nota", porNota.map((x) => x.nome).join(", ")), linha("Por turma", porTurma.map((x) => x.nome).join(", ")));
    const repete = nums(enunciado(O, 14).match(/Dado ([\d ]+)/)![1]!);
    const unicos = [...new Set(repete)].sort();
    tem(
      O,
      14,
      `Resultado: ${unicos
        .map((x) => `${x} aparece ${repete.filter((y) => y === x).length}`)
        .map((t) => t + (t.endsWith(" 1") ? " vez" : " vezes"))
        .join(", ")}. Sem repetidos: ${unicos.join(" ")}.`,
    );
    tem(O, 15, `Resposta: ${[...V].sort((x, y) => x - y)[1]}.`);
    const economiza = 1000 / 2 - Math.ceil(Math.log2(1000));
    tem(
      O,
      16,
      `até ${Math.ceil(Math.log2(1000))};`,
      `perto de ${br(1000 ** 2 / 4)}.`,
      `cerca de ${economiza}.`,
      `≈ ${Math.round(1000 ** 2 / 4 / economiza / 10) * 10} buscas`,
    );
  });

  it("ponteiros, passo a passo", () => {
    const P = "ponteiros";
    let idade = Number(enunciado(P, 4).match(/idade = (\d+)/)![1]);
    idade = 30;
    tem(P, 4, `Agora \`idade\` vale ${idade}.`, `grava em \`idade\`: ${idade + 1}.`, `continua ${idade + 1}.`);
    tem(P, 6, "os dois guardam 3", "`x` vale 8 e `y` continua 3.");
    const [soma5, a, b] = nums(enunciado(P, 8)).slice(1) as [number, number, number];
    const b1 = b + (a + soma5);
    const b2 = b1 + (b1 + soma5);
    tem(P, 8, `vira ${a + soma5}. `, `${b} + ${a + soma5} = ${b1},`, `continua ${a}.`, `${b1} + ${b1 + soma5} = ${b2}.`);
    const v = nums(enunciado(P, 11).match(/\{([^}]+)\}/)![1]!);
    const p = Number(enunciado(P, 11).match(/v \+ (\d+)/)![1]);
    tem(P, 11, `a) ${v[p]}, ${v[p + 2]} e ${v[p - 1]}.`, `b) ${p}.`);
    const nome = enunciado(P, 13).match(/nome\[\] = "([^"]+)"/)![1]!;
    tem(P, 13, `tem ${nome.length + 1} posições: as ${nome.length} letras e o zero final`);
    const palavra = enunciado(P, 14).match(/"([^"]+)"/)![1]!;
    tem(P, 14, `| \`s + 4\` | \`${palavra.slice(4)}\` |`, `| \`*(s + 4)\` | \`${palavra[4]}\` |`, `| \`s[7]\` | \`${palavra[7]}\` |`);
    const subida = (l: number[]) => {
      let [comeco, melhor, tamanho] = [0, 0, 0];
      l.forEach((x, i) => {
        if (i && x <= l[i - 1]!) comeco = i;
        if (i - comeco + 1 > tamanho) [melhor, tamanho] = [comeco, i - comeco + 1];
      });
      return [melhor, tamanho] as const;
    };
    const [longa, curta] = [...exercicio(P, 18).resposta.matchAll(/Em \{([^}]+)\}/g)].map((m) => subida(nums(m[1]!)));
    tem(P, 18, `começa na posição ${longa![0]} e tem ${longa![1]} horas`, `posição ${curta![0]} e tamanho ${curta![1]}.`);
    tem(P, 21, `dão ${[10, 20, 30].concat([5, 15]).join(", ")}. O último vai para a posição 3 + 1 = ${3 + 1}`);
    tem(P, 22, `são ${"bolo".length} letras e ${"bolo".length + 1} posições`);
    const turmas = nums(enunciado(P, 23).match(/têm ([\d, e]+) alunos/)![1]!);
    tem(
      P,
      23,
      `${turmas.join(" + ")} = ${soma(turmas)};`,
      `teria ${turmas.length * Math.max(...turmas)} lugares, e só ${soma(turmas)}`,
      ...turmas.map((t, i) => linha(i, soma(turmas.slice(0, i)), t)),
    );
    tem(P, 24, `aponta para a posição ${turmas[0]! + turmas[1]!},`);
  });

  it("tipos abstratos de dados", () => {
    const T = "tipos-abstratos-de-dados";
    const horas = ate(24).map((h) => ({ 8: 3, 9: 5 })[h] ?? 0);
    tem(T, 4, `São ${horas.filter(Boolean).length} posições com valor, e as outras ${horas.filter((x) => !x).length} são zero`);
    const ganha = ate(12, 1)
      .filter((t) => t * 16 < 11 * 8)
      .at(-1)!;
    tem(
      T,
      5,
      `1.001 · 8 = ${br(1001 * 8)} bytes`,
      `2 · 16 = ${2 * 16} bytes`,
      `ocupa ${11 * 8} bytes. Com ${ganha} termos, a forma curta ocupa ${ganha * 16} e ainda ganha. Com ${ganha + 1}, ocupa ${(ganha + 1) * 16} e perde`,
    );
    const dia = 24 * 60;
    const relogio = (m: number) =>
      [Math.floor((((m % dia) + dia) % dia) / 60), (((m % dia) + dia) % dia) % 60].map((x) => String(x).padStart(2, "0")).join(":");
    expect(enunciado(T, 6)).toContain(relogio(23 * 60 + 50 + 25));
    tem(T, 6, `de 0 a ${br(dia - 1)}. Um dia tem 24 · 60 = ${br(dia)}`, `leva a ${br(dia + 10 - 30)}, que é ${relogio(10 - 30)}.`);
    const medidas = exercicio(T, 7)
      .resposta.match(/Com ([^:]+): menor/)![1]!
      .split(/, | e /)
      .map((x) => Number(x.replace(",", ".")));
    expect(medidas).toHaveLength(4);
    tem(
      T,
      7,
      `menor ${br(Math.min(...medidas))}, maior ${br(Math.max(...medidas))} e média ${br(soma(medidas))} / 4 = ${br(soma(medidas) / 4)}.`,
    );
    const operacoes: [string, number, number][] = [
      ["deslocar(-10)", 2 - 10, 8 - 10],
      ["encolher(3)", 2 + 3, 8 - 3],
      ["encolher(4)", 2 + 4, 8 - 4],
      ["mudarInicio(9)", 9, 8],
    ];
    for (const [nome, inicio, fim] of operacoes) {
      const resto = exercicio(T, 8).resposta.split(`| \`${nome}\` | [${br(inicio)}, ${br(fim)}] | `)[1];
      expect(resto, nome).toMatch(inicio <= fim ? /^(sempre|sim)/ : /^não/);
    }
    const cores = ["verde", "amarelo", "vermelho"];
    const segundo = 1000 % (30 + 5 + 25);
    tem(
      T,
      9,
      `dão ${Math.trunc(100 / 3)} voltas completas e mais ${100 % 3}: ${cores[(2 + 100) % 3]}.`,
      `1.000 por 60 é ${segundo}, e o vermelho vai do ${30 + 5} ao ${59}: ${segundo < 30 ? cores[0] : segundo < 35 ? cores[1] : cores[2]}.`,
    );
    for (const [x, y] of [
      [25, 23],
      [25, 24],
      [26, 24],
      [24, 10],
    ] as const)
      tem(T, 12, `| ${x} a ${y} | ${Math.max(x, y) >= 25 && Math.abs(x - y) >= 2 ? "sim" : "não"}`);
    let decimo = 0;
    const mdc = (x: number, y: number): number => (y ? mdc(y, x % y) : x);
    const fracoes = ate(10, 1).map((i) => {
      decimo += 0.1;
      const d = mdc(i, 10);
      return i === 10 ? "1" : `${i / d}/${10 / d}`;
    });
    tem(
      T,
      13,
      `dá ${String(decimo).replace(".", ",")}, e`,
      fracoes.join(", "),
      `denominador ${br([2, 3, 5, 7, 11].reduce((x, y) => x * y))}.`,
    );
    expect(decimo).not.toBe(1);
    tem(
      T,
      14,
      `3 · 5 = ${3 * 5}, e 2 · 7 = ${2 * 7}.`,
      `${[[3, 7] as const, [2, 5] as const].sort(([a, b], [c, d]) => c * b - a * d)[0]!.join("/")} é a maior`,
    );
    const vezes = (p: [string, number][], q: [string, number][]) => {
      const r = new Map<string, number>();
      for (const [l1, c1] of p)
        for (const [l2, c2] of q) r.set([...(l1 + l2)].sort().join(""), (r.get([...(l1 + l2)].sort().join("")) ?? 0) + c1 * c2);
      return Object.fromEntries([...r].filter(([, c]) => c));
    };
    const um = vezes(
      [
        ["x", 1],
        ["", 2],
      ],
      [
        ["x", 1],
        ["", -2],
      ],
    );
    const outro = vezes(
      [
        ["x", 1],
        ["y", 1],
      ],
      [
        ["x", 1],
        ["y", 1],
      ],
    );
    expect(Object.keys(um).sort()).toEqual(["", "xx"]);
    expect([um.xx, outro.xx, outro.yy]).toEqual([1, 1, 1]);
    tem(T, 15, `resultado: x² − ${-um[""]!}.`, `= x² + ${outro.xy}xy + y².`);
    const letras = (t: string) => [...t].reduce((bits, l) => bits | (1 << (l.charCodeAt(0) - 97)), 0);
    const quantas = (bits: number) => bits.toString(2).replaceAll("0", "").length;
    tem(
      T,
      16,
      `1 + 2 + 8.192 = ${br(letras("banana"))}.`,
      `A união das duas tem ${quantas(letras("banana") | letras("cabana"))} letras, as mesmas de`,
    );
    expect(letras("banana") | letras("cabana")).toBe(letras("cabana"));
    const testes: [string, number, number][] = [
      ["10:00 mais 30 minutos", 600, 30],
      ["23:50 mais 25 minutos", 1430, 25],
      ["00:10 menos 30 minutos", 10, -30],
      ["12:00 mais 3.000 minutos", 720, 3000],
    ];
    for (const [nome, agora, m] of testes) {
      const certo = (((agora + m) % dia) + dia) % dia;
      const uma = agora + m > dia - 1 ? agora + m - dia : agora + m < 0 ? agora + m + dia : agora + m;
      const versoes = [agora + m, (agora + m) % dia, uma].map((x) => (x === certo ? "passa" : "falha"));
      tem(T, 17, linha(nome, relogio(agora + m), ...versoes));
    }
  });

  it("os que se resolvem por busca em todos os casos", () => {
    const pares = [
      [0, 1],
      [0, 2],
      [0, 3],
      [1, 2],
      [1, 3],
      [2, 3],
    ];
    const possiveis = new Set(
      ate(64).map((bits) =>
        ate(4)
          .map((v) => pares.filter((p, i) => (bits >> i) & 1 && p.includes(v)).length)
          .sort()
          .join(),
      ),
    );
    for (const [, letra, graus] of enunciado("grafos", 1).matchAll(/\(([abcd])\) ([\d, ]+)/g)) {
      const l = nums(graus!);
      tem(
        "grafos",
        1,
        `(${letra}) ${possiveis.has([...l].sort().join()) ? "Sim" : "Não"}.`,
        ...(letra === "d" ? [] : [soma(l) % 2 ? `A soma é ${soma(l)}. Cada` : `A soma é ${soma(l)}, `]),
      );
    }
    const ordens = (l: number[]): number[][] =>
      l.length ? l.flatMap((x) => ordens(l.filter((y) => y !== x)).map((r) => [x, ...r])) : [[]];
    const heaps = ordens(ate(7, 1)).filter((h) => h.every((x, i) => !i || h[(i - 1) >> 1]! > x));
    const terceiro = [...new Set(heaps.map((h) => h.indexOf(5)))].sort();
    tem("heaps", 14, `Resposta: nas casas ${terceiro[0]} a ${terceiro.at(-1)}.`, `olhar ${terceiro.length} valores`);
    const achados = ate(10).flatMap((x) =>
      ate(10)
        .filter((y) => {
          const [pilha, tela] = [[4, x], [] as number[]];
          tela.push(pilha.pop()!);
          pilha.push(1, y);
          tela.push(pilha.pop()!);
          return tela.join() === "6,9" && pilha.join() === "4,1";
        })
        .map((y) => [x, y] as const),
    );
    expect(achados).toHaveLength(1);
    tem("pilhas-e-filas", 1, `Resposta: X = ${achados[0]![0]} e Y = ${achados[0]![1]}.`);
    const antes = nums(exercicio("listas", 6).enunciado.match(/([\d, ]+) vira/)![1]!);
    expect(enunciado("listas", 6)).toContain(`vira **${[antes.at(-1), ...antes.slice(0, -1)].join(", ")}**`);
  });
});
