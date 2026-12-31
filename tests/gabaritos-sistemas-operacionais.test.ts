/* gabaritos-sistemas-operacionais.test.ts — as respostas com conta de Sistemas Operacionais refeitas a partir do enunciado e dos dados do capítulo. */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { br, conferir, numeros, type Caso } from "./gabaritos";

const DISCIPLINA = "sistemas-operacionais";
const ler = (capitulo: string, arquivo: string) =>
  fs.readFileSync(path.resolve(__dirname, `../content/learn-tech/disciplinas-paginas/${DISCIPLINA}/${capitulo}/${arquivo}.md`), "utf8");
const soma = (l: number[]) => l.reduce((s, x) => s + x, 0);
const ate = (n: number, inicio = 0) => Array.from({ length: n }, (_, i) => i + inicio);
const codigos = (texto: string) => [...texto.matchAll(/`([^`]+)`/g)].map((m) => m[1]!);
const confere = (capitulo: string, casos: Caso[]) => conferir(DISCIPLINA, capitulo, casos);

describe("Os gabaritos de Sistemas Operacionais", () => {
  it("páginas, segmentos e trocas", () => {
    const KB4 = 4096;
    confere("a-tabela-que-nao-cabe", [
      [
        1,
        (_, texto) => {
          const [onde] = numeros(texto.match(/endereço ([\d.]+)/)![1]!) as [number];
          const pagina = Math.floor(onde / KB4);
          return [
            `Página ${pagina}, porque \`${pagina}*${KB4}\` dá ${br(pagina * KB4)}. O resto: \`${onde} - ${pagina}*${KB4}\` dá **${br(onde % KB4)}**`,
          ];
        },
      ],
      [2, ([bits, kb]) => [`\`2**${bits} / 2**${Math.log2(kb! * 1024)}\` dá **${br(2 ** bits! / (kb! * 1024))}**`]],
      [
        3,
        (_, texto) => {
          const pedacos = [...new Set(numeros(texto.match(/páginas ([^.]+\.?\d*)\./)![1]!).map((p) => Math.floor(p / 1024)))];
          return [
            `**${1 + pedacos.length}**: a principal, ${pedacos
              .map((p) => `o pedaço de ${br(p * 1024)} a ${br(p * 1024 + 1023)}`)
              .join(" e ")
              .replace(" e o pedaço", " e o")}`,
          ];
        },
      ],
      [
        4,
        ([niveis, ns, acerto]) => {
          const [a, erra] = [acerto! / 100, (niveis! + 1) * ns!];
          return [`\`${a}*${ns} + ${(1 - a).toFixed(2)}*${erra}\` dá **${br(a * ns! + (1 - a) * erra)}** ns`];
        },
      ],
      [
        5,
        ([linhas, kb, , mb]) => [
          `\`${linhas}*${kb}\` dá **${linhas! * kb!}** KB. \`${linhas}*${mb ?? 2}\` dá **${linhas! * (mb ?? 2)}** MB`,
        ],
      ],
      [
        6,
        ([perdas]) => {
          expect(Math.ceil(8_000_000 / KB4)).toBe(perdas);
          return [`\`8000000/${KB4}\` dá ${br(8_000_000 / KB4)}. Toca-se em ${br(perdas!)} páginas`];
        },
      ],
    ]);
    const PEDACO = "um-pedaco-para-cada-parte";
    const segmento = (nome: string) => {
      const [, base, limite] = ler(PEDACO, "resumo")
        .match(new RegExp(`^\\| ${nome} \\| (\\d+) \\| (\\d+) \\|`, "m"))!
        .map(Number) as [number, number, number];
      return { base, limite };
    };
    const [dados, pilha] = [segmento("dados"), segmento("pilha")];
    confere(PEDACO, [
      [1, ([posicao]) => [`**${dados.base + posicao!}**`]],
      [
        2,
        ([ultima, fora]) => {
          expect([ultima! < dados.limite, fora! < dados.limite]).toEqual([true, false]);
          return [
            `\`${dados.base} + ${ultima}\` dá **${dados.base + ultima!}**. A ${fora} é erro: as posições vão de 0 a ${dados.limite - 1}.`,
          ];
        },
      ],
      [3, ([posicao]) => [`\`${pilha.base} + ${posicao}\` dá **${pilha.base + posicao!}**`]],
      [
        4,
        ([de, para]) => {
          expect(de).toBe(pilha.limite);
          return [`Se de ${pilha.base + de!} a ${pilha.base + para! - 1} está **livre**`];
        },
      ],
      [
        5,
        (_, texto) => {
          const [codigo, seus] = texto
            .match(/(\d+) MB de código e (\d+) MB/)!
            .slice(1)
            .map(Number) as [number, number];
          const [sem, com] = [20 * (codigo + seus), codigo + 20 * seus];
          return [
            `\`20*${codigo + seus}\` dá ${br(sem)}. Dividindo, \`${codigo} + 20*${seus}\` dá ${com}. Poupam-se **${br(sem - com)}** MB`,
          ];
        },
      ],
      [
        7,
        (_, texto) => {
          const [sai, entra, porSegundo] = [...texto.matchAll(/\d+(?= MB|, a)/g)].map(Number) as [number, number, number];
          return [`\`(${sai} + ${entra})/${porSegundo}\` dá **${(sai + entra) / porSegundo}** segundos`];
        },
      ],
    ]);
    /* Faltas com a fila (não muda no uso) e com a menos recente (o usado vai para o fim). */
    const faltas = (pedidos: number[], quadros: number, recente: boolean) => {
      const l: number[] = [];
      let n = 0;
      for (const p of pedidos) {
        const onde = l.indexOf(p);
        if (onde < 0) {
          n++;
          if (l.length === quadros) l.shift();
          l.push(p);
        } else if (recente) l.push(...l.splice(onde, 1));
      }
      return n;
    };
    confere("quem-sai-para-o-proximo-entrar", [
      [
        1,
        (_, texto) => {
          const pedidos = codigos(texto)[0]!.split(" ").map(Number);
          const quadros = Number(texto.match(/(\d) quadros/)![1]);
          return [`São **${faltas(pedidos, quadros, false)}**. A menos recente tiraria o 2: **${faltas(pedidos, quadros, true)}**.`];
        },
      ],
      [6, ([ns, ms]) => [`${ns} + ${br(ms! * 1e6)} ÷ 100.000 = **${ns! + (ms! * 1e6) / 100_000}** nanossegundos`]],
      [
        7,
        ([lugares, itens]) => {
          const duasVoltas = [...ate(itens!), ...ate(itens!)];
          const acertos = duasVoltas.length - faltas(duasVoltas, lugares!, true);
          return [`${acertos ? acertos : "Zero"}. É o caso da volta. Aumente para ${br(itens!)}`];
        },
      ],
    ]);
  });

  it("fila do processador, corrida e trancas", () => {
    const terminos = (l: number[]) => l.map((_, i) => soma(l.slice(0, i + 1)));
    const media = (l: number[]) => br(soma(l) / l.length, 4, 4);
    confere("como-se-monta-um-sistema", [
      ...([1, 2] as const).map((n): Caso => [
        n,
        (_, texto) => {
          const t = terminos(numeros(texto.match(/(\d, \d e \d)/)![1]!));
          return [`Terminam em ${t[0]}, ${t[1]} e ${t[2]}: \`(${t.join(" + ")})/3\` dá **${media(t)}**`];
        },
      ]),
      [
        3,
        (_, texto) => {
          const [a, pa, b, pb] = texto
            .match(/(\d) ms a cada (\d) e (\d) ms a cada (\d)/)!
            .slice(1)
            .map(Number) as [number, number, number, number];
          const uso = a / pa + b / pb;
          return [`\`${a}/${pa} + ${b}/${pb}\` dá ${br(uso, 4)}. **${uso <= 1 ? "Sim" : "Não"}**`];
        },
      ],
      [4, () => [`dá **${2 * 3 * 2}**: ${2 * 3} mensagens, com 2 trocas cada`]],
    ]);
    const FILA = "quem-e-o-proximo-e-quem-nunca-e";
    const processos = [...ler(FILA, "resumo").matchAll(/^\| ([A-D]) \| (\d+) \| (\d+) \| (\d+) \|$/gm)].map((m) => ({
      nome: m[1]!,
      chega: Number(m[2]),
      precisa: Number(m[3]),
      prioridade: Number(m[4]),
    }));
    confere(FILA, [
      [
        2,
        () => {
          /* Um passo por vez: roda o de maior prioridade que já chegou. */
          const falta = processos.filter((p) => p.nome !== "D").map((p) => ({ ...p }));
          let t = 0;
          while (true) {
            const pronto = falta.filter((p) => p.chega <= t && p.precisa).sort((a, b) => b.prioridade - a.prioridade)[0]!;
            if (pronto.nome === "C") break;
            pronto.precisa--;
            t++;
          }
          const [a, b] = processos.map((p) => p.precisa);
          return [`Em ${t}, depois dos ${a} de A e dos ${b} de B.`];
        },
      ],
      [
        4,
        (_, texto) => {
          const [tem, todos] = texto
            .match(/(\d+) de (\d+) bilhetes/)!
            .slice(1)
            .map(Number) as [number, number];
          return [`cerca de ${br((1 - tem / todos) ** 100 * 1e10, 0)} chances em 10 bilhões`];
        },
      ],
    ]);
    /* Todas as misturas de linhas que fazem ler, somar e gravar, e quantas acabam em cada total. */
    const acabam = (deltas: number[], inicio: number) => {
      const fins = new Map<number, number>();
      const anda = (passos: number[], leu: number[], total: number) => {
        if (passos.every((p) => p === 3)) return void fins.set(total, (fins.get(total) ?? 0) + 1);
        passos.forEach((p, i) => {
          if (p === 3) return;
          const depois = passos.map((x, j) => (j === i ? x + 1 : x));
          if (p === 0)
            anda(
              depois,
              leu.map((x, j) => (j === i ? total : x)),
              total,
            );
          else anda(depois, leu, p === 2 ? leu[i]! + deltas[i]! : total);
        });
      };
      anda(
        deltas.map(() => 0),
        deltas.map(() => 0),
        inicio,
      );
      return fins;
    };
    confere("um-mais-um-deu-um", [
      [
        1,
        ([total, mais, menos]) => {
          const certo = total! + mais! - menos!;
          expect([...acabam([mais!, -menos!], total!).keys()].sort((a, b) => a - b)).toEqual([total! - menos!, certo, total! + mais!]);
          return [`${certo}, o certo; ${total! + mais!}, se a retirada se perdeu; e ${total! - menos!}, se a soma se perdeu.`];
        },
      ],
      [
        2,
        () => {
          const fins = acabam([1, 1, 1], 0);
          return [`Acontece em ${br(fins.get(1)!)} das ${br(soma([...fins.values()]))} ordens.`];
        },
      ],
    ]);
    confere("voce-primeiro-nao-voce-primeiro", [
      [
        5,
        (_, texto) => {
          const livre = Number(texto.match(/Livre: (\d)/)![1]);
          const [p, q] = [...texto.matchAll(/tem (\d) e pode pedir até (\d)/g)].map((m) => ({
            tem: Number(m[1]),
            falta: Number(m[2]) - Number(m[1]),
          })) as [{ tem: number; falta: number }, { tem: number; falta: number }];
          expect([p.falta <= livre, q.falta <= livre, q.falta <= livre + p.tem]).toEqual([true, false, false]);
          return [`Não. P recebe ${p.falta}, termina e devolve: há ${livre + p.tem} livres. Q ainda pode pedir ${q.falta}, e não há.`];
        },
      ],
    ]);
  });

  it("blocos, chamadas e o braço do disco", () => {
    confere("o-nome-nao-e-o-arquivo", [
      [
        1,
        ([bytes, bloco]) => [
          `${br(Math.ceil(bytes! / bloco!) * bloco!)} bytes. Mil arquivos assim ocupam ${Math.round((1000 * bloco!) / 1e6)} MB`,
        ],
      ],
      [
        2,
        ([bytes, bloco]) => {
          const ocupa = Math.ceil(bytes! / bloco!) * bloco!;
          expect(ocupa / bloco!).toBe(3);
          return [`Três blocos, ${br(ocupa)} bytes. Sobram ${br(ocupa - bytes!)}.`];
        },
      ],
    ]);
    confere("pedir-ao-dono-da-casa", [
      [
        2,
        (_, texto) => {
          const [linhas, bytes, kb] = texto
            .match(/(\d+) mil linhas de (\d+) bytes.* (\d+) KB/)!
            .slice(1)
            .map(Number) as [number, number, number];
          const total = linhas * 1000 * bytes;
          return [
            `${br(linhas * 1000)} contra ${br(total)} ÷ ${br(kb * 1024)}, arredondado para cima: **${Math.ceil(total / (kb * 1024))}**`,
          ];
        },
      ],
    ]);
    const DISCO = "quem-fala-com-o-aparelho";
    const [braco, ...pedidos] = [53, 58, 43, 73];
    const anda = (ordem: number[]) => soma(ordem.map((x, i) => Math.abs(x - (ordem[i - 1] ?? braco!))));
    const maisPerto = () => {
      const [falta, ordem] = [[...pedidos], [] as number[]];
      while (falta.length) {
        const aqui = ordem.at(-1) ?? braco!;
        const i = falta.reduce((m, x, j) => (Math.abs(x - aqui) < Math.abs(falta[m]! - aqui) ? j : m), 0);
        ordem.push(...falta.splice(i, 1));
      }
      return ordem;
    };
    const elevador = [
      ...pedidos.filter((p) => p >= braco!).sort((a, b) => a - b),
      ...pedidos.filter((p) => p < braco!).sort((a, b) => b - a),
    ];
    confere(DISCO, [
      [
        1,
        (v) => {
          expect(v).toEqual([braco, ...pedidos]);
          return [`dá **${anda(pedidos)}**`];
        },
      ],
      [
        2,
        (v) => {
          expect(v).toEqual([braco, ...pedidos]);
          return [
            `${maisPerto()[0]}, ${maisPerto()[1]} (a 15, empatado com a ${maisPerto()[2]}, e chegou antes) e ${maisPerto()[2]}: também **${anda(maisPerto())}**`,
          ];
        },
      ],
      [3, () => [`${elevador[0]}, ${elevador[1]} e ${elevador[2]}: \`5 + 15 + 30\` dá **${anda(elevador)}**`]],
      [5, ([chegam, consome]) => [`Ela cresce ${chegam! - consome!} por segundo`]],
    ]);
  });
});
