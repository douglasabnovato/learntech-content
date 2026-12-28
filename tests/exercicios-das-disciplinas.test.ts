import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { describe, expect, it } from "vitest";

const PASTA = path.resolve(__dirname, "../content/learn-tech/disciplinas-paginas");
const ler = (capitulo: string, arquivo = "exercicios") => fs.readFileSync(path.join(PASTA, capitulo, `${arquivo}.md`), "utf8");
const exercicio = (capitulo: string, n: number) => ler(capitulo).split(`### ${n}. `)[1]!.split(/^##+ /m)[0]!;
const bloco = (texto: string, lingua: string) => texto.split(`\`\`\`${lingua}\n`)[1]!.split("\n```")[0]!;

describe("As contas dos exercícios batem com o que a página mostra", () => {
  it("Algoritmos: a torta e o elevador do resumo", () => {
    const resumo = ler("algoritmos/decidir-e-repetir", "resumo");
    let [soma, inteira] = [0, 0];
    for (const i of [1, 2, 3, 4]) {
      soma += 8 / i;
      inteira += Math.trunc(8 / i);
      expect(resumo).toContain(`| ${i} | ${(8 / i).toFixed(4)} | ${soma.toFixed(4)} |`);
    }
    expect(resumo).toContain(`e o total, ${inteira}.`);
    const andares = [1, 2, 3, 4].reduce((a, i) => [...a, a.at(-1)! + (i % 2 ? i : -i)], [10]).slice(1);
    expect(resumo).toContain(`Ele passa por ${andares[0]}, ${andares[1]} e ${andares[2]}, e para no **${andares[3]}**.`);
  });

  it("Desenvolvimento Web: o delete não muda o length", () => {
    const avisos: (string | undefined)[] = ["a", "b", "c", "d", "e"];
    delete avisos[1];
    delete avisos[3];
    expect(exercicio("desenvolvimento-web-ads/a-lista-que-responde", 2)).toContain(
      `**${avisos.length}, e não ${avisos.filter((a) => a !== undefined).length}**`,
    );
  });

  it("Banco de Dados: cada consulta das ferramentas e da feira dá a tela escrita embaixo", () => {
    const banco = new DatabaseSync(":memory:");
    for (const c of ["juntar-pela-chave-inteira", "contas-vazios-e-datas"]) banco.exec(bloco(ler(`banco-de-dados-if/${c}`), "sql"));
    for (const [capitulo, n] of [
      ["juntar-pela-chave-inteira", 4],
      ["contas-vazios-e-datas", 2],
      ["contas-vazios-e-datas", 3],
      ["contas-vazios-e-datas", 7],
      ["o-mesmo-banco-em-tres-casas", 1],
    ] as const) {
      const texto = exercicio(`banco-de-dados-if/${capitulo}`, n);
      const linhas = banco.prepare(bloco(texto, "sql")).all();
      const tela = linhas.map((l) => Object.values(l).map((v) => v ?? "NULL").join(" | ")); // prettier-ignore
      expect(tela.join("\n"), `${capitulo} ${n}`).toBe(bloco(texto, "tela"));
    }
    banco.close();
  });

  it("Sistemas Operacionais: pasta, conta, permissões e umask", () => {
    const onde = (n: number) => exercicio("sistemas-operacionais-if/onde-eu-estou", n);
    const quem = (n: number) => exercicio("sistemas-operacionais-if/quem-pode-o-que", n);
    expect(onde(1)).toContain(`Em \`${path.posix.resolve("/home/bia", "fotos/../contas")}\``);
    expect(bloco(onde(5), "tela")).toBe(String(Math.trunc((480 - 2 * 15) / 9)));
    const letras = (modo: number) => [...modo.toString(2).padStart(9, "0")].map((b, i) => (b === "1" ? "rwx"[i % 3] : "-")).join("");
    expect(quem(1)).toContain(`\`${letras(0o751)}\``);
    expect(quem(1)).toContain("**751**");
    expect(quem(2)).toContain(`permissão 764`);
    expect(quem(2)).toContain(`\`${letras(0o764)}\``);
    expect(quem(7)).toContain(`**${(0o666 & ~0o027).toString(8)} e ${(0o777 & ~0o027).toString(8)}**`);
  });

  it("Estrutura de Dados I: o número do medidor em pares, com e sem o zero", () => {
    let chamadas = 0;
    const mostrar = (n: number, casas: number): string => {
      chamadas += 1;
      return n < 100 ? String(n) : `${mostrar(Math.trunc(n / 100), casas)}-${String(n % 100).padStart(casas, "0")}`;
    };
    const texto = exercicio("estrutura-de-dados-1/recursividade", 6);
    expect(texto).toContain(`a tela mostra ${mostrar(7051203, 1)}. O certo é **${mostrar(7051203, 2)}**.`);
    chamadas = 0;
    mostrar(7051203, 2);
    expect(texto).toContain(`Uma por par: ${chamadas} para 7051203.`);
    expect([7, 99, 100, 90040, 3000000].map((n) => mostrar(n, 2))).toEqual(["7", "99", "1-00", "9-00-40", "3-00-00-00"]);
  });

  it("Arquitetura: a regra encurtada e a luz dão o mesmo em todos os casos", () => {
    const [sn, regra] = [[false, true], exercicio("arquitetura-de-computadores/portas-que-somam", 3)];
    expect(regra).toContain("`não (A ou não (B ou A))`");
    expect(regra).toContain("**`não A e B`**");
    for (const a of sn) for (const b of sn) expect(!(a || !(b || a))).toBe(!a && b);
  });

  it("Algoritmos e Complexidade: rondas, pares que faltam e voltas, contados um a um", () => {
    const pares = Array.from({ length: 7 }, (_, i) => i).flatMap((i, _, todos) => todos.slice(i + 1).map((j) => [i, j]));
    expect(exercicio("algoritmos-e-complexidade/pontos-e-ligacoes", 3)).toContain(`**${pares.length} rondas**`);
    expect(exercicio("algoritmos-e-complexidade/pontos-e-ligacoes", 4)).toContain(`com ${pares.length - 8} ligações`);
    // Voltas a partir do lugar 0. Só vale a que tem o primeiro vizinho menor que o último: a outra é a mesma, ao contrário.
    let [todas, diferentes] = [0, 0];
    const andar = (falta: number[], primeiro: number, ultimo: number) => {
      if (falta.length === 0) {
        todas += 1;
        if (primeiro < ultimo) diferentes += 1;
      }
      for (const x of falta)
        andar(
          falta.filter((y) => y !== x),
          primeiro || x,
          x,
        );
    };
    andar([1, 2, 3, 4, 5, 6, 7, 8], 0, 0);
    const voltas = exercicio("algoritmos-e-complexidade/o-caminho-mais-barato-e-a-volta-completa", 8);
    expect(voltas).toContain(`9! = ${(todas * 9).toLocaleString("pt-BR")} voltas`);
    expect(voltas).toContain(`as diferentes são ${diferentes.toLocaleString("pt-BR")}.`);
  });

  it("Nuvem e Montagem: as horas sem explicação e a espera média do cache", () => {
    expect(exercicio("computacao-em-nuvem/o-computador-dos-outros", 6)).toContain(`**${75 - 5 * 12} horas**`);
    const media = (perto: number, erro: number) => perto + (erro * 100) / 100;
    const vale = exercicio("montagem-e-manutencao/a-mesa-a-gaveta-e-o-deposito", 4);
    expect(vale).toContain(`Hoje a média é ${media(4, 10)}. O primeiro dá ${media(3, 10)}. O segundo, 4 + 5 = **${media(4, 5)}**.`);
    expect((100 - 96) / (100 - 98)).toBe(2);
  });
});
