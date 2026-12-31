/* gabaritos-comunicacao-entre-aplicacoes.test.ts — as respostas com conta de Comunicação entre Aplicações, refeitas a partir do enunciado. */
import { describe, expect, it } from "vitest";
import { br, conferir, type Caso } from "./gabaritos";

const confere = (capitulo: string, casos: Caso[]) => conferir("comunicacao-entre-aplicacoes", capitulo, casos);

describe("Os gabaritos de Comunicação entre Aplicações", () => {
  it("sub-redes: quantos cabem, que rede e quantos pedaços", () => {
    const cabem = (prefixo: number) => 2 ** (32 - prefixo) - 2;
    confere("a-pousada-em-quatro-pedacos", [
      [1, ([prefixo]) => [`**${cabem(prefixo!)} aparelhos**`]],
      [
        2,
        ([aparelhos]) => {
          const menor = Array.from({ length: 31 }, (_, i) => 30 - i).find((p) => cabem(p) >= aparelhos! + 1)!;
          expect(cabem(menor) - (aparelhos! + 1)).toBeLessThan(3); // cabe apertado
          return [`**/${menor}, que cabe apertado**`, `Se a rede vai crescer, /${menor - 1}.`];
        },
      ],
      [
        3,
        (_, enunciado) => {
          const [, inicio, fim, prefixo] = enunciado.match(/(\d+\.\d+\.\d+)\.(\d+)\/(\d+)/)!;
          const tamanho = 2 ** (32 - Number(prefixo));
          const rede = Math.floor(Number(fim) / tamanho) * tamanho;
          return [`**${inicio}.${rede}**`, `\`.${rede + tamanho - 1}\``];
        },
      ],
      [4, ([faixa, pedaco]) => [`**${2 ** (pedaco! - faixa!)} pedaços**`]],
      [9, () => [`há o /${32 - Math.log2(2)}**`]], // dois roteadores, dois endereços
    ]);
  });

  it("cabos: fila cortada, estrela e malha", () => {
    confere("quando-cai-um-fio", [
      [
        1,
        (v) => {
          const [antes] = v.slice(-2); // o corte é entre o 2 e o 3; a pousada tem 4 chalés
          return [`**os chalés ${[1, 2, 3, 4].filter((c) => c > antes!).join(" e ")}**`];
        },
      ],
      [2, ([, quebrou]) => [`**só a mesa ${quebrou}**`]],
      [3, ([mesas]) => [`**as ${mesas} mesas**`]],
      [
        5,
        ([pontos]) => {
          const cabos = Array.from({ length: pontos! }, (_, i) => i).reduce((a, b) => a + b, 0);
          return [`**${cabos} cabos**, contra ${pontos! - 1} numa estrela`];
        },
      ],
    ]);
  });

  it("quanto cabe no fio", () => {
    const limite = (milhoes: number, sinal: number) => milhoes * Math.log2(1 + sinal);
    confere("quanto-cabe-no-fio", [
      [1, ([milhoes, sinal]) => [`**${limite(milhoes!, sinal!)} milhões de bits por segundo**`]],
      [
        2,
        ([antes, depois]) => {
          const ganho = limite(1, depois!) / limite(1, antes!) - 1;
          return [`**${limite(1, depois!)} milhões de bits por segundo**`, { 0.25: "um quarto a mais" }[ganho]!];
        },
      ],
      [3, ([niveis]) => [`**${Math.log2(niveis!)} bits**`, `= ${niveis}`]],
      [6, ([megabytes, megabits]) => [`**${(megabytes! * 8) / megabits!} segundos**`]],
    ]);
  });

  it("o intermediário: idas ao servidor e alarme falso", () => {
    confere("quem-fala-no-lugar-do-outro", [
      [
        3,
        ([prazo, ...pedidos]) => {
          const idas = (guarda: number) => {
            let [vence, quantas] = [-1, 0];
            for (const t of pedidos) if (t >= vence) [vence, quantas] = [t + guarda, quantas + 1];
            return quantas;
          };
          const nome = { 2: "dois", 3: "três" } as Record<number, string>;
          return [`**os ${nome[idas(prazo!)]}**`, `Com prazo de 60, seriam ${nome[idas(60)]}`];
        },
      ],
      [
        8,
        ([mil, ataques, pega, falso]) => {
          const chance = (erro: number) => {
            const [certos, falsos] = [(ataques! * pega!) / 100, ((mil! * 1000 - ataques!) * erro) / 100];
            return br((100 * certos) / (certos + falsos), 0);
          };
          return [`**cerca de ${chance(falso!)}%**`, `Com 1% de erro, era ${chance(1)}%`];
        },
      ],
    ]);
  });
});
