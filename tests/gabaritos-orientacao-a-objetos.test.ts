/* gabaritos-orientacao-a-objetos.test.ts — as respostas com conta de Orientação a Objetos refeitas a partir do enunciado. */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { br, numeros } from "./gabaritos";
import { DatabaseSync } from "node:sqlite";

const OO = "orientacao-a-objetos";
/* Aqui a resposta vem em "**Resposta.**" ou "**Resposta:**": o caso devolve trechos do exercício depois do enunciado. */
function confere(capitulo: string, casos: [number, (v: number[], enunciado: string) => string[]][]) {
  const arquivo = path.resolve(__dirname, `../content/learn-tech/disciplinas-paginas/${OO}/${capitulo}/exercicios.md`);
  const partes = fs.readFileSync(arquivo, "utf8").split(/^### /m);
  for (const [n, conta] of casos) {
    const texto = partes.find((t) => t.startsWith(`${n}. `))!;
    const [enunciado, resto] = texto.split("**Enunciado.** ")[1]!.split(/^(?=\*\*(?:Resolução|Resposta)[.:]\*\*)/m, 2) as [string, string];
    const resposta = texto.slice(texto.search(/^\*\*Resposta[.:]\*\*/m));
    expect(resto && resposta.startsWith("**Resposta"), `${capitulo}, exercício ${n}`).toBe(true);
    for (const trecho of conta(numeros(enunciado), enunciado)) expect(resposta, `${capitulo}, exercício ${n}`).toContain(trecho);
  }
}
const ate = (n: number, inicio = 0) => Array.from({ length: n }, (_, i) => i + inicio);
const soma = (l: number[]) => l.reduce((s, x) => s + x, 0);
const e = (l: (string | number)[]) => (l.length > 1 ? `${l.slice(0, -1).join(", ")} e ${l.at(-1)}` : String(l[0]));
const lista = (texto: string, depoisDe: string) =>
  numeros(texto.slice(texto.indexOf(depoisDe) + depoisDe.length).match(/^\D*?(\d+(?:(?:, | e )\d+)*)/)![1]!);

describe("Os gabaritos de Orientação a Objetos", () => {
  it("classes, objetos e herança", () => {
    confere("classes-abstratas-e-interfaces", [
      [1, ([base]) => [`${base}, ${(base! * 60) / 100} e ${base! + 40}.`]],
      [
        2,
        ([base]) => {
          const [plateia, balcao, camarote, pipoca] = [base!, (base! * 60) / 100, base! + 40, 20];
          return [`entrou ${2 * plateia + balcao + camarote + pipoca}, e voltam ${2 * Math.trunc(plateia / 2) + balcao}.`];
        },
      ],
      [
        9,
        (_, texto) => {
          const tres = numeros(texto.match(/tres = \{([^}]+)\}/)![1]!);
          return [`\`${[...tres.map((n) => n * 2), ...tres.map((n) => n * n)].join(" ")}\``];
        },
      ],
    ]);
    confere("classes-e-objetos", [
      [
        2,
        (_, texto) => {
          const variaveis = texto.match(/^Conta \w+ =/gm)!.length;
          return [`${texto.match(/new Conta/g)!.length} contas e ${variaveis} variáveis.`];
        },
      ],
      [
        3,
        (_, texto) => {
          const [ana, bia] = [...texto.matchAll(/new Conta\("\w+", (\d+)\)/g)].map((m) => ({ saldo: Number(m[1]) })) as [
            { saldo: number },
            { saldo: number },
          ];
          const [a, b, c] = [bia, bia, ana];
          a.saldo += Number(texto.match(/a\.depositar\((\d+)\)/)![1]);
          c.saldo -= Number(texto.match(/c\.sacar\((\d+)\)/)![1]);
          return [`\`${a.saldo} ${b.saldo} ${c.saldo}\``];
        },
      ],
      [6, ([saldo, ...saques]) => [`sobra ${saques.reduce((s, x) => (x <= s ? s - x : s), saldo!)}.`]],
      [
        8,
        (_, texto) => {
          const [saldo, valor] = [texto.match(/conta tem (\d+)/)!, texto.match(/transferir\((\d+)/)!].map((m) => Number(m[1])) as [
            number,
            number,
          ];
          return [`o saldo vira ${saldo + valor}. A conta ganhou ${valor} do nada`];
        },
      ],
    ]);
    const comum = (quilos: number) => 10 + quilos;
    const expressa = (quilos: number) => comum(quilos) + 15;
    confere("heranca-e-polimorfismo", [
      [1, ([a, b, , km]) => [`${comum(a!)}, ${expressa(b!)} e ${2 * km!}.`]],
      [
        2,
        (_, texto) => {
          const [, a, b] = texto.match(/comum com (\d) quilo, duas expressas com (\d) quilos/)!.map(Number);
          return [`${comum(a!) + 2 * expressa(b!)}.`];
        },
      ],
      [
        7,
        (_, texto) => {
          const [base, filha] = [...texto.matchAll(/int n = (\d);/g)].map((m) => m[1]);
          return [`\`${base} ${filha}\``];
        },
      ],
      [9, (_, texto) => [`\`0 ${texto.match(/int n = (\d);/)![1]}\``]],
    ]);
  });

  it("do arquivo ao programa", () => {
    confere("do-arquivo-ao-programa", [
      [3, () => [`${Math.trunc(7 / 2)}, ${7 % 2}, ${7 / 2.0} e ${1 + Math.trunc(7 / 2) * 2}.`]],
      [
        4,
        (_, texto) => {
          const casos = [...texto.matchAll(/(?:case (\d)|default): System\.out\.print\("(\S+) "\);( break;)?/g)];
          const mostra = (dia: number) => {
            const i = casos.findIndex((c) => Number(c[1]) === dia);
            const daqui = casos.slice(i < 0 ? casos.length - 1 : i);
            const fim = daqui.findIndex((c) => c[3]);
            return `"${daqui
              .slice(0, fim < 0 ? undefined : fim + 1)
              .map((c) => c[2])
              .join(" ")}"`;
          };
          expect(casos).toHaveLength(4);
          return [`${e(ate(4, 1).map(mostra))}.`];
        },
      ],
      [
        5,
        (_, texto) => {
          const [, de, passo] = texto.match(/int i = (\d+); i > 0; i -= (\d+)/)!.map(Number);
          return [`${Math.ceil(de! / passo!)} vezes.`];
        },
      ],
      [
        6,
        (_, texto) => {
          const v = lista(texto, "cuidado com");
          return [`Para ${e(v)}, dá ${br(soma(v) / v.length, 2)}, arredondando`];
        },
      ],
      [7, () => [`\`inverso("java")\` devolve "${[..."java"].reverse().join("")}"`]],
      [
        8,
        (_, texto) => {
          const byte = Number(texto.match(/\(byte\) (\d+)/)![1]);
          return [`${new Int8Array([byte])[0]}, ${Math.trunc(-3.7)} e ${Math.round(3.7)}.`];
        },
      ],
      [11, ([pessoas, lugares]) => [`Faltou uma: são ${Math.ceil(pessoas! / lugares!)} filas`]],
      [12, ([voltas]) => [`${br((voltas! * (voltas! + 1)) / 2)} caracteres para montar um texto de ${br(voltas!)}`]],
    ]);
    confere("excecoes", [
      [
        1,
        () => {
          const tela = (falha: boolean) => ["A", falha ? "C" : "B", "D", "E"].join(" ");
          return [`\`${tela(false)}\` e \`${tela(true)}\``];
        },
      ],
      [8, (_, texto) => [`For input string: "${texto.match(/`(\w+)` como porta/)![1]}"`]],
    ]);
  });

  it("coleções, delegação e fluxos", () => {
    const emOrdem = (l: string[]) => [...l].sort();
    confere("colecoes-e-genericos", [
      [
        1,
        (_, texto) => {
          const nomes = texto.match(/nomes ([^.]+)\./)![1]!.split(/, | e /);
          const semRepetir = emOrdem([...new Set(nomes)]);
          return [`${nomes.length} e ${semRepetir.length}. A ordem é ${semRepetir.join(", ")}.`];
        },
      ],
      [
        3,
        (_, texto) => {
          const palavras = texto.match(/: "([^"]+)"/)![1]!.split(" ");
          return [
            `\`{${emOrdem([...new Set(palavras)])
              .map((p) => `${p}=${palavras.filter((x) => x === p).length}`)
              .join(", ")}}\``,
          ];
        },
      ],
      [
        4,
        ([limite, ...v]) => {
          const ficam = v.slice(-limite!);
          return [`${e(ficam)}. O último é ${ficam.at(-1)}.`];
        },
      ],
      [
        7,
        (_, texto) => {
          const v = lista(texto, "preços");
          return [`devolve ${v.at(-1)}, e devia devolver ${soma(v)}`];
        },
      ],
      [
        9,
        (_, texto) => {
          const v = lista(texto, "<Integer>` com");
          return [`${emOrdem(v.map(String)).join(", ")} com textos. ${[...v].sort((a, b) => a - b).join(", ")} com números.`];
        },
      ],
    ]);
    const teto = (tarifa: (h: number) => number, maximo: number) => (h: number) => Math.min(tarifa(h), maximo);
    confere("dividir-o-trabalho-entre-os-objetos", [
      [1, (_, texto) => [`${Number(texto.match(/(\d) horas/)![1]) * Number(texto.match(/PorHora\((\d)\)/)![1])} reais`]],
      [
        2,
        (_, texto) => {
          const [, hora, maximo] = texto.match(/PorHora\((\d+)\), (\d+)\)/)!.map(Number);
          const uma = teto((h) => h * hora!, maximo!);
          return [`${e(lista(texto, "custam").map(uma))}. Com o segundo teto, ${teto(uma, lista(texto, "com teto")[0]!)(4)}.`];
        },
      ],
      [
        3,
        (_, texto) => {
          const varias = texto.match(/List\.of\(([^)]+)\)/)![1]!.split(", ").length;
          return [`${1 + varias} linhas, e a conta diz ${1 + varias + varias}.`];
        },
      ],
    ]);
    confere("funcoes-como-valores-e-fluxos", [
      [1, () => [`\`${7 % 2 === 0}\`, ${"fluxo".length} e ${Math.max(3, 9)}.`]],
      [
        3,
        ([de, para]) => {
          const impares = ate(para! - de! + 1, de).filter((n) => n % 2);
          return [`${soma(impares.map((n) => n * n))}.`];
        },
      ],
      [
        5,
        (_, texto) => {
          const v = lista(texto, "De");
          const achou = v.findIndex((n) => n > 10);
          return [`${v[achou]}, com ${achou + 1} números olhados. O ${v.slice(achou + 1).join(" e o ")} ficaram de fora.`];
        },
      ],
      [
        6,
        (_, texto) => {
          const palavras = [...texto.matchAll(/"(\S+)"/g)].map((m) => m[1]!);
          const tamanhos = [...new Set(palavras.map((p) => p.length))].sort();
          const grupos = tamanhos.map((n) => [n, palavras.filter((p) => p.length === n)] as const);
          return [
            `${grupos.map(([n, l]) => `${n} com [${l.join(", ")}]`).join(" e ")}. Depois, ${grupos.map(([n, l]) => `${n} com ${l.length}`).join(" e ")}.`,
          ];
        },
      ],
      [
        7,
        (_, texto) => {
          const menor = (l: number[]) => l.filter((n) => n < 7).sort((a, b) => a - b)[0] ?? -1;
          return [`${menor(lista(texto, "Teste com"))} e ${menor([])}.`];
        },
      ],
      [10, ([a, b, , outro]) => [`${a! + b!}, ${outro! + a! + b!} e 1.`]],
      [
        11,
        (_, texto) => {
          const [preco, cupom] = [...texto.matchAll(/R\$ (\d+),00/g)].map((m) => Number(m[1])) as [number, number];
          const fica = 1 - Number(texto.match(/(\d+)%/)![1]) / 100;
          return [
            `R$ ${((preco - cupom) * fica).toFixed(0)},00 com o cupom antes, e R$ ${(preco * fica - cupom).toFixed(0)},00 com a porcentagem antes`,
          ];
        },
      ],
      [
        12,
        (_, texto) => {
          const notas = [...texto.matchAll(/([A-Z]\w+) tirou (\d)/g)];
          const nomes = (passou: boolean) =>
            `[${notas
              .filter((n) => Number(n[2]) >= 7 === passou)
              .map((n) => n[1])
              .join(", ")}]`;
          return [`\`true\` com ${nomes(true)} e \`false\` com ${nomes(false)}.`];
        },
      ],
    ]);
  });

  it("listas de faixas", () => {
    const faixas = (texto: string) => [...texto.matchAll(/([A-Z][a-z]+) (\d+)/g)].map((m) => ({ nome: m[1]!, segundos: Number(m[2]) }));
    confere("objetos-que-trabalham-juntos", [
      [
        4,
        (_, texto) => {
          const l: string[] = [];
          for (const [, metodo, dentro] of texto.matchAll(/faixas\.(\w+)\(([^)]+)\)/g)) {
            const p = dentro!.split(", ");
            if (metodo === "add") l.splice(p.length > 1 ? Number(p[0]) : l.length, 0, p.at(-1)!);
            else l.splice(Number(p[0]), 1, ...p.slice(1));
          }
          return [`${l.map((x) => x[0]!.toUpperCase() + x.slice(1)).join(", ")}.`];
        },
      ],
      [
        5,
        (_, texto) => [
          `${
            faixas(texto)
              .filter((f) => f.segundos > 0)
              .at(-1)!.nome
          }, a última`,
        ],
      ],
      [
        6,
        (_, texto) => {
          const l = faixas(texto);
          for (let i = 0; i < l.length; i++) if (l[i]!.segundos < 100) l.splice(i, 1);
          return [`${l.map((f) => f.nome).join(" e ")}. A Eco devia ter saído`];
        },
      ],
      [
        9,
        (_, texto) => {
          const [viagem, festa] = texto.split("`festa`").map((t) => soma(faixas(t).map((f) => f.segundos))) as [number, number];
          return [`a \`${viagem > festa ? "viagem" : "festa"}\`, por ${Math.abs(viagem - festa)} segundos`];
        },
      ],
    ]);
  });

  it("banco de dados e threads", () => {
    const banco = new DatabaseSync(":memory:");
    banco.exec(
      "CREATE TABLE aluno (nome TEXT, entrada INTEGER, matricula TEXT); INSERT INTO aluno VALUES ('Ana', 2023, 'A1'), ('Bia', 2024, 'A2'), ('Caio', 2024, 'A3')",
    );
    confere("objetos-no-banco-de-dados", [
      [
        3,
        (_, texto) => {
          const linhas = [...texto.matchAll(/nome `([^`]+)`|com `([^`]+)`/g)].map(
            (m) => banco.prepare(`SELECT matricula FROM aluno WHERE nome = '${m[1] ?? m[2]}'`).all().length,
          );
          return [`${e(linhas)}. Quem digitou`];
        },
      ],
      [
        5,
        (_, texto) => {
          const mudaram = [...texto.matchAll(/`((?:UPDATE|DELETE) [^`]+)`/g)].map((m) => Number(banco.prepare(m[1]!).run().changes));
          return [`${e(mudaram)}. O segundo`];
        },
      ],
      [
        6,
        (_, texto) => {
          const vagas = Number(texto.match(/a B tinha (\d)/)![1]);
          return [`Sem: A com 0 e B com ${vagas + 1}, uma vaga que não existe. Com: A com 0 e B com ${vagas}, como antes.`];
        },
      ],
      [8, ([turmas]) => [`${turmas! + 1} consultas`]],
      [
        12,
        (_, texto) => {
          banco.exec("CREATE TABLE curso (id INTEGER, nome TEXT, versao INTEGER); INSERT INTO curso VALUES (1, 'x', 7)");
          const grava = banco.prepare(texto.match(/`(UPDATE [^`]+)`/)![1]!);
          const versao = Number(texto.match(/`versao` (\d)/)![1]);
          const [ana, bia] = ["Ana", "Bia"].map((nome) => Number(grava.run(nome, 1, versao).changes));
          return [`${ana} para Ana e ${bia} para Bia.`];
        },
      ],
    ]);
    /* Todas as misturas de duas filas, cada uma na sua ordem. */
    const misturas = <T>(a: T[], b: T[]): T[][] =>
      !a.length || !b.length
        ? [[...a, ...b]]
        : [...misturas(a.slice(1), b).map((m) => [a[0]!, ...m]), ...misturas(a, b.slice(1)).map((m) => [b[0]!, ...m])];
    const partes = (paginas: number, threads: number) => {
      const tamanho = Math.trunc((paginas + threads - 1) / threads);
      return ate(Math.ceil(paginas / tamanho)).map((i) => Math.min(tamanho, paginas - i * tamanho));
    };
    confere("threads", [
      [
        2,
        () => {
          const saidas = misturas(["A1", "A2"], ["B1", "B2"]).map((m) => m.join(" "));
          return [`${saidas.length}: `, ...saidas];
        },
      ],
      [
        3,
        () => {
          /* Cada valor++ são dois passos: ler e guardar. */
          const passos = (t: number) => ["ler", "guardar", "ler", "guardar"].map((passo) => ({ t, passo }));
          const fins = misturas(passos(0), passos(1)).map((m) => {
            const [leu, valor] = [[0, 0], { agora: 0 }];
            for (const { t, passo } of m) {
              if (passo === "ler") leu[t] = valor.agora;
              else valor.agora = leu[t]! + 1;
            }
            return valor.agora;
          });
          const [a, b, c, ...mais] = [...new Set(fins)].sort();
          expect(mais).toEqual([]);
          return [`${a}, ${b} ou ${c}.`];
        },
      ],
      [7, ([saldo, valor]) => [`o saldo fica em ${saldo! - 2 * valor!}.`]],
      [
        9,
        ([p1, t1, p2, t2]) => {
          expect(partes(p2!, t2!)).toEqual([1, 1, 1]);
          return [`${e(partes(p1!, t1!))}. No segundo caso, três partes de 1, e`];
        },
      ],
      [
        11,
        (_, texto) => {
          const [, fixo, divide] = texto.match(/(\d+) não podem ser divididos, e (\d+) podem/)!.map(Number);
          return [`${e(lista(texto, "leva com").map((n) => fixo! + divide! / n))} segundos. Nunca menos de ${fixo}`];
        },
      ],
    ]);
  });
});
