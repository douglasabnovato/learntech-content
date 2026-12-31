/* gabaritos-redes-de-computadores.test.ts — as respostas de Redes de Computadores refeitas a partir do enunciado e dos dados do capítulo. */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { br, conferir, exercicio, numeros, type Caso } from "./gabaritos";

const REDES = "redes-de-computadores";
const confere = (capitulo: string, casos: Caso[]) => conferir(REDES, capitulo, casos);
const resumo = (capitulo: string) =>
  fs.readFileSync(path.resolve(__dirname, `../content/learn-tech/disciplinas-paginas/${REDES}/${capitulo}/resumo.md`), "utf8");
const ate = (n: number, inicio = 0) => Array.from({ length: n }, (_, i) => i + inicio);
const soma = (l: number[]) => l.reduce((s, x) => s + x, 0);
const codigos = (texto: string) => [...texto.matchAll(/`([^`]+)`/g)].map((m) => m[1]!);
/* A linha de uma tabela, sem o nome dela. */
const linha = (texto: string, nome: string) =>
  texto
    .match(new RegExp(`^\\| ${nome} \\| (.+) \\|$`, "m"))![1]!
    .split(" | ")
    .map((c) => (/\d/.test(c) ? Number(c.replace("−", "-").replace(/\*/g, "")) : NaN));

describe("Os gabaritos de Redes de Computadores", () => {
  it("portas, bytes e bits de conferência", () => {
    confere("a-conversa-por-tras-do-botao", [
      [
        1,
        ([a, b]) => {
          const conta = (n: number) => (Math.trunc(n / 100) === 4 ? "guardar e tentar mais tarde" : "devolver a quem escreveu");
          return [`${a}: ${conta(a!)}. ${b}: ${conta(b!)}.`];
        },
      ],
      [
        4,
        (_, texto) => {
          const [alto, baixo] = texto
            .match(/\((.+)\)/)![1]!
            .split(",")
            .slice(-2)
            .map(Number);
          return [`${alto} × 256 + ${baixo} = **${alto! * 256 + baixo!}**`];
        },
      ],
      [
        7,
        (_, texto) => {
          const n = -Number(texto.match(/−(\d+)/)![1]);
          const byte = Buffer.from([n & 255]);
          return [`\`02 01 ${byte.toString("hex")}\``, `256 − ${-n} = ${byte[0]}, que é \`${byte.toString("hex")}\``];
        },
      ],
      [
        8,
        (_, texto) => {
          const nomes = codigos(texto).map((c) => c.replace("…", ""));
          const raiz = nomes.pop()!;
          const dentro = nomes.filter((n) => n.startsWith(`${raiz}.`));
          const fora = nomes.filter((n) => !dentro.includes(n));
          return [`${dentro.map((n) => `\`…${n}\``).join(" e ")}, nessa ordem. O próximo nome é \`…${fora[0]}\``];
        },
      ],
    ]);
    const uns = (bits: string) => bits.replace(/0/g, "").length;
    const resto = (bits: string, divisor: string) => {
      const v = [...(bits + "0".repeat(divisor.length - 1))].map(Number);
      for (let i = 0; i < bits.length; i++) if (v[i]) [...divisor].forEach((d, j) => (v[i + j]! ^= Number(d)));
      return v.slice(bits.length).join("");
    };
    confere("falar-um-de-cada-vez-e-perceber-o-ruido", [
      [1, () => [`São **${100 * ate(4).filter((n) => n === 1 || n === 2).length * 0.25}%**`]],
      [
        2,
        (_, texto) => {
          const [foi, veio] = codigos(texto) as [string, string];
          const mudaram = [...foi].filter((b, i) => b !== veio[i]).length;
          expect([uns(foi), mudaram]).toEqual([4, 2]);
          return [`o bit é **${uns(foi) % 2}**. ${uns(veio) % 2 === uns(foi) % 2 ? "Não se percebe: dois bits mudaram" : "Percebe-se"}`];
        },
      ],
      [
        3,
        (_, texto) => {
          const [dados, divisor] = codigos(texto) as [string, string];
          const r = resto(dados, divisor);
          return [`Ponha ${divisor.length - 1} zeros e divida: **${r}**. Envia-se \`${dados}${r}\`.`];
        },
      ],
      [
        6,
        (_, texto) => {
          const dentro = codigos(texto)[0]!.split(" ").slice(1, -1);
          const dados: string[] = [];
          for (let i = 0; i < dentro.length; i++)
            dados.push(dentro[i] === "7d" ? (parseInt(dentro[++i]!, 16) ^ 0x20).toString(16) : dentro[i]!);
          return [`\`${dados.join(" ")}\`. O`];
        },
      ],
    ]);
    confere("onde-termina-a-mensagem", [
      [
        1,
        (_, texto) => {
          const tamanho = Buffer.byteLength(texto.match(/"(.+?)"/)![1]!);
          return [`${tamanho} de texto e 4 de tamanho: **${tamanho + 4}**`];
        },
      ],
      [2, ([conversa]) => [`**${conversa! * 2} segundos** para ser atendida`]],
      [3, ([chegam, primeira]) => [`fica com ${chegam! - primeira!}.`]],
    ]);
  });

  it("janelas, esperas e velocidade", () => {
    const confirmada = (janela: number, limiar: number) => (janela < limiar ? Math.min(2 * janela, limiar) : janela + 1);
    const crescer = (de: number, limiar: number) => {
      const l = [de];
      while (l.at(-1)! < limiar) l.push(confirmada(l.at(-1)!, limiar));
      return l;
    };
    confere("a-estrada-e-de-todos", [
      [
        1,
        ([de, limiar]) => {
          const l = crescer(de!, limiar!).slice(1);
          expect(l).toHaveLength(4);
          return [`Em quatro idas e voltas: ${l.join(", ")}.`];
        },
      ],
      [
        2,
        ([janela, vezes]) => {
          const l = [janela! / 2];
          for (let i = 0; i < vezes!; i++) l.push(confirmada(l.at(-1)!, janela! / 2));
          return [`Cai para ${l[0]}. Depois ${l.slice(1, -1).join(", ")}, **${l.at(-1)}**`];
        },
      ],
      [
        3,
        ([janela]) => {
          const l = crescer(1, janela! / 2);
          expect(l.length - 1).toBe(4);
          return [`Limiar ${janela! / 2}. A janela faz ${l.join(", ")}: na quarta ida e volta`];
        },
      ],
      [6, (v) => [`Perto de ${(100 * v[0]!) / (v[0]! + 1)}% e ${100 / (v[0]! + 1)}%`]],
      [7, ([bytes, megabits]) => [`${br(8 * bytes!)} bits ÷ ${br(megabits! * 1e6)} = **${(8 * bytes!) / (megabits! * 1e6)} segundo**`]],
    ]);
    const PORTA = "nao-espere-na-porta";
    const cano = () => numeros(exercicio(REDES, PORTA, 1).enunciado) as [number, number];
    const [, ms, bytes, sai] = resumo(PORTA).match(/digamos, (\d+) milésimos. Um pacote de ([\d.]+) bytes leva ([\d,]+) milésimo/)!;
    expect(numeros(bytes!)[0]! * 8).toBeCloseTo(numeros(sai!)[0]! * 1e5, 6); // 100 megabits por segundo
    confere(PORTA, [
      [
        1,
        ([megabits, volta]) => [`${br(megabits! * 1e6)} × ${br(volta! / 1000)} ÷ 8 = **${br((megabits! * 1e6 * volta!) / 8000)}** bytes`],
      ],
      [
        2,
        ([janela]) => {
          const porSegundo = (janela! * 1000) / cano()[1];
          expect((porSegundo * 8) / 1e6).toBe(cano()[0] / 2);
          return [
            `${br(janela!)} a cada ${cano()[1]} ms: ${br(porSegundo)} bytes por segundo, ou **${(porSegundo * 8) / 1e6}** megabits. Metade.`,
          ];
        },
      ],
      [
        3,
        (_, texto) => {
          expect(texto).toMatch(/^.*Duzentos pedidos.*de dez em dez/s);
          const cada = Number(texto.match(/(\d+) ms/)![1]) / 1000;
          return [`são ${200 * cada} segundos. De dez em dez, **${br((200 / 10) * cada)}**`];
        },
      ],
      [7, () => [`De ${br(Number(ms) + numeros(sai!)[0]!)} ms por pacote passa a ${br(Number(ms) + numeros(sai!)[0]! / 2)}.`]],
    ]);
    const espera = (medidas: number[]) => {
      let [media, desvio] = [medidas[0]!, medidas[0]! / 2];
      for (const m of medidas.slice(1)) [desvio, media] = [0.75 * desvio + 0.25 * Math.abs(media - m), 0.875 * media + 0.125 * m];
      return { media, desvio, total: media + 4 * desvio };
    };
    const ESPERAR = "quanto-tempo-esperar-por-uma-resposta";
    const primeira = () => numeros(exercicio(REDES, ESPERAR, 1).enunciado).at(-1)!;
    confere(ESPERAR, [
      [1, () => [`${primeira()} + 4 × ${espera([primeira()]).desvio} = **${espera([primeira()]).total}** ms`]],
      [
        2,
        (v) => {
          const { desvio, media, total } = espera([primeira(), v.at(-1)!]);
          return [`Desvio ${desvio}, média ${media}: **${total}** ms`];
        },
      ],
      [
        3,
        ([inicio, vezes]) => {
          const l = ate(vezes!).map((i) => inicio! * 2 ** i);
          return [`${l.map((x) => br(x)).join(" + ")} = **${br(soma(l))}** ms`];
        },
      ],
      [5, ([valor]) => [`repetido, soma ${2 * valor!}`]],
    ]);
  });

  it("segredos, caminhos e antenas", () => {
    const potencia = (b: number, x: number, m: number) => Number(BigInt(b) ** BigInt(x) % BigInt(m));
    const SEGREDO = "combinar-um-segredo-em-voz-alta";
    confere(SEGREDO, [
      [
        1,
        ([base, modulo, ana, beto]) => {
          const [a, b] = [potencia(base!, ana!, modulo!), potencia(base!, beto!, modulo!)];
          expect(potencia(b, ana!, modulo!)).toBe(potencia(a, beto!, modulo!));
          return [`3⁴ dá resto **${a}**; 3⁵ dá **${b}**. O segredo é 3²⁰, resto **${potencia(b, ana!, modulo!)}**`];
        },
      ],
      [
        2,
        ([modulo, segredo]) => {
          const alvo = potencia(5, segredo!, modulo!);
          expect(ate(modulo!, 1).find((x) => potencia(5, x, modulo!) === alvo)).toBe(segredo);
          return [`até dar ${alvo}. São no máximo ${modulo! - 1} tentativas`];
        },
      ],
    ]);
    const MAPA = "ninguem-tem-o-mapa-inteiro";
    const custos = () => {
      const fios = resumo(MAPA)
        .match(/^\| Fio \| (.+) \|$/m)![1]!
        .split(" | ");
      return Object.fromEntries(fios.map((f, i) => [f, linha(resumo(MAPA), "Custo")[i]!]));
    };
    /* O custo de um caminho escrito como "ABD". */
    const custo = (caminho: string, c: Record<string, number>) =>
      soma(ate(caminho.length - 1).map((i) => c[`${caminho[i]}–${caminho[i + 1]}`] ?? c[`${caminho[i + 1]}–${caminho[i]}`] ?? Infinity));
    confere(MAPA, [
      [
        1,
        (_, texto) => {
          const livres = 32 - Number(texto.match(/\/(\d+)/)![1]);
          const [etiqueta, fio] = texto.match(/a (\d+) que entra pelo fio (\d)/)!.slice(1);
          const [, sai, nova] = resumo(MAPA).match(new RegExp(`^\\| ${fio} \\| ${etiqueta} \\| (\\d+) \\| (\\d+) \\|$`, "m"))!;
          return [`= ${2 ** livres}, com ${2 ** livres - 2} para aparelhos. Sai pelo fio ${sai}, com a etiqueta ${nova}.`];
        },
      ],
      [
        2,
        (_, texto) => {
          const [a, b] = [...texto.matchAll(/\.(\d+)\/(\d+)/g)].map((m) => {
            const faixa = 2 ** (32 - Number(m[2]));
            const inicio = Math.trunc(Number(m[1]) / faixa) * faixa;
            return { faixa, inicio, fim: inicio + faixa - 1 };
          }) as { faixa: number; inicio: number; fim: number }[];
          return [
            `${a!.inicio === b!.inicio ? "Sim" : "Não"}: a faixa tem ${a!.faixa}, e um está de ${a!.inicio} a ${a!.fim}; o outro, de ${b!.inicio} a ${b!.fim}.`,
          ];
        },
      ],
      [
        3,
        (_, texto) => {
          const mascara = Number(texto.match(/\/(\d+)/)![1]) + 2;
          const inicios = ate(4).map((i) => i * 2 ** (32 - mascara));
          return [`Quatro \`/${mascara}\`: começam em ${inicios.slice(0, 3).join(", ")} e ${inicios[3]}`];
        },
      ],
      [
        5,
        ([de, para]) => {
          const antes = custos();
          expect(antes["B–C"]).toBe(de);
          const depois: Record<string, number> = { ...antes, "B–C": para! };
          const todos = ["ABD", "ACD", "ABCD", "ACBD"].map((c) => custo(c, depois));
          const menor = Math.min(...todos);
          expect(todos.map((x) => x === menor)).toEqual([true, true, false, false]);
          return [
            `Por B: ${depois["A–B"]} + ${depois["B–D"]} = ${todos[0]}. Por C: ${depois["A–C"]} + ${depois["C–D"]} = ${todos[1]}. Empate`,
          ];
        },
      ],
    ]);
    const ANDA = "o-endereco-que-anda";
    const [ana, beto] = ["código da Ana", "código do Beto"].map((n) => linha(resumo(ANDA), n)) as [number[], number[]];
    const noAr = (a: number, b: number) => ana.map((x, i) => (a ? x : -x) + (b ? beto[i]! : -beto[i]!));
    const ouvir = (ar: number[], codigo: number[]) => soma(ar.map((x, i) => x * codigo[i]!)) / 4;
    const [A, B] = ["antena A", "antena B"].map((n) => linha(resumo(ANDA), n)) as [number[], number[]];
    const trocas = (margem: number) => {
      let [forte, fraca] = [A, B];
      return A.flatMap((_, i) => {
        if (fraca[i]! <= forte[i]! + margem) return [];
        [forte, fraca] = [fraca, forte];
        return [i + 1];
      });
    };
    expect([trocas(0).length, trocas(2).length]).toEqual([5, 1]); // o que o resumo diz
    confere(ANDA, [
      [
        2,
        (_, texto) => {
          const [a, b] = texto
            .match(/Ana manda (\d), e Beto, (\d)/)!
            .slice(1)
            .map(Number) as [number, number];
          const ar = noAr(a, b);
          const ouve = ouvir(ar, ana);
          const parcelas = ar.map((x, i) => x * ana[i]!);
          expect(parcelas.map(Math.abs)).toEqual([0, 2, 2, 0]);
          return [`No ar: ${ar.map((x) => br(x)).join(", ")}.`, `/ 4 = ${br(ouve)}, ou seja, **${ouve > 0 ? 1 : 0}**`];
        },
      ],
      [
        3,
        (_, texto) => {
          const [x, y] = texto
            .match(/códigos (.+) e (1.+) servem/)!
            .slice(1)
            .map((c) => c.replace("−", "-").split(", ").map(Number)) as [number[], number[]];
          const total = soma(x.map((v, i) => v * y[i]!));
          return [`${total ? "Não" : "Sim"}. Multiplicados e somados, dão 1 + 1 + 1 − 1 = ${total}`];
        },
      ],
      [
        4,
        (v) => {
          const [em] = trocas(v[0]!);
          expect(trocas(v[0]!)).toHaveLength(1);
          return [
            `Uma só, na medida ${em}: ${B[em! - 1]} é maior que ${A[em! - 1]} + ${v[0]}. Na ${em! - 1}, ${B[em! - 2]} não passa de ${A[em! - 2]} + ${v[0]}.`,
          ];
        },
      ],
      [
        7,
        ([canais, grupo, celulas]) => {
          const cada = canais! / grupo!;
          return [
            `${canais} ÷ ${grupo} = ${cada} por célula, e ${celulas} × ${cada} = **${br(celulas! * cada)}**. Com ${4 * celulas!} células menores, ${4 * celulas!} × ${cada} = **${br(4 * celulas! * cada)}**`,
          ];
        },
      ],
    ]);
  });
});
