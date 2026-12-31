/* gabaritos-sistemas-operacionais-ads.test.ts — as respostas com conta de Sistemas Operacionais (ADS), refeitas a partir do enunciado. */
import { describe, expect, it } from "vitest";
import { br, conferir, type Caso } from "./gabaritos";

const confere = (capitulo: string, casos: Caso[]) => conferir("sistemas-operacionais-ads", capitulo, casos);
const soma = (lista: number[]) => lista.reduce((a, b) => a + b, 0);
const NOMES = ["zero", "uma", "duas", "três", "quatro", "cinco", "seis"];
const PAGINA = 4096;

describe("Os gabaritos de Sistemas Operacionais (ADS)", () => {
  it("dois que somam, em todas as ordens possíveis", () => {
    confere("dois-ao-mesmo-tempo", [
      [
        2,
        ([estoque, ana, beto]) => {
          // Cada um lê e depois grava. Testa todas as formas de misturar os quatro passos.
          const totais = new Set<number>();
          const misturar = (passos: string[], a: string[], b: string[]) => {
            if (!a.length && !b.length) {
              let total = estoque!;
              const leu: Record<string, number> = {};
              for (const p of passos) {
                if (p.endsWith("lê")) leu[p[0]!] = total;
                else total = leu[p[0]!]! + (p[0] === "a" ? ana! : beto!);
              }
              totais.add(total);
            }
            if (a.length) misturar([...passos, a[0]!], a.slice(1), b);
            if (b.length) misturar([...passos, b[0]!], a, b.slice(1));
          };
          misturar([], ["a lê", "a grava"], ["b lê", "b grava"]);
          const [certo, perdido, ...outros] = [...totais].sort((a, b) => b - a);
          expect(outros).toEqual([]);
          return [`**${certo}, o certo, ou ${perdido}, quando um apaga o do outro**`];
        },
      ],
    ]);
  });

  it("a regra do relógio", () => {
    confere("enquanto-todos-dormem", [
      [
        1,
        (_, enunciado) => {
          const [minuto, hora, dia] = enunciado.match(/`(.+?)`/)![1]!.split(" ");
          expect(minuto).toBe("0");
          return [`**às ${hora}h do dia ${dia}º de todo mês**`];
        },
      ],
      [2, ([passo, de, fim]) => [`**a regra é \`*/${passo} ${de}-${fim} * * 6,0\`**`]], // sábado é 6, e domingo, 0
    ]);
  });

  it("páginas: endereço, faltas e a que sai", () => {
    const faltas = (lugares: number, pedidos: number[], renova: boolean) => {
      const mesa: number[] = [];
      return pedidos.filter((p) => {
        const estava = mesa.includes(p);
        if (estava && renova) mesa.push(mesa.splice(mesa.indexOf(p), 1)[0]!);
        if (!estava) {
          if (mesa.length === lugares) mesa.shift();
          mesa.push(p);
        }
        return !estava;
      });
    };
    confere("mais-memoria-do-que-existe", [
      [
        1,
        ([tamanho, a, b]) => {
          expect([a! % tamanho!, (b! + 1) % tamanho!]).toEqual([0, 0]);
          return [`**${br(a!)} é o começo da página ${a! / tamanho!}; ${br(b!)} é o último da página ${Math.floor(b! / tamanho!)}**`];
        },
      ],
      [2, ([, quadro, byte]) => [`**o endereço físico é ${br(quadro! * PAGINA + byte!)}: ${br(quadro! * PAGINA)} + ${byte}**`]],
      [
        4,
        ([lugares, ...pedidos]) => {
          const quais = faltas(lugares!, pedidos, false);
          return [`**${NOMES[quais.length]} faltas: ${quais.slice(0, -1).join(", ")} e ${quais.at(-1)} outra vez**`];
        },
      ],
      [
        5,
        (v) => {
          const quais = faltas(v.at(-1)!, v.slice(0, -1), true);
          return [`**${NOMES[quais.length]} faltas: ${quais.slice(0, -1).join(", ")} e ${quais.at(-1)}**`];
        },
      ],
    ]);
  });

  it("onde cabe: base e limite, buracos e páginas", () => {
    confere("onde-cabe", [
      [
        1,
        ([base, limite, a, b]) => {
          expect([a! < limite!, b! < limite!]).toEqual([true, false]);
          return [`**o ${br(a!)} vai para ${br(base! + a!)}; o ${br(b!)} dá erro`];
        },
      ],
      [
        4,
        (v) => {
          const servem = v.slice(0, -1).filter((buraco) => buraco >= v.at(-1)!);
          return [`**primeiro: ${servem[0]}; melhor: ${Math.min(...servem)}; pior: ${Math.max(...servem)}**`];
        },
      ],
      [6, ([a, b]) => [`**um bloco só, de ${a! + b!}`]],
      [
        7,
        ([tamanho, pede]) => {
          const paginas = Math.ceil(pede! / tamanho!);
          return [`**${NOMES[paginas]} páginas, com ${paginas * tamanho! - pede!} bytes de sobra**`];
        },
      ],
    ]);
  });

  it("blocos do arquivo e leituras", () => {
    confere("onde-o-arquivo-mora", [
      [2, ([bytes, kb]) => [`**um bloco inteiro, de ${Math.ceil(bytes! / (kb! * 1024)) * kb!} KB`]],
      [
        3,
        ([, naFicha, bloco, pequeno, grande]) => {
          const faltam = (kb: number) => Math.max(0, Math.ceil(kb / bloco!) - naFicha!);
          expect(faltam(pequeno!)).toBe(0);
          return [`**o de ${pequeno} KB, não; o de ${grande} KB, sim, para os ${faltam(grande!)} blocos que faltam**`];
        },
      ],
      [
        7,
        (_, enunciado) => {
          const aponta = new Map([...enunciado.matchAll(/o (\d+) (?:aponta )?para o (\d+)/g)].map((m) => [m[1]!, m[2]!]));
          const caminho = [enunciado.match(/começa no (\d+)/)![1]!];
          while (aponta.has(caminho.at(-1)!)) caminho.push(aponta.get(caminho.at(-1)!)!);
          return [`**${NOMES[caminho.length]} blocos, e o último é o ${caminho.at(-1)}**`];
        },
      ],
    ]);
    confere("quem-pode-mexer-na-maquina", [
      [
        6,
        ([bytes, bloco]) => {
          const leituras: number[] = [];
          for (let falta = bytes!; falta > 0; falta -= bloco!) leituras.push(Math.min(falta, bloco!));
          const texto = leituras.map((n) => br(n));
          return [`**${NOMES[leituras.length]}: ${texto.slice(0, -1).join(", ")} e ${texto.at(-1)} bytes**`];
        },
      ],
    ]);
  });

  it("quem passa na frente, travas, máquinas virtuais e uso", () => {
    const media = (tarefas: number[]) => {
      const fins = tarefas.map((_, i) => soma(tarefas.slice(0, i + 1)));
      return `**cerca de ${br(soma(fins) / fins.length, 2)} minutos: ${soma(fins)} ÷ ${fins.length}**`;
    };
    confere("quem-passa-na-frente", [
      [1, ([, ...tarefas]) => [media(tarefas)]],
      [2, ([, ...tarefas]) => [media([...tarefas].sort((a, b) => a - b))]],
      [
        3,
        ([gasta1, cada1, gasta2, cada2]) => {
          const uso = gasta1! / cada1! + gasta2! / cada2!;
          return [`**${uso > 1 ? "não" : "sim"}: a soma é ${br(uso)}, e passou de 1**`];
        },
      ],
      [4, ([rodando, chega]) => [chega! < rodando! ? "**sim" : `**não: o de ${rodando} continua`]],
    ]);
    confere("todos-esperando-todos", [
      [
        7,
        ([notebooks, cursos, precisa]) => {
          const sobra = notebooks! - cursos! * (precisa! - 1); // o pior caso: cada um com um a menos do que precisa
          return [sobra > 0 ? `**não: sobra ${sobra}` : "**sim"];
        },
      ],
    ]);
    confere("um-computador-dentro-do-outro", [
      [
        3,
        ([total, sistema, quantas, cada]) => {
          expect(quantas! * cada!).toBe(total! - sistema!);
          return ["**cabem justas, sem folga"];
        },
      ],
    ]);
    confere("um-programa-muitos-processos", [
      [
        7,
        ([programas]) => {
          const esperam = 0.5 ** programas!; // "metade do tempo esperando"
          return [`**1 − ${br(esperam)} = ${br(1 - esperam)}, ou ${br(100 * (1 - esperam))}%**`];
        },
      ],
    ]);
  });
});
