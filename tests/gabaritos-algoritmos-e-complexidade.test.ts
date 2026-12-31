/* gabaritos-algoritmos-e-complexidade.test.ts — as respostas de Algoritmos e Complexidade, refeitas com o programa de cada capítulo.
   As voltas por 9 lugares e as ligações que faltam ficam em exercicios-das-disciplinas.test.ts. */
import { describe, expect, it } from "vitest";
import { br, conferir, programa, type Caso } from "./gabaritos";

const AC = "algoritmos-e-complexidade";
const confere = (capitulo: string, casos: Caso[]) => conferir(AC, capitulo, casos);
const ate = (n: number, de = 1) => Array.from({ length: Math.max(0, n - de + 1) }, (_, i) => de + i);
const soma = (lista: number[]) => lista.reduce((a, b) => a + b, 0);
const fatorial = (n: number) => ate(n).reduce((a, b) => a * b, 1);

describe("Os gabaritos de Algoritmos e Complexidade", () => {
  it("a árvore que não entorta: topo, giros e a mais magra", () => {
    const { topo, emOrdem, inserir, regra, girosDe } = programa(AC, "a-arvore-que-nao-entorta", [
      "topo: (lista) => { giros = 0; const a = lista.reduce(inserir, null); return [a.n, giros]; }",
      "emOrdem",
      "inserir",
      "regra",
      "girosDe: (faz) => { giros = 0; const no = faz(); return [no, giros]; }",
    ]);
    const magra = (altura: number): number => (altura < 1 ? 0 : 1 + magra(altura - 1) + magra(altura - 2));
    const emTexto = { 1: "um giro", 2: "dois giros" } as Record<number, string>;
    confere("a-arvore-que-nao-entorta", [
      [1, (v) => [`**${topo(v)[0]}**`, emTexto[topo(v)[1]]!]],
      [2, (v) => [`**${topo(v)[0]}**`, emTexto[topo(v)[1]]!]],
      [3, ([esq, dir]) => [`**${br(dir! - esq!)}**`]],
      [
        4,
        () => {
          // Chegadas embaralhadas: depois de cada inserção a ordem continua, com no máximo um conserto (dois giros).
          const chegam = ate(200).map((i) => (i * 73) % 211);
          let raiz: unknown = null;
          for (const [i, n] of chegam.entries()) {
            const [nova, giros] = girosDe(() => inserir(raiz, n));
            raiz = nova;
            expect(giros).toBeLessThanOrEqual(2);
            expect([...emOrdem(raiz)]).toEqual(chegam.slice(0, i + 1).sort((a, b) => a - b));
          }
          return ["**não**"];
        },
      ],
      [5, () => ["**não**, na inserção"]], // o limite de dois giros por inserção foi conferido no exercício 4
      [
        6,
        () => {
          const no = (n: number, alt: number, esq: unknown = null) => ({ n, alt, esq, dir: null as unknown });
          const dois = { ...no(2, 2, no(1, 1)), dir: no(3, 1) };
          return [regra(no(4, 3, dois)) ? "**sim**" : "**não**"];
        },
      ],
      [
        7,
        ([altura, a1, a2, n1, n2]) => {
          expect([magra(a1!), magra(a2!)]).toEqual([n1, n2]);
          return [`**${magra(altura!)} nós**`];
        },
      ],
    ]);
  });

  it("o acumulado, o maior e o menor", () => {
    const { quilos, entre } = programa(AC, "a-mesma-resposta-com-menos-contas", ["quilos", "entre"]);
    confere("a-mesma-resposta-com-menos-contas", [
      [
        1,
        ([de, fim]) => {
          expect(entre(de, fim)).toBe(soma(quilos.slice(de, fim! + 1)));
          return [`**${entre(de, fim)} quilos**`];
        },
      ],
      [
        2,
        ([dia]) => {
          expect(entre(dia, dia)).toBe(quilos[dia!]);
          return [`**${entre(dia, dia)} quilos**`];
        },
      ],
      [4, ([dias, lista]) => [`**${ate(1000).find((p) => dias! * p >= lista! + p)} perguntas**`]],
      [
        6,
        () => {
          const comparacoes = (n: number) => ate(n).slice(1).length;
          for (const n of ate(20)) expect(n - comparacoes(n)).toBe(1);
          return [`**n − ${20 - comparacoes(20)} comparações**`];
        },
      ],
      [
        7,
        ([n]) => {
          const pares = n! / 2;
          const total = pares + 2 * (pares - 1);
          return [`= **${total} comparações**`, `cerca de ${br(total / n!, 1)} por número`];
        },
      ],
    ]);
  });

  it("caixas dentro de caixas e a torre", () => {
    type Caixa = { caixas: Caixa[] };
    const { doacao, mover } = programa(AC, "caixa-dentro-de-caixa", ["doacao", "mover"]);
    const quantas = (c: Caixa): number => 1 + soma(c.caixas.map(quantas));
    confere("caixa-dentro-de-caixa", [
      [1, () => [`**${quantas(doacao)} caixas**`]],
      [
        5,
        (v) => {
          const n = v.at(-1)!;
          return [`**${ate(n).reduce((total) => total * n, 1)}, e não ${fatorial(n)}**`];
        },
      ],
      [6, ([base, menos, n]) => [`**${mover(n, "A", "C", "B") === base! ** n! - menos! ? mover(n, "A", "C", "B") : "?"} movimentos**`]],
      [7, ([n]) => [`**${Math.floor(mover(n, "A", "C", "B") / 86_400)} dias**`]],
    ]);
  });

  it("jogar metade fora: posições, contagem e perguntas", () => {
    const { prateleira, primeiraQueServe } = programa(AC, "jogar-metade-fora", ["prateleira", "primeiraQueServe"]) as {
      prateleira: number[];
      primeiraQueServe: (n: number, serve: (i: number) => boolean) => { posicao: number; olhadas: number };
    };
    const primeira = (dia: number) => primeiraQueServe(prateleira.length, (i) => prateleira[i]! >= dia).posicao;
    confere("jogar-metade-fora", [
      [
        1,
        ([dia, posicao]) => {
          expect(primeira(dia!)).toBe(posicao);
          return [`**${prateleira.filter((d) => d < dia!).length} caixas**`];
        },
      ],
      [
        2,
        ([de, fim]) => {
          const caixas = prateleira.slice(primeira(de!), primeira(fim! + 1));
          expect(caixas).toEqual(prateleira.filter((d) => d >= de! && d <= fim!));
          return [`**${caixas.length} caixas**`, `${caixas.slice(0, -1).join(", ")} e ${caixas.at(-1)}`];
        },
      ],
      [
        3,
        () => {
          const { posicao, olhadas } = primeiraQueServe(0, () => true);
          return [`**posição ${posicao}, com ${olhadas} olhadas**`];
        },
      ],
      [
        5,
        ([de, fim]) => {
          const pior = Math.max(...ate(fim!, de!).map((segredo) => primeiraQueServe(fim! - de!, (i) => i + de! >= segredo).olhadas));
          return [`**${pior} perguntas**`];
        },
      ],
    ]);
  });

  it("o caminho mais barato e a volta completa", () => {
    type Mapa = Record<string, Record<string, number>>;
    const { minutos, caminhos } = programa(AC, "o-caminho-mais-barato-e-a-volta-completa", ["minutos", "caminhos"]) as {
      minutos: Mapa;
      caminhos: (mapa: Mapa, inicio: string) => { tempo: Record<string, number>; veioDe: Record<string, string> };
    };
    const comRua = (a: string, b: string, tempo: number): Mapa => ({
      ...minutos,
      [a]: { ...minutos[a], [b]: tempo },
      [b]: { ...minutos[b], [a]: tempo },
    });
    const rota = (veioDe: Record<string, string>, fim: string): string[] => (veioDe[fim] ? [...rota(veioDe, veioDe[fim]), fim] : [fim]);
    const voltas = (lugares: number) => fatorial(lugares - 1) / 2;
    confere("o-caminho-mais-barato-e-a-volta-completa", [
      [
        1,
        () => {
          const { tempo, veioDe } = caminhos(minutos, "Depósito");
          const passa = rota(veioDe, "Feira");
          return [`${passa.slice(0, -1).join(", ")} e Feira`, `**${tempo.Feira} minutos**`];
        },
      ],
      [
        2,
        ([nova]) => {
          const { tempo } = caminhos(comRua("Depósito", "Feira", nova!), "Depósito");
          return [`**${tempo.Feira}**`, `**${tempo.Creche} minutos**`];
        },
      ],
      [
        3,
        () => {
          const { tempo, veioDe } = caminhos(comRua("Praça", "Escola", Infinity), "Depósito");
          return [`**${tempo.Creche} minutos**, passando pela ${veioDe.Creche}`];
        },
      ],
      [7, ([n]) => [`${fatorial(n! - 1)} ÷ 2 = **${voltas(n!)} voltas**`]],
      [
        9,
        ([n, quantas, milhoes]) => {
          expect(voltas(n!)).toBe(quantas);
          const porSegundo = milhoes! * 1e6;
          expect(voltas(20) / porSegundo / (365.25 * 86_400)).toBeGreaterThan(1000);
          return [`**${br(quantas! / porSegundo / 3600, 0)} horas**`, "passa de mil anos"];
        },
      ],
    ]);
  });

  it("o que acontece quando dobra", () => {
    confere("o-que-acontece-quando-dobra", [
      [
        2,
        ([segundos, antes, depois]) => {
          const vezes = depois! / antes!;
          return [`**${segundos! * vezes ** 2} segundos**, e não ${segundos! * vezes}`];
        },
      ],
      [
        4,
        ([comeca, dobra, n]) => {
          let voltas = 0;
          for (let i = comeca!; i < n!; i *= dobra!) voltas++;
          return [`**${voltas} voltas**`];
        },
      ],
      [
        7,
        ([fator]) => {
          const empate = ate(1000).find((n) => fator! * n === n * n)!;
          expect((empate - 1) ** 2).toBeLessThan(fator! * (empate - 1)); // antes do empate, n² gasta menos
          return [`menos de ${empate} caixas, ganha o **colega**`, `com ${empate}, empatam`];
        },
      ],
      [
        8,
        ([caixas]) => {
          const anos = 2 ** caixas! / 1e9 / (365.25 * 86_400);
          expect(Math.abs(anos - 36.5)).toBeLessThan(0.1);
          return [`**${Math.floor(anos)} anos e meio**`, `só daria conta de ${Math.floor(Math.log2(10))} caixas a mais`];
        },
      ],
    ]);
  });

  it("pontos e ligações", () => {
    const { mapa } = programa(AC, "pontos-e-ligacoes", ["mapa"]) as { mapa: Map<string, string[]> };
    const graus = [...mapa].map(([lugar, vizinhos]) => [lugar, vizinhos.length] as const);
    confere("pontos-e-ligacoes", [
      [1, () => [...graus.map(([lugar, grau]) => `${lugar} ${grau}`), `**${soma(graus.map(([, g]) => g))}**`]],
      [2, ([achou]) => [achou! % 2 ? "**errou a conta**" : "acertou"]],
      [3, ([gente]) => [`**${soma(ate(gente! - 1))} rondas**`]],
    ]);
  });

  it("juntar montes, níveis e o pior do quicksort", () => {
    const { junta } = programa(AC, "por-em-ordem-em-pedacos", [
      "junta: (a, b) => { comparou = 0; const lista = juntar(a, b, (x, y) => x < y); return { lista, comparou }; }",
    ]) as { junta: (a: number[], b: number[]) => { lista: number[]; comparou: number } };
    confere("por-em-ordem-em-pedacos", [
      [
        1,
        (v) => {
          const { lista, comparou } = junta(v.slice(0, 3), v.slice(3));
          return [`**${lista.join(", ")}**`, `com ${comparou} comparações`];
        },
      ],
      [
        2,
        (v) => {
          const n = v.at(-1)!;
          const alternados = junta(
            ate(n).map((i) => 2 * i),
            ate(n).map((i) => 2 * i + 1),
          );
          return [`**${alternados.comparou} comparações**`, `que as ${2 * n} caixas`];
        },
      ],
      [4, () => [`**n²/${10 ** 2 / (2 * (10 / 2) ** 2)}**`]],
      [
        5,
        ([n]) => {
          let niveis = 0;
          for (let monte = n!; monte > 1; monte /= 2) niveis++;
          return [`**${niveis} níveis**`, `= ${br(n!)}`];
        },
      ],
      [
        6,
        ([contou]) => {
          expect(soma(ate(999))).toBe(contou);
          return [`**${br(soma(ate(999)))} comparações**`];
        },
      ],
    ]);
  });

  it("uma volta de cada método e as contas deles", () => {
    type Conta = { comparou: number; gravou: number };
    type Metodo = (l: number[], antes: (a: number, b: number) => boolean, c: Conta) => void;
    const { selecao, insercao } = programa(AC, "por-em-ordem-uma-caixa-por-vez", ["selecao", "insercao"]) as Record<string, Metodo>;
    const comparacoes = (metodo: Metodo, lista: number[]) => {
      const c = { comparou: 0, gravou: 0 };
      metodo([...lista], (a, b) => a < b, c);
      return c.comparou;
    };
    confere("por-em-ordem-uma-caixa-por-vez", [
      [
        1,
        (v) => {
          const menor = v.indexOf(Math.min(...v));
          [v[0], v[menor]] = [v[menor]!, v[0]!];
          return [`**${v.join(", ")}**`];
        },
      ],
      [
        2,
        (v) => {
          for (let i = 0; i + 1 < v.length; i++) if (v[i]! > v[i + 1]!) [v[i], v[i + 1]] = [v[i + 1]!, v[i]!];
          return [`**${v.join(", ")}**`];
        },
      ],
      [
        3,
        (numeros) => {
          const [voltas, ...v] = numeros; // "as duas primeiras voltas"
          const prontas = v.slice(0, voltas! + 1).sort((a, b) => a - b);
          return [`**${[...prontas, ...v.slice(voltas! + 1)].join(", ")}**`, { 3: "três em ordem" }[prontas.length]!];
        },
      ],
      [
        4,
        ([n]) => {
          const contas = [ate(n!), ate(n!).reverse()].map((lista) => comparacoes(selecao!, lista));
          expect(new Set(contas).size).toBe(1);
          return [`**${contas[0]} comparações, sempre**`];
        },
      ],
      [
        5,
        ([contou, n]) => {
          expect(comparacoes(insercao!, ate(n!).reverse())).toBe(contou);
          return [`${n! - 1} × ${n} ÷ 2 = **${br(((n! - 1) * n!) / 2)} comparações**`];
        },
      ],
      [
        9,
        ([mil, novas]) => {
          const n = mil! * 1000 + novas!;
          return [`mais de ${Math.floor((n * (n - 1)) / 2 / 1e6)} milhões`];
        },
      ],
    ]);
  });

  it("procurar descendo a árvore", () => {
    const { raiz, procurar, percorrer } = programa(AC, "procurar-descendo", ["raiz", "procurar", "percorrer"]);
    const ordem = percorrer(raiz, "entre") as number[];
    confere("procurar-descendo", [
      [
        1,
        ([codigo]) => {
          const { achou, caminho } = procurar(raiz, codigo);
          expect([achou, caminho.length]).toEqual([true, 3]);
          return [`**${caminho.slice(0, -1).join(", ")} e ${caminho.at(-1)}**: três olhadas`];
        },
      ],
      [
        2,
        ([codigo]) => {
          const { achou, caminho } = procurar(raiz, codigo);
          expect(achou).toBe(false);
          return [`**à ${codigo! > caminho.at(-1) ? "direita" : "esquerda"} do ${caminho.at(-1)}**`];
        },
      ],
      [3, () => [`**${ordem[0]}**, e a maior, o **${ordem.at(-1)}**`]],
      [4, ([sai]) => [`**${ordem[ordem.indexOf(sai!) + 1]}**`]],
      [7, () => [`**${ate(20).find((h) => 2 ** h - 1 >= 1000)}**, e a maior, **${br(1000)}**`]],
    ]);
  });
});
