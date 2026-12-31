/* gabaritos-circuitos-digitais.test.ts — as respostas de Circuitos Digitais refeitas: cada circuito é simulado a partir do enunciado. */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { br, conferir, numeros, type Caso } from "./gabaritos";

const CD = "circuitos-digitais";
const confere = (capitulo: string, casos: Caso[]) => conferir(CD, capitulo, casos);
const resumo = (capitulo: string) =>
  fs.readFileSync(path.resolve(__dirname, `../content/learn-tech/disciplinas-paginas/${CD}/${capitulo}/resumo.md`), "utf8");
const ate = (n: number, inicio = 0) => Array.from({ length: n }, (_, i) => i + inicio);
const codigos = (texto: string) => [...texto.matchAll(/`([^`]+)`/g)].map((m) => m[1]!);
const bin = (n: number, casas: number) => n.toString(2).padStart(casas, "0");
const fios = (lugares: number) => ate(64).find((n) => 2 ** n >= lugares)!;
/* Uma soma de produtos, como "C'A' + BA": vale 1 se algum produto tem todas as letras de acordo. */
const vale = (soma: string, letras: Record<string, number>) =>
  soma.split(" + ").some((p) => [...p.matchAll(/([A-Z])('?)/g)].every(([, l, nao]) => letras[l!] === (nao ? 0 : 1)));

describe("Os gabaritos de Circuitos Digitais", () => {
  it("expressões, peças e memórias", () => {
    confere("quando-o-desenho-engana", [
      [
        2,
        (_, texto) => {
          const casos = numeros(texto.match(/Σm\(([^)]+)\)/)![1]!);
          const faltam = ate(8).filter((n) => !casos.includes(n));
          return [`ΠM(${faltam.join(", ")})`, `O contrário é Σm(${faltam.join(", ")})`];
        },
      ],
      [4, ([casos]) => [`**${4 - fios(casos!)}**`]],
      [8, () => [`${br(3 ** 10)} ÷ 10: uns **${br(Math.round(3 ** 10 / 10))}** grupos`]],
    ]);
    confere("pecas-que-ja-vem-prontas", [
      [
        2,
        ([a, b]) => {
          const soma = a! + b!;
          const certa = soma + (soma > 9 ? 6 : 0);
          const quatro = (n: number) => `${n >> 4} ${bin(n & 15, 4)}`;
          return [`${soma} em binário é \`${quatro(soma)}\`. Passou: mais 6, \`${quatro(certa)}\`. Vai um e fica ${certa & 15}.`];
        },
      ],
      [
        3,
        ([n]) => {
          const casas = [...String(n)].map((d) => bin(Number(d), 4));
          return [`\`${casas.join(" ")}\`: ${casas.join("").length} bits. Em binário, bastam ${n!.toString(2).length}.`];
        },
      ],
      [
        4,
        ([casa, soma]) => [
          `Dobrada, daria ${2 * casa!}`,
          `Com ${casa! + soma!}, dobra para ${2 * (casa! + soma!)}: vai um e fica ${(2 * (casa! + soma!)) & 15}`,
        ],
      ],
      [
        6,
        () => {
          const soma = resumo("pecas-que-ja-vem-prontas").match(/\| c \| `([^`]+)` \|/)![1]!;
          const apaga = ate(10).filter((n) => !vale(soma, { A: n & 1, B: (n >> 1) & 1, C: (n >> 2) & 1, D: n >> 3 }));
          return [`No **${apaga.join(" e no ")}**.`];
        },
      ],
      [8, ([bits]) => [`${2 * bits!} fios: \`2**${2 * bits!}\` dá ${br(2 ** (2 * bits!))} linhas`]],
    ]);
    confere("uma-torneira-para-muitos-canos", [
      [1, ([bits]) => [`= **${2 ** bits!}** fios`]],
      [2, ([entradas]) => [`São **${fios(entradas!)}**`]],
      [
        3,
        () => [
          `\`${ate(4)
            .map((n) => (n >> 1) ^ (n & 1))
            .join(" ")}\``,
        ],
      ],
      [
        4,
        () => {
          const dado = (a: number) => ["B", "B'"].find((d) => ate(2).every((b) => (d === "B" ? b : 1 - b) === (a ^ b)))!;
          return [`Com A em 0, o dado é \`${dado(0)}\`; com A em 1, \`${dado(1)}\`.`];
        },
      ],
      [5, ([entradas]) => [`Com **${entradas! - 1}**`]],
      [6, (v) => [`o número **${Math.max(...v.slice(0, 2))}**`]],
      [8, (v) => [`= **${2 ** v.at(-1)!}**`]],
    ]);
    confere("descrever-em-vez-de-desenhar", [
      [
        1,
        () => {
          const casos = ate(8).filter((n) => bin(n, 3).replace(/0/g, "").length >= 2);
          const tabela = casos.reduce((t, n) => t | (1 << n), 0);
          return [
            `Casos ${casos.slice(0, -1).join(", ")} e ${casos.at(-1)}: \`${bin(tabela, 8)}\`, ou **\`${tabela.toString(16).toUpperCase()}\`**`,
          ];
        },
      ],
      [3, (v) => [`${2 ** v.at(-1)!} × 7 = **${2 ** v.at(-1)! * 7}**`]],
      [4, ([letras, lut]) => [`Usa **${Math.ceil((letras! - 1) / (lut! - 1))}**`]],
      [
        5,
        ([a, b]) => {
          const juntos = [b, a];
          const umDepoisDoOutro = [b, b];
          expect(umDepoisDoOutro).toEqual([0, 0]);
          return [`a = ${juntos[0]} e b = ${juntos[1]}. Com \`=\`, os dois ficariam em ${umDepoisDoOutro[0]}.`];
        },
      ],
    ]);
    confere("onde-os-bits-dormem", [
      [1, (v) => [`\`2**20 * ${v.at(-1)}\` dá ${br(2 ** 20 * v.at(-1)!)}`]],
      [2, () => [`São **${fios(2 ** 20)}** fios`]],
      [
        3,
        ([lugares, bits, doChip, bitsDoChip]) => {
          const [porGrupo, grupos] = [bits! / bitsDoChip!, lugares! / doChip!];
          expect([porGrupo, grupos, fios(grupos)]).toEqual([2, 4, 2]);
          return [`Dois por grupo, quatro grupos: **${porGrupo * grupos}**`];
        },
      ],
      [
        5,
        (_, texto) => {
          const [tem, quer] = codigos(texto) as [string, string];
          return [[...quer].every((b, i) => b === "0" || tem[i] === "1") ? "Dá: só há trocas de 1 para 0" : "Não dá"];
        },
      ],
      [
        6,
        ([limpezas]) => {
          const dias = limpezas! / 60 / 24;
          return [`\`${limpezas}/60/24\` dá ${br(dias, 1)} dias. Espalhado por 1.000 blocos, ${Math.round((dias * 1000) / 365)} anos.`];
        },
      ],
      [
        8,
        (v) => [
          `pedem só ${2 ** v.at(-1)!} lugares. O maior quadrado, ${(2 ** v.at(-1)! - 1) ** 2}, cabe em ${v[1]} bits. Com ${v[0]} lugares`,
        ],
      ],
    ]);
  });

  it("o circuito leva tempo", () => {
    const TEMPO = "o-circuito-leva-tempo";
    const linhas = [...resumo(TEMPO).matchAll(/^\| (\d+) \| (\d+) \| (\d+) \| (\d+) \| (\d+) \|$/gm)].map((l) => l.slice(1).map(Number));
    const doSomador = (bits: number) => linhas.find((l) => l[0] === bits)!;
    /* AB + A'C, com um passo de atraso por porta: o NÃO, os dois E e o OU. */
    function pisca(antes: number, depois: number) {
      let v = { nao: 1 - antes, ab: antes, ac: 1 - antes };
      const saidas: number[] = [];
      for (let i = 0; i < 6; i++) {
        v = { nao: 1 - depois, ab: depois, ac: v.nao };
        saidas.push(v.ab | v.ac);
      }
      return saidas.includes(0);
    }
    expect(pisca(1, 0)).toBe(true); // a descida, que é a do resumo
    const vaiUm = (a: number, b: number) => ate(4).filter((i) => ((a & (2 ** (i + 1) - 1)) + (b & (2 ** (i + 1) - 1))) >> (i + 1)).length;
    confere(TEMPO, [
      [
        1,
        ([volts]) => {
          const aceita = (familia: string) => {
            const [, zero, um] = resumo(TEMPO).match(new RegExp(`\\*\\*${familia}\\*\\* \\|[^|]*\\| até ([\\d,]+) \\| desde ([\\d,]+)`))!;
            return [numeros(zero!)[0]!, numeros(um!)[0]!] as const;
          };
          const [ttl, cmos] = [aceita("TTL"), aceita("CMOS")];
          expect([volts! >= ttl[1], volts! >= cmos[1], volts! <= cmos[0]]).toEqual([true, false, false]);
          return [
            `A TTL aceita: passou de ${ttl[1].toFixed(1).replace(".", ",")}. A CMOS não garante: ${br(volts!)} está entre ${br(cmos[0])} e ${br(cmos[1])}`,
          ];
        },
      ],
      [
        2,
        ([maior, ...outros]) => [
          `${Math.max(maior!, ...outros.slice(-1)) === maior ? "Nada" : "Ganhou"}. O de ${maior} continua mandando.`,
        ],
      ],
      [3, () => [pisca(0, 1) ? "Pisca" : "Não neste modelo"]],
      [
        4,
        () => {
          /* C muda com B e D em 1 e A em 0: os dois casos precisam estar no mesmo grupo. */
          const casos = [0, 1].map((c) => 4 + 2 * c + 1);
          const dentro = casos.every((n) => vale("BD", { A: n >> 3, B: (n >> 2) & 1, C: (n >> 1) & 1, D: n & 1 }));
          return [dentro ? `É \`BD\`, que fica ligado nos casos ${casos.join(" e ")}.` : "outro"];
        },
      ],
      [5, ([bits]) => [`de ${doSomador(8)[1]} passos para **${doSomador(8)[1]! * (bits! / 8)}**`]],
      [
        6,
        ([bits]) => {
          const porBit = linhas.map((l) => l[2]! / l[0]!);
          expect(new Set(porBit).size).toBe(1);
          return [`São ${porBit[0]} portas por bit: ${bits} × ${porBit[0]} = **${bits! * porBit[0]!}**`];
        },
      ],
      [
        7,
        ([de, para]) => {
          const [a, b] = [doSomador(de!)[4]!, doSomador(para!)[4]!];
          return [`${b} ÷ ${a}: **${Math.round(b / a)} vezes**, para ${para! / de!} vezes mais bits`];
        },
      ],
      [
        8,
        ([a, b, c, d]) => {
          expect(vaiUm(a!, b!)).toBe(4);
          return [`Em ${a} + ${b}, o "vai um" atravessa as quatro casas. Em ${c} + ${d}, ele ${vaiUm(c!, d!) ? "nasce" : "nem nasce"}.`];
        },
      ],
    ]);
  });

  it("erros, travas e contadores", () => {
    const hamming = (dados: string) => {
      const [a, b, c, d] = [...dados].map(Number) as [number, number, number, number];
      return [a ^ b ^ d, a ^ c ^ d, a, b ^ c ^ d, b, c, d];
    };
    confere("o-bit-que-denuncia", [
      [
        1,
        (_, texto) => {
          const uns = codigos(texto)[0]!.replace(/0/g, "").length;
          expect(uns).toBe(4);
          return [`Há quatro uns, que já é par: o bit é **${uns % 2}**`];
        },
      ],
      [
        3,
        (_, texto) => {
          const v = hamming(codigos(texto)[0]!);
          expect([v[0], v[1], v[3]]).toEqual([1, 1, 1]);
          return [`c1 = c2 = c4 = 1. Vai **\`${v.join("")}\`**`];
        },
      ],
      [
        4,
        (_, texto) => {
          const grupos = [...texto.matchAll(/c(\d)/g)].map((m) => Number(m[1]));
          return [`${grupos.join(" + ")} = posição **${grupos.reduce((a, b) => a + b)}**`];
        },
      ],
      [5, (_, texto) => [`o erro foi na posição ${texto.match(/c(\d)/)![1]}`]],
      [
        6,
        (_, texto) => {
          const [, todos, dados] = texto.match(/\((\d+),(\d+)\)/)!.map(Number);
          return [
            `${dados} de ${todos}: **${Math.round((100 * dados!) / todos!)}%**`,
            `57 dados em 63 bits dão ${Math.round((100 * 57) / 63)}%`,
          ];
        },
      ],
      [7, ([n]) => [`\`${bin(n!, 3)}\` ^ \`${bin(n! >> 1, 3)}\`, e o resultado é **\`${bin(n! ^ (n! >> 1), 3)}\`**`]],
      [
        8,
        (_, texto) => {
          const gray = codigos(texto)[0]!;
          const n = ate(8).find((x) => bin(x ^ (x >> 1), 3) === gray)!;
          return [`É o **${n}**, porque \`${bin(n, 3)}\` ^ \`${bin(n >> 1, 3)}\` dá \`${gray}\``];
        },
      ],
    ]);
    const jk = (q: number, j: number, k: number) => (j && k ? 1 - q : j ? 1 : k ? 0 : q);
    confere("na-hora-certa", [
      [1, ([sobe, , vira]) => [`O relógio subiu no ${sobe}. No ${vira}, já estava em 1.`]],
      [2, ([q, j, k]) => [`Vale **${jk(q!, j!, k!)}**`]],
      [
        3,
        ([q, j, k, vezes]) => {
          const valores = [q!];
          for (let i = 0; i < vezes!; i++) valores.push(jk(valores.at(-1)!, j!, k!));
          return [`${valores.slice(1, -1).join(", ")} e **${valores.at(-1)}**`];
        },
      ],
      [4, () => [ate(2).every((d) => ate(2).every((q) => jk(q, d, 1 - d) === d)) ? "J = D e K = D'" : "falha"]],
      [5, ([passos, q]) => [`**${(q! + passos!) % 2}**. Com ${passos! + 1}, terminaria em ${(q! + passos! + 1) % 2}`]],
      [
        6,
        (v) => {
          const partes = [v[0]!, v.at(-1)!, 1];
          const ns = partes.reduce((a, b) => a + b);
          return [`${partes.join(" + ")} = ${ns} ns: **${1000 / ns} milhões**`];
        },
      ],
      [
        7,
        (_, texto) => {
          let q = 1;
          for (const [, s, r] of texto.matchAll(/(\d),(\d)/g)) q = s === "0" ? 1 : r === "0" ? 0 : q;
          return [`**${q ? "Ligada" : "Apagada"}.**`];
        },
      ],
    ]);
    /* Em fila, o bit seguinte só muda depois que o anterior cai de 1 para 0. */
    function emFila(de: number) {
      const visto = [de];
      for (let i = 0; ; i++) {
        visto.push(visto.at(-1)! ^ ((1 << i) & 15));
        if (!((de >> i) & 1) || i === 3) return visto;
      }
    }
    confere("contar-e-deslocar", [
      [1, (v) => [`2⁶ = 64 não chega, 2⁷ = 128 sim: **${fios(v.at(-1)! + 1)}**`]],
      [2, ([pulsos]) => [`De 0 a **${pulsos! - 1}**, com **${fios(pulsos!)}** bits`]],
      [3, (v) => [`\`${emFila(v[1]!).join(" ")}\``]],
      [4, ([de]) => [`\`${emFila(de!).join(" ")}\`. Mudam só dois bits.`]],
      [
        5,
        ([bit]) => {
          const quando = ate(16).filter((n) => ((n ^ ((n + 1) % 16)) >> bit!) & 1);
          return [`de ${quando.map((n) => `${n} para ${(n + 1) % 16}`).join(" e de ")}.`];
        },
      ],
      [
        6,
        (_, texto) => {
          const meio = codigos(texto)[0]!.slice(1, -1);
          const pesos = [...meio].flatMap((b, i) => (b === "1" ? [2 ** i] : []));
          const letra = pesos.reduce((a, b) => a + b);
          return [`\`${meio}\`. O primeiro é o menor: ${pesos.join(" + ")} = ${letra}, a letra **${String.fromCharCode(letra)}**`];
        },
      ],
      [7, ([milhoes]) => [`**${milhoes} milhões**, que pedem **${fios(milhoes! * 1e6)}** bits`]],
      [
        8,
        ([a, b], texto) => {
          const ciclo = (x: number, y: number) => {
            let [n, passos] = [1, 0];
            do {
              n = ((n << 1) & 15) | (((n >> x) ^ (n >> y)) & 1);
              passos++;
            } while (n !== 1);
            return passos;
          };
          expect(texto).toContain(`tem ${ciclo(a!, b!)} números`);
          return [`o ciclo cheio, de ${ciclo(3, 2)}.`];
        },
      ],
    ]);
  });

  it("a máquina do portão e o botão", () => {
    const BOTAO = "um-botao-so";
    const equacao = (nome: string) => resumo(BOTAO).match(new RegExp(`próximo ${nome} = \`([^\`]+)\``))![1]!;
    const [P, Q] = [equacao("P"), equacao("Q")];
    /* As duas expressões do resumo dão a tabela de estados do resumo. */
    const ESTADOS = { fechada: [0, 0], abrindo: [0, 1], aberta: [1, 1], fechando: [1, 0] } as Record<string, number[]>;
    for (const [, de, nada, botao, fim] of resumo(BOTAO).matchAll(/^\| (fechada|abrindo|aberta|fechando) \| (\w+) \| (\w+) \| (\w+) \|$/gm))
      for (const [B, F, para] of [
        [0, 0, nada],
        [1, 0, botao],
        [0, 1, fim],
      ] as [number, number, string][]) {
        const [p, q] = ESTADOS[de!]!;
        const letras = { P: p!, Q: q!, B, F };
        expect([vale(P, letras), vale(Q, letras)].map(Number), `${de}, B = ${B}, F = ${F}`).toEqual(ESTADOS[para]);
      }
    confere(BOTAO, [
      [
        3,
        ([desce, sobe, ...sinal]) => {
          let ligado = 0;
          const saidas = sinal.map((v) => (ligado = v >= sobe! ? 1 : v <= desce! ? 0 : ligado));
          return [`${saidas.join(", ")}.`];
        },
      ],
      [5, ([p, q, b, f]) => [`\`QF\` = ${q! & f!}: P vira **${Number(vale(P, { P: p!, Q: q!, B: b!, F: f! }))}**`]],
      [
        6,
        () => {
          const [p, q] = ESTADOS.abrindo!;
          const grupos = P.split(" + ").filter((g) => vale(g, { P: p!, Q: q!, B: 1, F: 0 }));
          return [`\`${grupos.join("` e `")}\``];
        },
      ],
      [7, () => [`São ${2 ** (Object.keys(ESTADOS).length / 2 + 3)} linhas na tabela em bits`]],
      [8, (_, texto) => [`**${2 ** codigos(texto).length}**`]],
    ]);
  });
});
