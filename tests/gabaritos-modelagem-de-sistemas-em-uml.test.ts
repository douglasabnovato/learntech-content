/* gabaritos-modelagem-de-sistemas-em-uml.test.ts — as respostas com conta de Modelagem de Sistemas em UML, refeitas a partir do enunciado. */
import { describe, expect, it } from "vitest";
import { br, conferir, type Caso } from "./gabaritos";

const confere = (capitulo: string, casos: Caso[]) => conferir("modelagem-de-sistemas-em-uml", capitulo, casos);

describe("Os gabaritos de Modelagem de Sistemas em UML", () => {
  it("pacotes, devolução, regras citadas e prazo", () => {
    confere("do-modelo-ao-projeto", [
      [
        4,
        (_, enunciado) => {
          const [, pede, tem] = enunciado.match(/pedido é (\d+) do L1, que tem (\d+)/)!.map(Number);
          return [`**o L1 fica com ${tem! - pede!}, e não há empréstimo**`];
        },
      ],
      [6, ([deve, traz]) => [`**se os ${traz! - deve!} a mais viram doação`]],
      [
        7,
        (_, enunciado) => {
          const [regras, casos] = enunciado.split("Os casos de uso citam") as [string, string];
          const [de, ate] = [...regras.matchAll(/R(\d)/g)].map((m) => Number(m[1]));
          const falta = Array.from({ length: ate! - de! + 1 }, (_, i) => `R${de! + i}`).filter((r) => !casos.includes(r));
          return [`**a ${falta.join(" e a ")} não está em nenhum caso, e ninguém chama \`descartar\`**`];
        },
      ],
    ]);
    confere("do-pedido-ao-modelo", [
      [
        5,
        ([menos, mais, itens, pacotes]) => {
          const cabe = (n: number) => n >= menos! && n <= mais!;
          return [`**o desenho ${cabe(itens!) ? "aceita" : "recusa"}, e a R2 ${cabe(itens! * pacotes!) ? "permite" : "proíbe"}**`];
        },
      ],
      [
        7,
        ([, levou, prazo, dia, seguinte]) => {
          const pode = (hoje: number) => (hoje <= levou! + prazo! ? "pode" : "não");
          return [`**no dia ${dia}, ${pode(dia!)}; no ${seguinte}, ${pode(seguinte!)}**`];
        },
      ],
    ]);
  });

  it("quanto do tempo a tarefa funciona", () => {
    const HORAS = 30 * 24;
    const par = (p: number) => 1 - (1 - p) ** 2; // só para se os dois pararem
    confere("onde-isso-roda", [
      [
        4,
        ([nos, porCento]) => {
          const [um, todos] = [porCento! / 100, (porCento! / 100) ** nos!];
          return [
            `**cerca de ${br(100 * todos, 0)}% do tempo; para umas ${br((1 - todos) * HORAS, 0)} horas em 30 dias**`,
            `pararia ${br((1 - um) * HORAS)} horas`,
          ];
        },
      ],
      [
        5,
        ([, porCento]) => {
          const p = porCento! / 100;
          return [`**o par funciona ${br(100 * par(p))}% do tempo, e a tarefa, cerca de ${br(100 * p * par(p) * p, 0)}%**`];
        },
      ],
      [
        6,
        ([, juntos, porCento]) => {
          const p = porCento! / 100;
          expect(100 * par(p)).toBeCloseTo(juntos!, 6);
          return [`**perto de ${br(100 * p * par(p) ** 2, 0)}%: agora quem limita é o balcão**`];
        },
      ],
    ]);
  });
});
