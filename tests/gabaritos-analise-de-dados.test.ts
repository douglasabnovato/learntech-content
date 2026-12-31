/* gabaritos-analise-de-dados.test.ts — as respostas de Análise de Dados, refeitas a partir do enunciado e do programa do capítulo. */
import { describe, expect, it } from "vitest";
import { br, conferir, programa, type Caso } from "./gabaritos";

const AD = "analise-de-dados";
const confere = (capitulo: string, casos: Caso[]) => conferir(AD, capitulo, casos);
const media = (v: number[]) => v.reduce((a, b) => a + b, 0) / v.length;
const mediana = (v: number[]) => {
  const ordem = [...v].sort((a, b) => a - b);
  const meio = (ordem.length - 1) / 2;
  return (ordem[Math.floor(meio)]! + ordem[Math.ceil(meio)]!) / 2;
};

describe("Os gabaritos de Análise de Dados", () => {
  it("valor-p, poucos dias e muitos testes", () => {
    confere("a-promocao-funcionou", [
      [3, ([p]) => [`em ${br(p! * 100)}% das vezes`]],
      [
        6,
        ([com, sem]) => {
          const dias = com! + sem!;
          const divisoes = Array.from({ length: 2 ** dias }, (_, i) => i.toString(2).replaceAll("0", "").length).filter((n) => n === com);
          expect(2 / divisoes.length).toBeGreaterThan(0.05);
          return ["abaixo de 0,05"];
        },
      ],
      [7, ([testes]) => [`**${br((1 - 0.95 ** testes!) * 100, 0)}%**`]],
    ]);
  });

  it("o pedido de cadernos", () => {
    const { lucro, opcoes } = programa(AD, "do-numero-a-decisao", ["lucro", "opcoes"]);
    confere("do-numero-a-decisao", [
      [1, ([pedido, procura]) => [`**${lucro(pedido, procura)} reais**`, `${pedido! - procura!} cadernos de sobra`]],
      [2, ([pedido, procura]) => [`**${lucro(pedido, procura)} reais**`, `Os ${procura! - pedido!} que faltaram`]],
      [
        4,
        ([m, desvio, n]) => {
          const margem = (2.201 * desvio!) / Math.sqrt(n!); // tabela t, 95%, para 12 vendas
          return [`de ${br(m!, 0)} reais**`, `entre ${br(m! - margem, 0)} e ${br(m! + margem, 0)}`, { 12: "doze vendas" }[n!]!];
        },
      ],
      [
        5,
        ([a, lucroA, b, lucroB]) => {
          const medio = (pedido: number) => (opcoes as { pedido: number; medio: number }[]).find((o) => o.pedido === pedido)!.medio;
          expect([medio(a!), medio(b!)]).toEqual([lucroA, lucroB]);
          return [lucroA! > lucroB! ? `**${a}, e ${b} ` : `**${b}, e ${a} `];
        },
      ],
    ]);
  });

  it("a faxina do caderno", () => {
    const { limpas, duvidas } = programa(AD, "o-caderno-da-papelaria", ["limpas", "duvidas"]);
    const valores = (linhas: { valor: number | null }[]) => linhas.reduce((s, l) => s + (l.valor ?? 0), 0);
    const repetida = (duvidas as { motivos: string[]; valor: number }[]).find((d) => d.motivos.includes("igual a outra linha"))!;
    confere("o-caderno-da-papelaria", [
      [4, () => [`**${br(valores(limpas), 2, 2)} reais**`, `contra ${br(valores(limpas) + valores(duvidas), 2, 2)}`]],
      [5, ([borracha]) => [`**${br(valores(limpas) + borracha! + repetida.valor, 2, 2)} reais**`]],
    ]);
  });

  it("média, mediana e quartis", () => {
    confere("o-cliente-do-meio", [
      [
        1,
        (v) => {
          expect(v.filter((x) => x < media(v)).length).toBe(4);
          return [`**média é ${br(media(v))}**`, `**mediana é ${br(mediana(v))}**`, "Quatro dos cinco"];
        },
      ],
      [
        2,
        (v) => {
          const [sai, entra] = v.slice(-2);
          const lista = v.slice(0, -2).map((x) => (x === sai ? entra! : x));
          expect(mediana(lista)).toBe(media(lista));
          return [`**${br(media(lista))}**`];
        },
      ],
      [3, (v) => [`**${br(mediana(v))}**`]],
      [
        4,
        ([mediaA, alunosA, mediaB, alunosB]) => [
          `**${br((mediaA! * alunosA! + mediaB! * alunosB!) / (alunosA! + alunosB!))}**`,
          `e não ${br((mediaA! + mediaB!) / 2)}.`,
        ],
      ],
      [
        6,
        ([mais]) => {
          const antes = [3, 8, 15, 40];
          const depois = antes.map((x) => x + mais!);
          expect([media(depois) - media(antes), mediana(depois) - mediana(antes)]).toEqual([mais, mais]);
          return [`**sobem ${mais}**`];
        },
      ],
      [
        7,
        (v) => {
          // Com 5 valores em ordem, os quartis são o 2º e o 4º.
          const limite = v[3]! + 1.5 * (v[3]! - v[1]!);
          return [`**${v.filter((x) => x > limite).join(", ")} é marcado**`];
        },
      ],
      [8, ([total, vendas]) => [`**média, ${br(total! / vendas!)} reais**`]],
    ]);
  });

  it("amostras: quem respondeu, o tamanho e os grupos pequenos", () => {
    confere("perguntar-a-poucos", [
      [4, ([sorteadas, responderam]) => [`**${br((1 - responderam! / sorteadas!) * 100)}% não responderam**`]],
      [
        5,
        ([antes, erro, depois]) => {
          const novo = erro! / Math.sqrt(depois! / antes!);
          expect(novo % 1).toBeLessThan(0.3);
          return [`**pouco mais de ${Math.floor(novo)} pontos**`];
        },
      ],
      [7, ([, escolas, sorteio]) => [`**${{ 3: "três" }[(escolas! * sorteio!) / 100]} escolas**`, `Sorteie ${sorteio} de cada`]],
    ]);
  });

  it("erro padrão, margem e zero casos", () => {
    confere("quanto-pode-ser-sorte", [
      [1, ([desvio, n]) => [`**${br(desvio! / Math.sqrt(n!))} reais**`]],
      [
        2,
        ([desvio, n, , alvo]) => {
          const vendas = (desvio! / alvo!) ** 2;
          return [`**${vendas} vendas**`, { 4: "quatro vezes mais" }[vendas / n!]!];
        },
      ],
      [3, ([m, erro]) => [`**cerca de ${m! - 2 * erro!} a ${m! + 2 * erro!}**`]],
      [
        4,
        ([n, sim]) => {
          const margem = 100 / Math.sqrt(n!);
          return [`**${br(margem)} pontos**`, `de ${sim! - margem}% a ${sim! + margem}%`];
        },
      ],
      [
        6,
        ([n]) => {
          const regra = 300 / n!;
          const exata = (1 - 0.05 ** (1 / n!)) * 100; // a taxa que ainda daria zero em 5% das vezes
          expect(Math.abs(regra - exata)).toBeLessThan(0.2);
          return [`**pode chegar a uns ${br(regra)}%**`];
        },
      ],
      [
        9,
        ([precisa, de]) => {
          expect(de!).toBeGreaterThan(precisa!);
          return ["**não precisa**", `acima de ${precisa}`];
        },
      ],
    ]);
  });

  it("separar antes de comparar", () => {
    const { atendimentos, taxa, depto } = programa(AD, "separar-antes-de-comparar", ["atendimentos", "taxa", "depto"]);
    const total = (quem: string) => br(100 * taxa((atendimentos as { quem: string }[]).filter((a) => a.quem === quem)), 0);
    confere("separar-antes-de-comparar", [
      [
        1,
        ([trocasA, vendasA, trocasB, vendasB]) => {
          const [a, b] = [(100 * trocasA!) / vendasA!, (100 * trocasB!) / vendasB!];
          return [`**loja ${a > b ? "A" : "B"}**, com ${br(Math.max(a, b))}%`, { 3: "um terço" }[trocasA! / trocasB!]!];
        },
      ],
      [2, () => [`**${total("Jonas")}%**`]],
      [3, () => [`**${total("Selma")}%**`]],
      [
        4,
        ([candidatas, aceitas]) => {
          expect(depto.A.slice(2)).toEqual([candidatas, aceitas]);
          return [`**cerca de ${br((candidatas! * aceitas!) / 100, 0)} mulheres**`];
        },
      ],
    ]);
  });

  it("o eixo cortado e o círculo", () => {
    let meses: number[] = [];
    confere("um-desenho-antes-da-conta", [
      [
        1,
        (v) => {
          meses = v;
          return [`**${br((100 * (v[1]! - v[0]!)) / v[0]!)}%**`];
        },
      ],
      [
        2,
        ([corte]) => {
          const [abril, maio] = meses.map((v) => v - corte!);
          expect(maio).toBe(2 * abril!);
          return [`**${maio} é o dobro de ${abril}**`, `os ${br(corte!)} iguais`];
        },
      ],
      [3, ([um, outro]) => [`raio por ${br(Math.sqrt(outro! / um!), 2)}**`]],
    ]);
  });

  it("a reta dos folhetos", () => {
    const { r, folhetos } = programa(AD, "uma-reta-entre-os-pontos", ["r", "folhetos"]);
    const centavos = Math.round(100 * r.inclina);
    confere("uma-reta-entre-os-pontos", [
      [
        1,
        ([inclina]) => {
          expect(inclina! * 100).toBe(centavos);
          return [`${centavos} centavos a mais**`];
        },
      ],
      [
        2,
        ([quantos, vendeu]) => {
          const arredondada = Math.round(r.comeco) + (centavos / 100) * quantos!;
          return [`**${br(arredondada, 0)} ou ${br(r.prever(quantos), 0)} reais**`, `uns ${br(vendeu! - Math.round(r.prever(quantos)))}.`];
        },
      ],
      [9, () => [`**Entre ${Math.min(...folhetos)} e ${Math.max(...folhetos)} folhetos**`, `uns ${centavos} reais a mais`]],
    ]);
  });
});
