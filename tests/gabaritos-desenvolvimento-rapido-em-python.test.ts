/* gabaritos-desenvolvimento-rapido-em-python.test.ts — as respostas com conta de Desenvolvimento Rápido em Python, refeitas a partir do
   enunciado. O Python das páginas não é executado aqui. */
import { describe, expect, it } from "vitest";
import { conferir, type Caso } from "./gabaritos";

const confere = (capitulo: string, casos: Caso[]) => conferir("desenvolvimento-rapido-em-python", capitulo, casos);
const DIA = 86_400_000;
const datas = (texto: string) =>
  [...texto.matchAll(/(\d{2})\/(\d{2})(?:\/(\d{4}))?/g)].map((m) => Date.UTC(Number(m[3] ?? 2026), Number(m[2]) - 1, Number(m[1])));

describe("Os gabaritos de Desenvolvimento Rápido em Python", () => {
  it("o tempo que se ganha, a beirada do atraso e o vencimento", () => {
    confere("do-pedido-ao-prototipo", [
      [
        7,
        ([antes, depois, buscas, sabados]) => {
          const minutos = (antes! - depois!) * buscas! * sabados!;
          return [`**${Math.floor(minutos / 60)} horas e ${minutos % 60} minutos**`];
        },
      ],
    ]);
    confere("o-cadastro-inteiro", [
      [
        2,
        (_, enunciado) => {
          const [saiu, a, b] = datas(enunciado);
          const prazo = Number(enunciado.match(/prazo de (\d+)/)![1]);
          const atraso = (dia: number) => ["zero", "um dia"][Math.max(0, (dia - saiu!) / DIA - prazo)];
          return [`**em 15/05, ${atraso(a!)}; em 16/05, ${atraso(b!)}**`];
        },
      ],
    ]);
    confere("texto-que-veio-torto", [
      [
        4,
        (_, enunciado) => {
          const [saiu, hoje] = datas(enunciado);
          const vence = saiu! + Number(enunciado.match(/prazo de (\d+)/)![1]) * DIA;
          const escrito = new Date(vence).toLocaleDateString("pt-BR", { timeZone: "UTC" });
          return [`**vence em ${escrito}, e faltam ${(vence - hoje!) / DIA} dias**`];
        },
      ],
    ]);
  });

  it("texto que vira pedaços e número", () => {
    confere("texto-que-veio-torto", [
      [
        2,
        (_, enunciado) => {
          const pedacos = enunciado
            .match(/'(.+?)'/)![1]!
            .split(";")
            .map((p) => `'${p.trim()}'`);
          return [`dá \`[${pedacos.join(", ")}]\``];
        },
      ],
      [
        7,
        (_, enunciado) => {
          const ler = (texto: string) => Number(texto.replaceAll(".", "").replace(",", "."));
          return [
            `dá ${ler(enunciado.match(/'(.+?)'/)![1]!)}.`,
            `Se vier \`12.50\`, sem vírgula, pergunte: tirar o ponto daria ${ler("12.50")}.`,
          ];
        },
      ],
      [
        9,
        (_, enunciado) => {
          const [dia, mes] = enunciado
            .match(/(\d+)\/(\d+)/)!
            .slice(1)
            .map(Number);
          expect(new Date(Date.UTC(2026, mes! - 1, dia)).getUTCMonth()).not.toBe(mes! - 1); // o dia não existe
          return [`Não entendi a data ${dia}/${String(mes).padStart(2, "0")}.`];
        },
      ],
    ]);
  });
});
