/* gabaritos-inteligencia-artificial-para-devs.test.ts — as respostas de IA para Devs, refeitas a partir do enunciado e do programa do capítulo. */
import { describe, expect, it } from "vitest";
import { br, conferir, exercicio, programa, type Caso } from "./gabaritos";

const IA = "inteligencia-artificial-para-devs";
const confere = (capitulo: string, casos: Caso[]) => conferir(IA, capitulo, casos);
const soma = (lista: number[]) => lista.reduce((a, b) => a + b, 0);
const media = (lista: number[]) => soma(lista) / lista.length;

describe("Os gabaritos de Inteligência Artificial para Devs", () => {
  it("antes de pôr no ar: bairros e frases", () => {
    type Bairro = { achou: number; perdeu: number; alarme: number; resto: number };
    const { bairros, depois, frases, verdadeiras } = programa(IA, "antes-de-por-no-ar", ["bairros", "depois", "frases", "verdadeiras"]);
    const [centro, varzea] = [bairros.Centro as Bairro, bairros.Várzea as Bairro];
    const total = (b: Bairro) => soma(Object.values(b));
    const escolhas = (Object.values(depois) as Set<string>[]).map((s) => s.size).filter((n) => n > 1);
    confere("antes-de-por-no-ar", [
      [
        1,
        () => [
          `**${total(centro)} do Centro e ${total(varzea)} da Várzea**`,
          { 4: "pesa quatro vezes mais" }[total(centro) / total(varzea)]!,
        ],
      ],
      [
        2,
        ([nosso]) => {
          const calado = (100 * (varzea.alarme + varzea.resto)) / total(varzea);
          expect((100 * (varzea.achou + varzea.resto)) / total(varzea)).toBe(nosso);
          return [`**${br(calado)}%, ${calado > nosso! ? "mais" : "menos"} do que o nosso modelo**`];
        },
      ],
      [
        5,
        ([avisos, monta]) => {
          expect([frases.length, verdadeiras, escolhas.reduce((a, b) => a * b, 1)]).toEqual([monta, avisos, monta]);
          return [`**de ${escolhas.join(" × ")} escolhas livres**`, "Só três delas"];
        },
      ],
    ]);
  });

  it("a reta e os vizinhos", () => {
    const { a: inclina, b: comeca } = programa(IA, "aprender-com-exemplos", ["a", "b"]);
    confere("aprender-com-exemplos", [
      [
        4,
        ([a, b, sacos, vieram]) => {
          expect([a, b]).toEqual([inclina, comeca]);
          const previsto = a! * sacos! + b!;
          return [`**previsão de ${br(previsto)} kg, com erro de ${br(vieram! - previsto)} kg**`];
        },
      ],
      // Cada item aparece duas vezes: três vagas cabem em dois itens diferentes.
      [9, () => ["O k de 3", { 2: "só dois itens diferentes" }[Math.ceil(3 / 2)]!]],
    ]);
  });

  it("precisão, revocação e F1", () => {
    confere("decorou-ou-aprendeu", [
      [
        1,
        ([ruins, acha, alarmes]) => [`**${br(acha! / (acha! + alarmes!), 2, 2)} de precisão e ${br(acha! / ruins!, 2, 2)} de revocação**`],
      ],
      [2, ([fardos, ruins]) => [`**revocação de ${br(ruins! / ruins!)} e precisão de ${br(ruins! / fardos!)}**`]],
      [3, ([p, r]) => [`**F1 de ${br((2 * p! * r!) / (p! + r!))}, contra ${br((p! + r!) / 2)} da média**`]],
    ]);
  });

  it("o centro e a rua mais perto", () => {
    confere("juntar-sem-ninguem-dizer-o-nome", [
      [
        1,
        (v) => {
          const coluna = (k: number) => media(v.filter((_, i) => i % 2 === k));
          return [`**${br(coluna(0))} de papel e uns ${br(coluna(1), 2)} de plástico**`];
        },
      ],
      [
        2,
        ([x, y, ...c]) => {
          const centros = [0, 2, 4].map((i) => [c[i]!, c[i + 1]!] as const);
          const longe = (p: readonly [number, number]) => Math.hypot(p[0] - x!, p[1] - y!);
          const perto = centros.reduce((a, b) => (longe(b) < longe(a) ? b : a));
          return [`o do centro em [${perto.join(", ")}]**`, "mais próximo dos três"];
        },
      ],
    ]);
  });

  it("a janela: tamanho do mapa, pesos e sobreposição", () => {
    const { borda, sobreposicao, certa } = programa(IA, "olhar-por-uma-janelinha", ["borda", "sobreposicao", "certa"]);
    confere("olhar-por-uma-janelinha", [
      [
        1,
        ([foto, , janela]) => {
          const lado = foto! - janela! + 1;
          return [`**${lado} por ${lado}, com ${lado * lado} casas no total**`];
        },
      ],
      [
        2,
        ([foto]) => {
          const lado = foto! + 2 - borda.length + 1;
          expect(lado).toBe(foto);
          return [`**sai ${lado} por ${lado}, o tamanho original**`];
        },
      ],
      [3, ([l, a, pixels, neuronios]) => [`**${l! * a! + 1} contra ${br(neuronios! * (pixels! + 1))}, na mesma foto pequena**`]],
      [4, ([cores, l, a]) => [`**${cores! * l! * a! + 1} números: ${cores! * l! * a!} pesos e o viés**`]],
      [
        5,
        () => {
          const linhas = [0, 1, 2].map((i) => (borda as number[][]).map((l) => l[i]!));
          expect(soma(linhas.flat())).toBe(0);
          const [cima, meio, baixo] = linhas.map((l) => (new Set(l).size === 1 ? br(l[0]!) : "misturada"));
          return [`**linha de cima com ${cima}, do meio com ${meio}, de baixo com ${baixo}**`];
        },
      ],
      [8, () => [`**${sobreposicao(certa, certa)} para as iguais e ${sobreposicao(certa, { ...certa, x: 60 })} para as separadas**`]],
    ]);
  });

  it("o corte que o programa acha e o do meio", () => {
    const { exemplos, erros } = programa(IA, "regra-escrita-ou-exemplo-mostrado", ["exemplos", "erros"]);
    const semErro = Array.from({ length: 401 }, (_, corte) => corte).filter((corte) => erros(corte) === 0);
    const pesos = (material: string) => (exemplos as [number, string][]).filter(([, m]) => m === material).map(([p]) => p);
    confere("regra-escrita-ou-exemplo-mostrado", [
      [
        3,
        ([achou, outro]) => {
          expect([semErro[0], semErro.includes(outro!)]).toEqual([achou, true]);
          return [`**porque ${semErro[0]} é o primeiro que chega a zero erros**`];
        },
      ],
      [
        4,
        ([de, ate]) => {
          expect([semErro[0], semErro.at(-1)]).toEqual([de, ate]);
          return [`**perto de ${br((Math.max(...pesos("plástico")) + Math.min(...pesos("vidro"))) / 2)}**`];
        },
      ],
    ]);
  });

  it("sorteio de horários e a nota de cada casa", () => {
    const { verdade, nota } = programa(IA, "tentar-errar-e-ajustar", ["verdade", "nota"]);
    const reais = Object.values(verdade) as number[];
    // De trás para a frente: a ponta vale 10; cada casa antes dela vale -1 + 0,9 × a seguinte.
    const certa = [10];
    while (certa.length < 5) certa.unshift(-1 + 0.9 * certa[0]!);
    expect((nota as number[][]).slice(0, 5).map((n) => n[1]!.toFixed(1))).toEqual(certa.map((n) => n.toFixed(1)));
    confere("tentar-errar-e-ajustar", [
      [
        1,
        ([manha, tarde, noite]) => {
          expect(Math.max(manha!, tarde!, noite!)).toBe(manha);
          return [`**a manhã, e assim até a média dela cair abaixo de ${Math.max(tarde!, noite!)}**`];
        },
      ],
      [2, ([c, viagens]) => [`**umas ${br(c! * viagens!)} viagens`, `Umas ${br((c! * viagens! * 2) / 3)} vão para outro horário`]],
      [3, ([c]) => [`uns ${br(c! * media(reais) + (1 - c!) * Math.max(...reais))} sacos`, "**porque gasta metade das viagens sorteando**"]],
      [4, ([alta, baixa]) => [`**${br(certa[alta!]!)} na casa ${alta} e ${br(certa[baixa!]!)} na casa ${baixa}**`]],
      [5, ([casa]) => [`**uns ${br(certa[casa!]!, 2)}, bem menos do que os ${certa[4]} da ponta**`, `mostrou ${br(certa[casa!]!, 1)}`]],
      [
        6,
        () => {
          // Passo de graça: com 0,9, chegar em 5 passos vale mais que em 9; com 1, vale o mesmo.
          const vale = (fator: number, passos: number) => 10 * fator ** (passos - 1);
          expect([vale(0.9, 5) > vale(0.9, 9), vale(1, 5) === vale(1, 9)]).toEqual([true, true]);
          return ["**sim, por causa do pedaço de 0,9**", "com 1 no lugar de 0,9"];
        },
      ],
    ]);
  });

  it("notas em logaritmo e medidas de som", () => {
    confere("texto-e-voz-viram-numeros", [
      [4, ([a, b]) => [`**umas ${br(Math.exp(b! - a!), 0)} vezes`]],
      [7, ([minutos, mil]) => [`**${br(minutos! * 60 * mil!)} mil números`]],
      [8, ([mil]) => [`**mais de ${2 * mil!} mil medidas por segundo**`]],
    ]);
  });

  it("os pesos de um neurônio que responde o contrário", () => {
    const { resposta } = exercicio(IA, "um-neuronio", 3);
    const pares = resposta
      .match(/peso −(\d+) e viés (\d+), por exemplo\*\*\. .*, como −(\d+) e (\d+)\./)!
      .slice(1)
      .map(Number);
    const contrario = (peso: number, vies: number) => [0, 1].map((x) => (x * -peso + vies > 0 ? 1 : 0));
    expect(contrario(pares[0]!, pares[1]!)).toEqual([1, 0]);
    expect(contrario(pares[2]!, pares[3]!)).toEqual([1, 0]);
    expect(pares.slice(0, 2)).not.toEqual(pares.slice(2)); // "outros pares" precisa ser outro
  });

  it("que regra um neurônio segue, testada em todos os casos", () => {
    const acende = (pesos: number[], vies: number) => (x: number[]) => soma(pesos.map((p, i) => p * x[i]!)) + vies > 0;
    const casos = [0, 1].flatMap((a) => [0, 1].map((b) => [a, b]));
    const regras = { "“ou”": ([a, b]: number[]) => a! + b! > 0, "“e”": ([a, b]: number[]) => a! + b! === 2 };
    /* Os números com sinal da frase do enunciado que fala dos pesos ou do viés: "Pesos 1, 2 e −2, viés −1." */
    const comSinal = (enunciado: string) =>
      (
        enunciado
          .split(/(?<=[.?]) /)
          .find((frase) => /pesos|viés/i.test(frase))!
          .match(/−?\d+/g) ?? []
      ).map((n) => Number(n.replace("−", "-")));
    let pesosDoPrimeiro: number[] = [];
    const qual = (vies: number) =>
      Object.entries(regras).find(([, regra]) => casos.every((x) => regra(x) === acende(pesosDoPrimeiro, vies)(x)))?.[0];
    const soUm = ([a, b]: number[]) => a !== b;
    // Nenhuma reta acerta os quatro casos de "só um": procura pesos e vieses numa grade.
    const grade = Array.from({ length: 13 }, (_, i) => (i - 6) / 2);
    const melhor = Math.max(
      ...grade.flatMap((p) => grade.flatMap((q) => grade.map((v) => casos.filter((x) => acende([p, q], v)(x) === soUm(x)).length))),
    );
    confere("um-neuronio", [
      [
        1,
        (_, e) => {
          const [a, b, vies] = comSinal(e);
          pesosDoPrimeiro = [a!, b!];
          return [`**é a regra ${qual(vies!)}:`];
        },
      ],
      [2, (_, e) => [`**vira a regra ${qual(comSinal(e)[0]!)}:`]],
      [7, () => [{ 3: "**três dos quatro casos" }[melhor]!]],
      [
        8,
        (_, e) => {
          const [a, b, c, vies] = comSinal(e);
          const comTerceira = casos.filter((x) => acende([a!, b!, c!], vies!)([...x, x[0]! * x[1]!]) === soUm(x)).length;
          return [comTerceira === 4 ? "**funciona nos quatro casos" : "não funciona"];
        },
      ],
      [
        9,
        (_, e) => {
          const [a, b, c, vies] = comSinal(e);
          const levo = (carro: number) => (acende([a!, b!, c!], vies!)([1, 1, carro]) ? "sim" : "não");
          return [`**a pé, ${levo(0)}; de carro, ${levo(1)}**`];
        },
      ],
    ]);
  });

  it("vários neurônios: quantos números, o passo enorme e o preço do palpite", () => {
    const { nova, treinar, erro } = programa(IA, "varios-neuronios", ["nova", "treinar", "erro"]);
    confere("varios-neuronios", [
      [
        1,
        () => {
          const [meio, saida] = [nova(1).meio.flat().length, nova(1).saida.length];
          return [`**${{ 9: "nove" }[(meio + saida) as 9]} números: ${meio} no meio e ${saida} na saída**`];
        },
      ],
      [
        2,
        ([entradas, meio, saida]) => [
          `**${br(meio! * (entradas! + 1) + saida! * (meio! + 1))} números`,
          `Cada entrada nova traz mais ${meio}.`,
        ],
      ],
      [
        5,
        ([, enorme]) => {
          const depois = [10, 100, 1000].map((vezes) => erro(treinar(nova(1), vezes, enorme)));
          expect(depois.every((e) => e > 100)).toBe(true);
          return ["Com o começo 1, o erro passa de 100"];
        },
      ],
      [
        6,
        ([, a, b]) => {
          const [barato, caro] = [-Math.log(a!), -Math.log(b!)];
          return [`**${br(barato, 2)} e ${br(caro, 2)}: umas ${{ 5: "cinco" }[Math.round(caro / barato)]} vezes mais**`];
        },
      ],
      [8, ([quantas]) => [`**${br(1 / quantas!, 3)} para cada uma das três respostas**`]],
    ]);
  });
});
