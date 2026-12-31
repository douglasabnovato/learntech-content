/* gabaritos-dispositivos-moveis.test.ts — as respostas com conta de Dispositivos Móveis, refeitas a partir do enunciado. */
import { describe, expect, it } from "vitest";
import { br, conferir, type Caso } from "./gabaritos";

const confere = (capitulo: string, casos: Caso[]) => conferir("dispositivos-moveis", capitulo, casos);
const QUANTOS = ["nenhum", "um", "dois", "três"];

describe("Os gabaritos de Dispositivos Móveis", () => {
  it("quebras, versões e linhas à vista", () => {
    confere("da-minha-mesa-ao-bolso-dos-outros", [
      [
        4,
        ([sessoes, quebras, limite]) => {
          const parte = (100 * quebras!) / sessoes!;
          return [`**${parte < limite! ? "aumente" : "pare"}: ${br(parte)}% está abaixo de ${limite}%**`];
        },
      ],
      [5, ([quebras, sessoes]) => [`**nesse modelo, ${br((100 * quebras!) / sessoes!)}% das sessões quebram**`]],
      [
        7,
        (_, enunciado) => {
          const [a, b, c] = enunciado
            .match(/(\d+)\.(\d+)\.(\d+)/)!
            .slice(1)
            .map(Number);
          return [`**${a}.${b}.${c! + 1}**`];
        },
      ],
      [
        8,
        (_, enunciado) => {
          const codigos = [...enunciado.matchAll(/código (\d+)/g)].map((m) => Number(m[1]));
          return [`com um código maior, como ${Math.max(...codigos) + 1}**`];
        },
      ],
    ]);
    // A folga só entra onde há linha: no topo, só embaixo.
    const aVista = (altura: number, tela: number, rolou: number) =>
      Math.floor((rolou + tela - 1) / altura) - Math.floor(rolou / altura) + 1;
    confere("do-toque-a-lista", [
      [
        1,
        ([altura, tela, folga]) => [
          `**${aVista(altura!, tela!, 0) + folga!} linhas**: as ${aVista(altura!, tela!, 0)} à vista e as ${folga} de baixo`,
        ],
      ],
      [2, ([altura, tela, rolou]) => [`**${aVista(altura!, tela!, rolou!)} linhas**, e não ${tela! / altura!}`]],
    ]);
  });

  it("dp, risco do aparelho e margens do lugar", () => {
    confere("o-aparelho-na-mao", [
      [1, ([densidade, dp]) => [`**${(dp! * densidade!) / 160} pontos**`]],
      [
        2,
        ([pontos, recomendado, densidade]) => {
          const dp = (pontos! * 160) / densidade!;
          expect(recomendado! / dp).toBe(3);
          return [`**${dp} dp**, um terço do recomendado`];
        },
      ],
    ]);
    confere("o-celular-que-ficou-no-onibus", [
      [1, ([parado, aceita, pontos]) => [`**risco ${parado! > aceita! ? pontos : 0}**`]],
      [
        2,
        (_, enunciado) => {
          const [risco, ...resolvidas] = [enunciado.match(/risco (\d)/)!, ...enunciado.matchAll(/\((\d)\)/g)].map((m) => Number(m[1]));
          return [`**risco ${resolvidas.reduce((a, b) => a - b, risco!)}**`];
        },
      ],
    ]);
    confere("posso-usar-a-camera", [
      [7, ([, distancia, a, b]) => [distancia! > a! + b! ? `**provavelmente não: ${distancia} é mais que ${a! + b!}**` : "pode ser"]],
      [8, ([, distancia, cada]) => [distancia! > 2 * cada! ? "provavelmente não" : "**pode ser o mesmo lugar**"]],
    ]);
  });

  it("esperas que dobram, datas como texto e passos do banco", () => {
    confere("quando-o-sinal-volta", [
      [
        7,
        ([primeira, quantas]) => {
          const esperas = Array.from({ length: quantas! }, (_, i) => primeira! * 2 ** i);
          return [`**${esperas.slice(0, -1).join(", ")} e ${esperas.at(-1)} segundos**`];
        },
      ],
    ]);
    confere("sem-sinal-no-meio-da-mata", [
      [
        6,
        (_, enunciado) => {
          const data = enunciado.match(/\d{4}-\d{2}-\d{2}T[\d:]+Z/)![0];
          const [ano, mes] = data.split("-").map(Number);
          const comeco = (m: number) => `${ano}-${String(m).padStart(2, "0")}-01`;
          expect(data >= comeco(mes!) && data < comeco(mes! + 1)).toBe(true);
          return [`**dá: de \`'${comeco(mes!)}'\` até antes de \`'${comeco(mes! + 1)}'\`**`];
        },
      ],
      [7, ([ate, uma, outra]) => [`**${QUANTOS[ate! - uma!]} passo na versão ${uma}; ${QUANTOS[ate! - outra!]} na versão ${outra}**`]],
    ]);
  });
});
