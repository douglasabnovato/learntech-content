/* gabaritos-sistemas-distribuidos.test.ts — as respostas de Sistemas Distribuídos refeitas a partir do enunciado e dos dados do capítulo. */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { br, conferir, numeros, type Caso } from "./gabaritos";

const SD = "sistemas-distribuidos";
const confere = (capitulo: string, casos: Caso[]) => conferir(SD, capitulo, casos);
const resumo = (capitulo: string) =>
  fs.readFileSync(path.resolve(__dirname, `../content/learn-tech/disciplinas-paginas/${SD}/${capitulo}/resumo.md`), "utf8");
const ate = (n: number, inicio = 0) => Array.from({ length: n }, (_, i) => i + inicio);
const e = (l: (string | number)[]) => (l.length > 1 ? `${l.slice(0, -1).join(", ")} e ${l.at(-1)}` : String(l[0]));
const maioria = (n: number) => Math.floor(n / 2) + 1;

describe("Os gabaritos de Sistemas Distribuídos", () => {
  it("chamadas, filas e arquivos", () => {
    confere("a-pasta-que-mora-longe", [
      [
        3,
        ([acha, total]) => {
          const [, aqui, la] = resumo("a-pasta-que-mora-longe")
            .match(/Ler daqui custa (\d+) ms, e buscar lá, (\d+) ms/)!
            .map(Number);
          const p = acha! / total!;
          const media = p * aqui! + (1 - p) * (aqui! + la!);
          return [`\`${p}*${aqui} + ${(1 - p).toFixed(1)}*${aqui! + la!}\` dá **${br(media)}** ms`];
        },
      ],
      [
        4,
        ([tamanho, bloco, copias]) => {
          const blocos = Math.ceil(tamanho! / bloco!);
          return [
            `\`${tamanho}/${bloco}\` dá ${br(tamanho! / bloco!)}: ${blocos} blocos. \`${blocos}*${copias}\` dá **${blocos * copias!}**`,
          ];
        },
      ],
      [5, ([segundos]) => [`há menos de **${segundos! / 60} minutos**`]],
    ]);
    confere("chamar-de-longe", [
      [1, ([chamadas, cada]) => [`\`${chamadas}*${cada}\` dá **${br(chamadas! * cada!)}** ms`, `pouco mais de ${cada}`]],
      [
        2,
        ([n]) => {
          const bytes = Buffer.alloc(4);
          bytes.writeUInt32BE(n!);
          return [`\`${[...bytes].join(" ")}\` viram \`${[...bytes].reverse().join(" ")}\``, `**${br(bytes.readUInt32LE())}**`];
        },
      ],
      [4, ([dias]) => [`Não: viram ${2 * dias!}`]],
      [7, ([a, b]) => [`por mais ${b! - a!} s`]],
    ]);
    confere("deixe-recado", [
      [
        1,
        ([chegam, faz]) => {
          const atendentes = Math.ceil(chegam! / faz!);
          return [
            `\`${chegam}/${faz}\` dá ${br(chegam! / faz!)}: são **${atendentes}**. Com ${atendentes - 1}, a fila cresce ${chegam! - (atendentes - 1) * faz!} por minuto`,
          ];
        },
      ],
      [
        2,
        ([atendentes, horas]) => {
          const [chegam, faz] = [12, 5]; // do exercício 1
          return [
            `\`(${chegam} - ${atendentes}*${faz})*60*${horas}\`, e isso dá **${(chegam - atendentes! * faz) * 60 * horas!}** recados`,
          ];
        },
      ],
      [
        4,
        (v) => {
          const entregues = ate(9, 1).filter((n) => ate(n, 1).every((x) => v.includes(x)));
          const esperam = v.filter((x) => !entregues.includes(x)).sort((a, b) => a - b);
          return [`Só **${e(entregues)}**. O ${esperam.join(" e o ")} esperam o ${entregues.length + 1}`];
        },
      ],
      [
        5,
        ([rodadas]) => [
          `\`${ate(rodadas!)
            .map(() => 2)
            .join("*")}\` dá **${2 ** rodadas!}**`,
        ],
      ],
      [
        6,
        (v) => {
          const [maior, segundo] = [...v].sort((a, b) => b - a);
          return [`**${maior}** ms. Ou ${segundo}, aceitando perder`];
        },
      ],
    ]);
  });

  it("a vez, a hora, o chefe e as cópias", () => {
    confere("a-vez-passa-de-mao-em-mao", [
      [1, ([computadores]) => [`**${computadores! - 1}**`]],
      [
        2,
        (_, texto) => {
          expect(texto).toContain("vinte usos");
          return [`Cada uso custa 3 mensagens: 20 × 3 = **${20 * 3}**`];
        },
      ],
      [3, ([caiu]) => [`ao passar para o ${caiu}. Tira-o da roda e passa ao ${caiu! + 1}.`]],
      [5, ([validade, trabalho]) => [trabalho! > validade! ? `Aos ${validade}, outro recebe a vez` : "Termina a tempo"]],
      [6, ([velha, nova, tenta]) => [nova! > tenta! && tenta === velha ? `viu ${nova} e recusa ${tenta}` : "aceita"]],
    ]);
    const recebe = (meu: number, veio: number) => Math.max(meu, veio) + 1;
    confere("que-horas-sao-depende", [
      [1, ([meu, veio]) => [`**${recebe(meu!, veio!)}**`]],
      [2, ([meu, veio]) => [`O maior já é o seu, ${Math.max(meu!, veio!)}. Mais 1 dá **${recebe(meu!, veio!)}**`]],
      [3, (v) => [`Só se sabe que o de ${Math.max(...v.slice(1, 3))} não causou o de ${Math.min(...v.slice(1, 3))}.`]],
      [
        6,
        ([ida, volta]) => {
          const metade = (ida! + volta!) / 2;
          return [`Supõe-se ${metade} na volta, e foram ${volta}: erro de **${volta! - metade}**, dentro dos ${metade}`];
        },
      ],
    ]);
    confere("quem-manda-quando-o-chefe-some", [
      [
        1,
        (_, texto) => {
          const [caiu, percebe] = texto
            .match(/o (\d) caiu, e o (\d)/)!
            .slice(1)
            .map(Number) as [number, number];
          const perguntas = caiu - percebe;
          const avisos = percebe - 1;
          expect([perguntas, avisos]).toEqual([1, 4]);
          return [`Uma pergunta ao ${caiu} e quatro avisos: **${perguntas + avisos}** mensagens`];
        },
      ],
      [3, ([n]) => [`A maioria é ${maioria(n!)}. Então podem cair até **${n! - maioria(n!)}**`]],
      [
        4,
        ([n]) => {
          expect(n! - maioria(n!)).toBe(n! - 1 - maioria(n! - 1));
          return [`A maioria é ${maioria(n!)}: pode cair **${n! - maioria(n!)}**, o mesmo que num grupo de ${n! - 1}`];
        },
      ],
      [
        5,
        (_, texto) => {
          const grupos = texto
            .match(/de (\d), (\d) e (\d)/)!
            .slice(1)
            .map(Number);
          const precisa = maioria(grupos.reduce((a, b) => a + b));
          return [grupos.some((g) => g >= precisa) ? "Sim" : `Não. Nenhum lado tem ${precisa}`];
        },
      ],
    ]);
    confere("tres-copias-tres-opinioes", [
      [
        1,
        (v) => {
          const [copias, grava] = v as [number, number];
          const le = ate(copias, 1).find((x) => x + grava > copias)!;
          return [`De **${le}**, porque ${grava} + ${le} é maior que ${copias}`];
        },
      ],
      [5, () => [`${3} e ${ate(3, 1).find((le) => le + 3 > 3)}`]],
    ]);
  });

  it("chaves, versões e contratos", () => {
    const pares = (n: number) => (n * (n - 1)) / 2;
    confere("provar-quem-e-sem-mandar-a-senha", [
      [
        1,
        (v) => {
          const [antes, depois] = v.slice(-2) as [number, number];
          return [
            `\`${antes}*${antes - 1}/2\`, ou seja, ${pares(antes)}. São \`${depois}*${depois - 1}/2\`, ou seja, ${pares(depois)}. **${pares(depois) - pares(antes)}** a mais. Com o porteiro, ${depois - antes}.`,
          ];
        },
      ],
      [
        7,
        ([copias, mentem]) => {
          const honestas = copias! - mentem!;
          expect(honestas).toBeGreaterThan(mentem!);
          return [`\`${mentem} + 1\` dá **${mentem! + 1}**`, `há ${honestas} honestas para dar as ${mentem! + 1}`];
        },
      ],
    ]);
    /* Uma história é sequencial se alguma fila única, com cada pessoa na sua ordem, explica todas as leituras. */
    type Ato = { tipo: string; nome: string; valor: number };
    const historia = (texto: string) =>
      [...texto.matchAll(/((?:[gl] \w \d(?:, )?)+)/g)].map((m) =>
        [...m[1]!.matchAll(/([gl]) (\w) (\d)/g)].map((a): Ato => ({ tipo: a[1]!, nome: a[2]!, valor: Number(a[3]) })),
      );
    const sequencial = (pessoas: Ato[][], guardado: Record<string, number> = {}): boolean =>
      pessoas.every((p) => !p.length) ||
      pessoas.some(([ato, ...resto], i) => {
        if (!ato || (ato.tipo === "l" && (guardado[ato.nome] ?? 0) !== ato.valor)) return false;
        return sequencial(
          pessoas.map((p, j) => (i === j ? resto : p)),
          ato.tipo === "g" ? { ...guardado, [ato.nome]: ato.valor } : guardado,
        );
      });
    const doResumo = (n: number) => historia(resumo("o-que-se-pode-ver").split(`**História ${n}.**`)[1]!.split("```")[1]!);
    expect([2, 3, 5].map((n) => sequencial(doResumo(n)))).toEqual([false, true, false]); // a tabela do capítulo
    confere("o-que-se-pode-ver", [
      [1, (_, texto) => [sequencial(historia(texto)) ? "**Sim.**" : "**Não.**"]],
      [
        3,
        () => {
          expect(sequencial([[{ tipo: "g", nome: "x", valor: 2 }], ...doResumo(3).slice(2)].map((p) => p.slice(0, 1)))).toBe(true);
          const [primeiro, segundo] = doResumo(3)[2]!.map((a) => a.valor);
          return [`Beto grava ${primeiro}; Caio e Davi leem ${primeiro}; Ana grava ${segundo}; Caio e Davi leem ${segundo}.`];
        },
      ],
      [
        4,
        ([le1, le2, gravou, le3]) => {
          expect([le2! >= le1!, le3! >= gravou!, le3! >= Math.max(le1!, le2!)]).toEqual([true, false, true]);
          return ["Só **ler o que gravou**", `antes, a maior lida era ${Math.max(le1!, le2!)}`];
        },
      ],
      [
        6,
        ([copias, mudancas, leituras]) => [
          `${mudancas! * copias! < 2 * leituras! ? "Avisar" : "Perguntar"}: \`${mudancas}*${copias}\` dá ${mudancas! * copias!}. Perguntar: \`${leituras}*2\` dá ${leituras! * 2}.`,
        ],
      ],
    ]);
  });

  it("a rede sem centro e o anel", () => {
    const MUITOS = "muitos-que-parecem-um";
    const rede = Object.fromEntries([...resumo(MUITOS).matchAll(/^([A-H]): ([A-H ]+)$/gm)].map((m) => [m[1]!, m[2]!.split(" ")]));
    /* Quem ouve a pergunta repassa aos vizinhos, menos a quem mandou, enquanto houver fôlego. */
    function inundar(inicio: string, folego: number) {
      const ouviram = [inicio];
      let mensagens = 0;
      let agora = [{ quem: inicio, veio: "" }];
      for (; folego > 0; folego--) {
        const proximos: typeof agora = [];
        for (const { quem, veio } of agora)
          for (const v of rede[quem]!.filter((x) => x !== veio)) {
            mensagens++;
            if (ouviram.includes(v)) continue;
            ouviram.push(v);
            proximos.push({ quem: v, veio: quem });
          }
        agora = proximos;
      }
      return { ouviram, mensagens };
    }
    for (const [, folego, mensagens, quantas] of resumo(MUITOS).matchAll(/^\| (\d) \| (\d+) \| \**(\d)\** \|$/gm)) {
      const r = inundar("A", Number(folego));
      expect([r.mensagens, r.ouviram.length], `fôlego ${folego}`).toEqual([Number(mensagens), Number(quantas)]);
    }
    confere(MUITOS, [
      [1, ([aguenta, cada]) => [`\`${aguenta}/${cada}\`, e dá **${aguenta! / cada!}** bibliotecas`]],
      [
        2,
        (v) => {
          const passa = 1 - v.at(-1)! / 100;
          return [`\`400/(10*${passa})\` dá **${400 / (10 * passa)}**`];
        },
      ],
      [
        3,
        ([folego]) => {
          const { ouviram, mensagens } = inundar("D", folego!);
          return [`Ela mesma, **${e(ouviram.slice(1))}**. São ${mensagens} mensagens.`];
        },
      ],
      [
        6,
        (v) => {
          const [liga, desliga, copias, carga] = [80, 50, 2, 84];
          for (const n of [liga, desliga, copias, carga]) expect(v).toContain(n);
          const depois = (copias * carga) / (copias + 1);
          return [
            `Com ${copias + 1}, \`${copias}*${carga}/${copias + 1}\` dá ${depois}%. Fica acima de ${desliga}: ${depois >= desliga ? "**não** oscila" : "oscila"}`,
          ];
        },
      ],
    ]);
    const ANEL = "quem-guarda-este-nome";
    const CASAS = 64;
    const anel = numeros(resumo(ANEL).match(/ocupam as casas \*\*([^*]+)\*\*/)![1]!);
    const dono = (casa: number, quem = anel) => quem.find((c) => c >= casa % CASAS) ?? quem[0]!;
    const longe = (de: number, para: number) => (para - de + CASAS) % CASAS;
    /* Pula para o atalho mais longe que não passa da casa; sem nenhum, vai ao seguinte. */
    function procurar(de: number, casa: number) {
      const caminho = [de];
      while (caminho.at(-1) !== dono(casa)) {
        const aqui = caminho.at(-1)!;
        const atalhos = ate(6).map((i) => dono(aqui + 2 ** i));
        const serve = atalhos.filter((a) => longe(aqui, a) > 0 && longe(aqui, a) < longe(aqui, casa));
        caminho.push(serve.sort((a, b) => longe(aqui, b) - longe(aqui, a))[0] ?? dono(aqui + 1));
      }
      return caminho;
    }
    expect(procurar(8, 45)).toEqual([8, 41, 52]); // o caminho do resumo
    const passos = anel.flatMap((c) => ate(CASAS).map((casa) => procurar(c, casa).length - 1));
    expect(resumo(ANEL)).toContain(`a média foi de **${br(passos.reduce((a, b) => a + b) / passos.length, 2)}** passos`);
    confere(ANEL, [
      [1, ([a, b]) => [`A casa ${a} é do **${dono(a!)}**. A ${b} dá a volta e é do **${dono(b!)}**.`]],
      [
        2,
        ([de, casa]) => {
          const caminho = procurar(de!, casa!);
          const pulo = (de! + 32) % CASAS;
          return [`${caminho.slice(0, -1).join(", ")}, **${caminho.at(-1)}**. O atalho de 32 cai na casa ${pulo}, que é do ${dono(pulo)}.`];
        },
      ],
      [
        3,
        (v) => {
          const nova = v.at(-1)!;
          const depois = [...anel, nova].sort((a, b) => a - b);
          const mudam = ate(CASAS).filter((c) => dono(c) !== dono(c, depois));
          expect(mudam).toContain(45);
          return [`As casas ${mudam[0]} a ${mudam.at(-1)}, que eram do ${dono(nova)}.`];
        },
      ],
      [
        4,
        (_, texto) => {
          const casas = Number(texto.match(/([\d.]+) casas/)![1]!.replace(".", ""));
          return [`dobrando ${Math.log2(casas)} vezes a partir de 1, \`2**${Math.log2(casas)}\` dá **${br(casas)}**`];
        },
      ],
      [
        8,
        () => {
          const casa = Number(resumo(ANEL).match(/\| Vidas Secas \| (\d+)/)![1]);
          return [`todas as buscas caem no ${dono(casa)}.`];
        },
      ],
    ]);
  });
});
