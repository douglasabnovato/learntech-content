/* gabaritos-computacao-em-nuvem.test.ts — as respostas com conta de Computação em Nuvem, refeitas a partir do enunciado. */
import { describe, expect, it } from "vitest";
import { conferir, type Caso } from "./gabaritos";

const confere = (capitulo: string, casos: Caso[]) => conferir("computacao-em-nuvem", capitulo, casos);

describe("Os gabaritos de Computação em Nuvem", () => {
  it("a conta do fim do mês", () => {
    confere("a-conta-do-fim-do-mes", [
      [1, ([preco, horas]) => [`**${preco! * horas!} reais**`]],
      [2, ([compromisso]) => [`**acima de ${compromisso}% do tempo ligada**`]],
      [3, ([gb, preco]) => [`**${gb! * preco!} reais por mês**`]],
      [4, (copias) => [`**para ${Math.min(...copias)}**`]],
      [9, ([preco, horas]) => [`**vale se a hora dela vale mais de ${preco! / horas!} reais**`]],
    ]);
    confere("o-computador-dos-outros", [
      [5, ([preco, horas]) => [`**${preco! * horas!} reais** por mês`]],
      [6, ([conta, ensaios, cada]) => [`**${conta! - ensaios! * cada!} horas**`]],
      [
        7,
        ([maquinas, horas, preco, , compra]) => [
          `**${maquinas! * horas! * preco!} reais no aluguel e ${(maquinas! * compra!) / 1000} mil na compra**`,
        ],
      ],
    ]);
  });

  it("quanto cabe e quantas cópias ligar", () => {
    confere("fatias-da-mesma-maquina", [
      [
        8,
        ([processadores, memoria, clientes, cadaP, cadaM]) => {
          const [sobraP, sobraM] = [processadores! - clientes! * cadaP!, memoria! - clientes! * cadaM!];
          expect(sobraP).toBeGreaterThanOrEqual(cadaP!);
          return [sobraM >= cadaM! ? "**cabe**" : "**não cabe**", `faltam ${cadaM! - sobraM} GB de memória`];
        },
      ],
    ]);
    confere("o-minuto-em-que-abre-a-venda", [[1, ([pessoas, cada]) => [`**${Math.ceil(pessoas! / cada!) + 1} cópias**`]]]);
    const zonas = (copias: number, quantas: number) => {
      const cada = Math.ceil(copias / (quantas - 1)); // com uma zona a menos, as outras dão conta
      return `**${cada * quantas} cópias**, ${cada} em cada zona`;
    };
    confere("se-um-predio-apagar", [
      [1, ([copias, quantas]) => [zonas(copias!, quantas!)]],
      [2, ([quantas, copias]) => [zonas(copias!, quantas!)]],
    ]);
  });

  it("as permissões da pasta e da página", () => {
    confere("servir-uma-pagina", [
      [
        3,
        (_, enunciado) => {
          const atual = parseInt(enunciado.match(/\d{3}/)![0], 8);
          return [`**${(atual | 1).toString(8)} basta para a foto sair**`, `Com ${(atual | 1 | 4).toString(8)}, as contas`];
        },
      ],
      [
        4,
        (_, enunciado) => {
          const atual = parseInt(enunciado.match(/\d{3}/)![0], 8);
          const soODono = Boolean(atual & 0o400) && !(atual & 0o044);
          return [soODono ? "**só o dono lê, e o servidor responde 403**" : "os demais também leem"];
        },
      ],
    ]);
  });
});
