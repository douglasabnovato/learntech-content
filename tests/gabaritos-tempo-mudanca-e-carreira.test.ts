/* gabaritos-tempo-mudanca-e-carreira.test.ts — as respostas de Tempo, Mudança e Carreira, refeitas a partir do enunciado. */
import { describe, expect, it } from "vitest";
import { br, conferir, type Caso } from "./gabaritos";

const confere = (capitulo: string, casos: Caso[]) => conferir("tempo-mudanca-e-carreira", capitulo, casos);
const soma = (lista: number[]) => lista.reduce((a, b) => a + b, 0);
const media = (lista: number[]) => soma(lista) / lista.length;
/* Quem tem a maior soma; "empate" quando são iguais. */
const ganha = (a: number, b: number, nomeA: string, nomeB: string) => (a === b ? "empate" : a > b ? nomeA : nomeB);

describe("Os gabaritos de Tempo, Mudança e Carreira", () => {
  it("a ideia que já existia: sobra, porcentagem e hora", () => {
    confere("a-ideia-que-ja-existia", [
      [4, ([molhos, usa, pacote]) => [`**${br(molhos! * pacote! - molhos! * usa!)} etiquetas`]],
      [
        5,
        ([gente, voltaram]) => {
          const pct = (n: number, todos: number) => br((100 * n) / todos, 0);
          return [
            `**${pct(voltaram!, gente! + 1)}% ou perto de ${pct(voltaram! + 1, gente! + 1)}%`,
            `“${voltaram} de ${gente}”, e não “${pct(voltaram!, gente!)}%”`,
          ];
        },
      ],
      [6, ([folhas, preco, material, horas]) => [`**R$ ${br((folhas! * preco! - material!) / horas!, 2)} por hora`]],
    ]);
  });

  it("a mudança: minutos a mais e listas que se cruzam", () => {
    confere("ninguem-pediu-esta-mudanca", [
      [
        4,
        ([antes, min, depois, minNovo]) => {
          const mais = depois! * minNovo! - antes! * min!;
          return [`**${mais} minutos, ou ${Math.floor(mais / 60)} horas e ${mais % 60} minutos**`];
        },
      ],
      [
        5,
        ([min, pedidos, de, para, refazer]) => {
          const folga = (de! - para!) * refazer! - min! * pedidos!;
          return [`**${folga > 0 ? "sim" : "não"}, por ${Math.abs(folga)} minutos`];
        },
      ],
      [
        6,
        ([caderno, computador, nosDois]) => {
          const todos = caderno! + computador! - nosDois!;
          expect(todos).toBeGreaterThan(Math.max(caderno!, computador!)); // nenhuma das listas tem todos
          return [`**${todos} pedidos`];
        },
      ],
    ]);
  });

  it("o dia: média, o que cabe e as horas livres", () => {
    confere("o-dia-nao-cabe", [
      [
        4,
        (v) => {
          const entregas = v.slice(-3); // antes delas vem "as três últimas"
          return [`umas ${br(media(entregas))} horas`, `chegou a ${Math.max(...entregas)}`, `na de ${Math.max(...entregas)}`];
        },
      ],
      [
        5,
        ([livre, ...tarefas]) => {
          let sobra = livre!;
          let cabem = 0;
          while (cabem < tarefas.length && tarefas[cabem]! <= sobra) sobra -= tarefas[cabem++]!;
          return [{ 3: "as três primeiras" }[cabem]!, `sobram ${sobra} minutos**`];
        },
      ],
      [
        6,
        ([trabalha], enunciado) => {
          const paradas = [...enunciado.matchAll(/(\d+)h(\d+)?/g)].map((m) => Number(m[1]) + Number(m[2] ?? 0) / 60);
          expect(paradas).toHaveLength(4);
          const livres = trabalha! - media(paradas);
          return [`umas ${Math.floor(livres)} horas${livres % 1 === 0.5 ? " e meia" : ""} por dia**`];
        },
      ],
      [
        9,
        ([tarefas, livres]) => {
          expect(tarefas!).toBeGreaterThan(livres!);
          return ["**sobra trabalho"];
        },
      ],
    ]);
  });

  it("o que a tela conta: pesos, notas e quem é recusado", () => {
    confere("o-que-a-tela-conta-de-voce", [
      [
        4,
        ([pAmostra, pEntrevista, qAmostra, qEntrevista, amostra, entrevista, outra]) => {
          const vence = (peso: number) =>
            ganha(pAmostra! * peso + pEntrevista! * entrevista!, qAmostra! * peso + qEntrevista! * entrevista!, "P", "Q");
          return [`**${vence(amostra!)} com peso ${amostra}; ${vence(outra!)} com peso ${outra}**`];
        },
      ],
      [
        5,
        (v) => {
          const [um, outro] = [v.slice(-8, -4), v.slice(-4)];
          const abertura = (notas: number[]) => Math.max(...notas) - Math.min(...notas);
          expect([media(um), abertura(um)]).toEqual([media(outro), 0]);
          expect(abertura(outro)).toBe(4);
          return ["**não"];
        },
      ],
      [
        6,
        ([todos, dia, recusouDia, noite, recusouNoite]) => {
          expect(dia! + noite!).toBe(todos);
          const [erroDia, erroNoite] = [(100 * recusouDia!) / dia!, (100 * recusouNoite!) / noite!];
          const total = (100 * (recusouDia! + recusouNoite!)) / todos!;
          return [
            `**${br(total)}% no total, ${br(erroDia)}% de dia e ${br(erroNoite)}% à noite**`,
            `erra ${br(erroNoite / erroDia)} vezes mais`,
          ];
        },
      ],
    ]);
  });

  it("para onde eu vou: pesos, a nota que falta e semanas", () => {
    confere("para-onde-eu-vou-daqui", [
      [
        4,
        ([, , gostoA, salarioA, gostoB, salarioB, gosto, salario, outro]) => {
          const vence = (peso: number) => ganha(gostoA! * gosto! + salarioA! * peso, gostoB! * gosto! + salarioB! * peso, "A", "B");
          expect(vence(salario!)).toBe("empate");
          return ["**primeiro empatam", `ganha o emprego ${vence(outro!)}**`];
        },
      ],
      [
        5,
        ([x, y, vezes, menor, maior]) => {
          const notas = Array.from({ length: maior! - menor! + 1 }, (_, i) => menor! + i);
          const passa = notas.filter((n) => y! + vezes! * n > x!);
          const empata = notas.filter((n) => y! + vezes! * n === x!);
          return [`**com ${passa.join(" ou ")}; com ${empata.join(", ")}, empata**`];
        },
      ],
      [6, ([curso, horas, outras]) => [`**${curso! / horas!} semanas, ou ${curso! / outras!} com ${outras} horas**`]],
      [9, ([vagas, formados]) => [`**de ${formados! / vagas!} para ${(2 * formados!) / vagas!} pessoas por vaga**`]],
    ]);
  });

  it("quem paga a conta: prazo e tempo dos outros", () => {
    confere("quem-paga-a-conta-da-decisao", [
      [
        4,
        ([mes, descarte, equipamento, atual, curto, longo]) => {
          const melhor = (meses: number) => ganha(mes! + descarte! + equipamento! / meses, atual!, "o atual", "o novo");
          return [`**em ${curto} meses, ${melhor(curto!)}; em ${longo}, ${melhor(longo!)}**`];
        },
      ],
      [
        5,
        ([quantos, poupa, gasta]) => {
          const aMais = quantos! * (gasta! - poupa!);
          expect(aMais).toBeGreaterThan(0);
          return [`**não: gastam-se ${aMais} minutos a mais**`];
        },
      ],
    ]);
  });
});
