/* gabaritos-seguranca-da-informacao.test.ts — as respostas com conta de Segurança da Informação, refeitas a partir do enunciado. */
import { describe, expect, it } from "vitest";
import { br, conferir, type Caso } from "./gabaritos";

const confere = (capitulo: string, casos: Caso[]) => conferir("seguranca-da-informacao", capitulo, casos);
const MEIA_HORA = 0.5;

describe("Os gabaritos de Segurança da Informação", () => {
  it("a cópia de quinta e a volta depois da queda", () => {
    confere("as-defesas-do-dia-a-dia", [
      [
        3,
        ([, porDia]) => {
          const dias = ["domingo", "segunda", "terça", "quarta", "quinta"].indexOf("quinta");
          return [`**${dias * porDia!} GB, os ${{ 4: "quatro" }[dias]} dias acumulados**`];
        },
      ],
    ]);
    confere("e-se-parar-tudo", [
      [1, ([servidor, banco]) => [`**não: continuam em ${br(servidor! + banco! + MEIA_HORA)} horas**`]],
      [2, ([banco, internet]) => [`**em ${br(Math.max(banco!, internet!) + MEIA_HORA)} horas**`]],
      [
        3,
        ([minutos, servidor, banco]) => {
          expect(minutos! / 60).toBe(servidor);
          return [`**em ${br(servidor! + banco! + MEIA_HORA)} hora**`];
        },
      ],
    ]);
  });

  it("chaves em pares, o RSA de brinquedo e o valor de um cuidado", () => {
    confere("o-cadeado-e-a-assinatura", [
      [
        8,
        ([pessoas]) => {
          let pares = 0;
          for (let a = 0; a < pessoas!; a++) for (let b = a + 1; b < pessoas!; b++) pares++;
          return [`**${pares} chaves**`, `bastam ${pessoas} pares`];
        },
      ],
      [9, ([expoente, modulo, mensagem]) => [`**${mensagem! ** expoente! % modulo!}, que é o resto da divisão por ${modulo}**`]],
    ]);
    confere("o-que-vale-a-pena-proteger", [
      [
        4,
        ([a, b, c, media]) => {
          expect((a! + b! + c!) / 3).toBe(media);
          return [`Vale a pior nota: ${Math.max(a!, b!, c!)}`];
        },
      ],
    ]);
    confere("quanto-risco-da-para-aceitar", [
      [
        7,
        ([custa, antes, depois]) => {
          const poupa = antes! - depois!;
          return [`**pela média, ${poupa > custa! ? "sim" : "não"}: gasta ${br(custa!)} para poupar ${br(poupa)}**`];
        },
      ],
    ]);
  });
});
