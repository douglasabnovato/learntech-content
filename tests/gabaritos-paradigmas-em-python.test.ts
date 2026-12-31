/* gabaritos-paradigmas-em-python.test.ts — as respostas com conta de Paradigmas em Python, refeitas a partir do enunciado.
   O Python das páginas não é executado aqui: cada conta é refeita em TypeScript. */
import { describe, expect, it } from "vitest";
import { br, conferir, type Caso } from "./gabaritos";

const confere = (capitulo: string, casos: Caso[]) => conferir("paradigmas-em-python", capitulo, casos);
const python = (lista: number[]) => `[${lista.join(", ")}]`;

describe("Os gabaritos de Paradigmas em Python", () => {
  it("a ficha copiada, o laço que terminou, o desconto e os quadrados", () => {
    confere("a-conta-longe-do-mundo", [
      [3, (_, enunciado) => [`**\`${[...enunciado.matchAll(/'idade': (\d+)/g)].map((m) => m[1]).join(" ")}\``]],
      [5, (_, enunciado) => [`que terminou em ${Number(enunciado.match(/range\((\d+)\)/)![1]) - 1}**`]],
      [6, ([porCento]) => [`que ainda vale ${porCento}**`, `1.990 centavos viram ${br(1990 * (1 - porCento! / 100))}.`]],
      [
        7,
        ([quantos, final]) => {
          const achados: number[] = [];
          for (let n = 1; achados.length < quantos!; n++) if ((n * n) % 10 === final) achados.push(n * n);
          return [`: ${achados.slice(0, -1).join(", ")} e ${achados.at(-1)}**`];
        },
      ],
    ]);
  });

  it("divisão com negativo, núcleos e cópias", () => {
    confere("a-etiqueta-e-o-valor", [
      [
        4,
        (_, enunciado) => {
          const [, a, b] = enunciado.match(/`(-?\d+) \/\/ (-?\d+)`/)!.map(Number);
          const inteiro = Math.floor(a! / b!); // o // arredonda para baixo
          return [`**\`${inteiro}\` e \`${a! - inteiro * b!}\`**`];
        },
      ],
    ]);
    confere("o-contador-que-perde-visitas", [
      [
        2,
        ([segundos, divide, nucleos]) => {
          const parte = (segundos! * divide!) / 100;
          const tempo = (n: number) => segundos! - parte + parte / n;
          expect(tempo(1000) - (segundos! - parte)).toBeLessThan(0.01);
          return [`**${tempo(nucleos!)} segundos com quatro núcleos; pouco mais de ${segundos! - parte} com mil**`];
        },
      ],
    ]);
    confere("o-mesmo-problema-de-tres-jeitos", [
      [3, () => [`**${br(Array.from({ length: 1000 }, (_, i) => i).reduce((a, b) => a + b, 0))} saldos copiados**`]],
      [
        6,
        (_, enunciado) => {
          const [, vezes, lista] = enunciado.match(/n \* (\d+), (\[.+?\])/)!;
          return [`**\`${python((JSON.parse(lista!) as number[]).map((n) => n * Number(vezes)))} []\``];
        },
      ],
    ]);
  });

  it("extremos, chamadas e semanas", () => {
    let chamadas = 0;
    const vistos = new Set<number>();
    const fib = (n: number): number => (chamadas++, vistos.add(n), n < 2 ? n : fib(n - 1) + fib(n - 2));
    confere("uma-caixa-dentro-da-outra", [
      [
        4,
        (_, enunciado) => {
          const lista = JSON.parse(enunciado.match(/extremos\((\[.+?\])\)/)![1]!) as number[];
          return [`extremos(${python(lista)})`, `que dá ${Math.min(...lista)} e ${Math.max(...lista)}.`];
        },
      ],
      [5, () => [`Com 8, 6 e 10, ela devolve ${((8 + 6 + 10) / 3).toFixed(1)}.`]],
      [
        7,
        ([ate]) => {
          fib(ate!);
          return [`**${vistos.size} valores, de 0 a ${ate}, em vez de ${br(chamadas)} chamadas**`];
        },
      ],
      [
        8,
        () => {
          const semanas = (dias: number): number => (dias < 7 ? 0 : 1 + semanas(dias - 7));
          expect(semanas(21)).toBe(3);
          return [`10 dias dão ${semanas(10)} semana completa`];
        },
      ],
    ]);
  });
});
