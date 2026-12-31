/* gabaritos-desenvolvimento-de-software-seguro.test.ts — as respostas com conta de Software Seguro, refeitas a partir do enunciado. */
import { describe, expect, it } from "vitest";
import { br, conferir, type Caso } from "./gabaritos";

const confere = (capitulo: string, casos: Caso[]) => conferir("desenvolvimento-de-software-seguro", capitulo, casos);

describe("Os gabaritos de Software Seguro", () => {
  it("entropia, dias em aberto, códigos possíveis e vencimento", () => {
    confere("a-esteira-que-sabe-dizer-nao", [
      [
        4,
        (_, enunciado) => {
          const entropia = (texto: string) =>
            [...new Set(texto)]
              .map((l) => [...texto].filter((x) => x === l).length / texto.length)
              .reduce((s, p) => s + p * Math.log2(1 / p), 0);
          return [`**${[...enunciado.matchAll(/`(\w+)`/g)].map((m) => entropia(m[1]!)).join(" e ")} bits por letra**`];
        },
      ],
    ]);
    confere("depois-de-publicar", [
      [
        3,
        (_, enunciado) => {
          const [de, ate] = [...enunciado.matchAll(/(\d+)\/(\d+), às (\d+)h(\d*)/g)].map((m) =>
            Date.UTC(2026, Number(m[2]) - 1, Number(m[1]), Number(m[3]), Number(m[4])),
          );
          const minutos = (ate! - de!) / 60_000;
          return [`**${Math.floor(minutos / 1440)} dias, ${Math.floor((minutos % 1440) / 60)} horas e ${minutos % 60} minutos**`];
        },
      ],
      [5, ([, soUsado]) => [`**${soUsado} dias**`]], // cumpre só a segunda regra
    ]);
    confere("foi-voce-mesmo-que-pediu", [
      [2, ([bytes]) => [`**2${[...String(bytes! * 8)].map((d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(d)]).join("")} códigos**`]],
      [
        4,
        ([vence]) => {
          const vencida = (agora: number) => vence! <= agora;
          expect(vencida(vence! - 1)).toBe(false);
          return [vencida(vence!) ? `**porque o minuto ${vence} já conta como vencido**` : "ainda valia"];
        },
      ],
    ]);
  });

  it("o que o ^ aceita, as perguntas do desenho e as tentativas", () => {
    /* ^ não deixa mudar o primeiro número que não é zero, nem o que vem antes dele. */
    const aceita = (pedido: string, versao: string) => {
      const [p, v] = [pedido, versao].map((x) => x.replace("^", "").split(".").map(Number));
      const fixos = p!.findIndex((n) => n > 0) + 1;
      const difere = p!.findIndex((n, i) => n !== v![i]);
      return difere === -1 || (difere >= fixos && v![difere]! > p![difere]!);
    };
    const versoes = (enunciado: string) => [...enunciado.matchAll(/`(\^?[\d.]+)`/g)].map((m) => m[1]!) as [string, string, string];
    confere("o-codigo-dos-outros", [
      [
        4,
        (_, enunciado) => {
          const [pedido, a, b] = versoes(enunciado);
          expect([aceita(pedido, a), aceita(pedido, b)]).toEqual([false, true]);
          return [`**não aceita a ${a}, e aceita a ${b}**`];
        },
      ],
      [
        5,
        (_, enunciado) => {
          const [pedido, a] = versoes(enunciado);
          return [aceita(pedido, a) ? "**aceita**" : "**não aceita**", `\`${pedido.slice(1)}\``];
        },
      ],
    ]);
    confere("onde-comeca-a-desconfianca", [
      [
        5,
        ([havia], enunciado) => {
          const porCaminho = enunciado.match(/pode ser (.+?)\./)![1]!.split(/, | ou /).length;
          return [`**${havia! + porCaminho} perguntas**`];
        },
      ],
    ]);
    confere("tudo-que-entra-passa-pela-mesa", [
      [
        6,
        ([letras, foram, agora]) => {
          expect([2 ** letras! - 1, 2 ** agora! - 1]).toEqual([foram, 2 * foram! + 1]);
          return [`**${br(2 * foram! + 1)} tentativas**`];
        },
      ],
    ]);
  });
});
