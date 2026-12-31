/* gabaritos-principio-de-desenvolvimento-de-algoritmos.test.ts — as respostas com conta de Princípio de Desenvolvimento de Algoritmos refeitas a partir do enunciado e dos dados do capítulo. */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { br, numeros } from "./gabaritos";

const DISCIPLINA = "principio-de-desenvolvimento-de-algoritmos";
const ler = (capitulo: string, arquivo: string) =>
  fs.readFileSync(path.resolve(__dirname, `../content/learn-tech/disciplinas-paginas/${DISCIPLINA}/${capitulo}/${arquivo}.md`), "utf8");
const soma = (l: number[]) => l.reduce((s, x) => s + x, 0);
const ate = (n: number, inicio = 0) => Array.from({ length: n }, (_, i) => i + inicio);
const codigos = (texto: string) => [...texto.matchAll(/`([^`]+)`/g)].map((m) => m[1]!);
/* O caso recebe os números e o texto do enunciado e devolve trechos que o resto do exercício precisa ter. */
function confere(capitulo: string, casos: [number, (v: number[], enunciado: string) => string[]][]) {
  for (const [n, conta] of casos) {
    const texto = ler(capitulo, "exercicios")
      .split(/^### /m)
      .find((t) => t.startsWith(`${n}. `))!
      .split(/^## /m)[0]!;
    const corte = texto.search(/^\*\*(?:Resolução|Resposta)/m);
    expect(corte).toBeGreaterThan(0);
    const enunciado = texto.slice(texto.indexOf("**Enunciado.**"), corte);
    for (const trecho of conta(numeros(enunciado), enunciado)) expect(texto.slice(corte), `${capitulo}, exercício ${n}`).toContain(trecho);
  }
}

const roda = (codigo: string): number => {
  const saiu: number[] = [];
  new Function("console", codigo)({ log: (x: number) => saiu.push(x) });
  return saiu.at(-1)!;
};

describe("Os gabaritos de Princípio de Desenvolvimento de Algoritmos", () => {
  it("escreva primeiro em português", () => {
    const perguntas = (n: number) => (n === 10 ? 1 : n < 10 ? 3 : 2);
    const nome = ["", "uma", "duas", "três"];
    confere("escreva-primeiro-em-portugues", [
      [
        3,
        (_, texto) => {
          const [a, b] = texto
            .match(/para o (\d+)\? E para o (\d+)/)!
            .slice(1)
            .map(Number) as [number, number];
          return [`Para o ${a}, ${nome[perguntas(a)]}:`, `Para o ${b}, ${nome[perguntas(b)]},`];
        },
      ],
      [
        4,
        (_, texto) => {
          const [de, para] = texto
            .match(/de (\d) até (\d)/)!
            .slice(1)
            .map(Number) as [number, number];
          const parciais = ate(para - de + 1).map((i) => soma(ate(i + 1, de)));
          return [`${parciais.slice(0, -1).join(", ")} e **${parciais.at(-1)}**`];
        },
      ],
      [
        7,
        ([custo, ganho, entrega]) => {
          const vezes = 1 + (ganho! + entrega!) / 100;
          return [`${custo} × ${br(vezes)} = **${br(custo! * vezes)} reais**`];
        },
      ],
      [
        8,
        () => {
          const mensagens = [(n: number) => n >= 6, (n: number) => n < 6, (n: number) => n === 6].filter((p) => p(6)).length;
          return [mensagens === 2 ? "Com 6, saem duas mensagens" : "outra"];
        },
      ],
    ]);
  });

  it("o programa de ontem", () => {
    const [antiga, nova] = ["horaAntiga", "hora"].map((nome) => {
      const codigo = ler("o-programa-de-ontem", "resumo").match(new RegExp(`function ${nome}\\(s\\) \\{[\\s\\S]*?\\n\\}`))![0];
      return new Function(`${codigo}; return ${nome};`)() as (s: number) => string;
    }) as [(s: number) => string, (s: number) => string];
    confere("o-programa-de-ontem", [
      [
        2,
        () => {
          expect(antiga(122)).toBe(nova(122));
          expect(antiga(3725)).not.toBe(nova(3725));
          return [`122 segundos dão ${nova(122)}.`];
        },
      ],
      [
        3,
        (_, texto) => {
          const notas = numeros(texto.slice(texto.indexOf("Com 6")));
          const m = notas.reduce<number[]>((l, nota) => [...l, ((l.at(-1) ?? 0) + nota) / 3], []);
          return [`: ${m[0]}; 8/3 ≈ ${br(m[1]!, 2)}; e ${br(m[2]!, 2)}. Devia ser ${soma(notas) / 3}.`];
        },
      ],
      [5, () => [`dá \`${8 / 0}\``]],
      [7, (_, texto) => [`${soma(numeros(texto.slice(texto.indexOf("notas 5"))))}. Faltou`]],
    ]);
  });

  it("quem pode mexer na minha caixa", () => {
    confere("quem-pode-mexer-na-minha-caixa", [
      [1, (_, texto) => [`${roda(codigos(texto)[0]!)}. A função mudou a cópia`]],
      [2, (_, texto) => [`${roda(codigos(texto)[0]!)}. A lista é a mesma`]],
      [
        4,
        () => {
          const texto = ler("quem-pode-mexer-na-minha-caixa", "exercicios").match(/`return (\{ dm[^`]+)`/)![1]!;
          const { dm, cm, mm } = new Function("m", `return (${texto})`)(2) as Record<string, number>;
          expect([dm, cm, mm]).toEqual([20, 200, 2000]);
          return [`Com 2 metros: ${dm}, ${cm} e ${br(mm!)}.`];
        },
      ],
    ]);
  });
});
