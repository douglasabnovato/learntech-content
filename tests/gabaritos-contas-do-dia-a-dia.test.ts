/* gabaritos-contas-do-dia-a-dia.test.ts — as respostas de Contas do dia a dia, refeitas a partir do enunciado. */
import { describe, expect, it } from "vitest";
import { br, conferir, numeros, type Caso } from "./gabaritos";

const confere = (capitulo: string, casos: Caso[]) => conferir("contas-do-dia-a-dia", capitulo, casos);
/* A taxa, em % ao mês, em que as parcelas valem hoje o mesmo que a dívida. */
function taxa(divida: number, parcelas: number, valor: number) {
  let [baixa, alta] = [0, 1];
  for (let i = 0; i < 80; i++) {
    const t = (baixa + alta) / 2;
    const hoje = Array.from({ length: parcelas }, (_, k) => valor / (1 + t) ** (k + 1)).reduce((a, b) => a + b, 0);
    if (hoje > divida) baixa = t;
    else alta = t;
  }
  return baixa * 100;
}
const inteirosAte = (fim: number) => Array.from({ length: fim + 1 }, (_, i) => i);
const maior = (candidatos: number[], f: (x: number) => number) => candidatos.reduce((m, x) => (f(x) > f(m) ? x : m));

describe("Os gabaritos de Contas do dia a dia", () => {
  it("a ajuda lê os números como a página escreve", () => {
    expect(numeros("São 1.200 reais, 1,5 copo, três ensaios e duas lojas; um é artigo.")).toEqual([1200, 1.5, 3, 2]);
    expect([br(1980), br(2052.854, 2), br(52.5, 2, 2), br(-3)]).toEqual(["1.980", "2.052,85", "52,50", "−3"]);
  });

  it("porcentagem e proporção", () => {
    confere("dez-por-cento-de-que", [
      [1, ([p, base]) => [`**${br((p! * base!) / 100)}**`]],
      [2, ([preco, p]) => [`**${br(preco! * (1 - p! / 100))} reais**, com ${br((preco! * p!) / 100)} de desconto`]],
      [3, ([p, pago]) => [`**${br(pago! / (1 - p! / 100))} reais**`, `${p}% de ${pago} daria ${br(pago! * (1 + p! / 100))}`]],
      [4, ([faltas, total]) => [`**${br((faltas! / total!) * 100)}%**`, { 8: "um em cada oito" }[total! / faltas!]!]],
      [5, ([agua, arroz, copos]) => [`**${br((agua! / arroz!) * copos!)} copos**`]],
      [
        6,
        ([d1, d2, soma]) => {
          const paga = (100 - d1!) * (1 - d2! / 100);
          expect(100 - paga).not.toBe(soma);
          return [`paga ${br(paga)}% do preço`, `**${br(100 - paga)}%**`];
        },
      ],
      [7, ([de, para]) => [`**${para! - de!} pontos percentuais**`, `**${br(((para! - de!) / de!) * 100)}%**`]],
      [8, (_, e) => [`**${br((2 ** e.match(/dobrou/g)!.length - 1) * 100)}%**`]],
      [9, ([leva, paga]) => [`**${br((1 - paga! / leva!) * 100, 1)}%**`]],
    ]);
  });

  it("regra de três, direta e inversa", () => {
    confere("mais-gente-menos-dias", [
      [1, ([ensaios, garrafas, novos]) => [`**${br((garrafas! / ensaios!) * novos!)} garrafas**`]],
      [2, ([v1, h, v2]) => [`${v1! * h!} ÷ ${v2} = **${br((v1! * h!) / v2!)} horas**`]],
      [3, ([folhas, min, novas]) => [`${novas} ÷ ${folhas! / min!} = **${br(novas! / (folhas! / min!))} minutos**`]],
      [4, ([gente, dias, foram]) => [`${gente! * dias!} ÷ ${foram} = **${br((gente! * dias!) / foram!)} dias**`]],
      [5, ([cm, km, papel]) => [`${papel} × ${br(km! / cm!)} = **${br((papel! * km!) / cm!)} quilômetros**`]],
      // Decorar e secar não se dividem: o tempo de um é o tempo de todos.
      [6, ([dias]) => [`**${dias} dias**`]],
      [7, ([horas]) => [`**${horas} horas**`]],
      [8, ([gente, cadeiras, min, g2, c2]) => [`**${br((min! * gente! * c2!) / (cadeiras! * g2!))} minutos**`]],
      [
        9,
        ([a, b]) => {
          const juntas = 1 / (1 / a! + 1 / b!);
          expect(juntas).toBeLessThan(Math.min(a!, b!));
          return [`**${br(juntas)} horas**`];
        },
      ],
    ]);
  });

  it("juros simples, compostos e a taxa escondida", () => {
    const simples = (v: number[]) => v[0]! * (1 + (v[1]! * v[2]!) / 100);
    const compostos = (v: number[]) => v[0]! * (1 + v[1]! / 100) ** v[2]!;
    confere("o-preco-de-pagar-depois", [
      [1, (v) => [`**${br(simples(v))} reais**`]],
      [2, (v) => [`**${br(compostos(v), 2, 2)} reais**`, `${br(compostos(v) - simples(v), 2, 2)} a mais`]],
      [
        4,
        ([p]) => {
          expect(Math.round(Math.log(2) / Math.log(1 + p! / 100))).toBe(72 / p!); // a regra dos 72 acerta aqui
          return [`**${72 / p!} meses**`];
        },
      ],
      [5, ([p]) => [`**${br(((1 + p! / 100) ** 12 - 1) * 100, 2)}%** ao ano, e não ${p! * 12}%`]],
      [6, ([vista, depois]) => [`**${br((depois! / vista! - 1) * 100, 2)}%**`, `A base são os ${vista}, e não os ${depois}`]],
      [
        7,
        ([n1, v1, n2, v2, , desconto]) => {
          expect(n1! * v1!).toBe(n2! * v2!);
          const vista = n1! * v1! - desconto!;
          return [
            `primeira fica perto de ${br(taxa(vista, n1!, v1!), 2, 2)}% ao mês`,
            `segunda, perto de ${br(taxa(vista, n2!, v2!), 2, 2)}%`,
          ];
        },
      ],
      [8, ([divida, p, pago]) => [divida! * (1 + p! / 100) - pago! >= divida! ? "**nunca**" : "acaba", `continua em ${br(divida!)} reais`]],
      [
        9,
        ([vista, entrada, n, parcela]) => [
          `**${br(vista! - entrada!)} reais**`,
          `perto de ${br(taxa(vista! - entrada!, n!, parcela!), 2)}% ao mês`,
          `Quem usa ${br(vista!)}`,
          `${n} × ${parcela} são ${br(n! * parcela!)}`,
        ],
      ],
    ]);
  });

  it("a curva: zeros, máximo e mínimo", () => {
    confere("o-preco-que-rende-mais", [
      [
        2,
        ([a, b, c]) => {
          const f = (x: number) => a! * x * x - b! * x + c!;
          const x = maior(
            inteirosAte(20).map((i) => i - 10),
            (i) => -f(i),
          );
          expect([f(x - 0.01) > f(x), f(x + 0.01) > f(x)]).toEqual([true, true]);
          return ["**mínimo**", `*x* = **${x}**`, `vale ${br(f(x))}.`];
        },
      ],
      [
        3,
        ([b, c]) => [
          `**${inteirosAte(20)
            .filter((x) => x * x - b! * x + c! === 0)
            .join(" e ")}**`,
        ],
      ],
      [4, ([c]) => [-4 * c! < 0 ? "**nenhuma**" : "há resposta", `não chega a −${c}`]],
      [5, ([de, ate]) => [`**${br((de! + ate!) / 2)} reais**`]],
      [
        6,
        ([, gente, desistem, preco]) => [
          `${preco} × ${gente! - desistem! * preco!} = **${br(preco! * (gente! - desistem! * preco!))} reais**`,
        ],
      ],
      [
        7,
        ([corda]) => {
          const x = maior(inteirosAte(corda! / 2), (l) => l * (corda! / 2 - l));
          return [`**${x} por ${corda! / 2 - x} metros**`, `com ${x * (corda! / 2 - x)} metros quadrados`];
        },
      ],
      [8, ([de, para]) => [{ 9: "**nove vezes**" }[(para! / de!) ** 2]!, `${para! ** 2 - de! ** 2} metros quadrados a mais`]],
      [
        9,
        ([agora, antes]) => {
          // Na festa, a 0 real viriam 180 pessoas: é o número do exercício 6.
          const melhor = (d: number) => maior(inteirosAte(40), (p) => p * (180 - d * p));
          return [`desce de ${melhor(antes!)} para **${melhor(agora!)} reais**`];
        },
      ],
    ]);
  });

  it("achar o x, na conta e na história", () => {
    const acha = (certo: (x: number) => boolean) => inteirosAte(500).filter(certo);
    confere("quanto-custa-a-viagem", [
      [1, ([a, b, c]) => [`*x* = **${acha((x) => a! * x + b! === c)}**`]],
      [2, ([menos, da], e) => [`**${acha((x) => 2 * x - menos! === da && e.includes("dobro"))}**`]],
      [3, ([tem, guarda, custa]) => [`**${acha((x) => tem! + guarda! * x >= custa!)[0]} semanas**`]],
      [
        4,
        ([a, b, c, d]) => {
          const x = acha((i) => a! * i + b! === c! * i + d!);
          return [`*x* = **${x}**`, `os dois lados valem ${a! * x[0]! + b!}`];
        },
      ],
      [5, ([a, b, c, d]) => [acha((x) => a! * x + b! === c! * x + d!).length ? "há" : "**não há** número que sirva"]],
      [
        6,
        ([total], e) => {
          expect(e).toContain("o triplo dos de percussão");
          const [percussao] = acha((x) => x + 3 * x === total);
          return [`**${percussao}** de percussão e **${3 * percussao!}** de sopro`];
        },
      ],
      [
        7,
        ([pacotes, correia, pagou, troco]) => {
          const [cada] = acha((x) => pacotes! * x + correia! + troco! === pagou);
          return [`**${cada} reais**`, `${pacotes! * cada!} + ${correia} + ${troco} = ${pagou}`];
        },
      ],
      [8, ([cabem, partituras]) => [`**${Math.ceil(partituras! / cabem!)} caixas**`]],
      [9, ([tem, onibus, gente]) => [`**${br((tem! - onibus!) / gente!, 2, 2)} reais**`]],
    ]);
  });
});
