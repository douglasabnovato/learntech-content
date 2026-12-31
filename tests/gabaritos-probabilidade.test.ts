/* gabaritos-probabilidade.test.ts — as respostas de Probabilidade refeitas a partir do enunciado. */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { br, conferir, exercicio, numeros, type Caso } from "./gabaritos";

const PROB = "probabilidade";
const confere = (capitulo: string, casos: Caso[]) => conferir(PROB, capitulo, casos);
const doEnunciado = (capitulo: string, n: number) => numeros(exercicio(PROB, capitulo, n).enunciado);
const resumo = (capitulo: string) =>
  fs.readFileSync(path.resolve(__dirname, `../content/learn-tech/disciplinas-paginas/${PROB}/${capitulo}/resumo.md`), "utf8");
const pct = (x: number, casas = 1, fixas = 0) => `${br(100 * x, casas, fixas)}%`;
const soma = (l: number[]) => l.reduce((s, x) => s + x, 0);
const de = (n: number, conta: (i: number) => number, inicio = 0) => Array.from({ length: n }, (_, i) => conta(i + inicio));
const combina = (n: number, k: number) => de(k, (i) => (n - i) / (i + 1)).reduce((p, x) => p * x, 1);
const binomial = (n: number, p: number, k: number) => combina(n, k) * p ** k * (1 - p) ** (n - k);
const poisson = (media: number, k: number) => Math.exp(-media) * de(k, (i) => media / i, 1).reduce((p, x) => p * x, 1);
const FACES = [1, 2, 3, 4, 5, 6];
const variancia = (l: number[]) => soma(l.map((x) => (x - soma(l) / l.length) ** 2)) / l.length;
/* A área da normal padrão de `a` até `b`, em fatias finas. */
function normal(a: number, b: number) {
  const fatias = 20000;
  const passo = (b - a) / fatias;
  return soma(de(fatias, (i) => Math.exp(-((a + (i + 0.5) * passo) ** 2) / 2))) * (passo / Math.sqrt(2 * Math.PI));
}

describe("Os gabaritos de Probabilidade", () => {
  it("casos, condições e a taxa de antes", () => {
    confere("vinte-e-tres-pessoas-numa-sala", [
      [
        1,
        ([dados]) => {
          const total = 6 ** dados!;
          const iguais = total - de(dados!, (i) => 6 - i).reduce((p, x) => p * x, 1);
          return [`**${iguais} em ${total}**, ${pct(iguais / total)}`];
        },
      ],
      [2, ([pessoas, caminhos, em]) => [`**${pct(combina(pessoas!, em!) / caminhos! ** pessoas!)}**`]],
      [
        3,
        ([casas]) => {
          const boas = de(casas!, (i) => 10 - i).reduce((p, x) => p * x, 1);
          return [`${br(boas)} em ${br(10 ** casas!)}: **${pct(boas / 10 ** casas!)}**`];
        },
      ],
      [4, ([todos, onibus, bici, ambos]) => [`**${pct((onibus! + bici! - ambos!) / todos!)}**`]],
      [6, ([pessoas]) => [`**${combina(pessoas!, 2)}**`]],
      [7, ([outras]) => [`**${pct(1 - (364 / 365) ** outras!)}**`]],
    ]);
    confere("sabendo-disso-muda", [
      [1, () => [`**1 em ${FACES.filter((f) => f % 2 === 0).length}**`]],
      [2, ([cartas]) => [`**1 em ${br((cartas! * (cartas! - 1)) / (4 * 3))}**`]],
      [4, ([alarmes, falha]) => [`**${pct((falha! / 100) ** alarmes!)}**`]],
      [7, ([passos, certo]) => [`**${pct((certo! / 100) ** passos!)}**`]],
      [8, ([abertas]) => [`**${pct(1 - 1 / (abertas! + 2))}**`]], // abertas, a sua e a que sobra
    ]);
    confere("o-teste-deu-positivo", [
      [1, ([pega, falso, um, em]) => [`**${pct((pega! * um!) / (pega! * um! + falso! * (em! - um!)), 1, 1)}**`]],
      [
        2,
        ([, falso]) => {
          const [pega, , um, em] = doEnunciado("o-teste-deu-positivo", 1);
          return [`perto de **${pct((pega! * um!) / (pega! * um! + falso! * (em! - um!)), 0)}**`];
        },
      ],
      [4, ([doentes]) => [`**${pct(1 - doentes! / 100)}**`]],
      [5, ([lixo, bons]) => [`**${pct(lixo! / (lixo! + bons!), 0)}**`]], // metade e metade: os pesos se cancelam
      [
        7,
        ([app, erraApp, fone, erraFone]) => [`**${pct((fone! * erraFone!) / (fone! * erraFone! + app! * erraApp!))}** de ser do telefone`],
      ],
      [
        8,
        ([chance]) => {
          const linha = resumo("o-teste-deu-positivo").match(/\| deu negativo \|(.+)\|/)![1]!;
          const [doentes, saos, todos] = numeros(linha);
          expect(doentes! + saos!).toBe(todos);
          expect(pct(doentes! / todos!)).toBe(`${br(chance!)}%`);
          return [`Em ${br(todos!)} negativos, ${doentes} estão doentes`];
        },
      ],
    ]);
  });

  it("média, variância e desvio", () => {
    const chute = () => 1 / doEnunciado("quanto-da-em-media", 3)[1]!;
    confere("quanto-da-em-media", [
      [1, () => [`${soma(FACES)} ÷ 6 = **${br(soma(FACES) / 6)}**`]],
      [
        2,
        ([custa, quebra, conserto]) => {
          const media = (quebra! / 100) * conserto!;
          expect(media).toBeLessThan(custa!);
          return [`**${br(media)}**. Em média, a garantia custa mais.`];
        },
      ],
      [3, ([perguntas, alternativas]) => [`**${br(perguntas! / alternativas!)}**`]],
      [4, ([um, quarto]) => [`= **${br(Math.abs(chute() - (1 - chute()) * (um! / quarto!)))}**`]],
      [5, ([falha]) => [`**${br(1 / (1 - falha! / 100), 2)}**`]],
      [6, ([a, b]) => [`**${br((a! ** 2 + b! ** 2) / 2)}**, e não 2² = ${((a! + b!) / 2) ** 2}`]],
      [7, ([seis]) => [`**${br(soma(de(seis!, (i) => seis! / i, 1)) - seis!, 1)}**`]],
    ]);
    confere("quanto-isso-balanca", [
      [1, () => [`**${br(variancia(FACES), 2)}**. O desvio é a raiz: ${br(Math.sqrt(variancia(FACES)), 2)}.`]],
      [2, () => [`Desvio **${br(Math.sqrt(variancia([0, 1])))}**`]],
      [
        3,
        ([sobe]) => {
          const antes = [1500, 2100, 4000];
          const depois = antes.map((x) => x + sobe!);
          expect(variancia(depois)).toBeCloseTo(variancia(antes));
          return [`A média sobe ${br((soma(depois) - soma(antes)) / antes.length)}. O desvio fica igual.`];
        },
      ],
      [4, () => [`Multiplica por 100. A variância, por **${br(variancia(FACES.map((x) => 100 * x)) / variancia(FACES), 0)}**`]],
      [5, ([desvio, medidas]) => [`**${br(desvio! / Math.sqrt(medidas!))}**`]],
      [6, ([alvo]) => [`**${(doEnunciado("quanto-isso-balanca", 5)[0]! / alvo!) ** 2}** medidas`]],
      [7, ([, a, b]) => [`**${br(Math.hypot(a!, b!))} dias**, e não ${a! + b!}`]],
      [8, ([longe]) => [`**${pct(1 / longe! ** 2, 2)}**`]],
    ]);
  });

  it("binomial, Poisson, sorteio sem volta e geométrica", () => {
    const prova = () => {
      const [questoes, alternativas] = doEnunciado("quatro-moldes", 1);
      return (k: number) => binomial(questoes!, 1 / alternativas!, k);
    };
    confere("quatro-moldes", [
      [
        1,
        ([, , minimo]) => {
          const antes = de(minimo!, prova());
          const nomes = antes.map((x) => pct(x));
          return [`são ${nomes.slice(0, -1).join(", ")} e ${nomes.at(-1)}`, `Somam ${pct(soma(antes))}`, `**${pct(1 - soma(antes))}**`];
        },
      ],
      [2, ([acertos]) => [`**${pct(prova()(acertos!))}**`]],
      [3, ([media, k]) => [`**${pct(poisson(media!, k!))}**`]],
      [4, ([copias, ruins, testa]) => [`**${pct(combina(copias! - ruins!, testa!) / combina(copias!, testa!), 1, 1)}**`]],
      [5, ([jogadas]) => [`**${pct((5 / 6) ** jogadas!)}**`]],
      [6, ([faces]) => [`**${br(soma(de(2000, (k) => k * (1 / faces!) * (1 - 1 / faces!) ** (k - 1), 1)), 3)}**.`]],
      [8, ([um, em, dias]) => [`**${pct(1 - (1 - um! / em!) ** dias!)}**`]],
    ]);
  });

  it("esperas, a normal e as somas grandes", () => {
    const media = () => doEnunciado("o-onibus-que-nunca-chega", 3)[0]!;
    const turma = () => doEnunciado("o-onibus-que-nunca-chega", 5);
    confere("o-onibus-que-nunca-chega", [
      [1, ([passa, , espera]) => [`**1 em ${br(passa! / espera!)}**`]],
      [2, ([a, b]) => [`(${a! ** 2} + ${b! ** 2}) ÷ (2 × ${a! + b!}) = **${br((a! ** 2 + b! ** 2) / (2 * (a! + b!)))}**`]],
      [3, ([m, passa]) => [`**${pct(Math.exp(-passa! / m!))}**`]],
      [4, ([ate]) => [`**${pct(1 - Math.exp(-ate! / media()))}**`]],
      [5, ([m, desvio, a, b]) => [`**${pct(normal((a! - m!) / desvio!, (b! - m!) / desvio!))}**`]],
      [6, ([acima]) => [`**${pct(normal((acima! - turma()[0]!) / turma()[1]!, 12))}**`]],
      [7, ([a, b]) => [`${br((a! + b!) / 2)} por turma`, `**${br((a! ** 2 + b! ** 2) / (a! + b!), 1)}**`]],
    ]);
    const margem = (pessoas: number, p = 0.5) => 1.96 * Math.sqrt((p * (1 - p)) / pessoas);
    confere("somando-muitos", [
      [
        1,
        ([caras, jogadas]) => {
          const total = caras! + jogadas! / 2;
          return [`${br(jogadas! / 2)}. No total, ${br(total)} em ${br(jogadas! + caras!)}: **${pct(total / (jogadas! + caras!))}**`];
        },
      ],
      [2, ([pessoas]) => [`**${br(100 * margem(pessoas!), 1)} pontos**`]],
      [3, ([pontos]) => [`**${br((0.98 / (pontos! / 100)) ** 2, 0)}**`]],
      [
        4,
        ([pessoas, sim]) => {
          const p = sim! / 100;
          expect(p - margem(pessoas!, p)).toBeGreaterThan(0.5);
          return [`De ${pct(p - margem(pessoas!, p))} a ${pct(p + margem(pessoas!, p))}`];
        },
      ],
      [6, () => [`cai **${pct(1 - margem(200) / margem(100), 0)}**`]],
      [
        7,
        ([poucas, muitas, , atrasos]) => {
          const dias = (n: number) => soma(de(n + 1, (k) => (100 * k >= atrasos! * n ? binomial(n, 0.5, k) : 0)));
          expect(dias(muitas!)).toBeLessThan(0.0001);
          return [`Na **pequena**: ${pct(dias(poucas!))} dos dias, contra menos de 0,01%`];
        },
      ],
      [
        8,
        ([dados]) => [
          `${br(dados! * 3.5)} e √(${dados} × ${br(variancia(FACES), 2)}) = **${br(Math.sqrt(dados! * variancia(FACES)), 1)}**`,
        ],
      ],
    ]);
  });

  it("momentos, mudanças de escala e a tabela das famílias", () => {
    const maior = FACES.flatMap((a) => FACES.map((b) => Math.max(a, b)));
    confere("transformar-o-acaso", [
      [1, () => [`**${br(soma(FACES.map((x) => x * x)) / 6, 2)}**. Menos 3,5²: ${br(variancia(FACES), 2)}.`]],
      [
        3,
        () => {
          const [a, b] = numeros(resumo("transformar-o-acaso").match(/Dois balcões recebem (.+?) por hora/)![1]!);
          return [`Poisson de média ${a! + b!}`, `**${pct(poisson(a! + b!, 0))}**`];
        },
      ],
      [4, ([variancia_]) => [`**${br((9 / 5) ** 2 * variancia_!)}**`]],
      [6, ([m]) => [`Segunda: ${2 * m! ** 2}. ${2 * m! ** 2} − ${m! ** 2} = **${2 * m! ** 2 - m! ** 2}**`]],
      [
        7,
        (v) => {
          const casos = maior.filter((x) => x === v.at(-1)).length;
          return [`${casos} dos ${maior.length} pares: **${pct(casos / maior.length)}**`];
        },
      ],
      [8, () => [`${soma(maior)}/${maior.length} = **${br(soma(maior) / maior.length, 2)}**`]],
    ]);
    const FAMILIA = "uma-familia-de-curvas";
    confere(FAMILIA, [
      [1, () => [`a média é 7/2 = ${br(soma(FACES) / 6)}, e a variância, 35/12 = **${br(variancia(FACES), 2)}**`]],
      [2, ([certo, conexoes]) => [`**${br(conexoes! / (certo! / 100))}**`]],
      [
        3,
        ([tentativas]) => {
          const [certo, r] = doEnunciado(FAMILIA, 2).map((x, i) => (i ? x : x / 100));
          return [`**${pct(combina(tentativas! - 1, r! - 1) * certo! ** r! * (1 - certo!) ** (tentativas! - r!))}**`];
        },
      ],
      [4, ([pessoas, m]) => [`${pessoas! * m!} minutos, e raiz de ${pessoas! * m! ** 2} = **${br(m! * Math.sqrt(pessoas!), 1)}**`]],
      [7, ([normais]) => [`**${normais! * Math.round(normal(-9, 9))}**`]],
      [8, () => [`média de **${pct(1 / 2)}**, e desvio de ${br(100 * Math.sqrt(1 / 12), 0)} pontos`]], // a Beta (1, 1) é a uniforme
    ]);
  });
});
