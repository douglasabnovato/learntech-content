/* gabaritos-engenharia-de-usabilidade.test.ts — as respostas com conta de Engenharia de Usabilidade, refeitas a partir do enunciado. */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { br, conferir, exercicio, type Caso } from "./gabaritos";

const confere = (capitulo: string, casos: Caso[]) => conferir("engenharia-de-usabilidade", capitulo, casos);

describe("Os gabaritos de Engenharia de Usabilidade", () => {
  it("defeitos, toques e faltas", () => {
    confere("acessivel-desde-o-primeiro-rabisco", [[7, ([erros, telas]) => [`**${erros! * telas!} defeitos e ${erros} consertos**`]]]);
    confere("da-reclamacao-a-tela-e-de-volta", [
      // Cada frase antes da pergunta é uma seta.
      [4, (_, enunciado) => [`**${enunciado.split("Quantos toques")[0]!.match(/\. /g)!.length} toques até chegar lá**`]],
      [
        5,
        (_, enunciado) => {
          const telas = enunciado.match(/Dali se vai ao (.+?)\. /)![1]!.split(/, | e /);
          return [`**${telas.length} toques: piorou**`];
        },
      ],
      [
        8,
        ([meta, consultas]) => {
          const servem = Array.from({ length: consultas! }, (_, faltas) => faltas).filter((f) => 100 * f < meta! * consultas!);
          return [`**até ${servem.at(-1)} faltas**`];
        },
      ],
    ]);
  });

  it("a nota da tela, o acordo e a mediana", () => {
    confere("duas-pessoas-a-mesma-resposta", [
      [3, ([perguntas, sim, nao]) => [`**${br((100 * sim!) / (sim! + nao!))}%, e não ${br((100 * sim!) / perguntas!)}%**`]],
      [
        4,
        ([acordo, sim]) => {
          const sorte = (sim! / 100) ** 2 + (1 - sim! / 100) ** 2;
          expect(100 * sorte).toBeGreaterThanOrEqual(acordo!);
          return ["**não prova: a sorte daria o mesmo**"];
        },
      ],
    ]);
    confere("o-corpo-a-cabeca-e-a-tela", [
      [
        5,
        ([, ...tempos]) => {
          const ordem = [...tempos].sort((a, b) => a - b);
          return [`**a mediana, ${ordem[(ordem.length - 1) / 2]} segundos**`, `quem levou ${ordem.at(-1)}`];
        },
      ],
      [7, ([novas, dias]) => [`**${novas! * dias! * 12} dias por ano**`]],
    ]);
    confere("que-peca-usar-aqui", [[8, ([todas, ...tira]) => [`**${tira.reduce((sobra, n) => sobra - n, todas!)} perguntas**`]]]);
  });

  it("o número de cada critério é o da tabela do capítulo", () => {
    const pasta = path.resolve(__dirname, "../content/learn-tech/disciplinas-paginas/engenharia-de-usabilidade/o-nome-do-incomodo");
    const tabela = new Map(
      [...fs.readFileSync(path.join(pasta, "resumo.md"), "utf8").matchAll(/^\| \d\. .+? \| (\d+) (.+?) \|/gm)].map((m) => [m[1]!, m[2]!]),
    );
    expect(tabela.size).toBe(18);
    const citados = [1, 2, 3, 4, 5, 7].flatMap((n) =>
      [...exercicio("engenharia-de-usabilidade", "o-nome-do-incomodo", n).resposta.matchAll(/(\d+), (\p{L}[\p{L} ]+)/gu)].map((m) => [
        m[1]!,
        m[2]!,
      ]),
    );
    expect(citados).toHaveLength(7);
    for (const [numero, nome] of citados) expect(nome!.startsWith(tabela.get(numero!)!), `critério ${numero}`).toBe(true);
  });
});
