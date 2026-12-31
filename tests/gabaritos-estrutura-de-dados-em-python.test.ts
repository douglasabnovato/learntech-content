/* gabaritos-estrutura-de-dados-em-python.test.ts — as respostas com conta de Estrutura de Dados em Python, refeitas a partir do enunciado.
   O Python das páginas não é executado aqui: cada estrutura é refeita em TypeScript. */
import { describe, expect, it } from "vitest";
import { br, conferir, exercicio, numeros, type Caso } from "./gabaritos";

const ED = "estrutura-de-dados-em-python";
const confere = (capitulo: string, casos: Caso[]) => conferir(ED, capitulo, casos);
const ate = (n: number) => Array.from({ length: n }, (_, i) => i);
const soma = (lista: number[]) => lista.reduce((a, b) => a + b, 0);
/* "Mil" vem escrito no enunciado, e `numeros` não o lê. */
const mil = (enunciado: string) => (/(?<!\p{L} )(?<!\p{L})mil(?!\p{L})/iu.test(enunciado) ? 1000 : NaN);

describe("Os gabaritos de Estrutura de Dados em Python", () => {
  it("passos, cópias e comparações, somados um a um", () => {
    confere("a-etiqueta-que-leva-direto", [[4, (_, enunciado) => [`**${br(soma(ate(mil(enunciado))))} na lista`]]]);
    confere("a-fila-que-anda-inteira", [
      [2, ([pessoas]) => [`${pessoas! - 1} + ${pessoas! - 2} + … + 1 + 0 = **${soma(ate(pessoas!))} passos**`]],
      [4, (_, enunciado) => [`**${br(soma(ate(mil(enunciado))))} cópias**`]],
    ]);
  });

  it("onde o valor cabe na lista em ordem", () => {
    const esquerda = (lista: number[], x: number) => lista.filter((v) => v < x).length;
    const direita = (lista: number[], x: number) => lista.filter((v) => v <= x).length;
    const abrir = "abrir-a-lista-no-meio";
    const limites = numeros(exercicio(ED, abrir, 4).enunciado).slice(0, 4);
    confere(abrir, [
      [
        1,
        (v) => {
          const [lista, a, b] = [v.slice(0, 3), v[3]!, v[4]!];
          expect(esquerda(lista, a)).toBe(direita(lista, a));
          return [
            `**para o ${a}, ${esquerda(lista, a)} nas duas. Para o ${b}, ${esquerda(lista, b)} na esquerda e ${direita(lista, b)} na direita**`,
          ];
        },
      ],
      [
        4,
        (v) => {
          const [precos, ficou] = [v.slice(4, 8), v[8]!];
          return [`**${precos[direita(limites, ficou)]} reais, em vez de ${precos[esquerda(limites, ficou)]}**`];
        },
      ],
      [
        5,
        (testou) => {
          expect(testou.every((h) => esquerda(limites, h) === direita(limites, h))).toBe(true);
          return [`**não: faltam ${limites.slice(0, -1).join(", ")} e ${limites.at(-1)}**`, `um valor acima de ${limites.at(-1)}`];
        },
      ],
      [
        7,
        ([olhadas]) => {
          let metades = 0;
          while (2 ** metades < 1e6) metades++;
          expect(metades).toBe(olhadas);
          return [`2²⁰ é ${br(2 ** metades)}`];
        },
      ],
    ]);
  });

  it("a fila de duas pontas", () => {
    confere("entrar-e-sair-pelas-duas-pontas", [
      [
        1,
        (v, enunciado) => {
          const fila = v.slice(0, 3);
          const pedidos = [...enunciado.split("na ordem")[1]!.matchAll(/`(\w+)`/g)].map((m) => m[1]);
          const sai = pedidos.map((p) => (p === "pop" ? fila.pop() : fila.shift()));
          return [`**primeiro o ${sai[0]}, depois o ${sai[1]}, e por fim o ${sai[2]}**`];
        },
      ],
      [
        2,
        ([a, b, c, cabem, atras, frente]) => {
          const depois = [a, b, c, atras].slice(-cabem!);
          return [`**\`[${depois.join(", ")}]\`, e depois \`[${[frente, ...depois].slice(0, cabem).join(", ")}]\`**`];
        },
      ],
      [
        3,
        (_, enunciado) => {
          const letras = enunciado.match(/\[(.+?)\]/)![1]!.split(", ");
          return [`**fica \`[${[letras.at(-1), ...letras.slice(0, -1)].join(", ")}]\`**`];
        },
      ],
    ]);
  });

  it("os armários: a mesma fileira repetida e a conta do lugar", () => {
    const python = (lista: unknown) => JSON.stringify(lista).replaceAll(",", ", ");
    const LARGURA = 6; // "4 fileiras de 6 armários", no exercício 4
    confere("nove-armarios-tres-de-verdade", [
      [
        1,
        ([colunas, fileiras]) => {
          const parede = Array<object[]>(fileiras!).fill(ate(colunas!).map(() => ({})));
          return [`**${new Set(parede.flat()).size} armários de verdade**`, `mostre ${parede.flat().length}`];
        },
      ],
      [
        2,
        ([vezes, , poe]) => {
          const a = Array<number[]>(vezes!).fill([]);
          a[0]!.push(poe!);
          return [`**\`${python(a)}\`**`];
        },
      ],
      [
        3,
        ([vezes, , poe]) => {
          const a = Array<number[]>(vezes!).fill([]);
          a[0] = [poe!];
          return [`**\`${python(a)}\`**`];
        },
      ],
      [4, ([fileiras, colunas]) => [`**\`parede[${fileiras! - 1}][${colunas! - 1}]\`**, e não \`parede[${fileiras}][${colunas}]\``]],
      [5, ([fileiras, colunas]) => [`**em \`f * ${colunas} + c\`**`, `= ${(fileiras! - 1) * colunas! + colunas! - 1}.`]],
      [6, ([, lugar]) => [`**fileira ${Math.floor(lugar! / LARGURA)}, coluna ${lugar! % LARGURA}**`]],
    ]);
  });

  it("as fichas do balcão e o heap", () => {
    const idas = (cabem: number, pedidos: number[]) => {
      let [balcao, fundo] = [[] as number[], 0];
      for (const p of pedidos) {
        if (!balcao.includes(p)) fundo++;
        balcao = [...balcao.filter((x) => x !== p), p].slice(-cabem);
      }
      return fundo;
    };
    const cabem = numeros(exercicio(ED, "o-bilhete-que-aponta-o-proximo", 4).enunciado)[0]!;
    confere("o-bilhete-que-aponta-o-proximo", [
      [4, ([, ...pedidos]) => [`**${idas(cabem, pedidos)} idas**`]],
      [5, (pedidos) => [`**${idas(cabem, pedidos)} idas**`]],
    ]);
    confere("que-caixa-usar", [
      [
        4,
        (h) => {
          const serve = h.every((v, i) => i === 0 || h[(i - 1) >> 1]! <= v);
          const emOrdem = h.every((v, i) => i === 0 || h[i - 1]! <= v);
          return [`**${serve ? "serve" : "não serve"}, e ${emOrdem ? "" : "não "}está em ordem**`];
        },
      ],
    ]);
  });
});
