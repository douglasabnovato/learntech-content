/* gabaritos-ler-em-ingles.test.ts — as poucas respostas com conta de Ler em Inglês, refeitas a partir do enunciado. */
import { describe, it } from "vitest";
import { conferir } from "./gabaritos";

describe("Os gabaritos de Ler em Inglês", () => {
  it("itens por página, palavras conhecidas e semanas de leitura", () => {
    conferir("ler-em-ingles", "ler-documentacao-em-ingles", [
      [
        4,
        ([padrao, maximo, pede]) => [`**vêm até ${padrao}, e ${pede} ${pede! > maximo! ? "não pode" : "pode"}**`, `O máximo é ${maximo}.`],
      ],
    ]);
    conferir("ler-em-ingles", "um-livro-curto-em-outra-lingua", [
      [1, ([palavras, novas, folga]) => [100 * (1 - novas! / palavras!) >= folga! ? "**sim**" : "**ainda não**"]],
      [7, ([paginas, porDia, dias]) => [`**em ${{ 5: "cinco" }[paginas! / porDia! / dias!]} semanas**`]],
    ]);
  });
});
