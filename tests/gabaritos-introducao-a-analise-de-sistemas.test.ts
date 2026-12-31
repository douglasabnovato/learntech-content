/* gabaritos-introducao-a-analise-de-sistemas.test.ts — as respostas com conta de Introdução à Análise de Sistemas refeitas a partir do enunciado e dos dados do capítulo. */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { br, conferir, numeros, type Caso } from "./gabaritos";

const DISCIPLINA = "introducao-a-analise-de-sistemas";
const confere = (capitulo: string, casos: Caso[]) => conferir(DISCIPLINA, capitulo, casos);
const resumo = (capitulo: string) =>
  fs.readFileSync(path.resolve(__dirname, `../content/learn-tech/disciplinas-paginas/${DISCIPLINA}/${capitulo}/resumo.md`), "utf8");
const soma = (l: number[]) => l.reduce((s, x) => s + x, 0);
const ate = (n: number, inicio = 0) => Array.from({ length: n }, (_, i) => i + inicio);
/* As células de uma linha de tabela, sem o nome dela. */
const linha = (texto: string, nome: string) => texto.match(new RegExp(`^\\| ${nome} \\| (.+) \\|$`, "m"))![1]!.split(" | ");
const porCento = (p: number, casas = 0) => `${br(100 * p, casas)}%`;

describe("Os gabaritos de Introdução à Análise de Sistemas", () => {
  it("filas, chamados e custos", () => {
    const tempo = (atende: number, chegam: number) => 60 / (atende - chegam);
    confere("a-fila-nao-avisa-antes-de-explodir", [
      [1, ([atende, chegam]) => [`60 ÷ (${atende} − ${chegam}) = **${tempo(atende!, chegam!)}** minutos`]],
      [
        2,
        ([linhas, comeco, cada]) => {
          const [juntas, uma] = [comeco! + linhas! * cada!, linhas! * (comeco! + cada!)];
          return [
            `${comeco} + ${linhas! * cada!} = **${juntas}** segundos`,
            `${br(linhas! * comeco!)} + ${linhas! * cada!} = **${br(uma)}**`,
          ];
        },
      ],
      [
        3,
        ([antes, chegam, depois]) => [
          `De 60 ÷ ${antes! - chegam!} = ${tempo(antes!, chegam!)} para 60 ÷ ${depois! - chegam!} = **${tempo(depois!, chegam!)}**. Ficar ${porCento(depois! / antes! - 1)} mais rápido`,
        ],
      ],
      [4, ([horas]) => [`**${horas} horas**`]],
      [5, ([gigas, megas]) => [`${br((gigas! * 1000) / megas!)} segundos, ou **${br((gigas! * 1000) / megas! / 60, 0)} minutos**`]],
    ]);
    const IMPRESSORA = "a-impressora-parou-de-novo";
    const chamados = ["impressora", "senha", "lentidão", "rede", "outros"].map((c) => linha(resumo(IMPRESSORA), c).map(Number));
    const [vezes, , minutos] = chamados[0]!;
    confere(IMPRESSORA, [
      [2, ([impacto, urgencia]) => [`${impacto} + ${urgencia} − 1 = **${impacto! + urgencia! - 1}**`]],
      [
        4,
        () => {
          const [todos, total] = [soma(chamados.map((c) => c[0]!)), soma(chamados.map((c) => c[0]! * c[1]!))];
          return [`${minutos} ÷ ${br(total)} = **${porCento(minutos! / total)}**, com ${porCento(vezes! / todos)} dos chamados.`];
        },
      ],
      [
        5,
        ([horas]) => {
          const meses = horas! / (minutos! / 60);
          expect(meses > 1 && meses < 1.5).toBe(true);
          return [`Gastam-se ${br(minutos! / 60)} horas por mês`, "**um mês e meio**"];
        },
      ],
    ]);
    const COMPRAR = "comprar-adaptar-ou-fazer";
    const [assinar, adaptar] = ["assinar um pronto", "adaptar um livre"].map((s) =>
      linha(resumo(COMPRAR), s).map((c) => numeros(c)[0]!),
    ) as [number[], number[]];
    confere(COMPRAR, [
      [
        1,
        ([meses, pessoas]) => [
          `${br(assinar[0]!)} + ${pessoas} × ${assinar[1]} × ${meses} = **${br(assinar[0]! + pessoas! * assinar[1]! * meses!)}**`,
        ],
      ],
      [
        2,
        ([pessoas]) => {
          const porMes = pessoas! * assinar[1]!;
          return [
            `Assinar custa ${br(porMes)} por mês. (${br(adaptar[0]!)} − ${br(assinar[0]!)}) ÷ (${br(porMes)} − ${adaptar[1]}) = **${(adaptar[0]! - assinar[0]!) / (porMes - adaptar[1]!)}**`,
          ];
        },
      ],
      [
        3,
        ([meses]) => {
          const fixo = adaptar[0]! + adaptar[1]! * meses!;
          const paga = (p: number) => assinar[0]! + assinar[1]! * meses! * p;
          const pessoas = ate(100).find((p) => paga(p) > fixo)!;
          return [
            `Adaptar custa ${br(fixo)}. ${br(assinar[0]!)} + ${br(assinar[1]! * meses!)} × pessoas passa disso com **${pessoas}** pessoas: ${br(paga(pessoas))}.`,
          ];
        },
      ],
    ]);
  });

  it("nove depois da vírgula, mudanças e códigos", () => {
    const NOVE = "quanto-vale-um-nove";
    const pecas = resumo(NOVE)
      .match(/^> (0,\d+(?: × 0,\d+)+) = /m)![1]!
      .split(" × ")
      .map((p) => numeros(p)[0]!);
    confere(NOVE, [
      [
        1,
        ([promete, dias]) => {
          const [falha, total] = [1 - promete! / 100, dias! * 24 * 60];
          return [`${br(falha)} × ${br(total)} = **${br(falha * total)}** minutos, ou ${br((falha * total) / 60)} horas`];
        },
      ],
      [2, (v) => [`0,999⁴ = **${porCento((v.at(-1)! / 100) ** 4, 1)}**`]],
      [
        3,
        () => {
          const resto = pecas.filter((p) => p !== Math.min(...pecas));
          return [
            `${resto.map((p) => br(p)).join(" × ")} = **${porCento(
              resto.reduce((a, b) => a * b),
              1,
            )}**`,
          ];
        },
      ],
      [
        4,
        ([fora, objetivo]) => {
          const margem = (1 - objetivo! / 100) * 30 * 24 * 60;
          return [`${br(margem)} − ${fora} = **${br(margem - fora!)}** minutos`];
        },
      ],
    ]);
    const visitas = ate(1000, 1).find((n) => 1 - 0.99 ** n >= 0.95)!;
    confere("quem-mexeu", [
      [1, (_, texto) => [`= **${porCento(1 - (1 - Number(texto.match(/(\d+)%/)![1]) / 100) ** 5)}**`]],
      [2, (_, texto) => [`= **${porCento(1 - 0.99 ** Number(texto.match(/a (\d+) visitas/)![1]))}**`]],
      [3, () => [`cerca de **${visitas}**. A regra prática é 3 dividido pela chance: ${3 * 100}.`]],
    ]);
    const digito = (codigo: string) => {
      const parcelas = [...codigo].reverse().map((a, i) => [Number(a), i + 2] as const);
      const total = soma(parcelas.map(([a, p]) => a * p));
      const d = 11 - (total % 11);
      return {
        conta: `${parcelas.map(([a, p]) => `${a} × ${p}`).join(" + ")} = ${total}`,
        resto: total % 11,
        d: d === 11 ? "0" : d === 10 ? "X" : String(d),
      };
    };
    confere("siga-o-papel", [
      [
        5,
        (_, texto) => {
          const codigo = texto.match(/`(\d{4})`/)![1]!;
          const { conta, resto, d } = digito(codigo);
          return [`${conta}. O resto por 11 é ${resto}, e 11 − ${resto} = **${d}**: \`${codigo}-${d}\``];
        },
      ],
      [
        6,
        (_, texto) => {
          const [certo, chegou] = [...texto.matchAll(/(\d{4})-(\d)/g)].map((m) => [m[1]!, m[2]!] as const) as [
            readonly [string, string],
            readonly [string, string],
          ];
          expect(digito(certo[0]).d).toBe(certo[1]);
          const { conta, resto, d } = digito(chegou[0]);
          expect(d).not.toBe(chegou[1]);
          return [`Sim: ${conta}, resto ${resto}, dígito ${d}.`];
        },
      ],
      [7, (_, texto) => [`2 × 2 × 2 = **${2 ** texto.match(/: ([^.]+)\./)![1]!.split(",").length}** linhas. Faltam duas`]],
    ]);
    const suco: number[] = [];
    confere("um-relatorio-que-ninguem-usa", [
      [
        1,
        (v) => {
          suco.push(...v);
          const [porDia, dias, reserva] = v as [number, number, number];
          return [
            `${porDia} × ${dias} = ${porDia * dias} sucos até a entrega. Com a reserva, ${porDia * dias} + ${reserva} = **${porDia * dias + reserva}**`,
          ];
        },
      ],
      [3, ([dias]) => [`${suco[0]} × ${dias} + ${suco[2]} = **${suco[0]! * dias! + suco[2]!}**`]],
    ]);
  });
});
