/* gabaritos-algoritmos.test.ts — as respostas com conta de Algoritmos refeitas a partir do enunciado, e os programas em C rodados.
   Ovos em caixas, semanas do cofre, campeonato e alfabeto ao contrário já são conferidos em disciplinas-paginas.test.ts. */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { telasDeC } from "./c-simples";
import { br } from "./gabaritos";

const PASTA = path.resolve(__dirname, "../content/learn-tech/disciplinas-paginas/algoritmos");
const ler = (capitulo: string, arquivo = "exercicios") => fs.readFileSync(path.join(PASTA, capitulo, `${arquivo}.md`), "utf8");
function exercicio(capitulo: string, n: number) {
  const texto = ler(capitulo)
    .split(/^### /m)
    .find((t) => t.startsWith(`${n}. `))!
    .split(/^## /m)[0]!;
  const corte = texto.search(/^\*\*(?:Resolução|Resposta)/m);
  expect(corte).toBeGreaterThan(0);
  return { enunciado: texto.slice(0, corte), resposta: texto.slice(corte) };
}
const inteira = (a: number, b: number) => Math.trunc(a / b);
const tabela = (linha: (number | string)[]) => `| ${linha.join(" | ")} |`;

describe("Os gabaritos de Algoritmos", () => {
  it("cada programa em C mostra a tela que está na página", () => {
    const vistos = { iguais: 0, comFicha: 0 };
    for (const capitulo of fs.readdirSync(PASTA))
      for (const arquivo of ["resumo", "exercicios"])
        for (const [saiu, tela] of telasDeC(ler(capitulo, arquivo))) {
          if (saiu === null) vistos.comFicha++;
          else {
            expect(saiu, `${capitulo}/${arquivo}`).toBe(tela);
            vistos.iguais++;
          }
        }
    /* Os 3 que usam struct estão no teste seguinte. */
    expect(vistos).toEqual({ iguais: 26, comFicha: 3 });
  });

  it("fichas: a cópia não segue a original", () => {
    const mostra = (n: number, ...linhas: number[][]) =>
      expect(exercicio("estruturas", n).resposta).toContain(`\`\`\`tela\n${linhas.map((l) => l.join(" ")).join("\n")}\n\`\`\``);
    const numeros = (texto: string) => [...texto.matchAll(/\d+/g)].map((m) => Number(m[0]));
    const hora = (n: number) => numeros(exercicio("estruturas", n).enunciado.match(/Hora a = \{([^}]+)\}/)![1]!) as [number, number];
    const a = hora(1);
    const b: [number, number] = [...a];
    const muda = (campo: string) => Number(exercicio("estruturas", 1).enunciado.match(new RegExp(`${campo} = (\\d+);`))![1]);
    a[0] = muda("a\\.hora");
    b[1] = muda("b\\.minuto");
    mostra(1, a, b);
    const itens = [...exercicio("estruturas", 8).enunciado.matchAll(/\{(\d+), (\d+)\}/g)].map((m) => [Number(m[1]), Number(m[2])]);
    expect(itens).toHaveLength(3);
    mostra(8, [...itens].sort((x, y) => x[0]! - y[0]!)[0]!);
    mostra(12, [hora(12)[1]]);

    const filme = exercicio("estruturas", 4);
    const [h, m, dura] = numeros(filme.enunciado.slice(filme.enunciado.indexOf("Um filme"))) as [number, number, number];
    const fim = h * 60 + m + dura;
    expect(filme.resposta).toContain(`${h} × 60 + ${m} + ${dura} = ${fim}.`);
    expect(filme.resposta).toContain(
      `\`${fim} % 1440\` é ${fim % 1440}. Volte para horas e minutos: \`${fim % 1440} / 60\` é ${inteira(fim % 1440, 60)}, e \`${fim % 1440} % 60\` é ${(fim % 1440) % 60}.`,
    );
    expect(filme.resposta).toContain(
      `**Resposta:** ${[inteira(fim % 1440, 60), (fim % 1440) % 60].map((x) => String(x).padStart(2, "0")).join(":")}.`,
    );

    const fracoes = exercicio("estruturas", 7);
    const [n1, d1, n2, d2] = numeros(fracoes.enunciado.split("Some")[1]!) as [number, number, number, number];
    const [cima, baixo] = [n1 * d2 + n2 * d1, d1 * d2];
    const mdc = (x: number, y: number): number => (y ? mdc(y, x % y) : x);
    expect(fracoes.resposta).toContain(`(${n1} × ${d2} + ${n2} × ${d1}) / (${d1} × ${d2}) = ${cima}/${baixo}.`);
    expect(fracoes.resposta).toContain(
      `que é ${mdc(cima, baixo)}.\n\n**Resposta:** ${cima / mdc(cima, baixo)}/${baixo / mdc(cima, baixo)}.`,
    );
    for (const [ano, tem] of [
      [2000, true],
      [1900, false],
    ] as const)
      expect(new Date(Date.UTC(ano, 1, 29)).getUTCDate() === 29).toBe(tem);
  });

  it("contas entre inteiros e testes de mesa", () => {
    const DADOS = "dados-entrada-e-saida";
    let [x, y] = [5, 0];
    y = x + 2;
    const mesa = [[2, x, y]];
    x = y * 2;
    mesa.push([3, x, y]);
    y = x - y;
    mesa.push([4, x, y]);
    for (const l of mesa) expect(exercicio(DADOS, 4).resposta).toContain(tabela(l));
    let [a, b, c, guarda] = [1, 2, 3, 0];
    const troca = exercicio(DADOS, 5).resposta;
    const passo = (nome: string) => expect(troca).toContain(tabela([`\`${nome}\``, a, b, c, guarda]));
    guarda = a;
    passo("guarda = a");
    a = b;
    passo("a = b");
    b = c;
    passo("b = c");
    c = guarda;
    passo("c = guarda");
    const valores = [inteira(7, 2), 7 % 2, 7 / 2.0, inteira(1, 2) * 10, inteira(10 * 1, 2), 2 + 3 * 4];
    const contas = [...exercicio(DADOS, 6).enunciado.matchAll(/`([^`]+)`/g)].map((m) => m[0]);
    expect(contas).toHaveLength(valores.length);
    contas.forEach((conta, i) => expect(exercicio(DADOS, 6).resposta).toContain(`| ${conta} | ${valores[i]} |`));
    expect(exercicio(DADOS, 7).resposta).toContain(`Com 7 e 8, mostra ${(7 + 8) / 2.0}.`);
    const n = Number(exercicio(DADOS, 9).enunciado.match(/n = (\d+)/)![1]);
    expect(exercicio(DADOS, 9).resposta).toContain(`\`n % 10\` é **${n % 10}**`);
    expect(exercicio(DADOS, 9).resposta).toContain(`\`n / 10\` é **${inteira(n, 10)}**`);
    const cada = (100 / 3).toFixed(2);
    expect(exercicio(DADOS, 10).resposta).toContain(
      `A tela mostra ${cada}. Três vezes ${cada} é ${(3 * Number(cada)).toFixed(2)}: **falta ${Math.round(10000 - 300 * Number(cada))} centavo**`,
    );
  });

  it("laços", () => {
    const LACO = "decidir-e-repetir";
    const voltas = (inicio: number) => {
      const l = [];
      for (let v = inteira(inicio, 2); v >= 1; v = inteira(v, 2)) l.push(v);
      return l;
    };
    expect(exercicio(LACO, 8).resposta).toContain(`de 20 para ${voltas(20).slice(0, -1).join(", ")} e 1.`);
    expect(exercicio(LACO, 8).resposta).toContain(`Foram ${voltas(20).length} voltas.`);
    const semanas = Math.ceil(40 / 15);
    expect(exercicio(LACO, 11).resposta).toContain(`Com 40 e 15, são ${semanas} semanas, e sobram ${semanas * 15 - 40} reais.`);
    const notas = [3, 8, 7, 9, 6];
    expect(exercicio(LACO, 15).resposta).toContain(`Com 3, 8, 7, 9 e 6, ela termina com ${Number(notas.at(-1)! >= 6)}`);
    expect(exercicio(LACO, 15).resposta).toContain(`A certa termina com ${Number(notas.every((x) => x >= 6))}.`);
    let [termo, total] = [0.5, 0];
    for (const volta of [1, 2, 3, 4, 5]) {
      total += termo;
      termo /= 2;
      expect(exercicio(LACO, 16).resposta).toContain(tabela([volta, total, termo]));
    }
  });

  it("funções", () => {
    const FUNCOES = "funcoes";
    const recebe = [4, 1] as const;
    const volta = recebe[0] + recebe[1];
    expect(exercicio(FUNCOES, 4).resposta).toContain(tabela(["2", 1, 4, "–", volta, recebe[1]]));
    expect(exercicio(FUNCOES, 4).resposta).toContain(
      `**Resposta:** ${1 + volta}. O \`a\` de \`main\` continua 1, e 1 + ${volta} é ${1 + volta}.`,
    );
    expect(exercicio(FUNCOES, 5).resposta).toContain(`a) 5, e o ${2 * 5} se perde. b) 5, e \`b\` vale ${2 * 5}. c) ${2 * 5},`);
    expect(exercicio(FUNCOES, 6).resposta).toContain(`80 com 10% dá ${80 - (80 * 10) / 100}.`);
    const [e1, d1, e2, d2] = exercicio(FUNCOES, 7)
      .enunciado.match(/(\d) episódios de (\d+) minutos. Outra tem (\d) de (\d+)/)!
      .slice(1)
      .map(Number) as [number, number, number, number];
    expect(exercicio(FUNCOES, 7).resposta).toContain(`${e1 * d1} + ${e2 * d2} = **${e1 * d1 + e2 * d2}**`);
    const quadrado = (n: number) => n * n;
    expect(exercicio(FUNCOES, 8).resposta).toContain(`${quadrado(3)} + ${quadrado(4)} = **${quadrado(3) + quadrado(4)}**`);
    expect(exercicio(FUNCOES, 8).resposta).toContain(
      `devolve ${quadrado(2)}. A de fora recebe ${quadrado(2)} e devolve **${quadrado(quadrado(2))}**`,
    );
    expect(exercicio(FUNCOES, 9).resposta).toContain(`4 por 2,5 metros são ${4 * 2.5} metros quadrados, ou ${(4 * 2.5) / 10} litro.`);
    const [cafes, paes] = exercicio(FUNCOES, 10)
      .resposta.match(/é (\d+\.\d+) \+ (\d+\.\d+) =/)!
      .slice(1)
      .map(Number) as [number, number];
    expect(exercicio(FUNCOES, 10).resposta).toContain(`= ${(cafes + paes).toFixed(2)}.`);
  });

  it("vetores, textos e matrizes", () => {
    const v = [1, 1];
    for (const i of [2, 3, 4]) {
      const [antes, dois] = [v[i - 1]!, v[i - 2]!];
      v.push(antes * 2 + dois);
      expect(exercicio("vetores", 3).resposta).toContain(`${antes} × 2 + ${dois} = ${v[i]}.`);
    }
    expect(exercicio("vetores", 12).resposta).toContain(`\`5 / 2\` é ${inteira(5, 2)}: são duas trocas`);
    const palavra = exercicio("strings", 5).enunciado.match(/"(\w+)"/)![1]!;
    const posicoes = [];
    for (let i = 0; i <= palavra.length + 1; i += 2) posicoes.push(i);
    expect(posicoes).not.toContain(palavra.length);
    expect(exercicio("strings", 5).resposta).toContain(
      `São ${palavra.length} letras, e o \`\\0\` está na posição ${palavra.length}. O laço olha ${posicoes.slice(0, -1).join(", ")} e depois ${posicoes.at(-1)}`,
    );
    const pares = [...exercicio("strings", 8).enunciado.matchAll(/strcmp\("(\w+)", "(\w+)"\)/g)].map((m) =>
      m[1] === m[2] ? "zero" : m[1]! < m[2]! ? "negativo" : "positivo",
    );
    expect(pares).toHaveLength(4);
    expect(exercicio("strings", 8).resposta).toContain(`**Resposta:** ${pares.join(", ")}.`);
    const letras = Number(exercicio("strings", 9).enunciado.match(/até (\d+) letras/)![1]);
    expect(exercicio("strings", 9).resposta).toContain(`**Resposta:** ${letras + 1 + letras + 1}.`);

    const vizinhos = (l: number, c: number) => {
      let n = 0;
      for (const a of [l - 1, l, l + 1])
        for (const b of [c - 1, c, c + 1]) if ((a !== l || b !== c) && a >= 0 && a < 4 && b >= 0 && b < 4) n++;
      return n;
    };
    expect(exercicio("matrizes", 10).resposta).toContain(`**Resposta:** ${vizinhos(0, 0)}, ${vizinhos(0, 1)} e ${vizinhos(1, 1)}.`);
    const ponto = Number(exercicio("matrizes", 11).enunciado.match(/valor (\d+)/)![1]);
    expect(exercicio("matrizes", 11).resposta).toContain(`${ponto} / ${vizinhos(1, 1) + 1} = ${br(ponto / (vizinhos(1, 1) + 1))}.`);
    expect(exercicio("matrizes", 11).resposta).toContain(`No canto, a conta divide por ${vizinhos(0, 0) + 1}`);
  });
});
