/* gabaritos-sistemas-de-informacao-e-sociedade.test.ts — as respostas de Sistemas de Informação e Sociedade, refeitas a partir do enunciado. */
import { describe, expect, it } from "vitest";
import { br, conferir, type Caso } from "./gabaritos";

const confere = (capitulo: string, casos: Caso[]) => conferir("sistemas-de-informacao-e-sociedade", capitulo, casos);
const soma = (lista: number[]) => lista.reduce((a, b) => a + b, 0);

describe("Os gabaritos de Sistemas de Informação e Sociedade", () => {
  it("a cheia: média, voluntários e minutos do aviso", () => {
    confere("a-mesma-cheia-quatro-perguntas", [
      [
        4,
        (v) => {
          const casas = v.slice(-3); // antes delas vem "duas casas"
          const media = soma(casas) / casas.length;
          expect(casas).not.toContain(media); // nenhuma casa levou isso
          return [`**${br(media)} minutos`];
        },
      ],
      [5, ([casas, min, radio]) => [`**${(casas! * min!) / radio!} voluntários, cada um com ${radio! / min!} casas**`]],
    ]);
    confere("o-caderno-o-radio-e-o-computador", [
      [2, ([numero]) => ["**é só um dado", `“${numero} °C`]],
      [
        4,
        ([ler, caderno, procura, ligar, novo]) => [
          `**${ler! + caderno! + procura! + novo!} minutos, contra ${ler! + caderno! + procura! + ligar!} de antes**`,
          `Os ${caderno! + procura!} dos combinados`,
        ],
      ],
      [5, ([ler, , , ligar]) => [`**${ler! + ligar!} minutos`]],
      [6, ([ler, ligar]) => [`**${ler! + ligar!} minutos`]],
      [7, ([antes, agora, horas, rua]) => [`**${(rua! - agora!) / ((agora! - antes!) / horas!)} horas`]],
    ]);
  });

  it("o aparelho: carbono e energia", () => {
    confere("o-aparelho-tem-antes-e-depois", [
      [1, ([faz, usa, anos]) => [`**${faz! / anos! + usa!} kg por ano, contra ${faz! / 2 + usa!} se durar 2**`]],
      [2, ([poupa, faz, suja]) => [`**${br(faz! / (poupa! * suja!))} ano`, `Com 0,1 kg por kWh, seriam ${br(faz! / (poupa! * 0.1))} anos`]],
      [3, ([watts, horas]) => [`**${br((watts! * horas!) / 1000)} kWh`]],
    ]);
  });

  it("os números que contam e escondem", () => {
    confere("o-formulario-pergunta-quem-voce-e", [
      [4, ([total, outros]) => [`**o número escondido, que é ${total! - outros!}**`]],
      [5, ([casas]) => [`**não: o grupo junto continua com ${casas! + 0}**`]],
    ]);
    confere("o-que-os-numeros-contam-e-escondem", [
      [
        1,
        ([falhaA, casasA, falhaB, casasB]) => {
          const vezes = falhaA! / casasA! / (falhaB! / casasB!);
          return [`**na rua ${vezes > 1 ? "A" : "B"}, com o ${{ 2: "dobro" }[vezes]} da taxa**`];
        },
      ],
      [
        2,
        (v) => {
          const [total, cartaz] = v.slice(-2);
          const taxa = (100 * soma(v.slice(0, -2))) / total!;
          expect(Math.floor(taxa)).toBe(cartaz); // cortou; arredondando, seria 77
          return [`**${br(taxa)}%: o cartaz cortou a casa decimal**`];
        },
      ],
      [3, ([casas]) => [`uma casa muda quase ${Math.ceil(100 / casas!)} pontos**`]],
      [
        4,
        ([, cima1, baixo1, cima2, baixo2, taxaCima, taxaBaixo]) => {
          const taxa = (cima: number, baixo: number) => (cima * taxaCima! + baixo * taxaBaixo!) / 100;
          expect(taxa(cima1!, baixo1!)).toBe(taxa(cima2!, baixo2!));
          return [`**${taxa(cima1!, baixo1!)}% nos dois grupos: a distância some**`];
        },
      ],
      [
        5,
        (v) => {
          const [cima1, baixo1, cima2, baixo2, taxaBaixo, taxaCima] = v.slice(-6);
          const taxa = (cima: number, baixo: number) => (cima * taxaCima! + baixo * taxaBaixo!) / 100;
          const [um, dois] = [taxa(cima1!, baixo1!), taxa(cima2!, baixo2!)];
          return [`**${um}% e ${dois}%: a distância cresce para ${um - dois} pontos**`];
        },
      ],
    ]);
  });

  it("a fila das mensagens, as espécies e a chuva", () => {
    confere("o-que-precisa-estar-de-pe", [
      [
        4,
        ([porSegundo, mensagens]) => {
          const segundos = mensagens! / porSegundo!;
          return [`**${segundos} segundos, ou ${{ 2.5: "dois minutos e meio" }[segundos / 60]}**`];
        },
      ],
      [5, ([, porSegundo, mensagens]) => [`**não: ela espera a fila, uns ${mensagens! / porSegundo!} segundos**`]],
    ]);
    const diferentes = (pes: number[]) => 1 - soma(pes.map((n) => (n / soma(pes)) ** 2));
    confere("o-rio-tambem-faz-parte", [
      [
        2,
        ([especies, cada]) => {
          const chance = diferentes(Array<number>(especies!).fill(cada!));
          return [`**1 − ${br(1 - chance)} = ${br(chance)}, ou metade das vezes**`];
        },
      ],
      [
        3,
        ([, especies, pes, cada, alface, outra]) => {
          const [uma, duas] = [Array<number>(especies!).fill(cada!), [alface!, ...Array<number>(especies! - 1).fill(outra!)]];
          expect([soma(uma), soma(duas)]).toEqual([pes, pes]);
          return [`**na primeira: ${br(diferentes(uma), 3)}, contra ${br(diferentes(duas), 3)} na segunda**`];
        },
      ],
      [4, ([area, mm]) => [`**${br(area! * mm!)} litros, ou ${br((area! * mm!) / 1000)} metros cúbicos**`]],
    ]);
  });

  it("o erro do sistema e o preço de sair", () => {
    confere("quando-o-sistema-erra-com-alguem", [
      [
        2,
        ([ganhou, limite]) => {
          expect(12_000 / 12).toBeGreaterThan(limite!);
          return [ganhou! / 12 < limite! ? "**não aponta" : "**aponta", `a média seria ${br(12_000 / 12)}`];
        },
      ],
      [4, ([contestaram, aceitas]) => [`**que ${br((100 * aceitas!) / contestaram!)}% de quem contestou`]],
    ]);
    confere("quem-tem-escolha", [
      [4, ([outro, sair, meses]) => [`**R$ ${outro! + sair! / meses!} por mês; olhando só um ano, seriam R$ ${outro! + sair! / 12}**`]],
      [
        5,
        ([outro, sair, meses, atual]) => {
          const folga = atual! - (outro! + sair! / meses!);
          return [`**${folga > 0 ? "sim" : "não"}, por R$ ${Math.abs(folga)} a cada mês**`];
        },
      ],
    ]);
  });
});
