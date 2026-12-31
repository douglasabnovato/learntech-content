/* gabaritos-pensamento-computacional.test.ts — as respostas de Pensamento Computacional, refeitas a partir do enunciado; os códigos da página são rodados. */
import vm from "node:vm";
import { describe, expect, it } from "vitest";
import { br, conferir, type Caso } from "./gabaritos";

const confere = (capitulo: string, casos: Caso[]) => conferir("pensamento-computacional", capitulo, casos);
const soma = (lista: number[]) => lista.reduce((a, b) => a + b, 0);
const ate = (n: number, de = 0) => Array.from({ length: n - de }, (_, i) => de + i);
/* Roda o código do enunciado e devolve o valor pedido. */
const roda = (enunciado: string, pede: string, mexe = (codigo: string) => codigo) =>
  vm.runInNewContext(`${mexe(enunciado.match(/```js\n([\s\S]*?)```/)![1]!)}\n;(${pede})`, { console: { log() {} } });

describe("Os gabaritos de Pensamento Computacional", () => {
  it("achar o que se repete: a regra e o resto", () => {
    confere("achar-o-que-se-repete", [
      [
        1,
        (v) => {
          for (let i = 1; i < v.length; i++) expect(v[i]).toBe(2 * v[i - 1]!);
          return [`**${2 * v.at(-1)!}, porque cada um é o dobro do anterior**`];
        },
      ],
      [
        2,
        (v) => {
          const [apartamentos, semana] = [v.slice(0, -1), v.at(-1)!];
          const lugar = (semana - 1) % apartamentos.length;
          return [`**o apartamento ${apartamentos[lugar]}, o ${["primeiro", "segundo"][lugar]} da lista**`];
        },
      ],
      [
        3,
        ([dias], enunciado) => {
          const semana = ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"];
          const hoje = semana.findIndex((dia) => enunciado.includes(dia));
          return [`**${semana[(hoje + dias!) % 7]}: só o resto ${dias! % 7} importa**`, `As ${Math.floor(dias! / 7)} semanas`];
        },
      ],
      [5, (v) => [`**fica o ${v.reduce((guarda, nota) => (nota > guarda ? nota : guarda))}, e falta prever a lista vazia**`]],
    ]);
  });

  it("do clique ao resultado: bits e tamanhos", () => {
    confere("do-clique-ao-resultado", [
      [
        4,
        (bits) => {
          const valores = bits.map((n) => 2 ** n);
          return [`**${valores.slice(0, -1).join(", ")} e ${valores.at(-1)} valores`, `de 0 a ${valores.at(-1)! - 1}`];
        },
      ],
      [5, ([foto, disco, , mil]) => [`**umas ${br((disco! * mil!) / foto!)}`]],
      [6, ([megabits, , arquivo]) => [`**${arquivo! / (megabits! / 8)} segundos`, `espera ${arquivo! / megabits!}.`]],
      [
        7,
        ([vendido, aparece]) => {
          expect(br((vendido! * 1e9) / 1024 ** 3, 1)).toBe(br(aparece!));
          return ["**não: é a mesma quantidade"];
        },
      ],
    ]);
  });

  it("fora da computação: taxas e fila", () => {
    confere("fora-da-computacao", [
      [
        2,
        ([a, errosA, b, errosB]) => {
          const taxa = (erros: number, gente: number) => (100 * erros) / gente;
          const [deA, deB] = [taxa(errosA!, a!), taxa(errosB!, b!)];
          return [
            `**${taxa(errosA! + errosB!, a! + b!)}% no total, ${deA}% no A e ${deB}% no B**`,
            `diferença de ${{ 6: "seis" }[deB / deA]} vezes`,
          ];
        },
      ],
      [
        4,
        (v, enunciado) => {
          const [aCada, teto] = v.slice(-2);
          const fila = [...enunciado.matchAll(/(\p{Lu}\p{L}+) tem nível (\d) e espera há (\d+)/gu)].map(([, nome, nivel, espera]) => ({
            nome: nome!,
            espera: Number(espera),
            nivel: Math.max(Number(nivel), Math.min(teto!, Number(nivel) + Math.floor(Number(espera) / aCada!))),
          }));
          const [um, dois, tres] = fila.sort((a, b) => b.nivel - a.nivel || b.espera - a.espera).map((p) => p.nome);
          return [`**${um}, ${dois} e ${tres}, nessa ordem**`];
        },
      ],
    ]);
  });

  it("repetir e escolher: os códigos rodados", () => {
    confere("mandar-repetir-e-mandar-escolher", [
      [1, (_, enunciado) => [`**${roda(enunciado, "x")}, uma linha de cada vez**`]],
      [2, (_, enunciado) => [`**${br(roda(enunciado, "soma", (codigo) => codigo.replace("<=", "<")))}, o famoso erro por um**`]],
      [
        3,
        (v) => {
          const pixels = v.slice(1, 13); // antes vem "quatro pixels"; depois, o 255 da pergunta
          const vermelhos = pixels.filter((_, i) => i % 3 === 0);
          return [`**${vermelhos.filter((r) => r === v.at(-1)).length} pixels`];
        },
      ],
      [4, ([mais, vermelho]) => [`**parar em ${Math.min(255, vermelho! + mais!)}, com \`Math.min(255, n + ${mais})\`**`]],
      [
        5,
        ([limite, ...cor]) => {
          const media = soma(cor) / 3;
          expect(limite! - media).toBeCloseTo(1 / 3);
          return [`**vira ${media >= limite! ? "branco" : "preto"}, por um terço de ponto**`];
        },
      ],
      [
        6,
        ([maximo]) => {
          expect(ate(256).every((n) => maximo! - (maximo! - n) === n)).toBe(true);
          return ["**volta a ser a imagem original**"];
        },
      ],
      [
        7,
        ([colunas, , linha]) => [
          `**${{ 5: "cinco" }[colunas!]} voltas`,
          `A linha ${linha} é a ${["primeira", "segunda", "terceira"][linha!]}`,
        ],
      ],
      [
        8,
        ([lado]) => {
          const quadros = ate(lado!).flatMap((y) => ate(lado!).map((x) => x + y));
          return [
            "**pinte quando a coluna mais a linha der par**",
            `${quadros.length} voltas e ${quadros.filter((s) => s % 2 === 0).length} quadrados`,
          ];
        },
      ],
    ]);
  });

  it("latas, par ou ímpar e um bilhão de segundos", () => {
    confere("partir-o-problema", [
      [
        7,
        ([bancos, area, demaos, cobre]) => {
          const latas = (bancos! * area! * demaos!) / cobre!;
          return [`**${Math.ceil(latas)} latas, porque não se vende ${br(latas % 1, 1)} de lata**`];
        },
      ],
    ]);
    confere("rapido-e-sem-juizo", [
      [
        4,
        ([mais, teste]) => {
          const para = (n: number, passo: number) => ate(100).some((voltas) => (n + voltas * passo) % 2 === 0);
          expect([para(teste!, mais!), para(teste!, 1)]).toEqual([false, true]);
          return ["**não termina quando o número é ímpar**", `Trocar ${mais} por 1`];
        },
      ],
      [5, () => [`**quase ${Math.ceil(1e9 / (365 * 86_400))} anos`]],
    ]);
  });

  it("uma imagem é uma tabela: cores, lugares e contagens", () => {
    confere("uma-imagem-e-uma-tabela", [
      [
        2,
        (v) => {
          const [vermelho, amarelo] = [v.slice(0, 3), v.slice(3, 6)];
          return [`**(${vermelho.map((n, i) => Math.round((n + amarelo[i]!) / 2)).join(", ")}), com o verde no meio**`];
        },
      ],
      [
        3,
        (_, enunciado) => {
          const pares = enunciado.match(/#([0-9A-F]{6})/)![1]!.match(/../g)!;
          return [`**(${pares.map((par) => parseInt(par, 16)).join(", ")}), um laranja`];
        },
      ],
      [4, ([colunas, linhas, cada]) => [`**${br(colunas! * linhas!)} pixels e ${br(colunas! * linhas! * cada!)} números ao todo**`]],
      [5, ([colunas, linhas]) => [`**coluna ${colunas! - 1}, linha ${linhas! - 1}, um a menos`]],
      [6, ([largura, coluna, linha]) => [`**lugar ${linha! * largura! + coluna!}: linha × largura + coluna**`]],
      [7, ([cada, , maior]) => [`**${br((maior! + 1) ** cada!)}, mais de ${Math.floor((maior! + 1) ** cada! / 1e6)} milhões`]],
      [8, ([colunas, linhas]) => ["**as cores são as mesmas", `ter ${linhas} × ${colunas}`]],
    ]);
  });
});
