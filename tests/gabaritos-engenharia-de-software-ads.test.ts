/* gabaritos-engenharia-de-software-ads.test.ts — as respostas com conta de Engenharia de Software (ADS), refeitas a partir do enunciado. */
import { describe, expect, it } from "vitest";
import { br, conferir, type Caso } from "./gabaritos";

const confere = (capitulo: string, casos: Caso[]) => conferir("engenharia-de-software-ads", capitulo, casos);
const versao = (enunciado: string) =>
  enunciado
    .match(/`(\d+)\.(\d+)\.(\d+)`/)!
    .slice(1)
    .map(Number) as [number, number, number];

describe("Os gabaritos de Engenharia de Software (ADS)", () => {
  it("o número da versão e a busca pela mudança culpada", () => {
    confere("guardar-cada-versao", [
      [
        3,
        (_, enunciado) => {
          const [quebra, novidade, conserto] = versao(enunciado);
          return [`**\`${quebra}.${novidade}.${conserto + 1}\`, se foi um conserto; \`${quebra}.${novidade + 1}.0\`, se é uma novidade**`];
        },
      ],
      [4, (_, enunciado) => [`**\`${versao(enunciado)[0] + 1}.0.0\``]],
      [
        6,
        ([mudancas]) => {
          let testes = 0;
          for (let sobram = mudancas!; sobram > 1; sobram = Math.ceil(sobram / 2)) testes++;
          return [`**uns ${testes} testes**`];
        },
      ],
    ]);
  });

  it("o peso dos riscos", () => {
    confere("o-que-pode-dar-errado", [
      [
        3,
        ([chance1, dias1, chance2, dias2]) => {
          const [um, dois] = [chance1! * dias1!, chance2! * dias2!];
          return [`**o ${dois > um ? "segundo" : "primeiro"}, com peso ${br(Math.max(um, dois))}**`];
        },
      ],
      [4, ([, ...pesos]) => [`**${br(pesos.reduce((a, b) => a + b, 0))} dias`]],
    ]);
  });

  it("o prazo, a folga e o ponto de empate", () => {
    confere("por-que-projetos-atrasam", [
      [3, ([telas, novas, banco, prazo]) => [`**não: vira ${prazo! - telas! + Math.max(novas!, banco!)} dias**`]],
      [4, ([termina, preciso]) => [`**${preciso! - termina!} dias`]],
    ]);
    const trabalho = 20; // "vinte dias de trabalho"
    confere("que-caminho-seguir", [
      [
        1,
        ([entregas, mostrar], enunciado) => {
          expect(enunciado).toContain("vinte dias de trabalho");
          const cada = trabalho / entregas! + mostrar!;
          return [`**${entregas! * cada} dias sem engano e ${(entregas! + 1) * cada} com engano**`];
        },
      ],
      [
        2,
        ([uma, umaPorP, , quatro, quatroPorP]) => {
          const p = (quatro! - uma!) / (umaPorP! - quatroPorP!);
          return [`**com p = ${br(p)}, ou ${br(100 * p)}% de chance**`];
        },
      ],
      [3, () => [`**no dia ${trabalho / 4 + 1}, alguém`, `antes do dia ${trabalho + 1}`]],
    ]);
  });

  it("a beirada dos testes e as voltas curtas", () => {
    confere("testar-para-achar-o-erro", [
      [1, ([limite]) => [`**nenhum, ${limite! - 1}, ${limite} e a tentativa do ${limite! + 1}º**`]],
      [
        3,
        ([teto, primeiro, segundo]) => {
          const cobra = (dias: number) => Math.min(teto!, dias - 7); // 7 dias de guarda sem cobrar
          expect([cobra(primeiro! - 1), cobra(primeiro!), cobra(segundo!), segundo! - 7]).toEqual([teto! - 1, teto, teto, teto! + 1]);
          return [`**${primeiro} é o primeiro dia em que se chega ao teto, e ${segundo}, o primeiro em que ele segura**`];
        },
      ],
    ]);
    confere("trabalhar-em-voltas-curtas", [
      [1, ([, dias]) => [`**no dia ${dias}, se for a primeira**`, `nos dias ${2 * dias!} e ${3 * dias!}`]],
      [2, ([terminaPorDia, andamento]) => [`**${andamento! / terminaPorDia!} dias, em média**`]],
      [6, (v) => [`**que ${Math.max(...v.slice(0, 4))} foi o melhor, e não o normal**`]],
    ]);
  });
});
