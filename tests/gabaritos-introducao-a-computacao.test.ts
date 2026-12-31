/* gabaritos-introducao-a-computacao.test.ts — as respostas com conta de Introdução à Computação refeitas a partir do enunciado e dos dados do capítulo. */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { br, conferir, type Caso } from "./gabaritos";

const DISCIPLINA = "introducao-a-computacao";
const confere = (capitulo: string, casos: Caso[]) => conferir(DISCIPLINA, capitulo, casos);
const resumo = (capitulo: string) =>
  fs.readFileSync(path.resolve(__dirname, `../content/learn-tech/disciplinas-paginas/${DISCIPLINA}/${capitulo}/resumo.md`), "utf8");
const soma = (l: number[]) => l.reduce((s, x) => s + x, 0);
const ate = (n: number, inicio = 0) => Array.from({ length: n }, (_, i) => i + inicio);

describe("Os gabaritos de Introdução à Computação", () => {
  it("os passos do tradutor", () => {
    /* O tradutor do capítulo: passos de pilha, e conta entre dois números já feita antes. */
    function traduzir(comando: string) {
      const [destino, conta] = comando.split(" = ") as [string, string];
      const pecas = conta.match(/\d+|\w+|[()+*]/g)!;
      let i = 0;
      const numero = (p: string[]) => (p.length === 1 && p[0]!.startsWith("PÕE") ? Number(p[0]!.slice(4)) : null);
      const juntar = (a: string[], b: string[], op: string) => {
        const [x, y] = [numero(a), numero(b)];
        if (x !== null && y !== null) return [`PÕE ${op === "*" ? x * y : x + y}`];
        return [...a, ...b, op === "*" ? "MULTIPLICA" : "SOMA"];
      };
      const nivel = (op: string, dentro: () => string[]) => () => {
        let a = dentro();
        while (pecas[i] === op) {
          i++;
          a = juntar(a, dentro(), op);
        }
        return a;
      };
      const valor = (): string[] => {
        const p = pecas[i++]!;
        if (p !== "(") return [/\d/.test(p) ? `PÕE ${p}` : `LÊ ${p}`];
        const dentro = somas();
        i++;
        return dentro;
      };
      const somas: () => string[] = nivel("+", nivel("*", valor));
      return [...somas(), `GUARDA ${destino}`];
    }
    function executar(passos: string[], valores: Record<string, number>) {
      const pilha: number[] = [];
      let alta = 0;
      for (const passo of passos) {
        const [verbo, oque] = passo.split(" ") as [string, string];
        if (verbo === "PÕE") pilha.push(Number(oque));
        else if (verbo === "LÊ") pilha.push(valores[oque]!);
        else if (verbo === "GUARDA") valores[oque] = pilha.pop()!;
        else {
          const [b, a] = [pilha.pop()!, pilha.pop()!];
          pilha.push(verbo === "SOMA" ? a + b : a * b);
        }
        alta = Math.max(alta, pilha.length);
      }
      return { valores, alta };
    }
    const codigos = (texto: string) => [...texto.matchAll(/`([^`]+)`/g)].map((m) => m[1]!);
    const escrito = (passos: string[]) => passos.map((p) => `\`${p}\``).join(", ");
    let passos: string[] = [];
    confere("a-mesma-conta-em-quatro-alturas", [
      [2, (_, texto) => [escrito(traduzir(codigos(texto)[0]!))]],
      [
        3,
        (_, texto) => {
          passos = codigos(texto);
          expect(traduzir("r = 5 * n + 1")).toEqual(passos);
          return ["`r = 5 * n + 1`"];
        },
      ],
      [
        4,
        (_, texto) => {
          const n = Number(texto.match(/n = (\d)/)![1]);
          return [`5 vezes ${n} dá ${5 * n}, mais 1: **${executar(passos, { n }).valores.r}**`];
        },
      ],
      [5, (_, texto) => [`**${executar(traduzir(codigos(texto)[0]!), { y: 1 }).alta}**: antes`]],
      [6, (_, texto) => [escrito(traduzir(codigos(texto)[0]!))]],
      [7, (_, texto) => [traduzir(codigos(texto)[0]!).filter((p) => p === "MULTIPLICA").length === 2 ? "Não muda" : "Muda"]],
    ]);
  });

  it("menos bits, bytes e regras", () => {
    const repetidos = (texto: string) => texto.replace(/(.)\1*/g, (l) => `${l.length}${l[0]}`);
    const MENOS = "dizer-o-mesmo-com-menos";
    const [, de, para] = resumo(MENOS)
      .match(/São \*\*(\d+) bits\*\*\. Com 8 por letra, seriam (\d+)/)!
      .map(Number);
    confere(MENOS, [
      ...([1, 2] as const).map((n): Caso => [
        n,
        (_, texto) => {
          const palavra = texto.match(/`([A-Z]+)`/)![1]!;
          return [`\`${repetidos(palavra)}\`: ${repetidos(palavra).length} letras no lugar de ${palavra.length}`];
        },
      ]),
      [
        3,
        (_, texto) => {
          const codigo = Object.fromEntries([...texto.matchAll(/([A-Z]) = `(\d+)`/g)].map((m) => [m[2]!, m[1]!]));
          const partes = texto.match(/`(\d+)`/)![1]!.match(new RegExp(Object.keys(codigo).join("|"), "g"))!;
          return [`${partes.join(", ")}: **${partes.map((p) => codigo[p]).join("")}**`];
        },
      ],
      [
        4,
        (_, texto) => {
          const l = [...texto.matchAll(/`(\d+)`/g)].map((m) => m[1]!);
          return [l.some((a) => l.some((b) => a !== b && b.startsWith(a))) ? "Não. " : "Sim"];
        },
      ],
      [5, () => [`usa ${Math.log2(8)} por letra. Contra um código fixo de ${Math.ceil(Math.log2(8))}, empata`]],
      [
        7,
        ([antes, depois]) => {
          expect([antes, depois]).toEqual([para, de]);
          return [`${antes! - depois!} ÷ ${antes} = **${br((100 * (antes! - depois!)) / antes!, 0)}%**`];
        },
      ],
    ]);
    const bytes = (_: number[], texto: string) => Buffer.byteLength(texto.match(/"([^"]+)"/)![1]!.normalize("NFC"));
    confere("por-que-acao-virou-outra-palavra", [
      [1, (v, texto) => [`**${bytes(v, texto)}**`]],
      [2, (v, texto) => [`**${bytes(v, texto)}**`]],
      [3, (_, texto) => [`\`${Buffer.from(texto.match(/`([^`]+)`/)![1]!.replace(" ", ""), "hex").toString("latin1")}\``]],
      [5, (v, texto) => [`**${v[0]! / bytes(v, texto)}**. Cada "ã" gasta ${bytes(v, texto)} bytes`]],
    ]);
    const LEITE = "quem-leva-leite-leva-pao";
    const compras = [...resumo(LEITE).matchAll(/\d+ {2}([a-zãé]+(?: [a-zãé]+)*)/g)].map((m) => m[1]!.split(" "));
    expect(compras).toHaveLength(10);
    const quantas = (...itens: string[]) => compras.filter((c) => itens.every((i) => c.includes(i))).length;
    const regra = (a: string, b: string) => {
      const confianca = quantas(a, b) / quantas(a);
      return { suporte: quantas(a, b) / 10, confianca, ganho: confianca / (quantas(b) / 10) };
    };
    const pc = (x: number) => `${br(100 * x, 0)}%`;
    expect(resumo(LEITE)).toContain(`**${br(regra("leite", "pão").ganho, 2)}**`);
    confere(LEITE, [
      [
        1,
        () => {
          const r = regra("café", "pão");
          return [
            `Suporte ${pc(r.suporte)}. Confiança ${quantas("café", "pão")} de ${quantas("café")}: ${pc(r.confianca)}. Ganho 75 ÷ ${10 * quantas("pão")} = **${br(r.ganho, 2)}**`,
          ];
        },
      ],
      [
        2,
        () => {
          const r = regra("fralda", "leite");
          return [
            `${quantas("fralda", "leite")} de ${quantas("fralda")}: ${pc(r.confianca)}. O leite está em ${10 * quantas("leite")}%. Ganho **${br(r.ganho, 2)}**`,
          ];
        },
      ],
      [4, ([colunas]) => [`${colunas} × ${colunas! - 1} ÷ 2 = **${soma(ate(colunas!))}**`]],
      [5, (v) => [`Uns **${Math.round(v.at(-1)! / 100)}**, porque ${v.at(-1)} ÷ 100 dá ${br(v.at(-1)! / 100)}`]],
    ]);
  });
});
