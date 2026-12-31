/* interface-gabarito.test.ts — as respostas de conta de Interface Humano-Computador, refeitas a partir do próprio enunciado. */
import fs from "node:fs";
import path from "node:path";
import { describe, it, expect } from "vitest";

const PASTA = path.resolve(__dirname, "../content/learn-tech/disciplinas-paginas/interface-humano-computador");
const ler = (capitulo: string, arquivo: string) =>
  fs.readFileSync(path.join(PASTA, capitulo, `${arquivo}.md`), "utf8").replaceAll("\r", "");
const ERRO = "a-culpa-nao-e-de-quem-clicou";
const PAPEL = "errar-no-papel-e-barato";
const CINCO = "cinco-pessoas-e-um-silencio";
const PERGUNTAS = "dez-perguntas-para-uma-tela";
const TEMPO = "meio-segundo-mil-vezes-por-dia";
const TODOS = "se-so-funciona-para-voce-nao-funciona";

const br = (n: number, casas = 0) => n.toLocaleString("pt-BR", { maximumFractionDigits: casas });
const fixo = (n: number) => n.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const numeros = (texto: string) =>
  (texto.match(/\d+(?:\.\d{3})*(?:,\d+)?/g) ?? []).map((n) => Number(n.replaceAll(".", "").replace(",", ".")));
function exercicio(capitulo: string, n: number) {
  const trecho = ler(capitulo, "exercicios")
    .split(/^### /m)
    .find((t) => t.startsWith(`${n}. `))!;
  return {
    enunciado: /\*\*Enunciado\.\*\* (.*)/.exec(trecho)![1]!,
    resposta: /\*\*Resolução\.\*\* (.*)/.exec(trecho)![1]!.replaceAll("**", ""),
  };
}
/* A parte esperada tem de aparecer sem outro algarismo encostado nela. */
function tem(texto: string, parte: string | number, onde: string) {
  const escapada = String(parte).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  expect(texto, onde).toMatch(new RegExp(`(?<!\\d|\\d[.,])${escapada}(?!\\d|[.,]\\d)`));
}
function confere(capitulo: string, n: number, conta: (dados: number[]) => (string | number)[]) {
  const { enunciado, resposta } = exercicio(capitulo, n);
  for (const parte of conta(numeros(enunciado))) tem(resposta, parte, `${capitulo}, exercício ${n}`);
}
/* As linhas de uma tabela do resumo, pelo cabeçalho. */
function tabela(capitulo: string, cabeca: string) {
  const linhas = ler(capitulo, "resumo").replace(/[*`]/g, "").split("\n");
  const i = linhas.findIndex((l) => l.startsWith(`| ${cabeca} |`));
  expect(i, cabeca).toBeGreaterThan(0);
  const fim = linhas.findIndex((l, k) => k > i && !l.startsWith("|"));
  return linhas.slice(i + 2, fim).map((l) =>
    l
      .split("|")
      .slice(1, -1)
      .map((c) => c.trim()),
  );
}

const ver = (n: number, p: number) => 1 - (1 - p) ** n;
const porcento = (x: number) => `${br(100 * x, x > 0.99 ? 1 : 0)}%`;
function wilson(certos: number, n: number) {
  const z = 1.96;
  const p = certos / n;
  const meio = p + (z * z) / (2 * n);
  const largo = z * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n));
  const divide = 1 + (z * z) / n;
  return [(meio - largo) / divide, (meio + largo) / divide].map((x) => `${br(100 * x)}%`);
}
const sus = (r: number[]) => 2.5 * r.reduce((s, x, i) => s + (i % 2 ? 5 - x : x - 1), 0);
const dificuldade = (distancia: number, tamanho: number) => Math.log2(distancia / tamanho + 1);
const fitts = (distancia: number, tamanho: number) => 100 + 150 * dificuldade(distancia, tamanho);
const hick = (n: number) => 150 * Math.log2(n + 1);
const ACAO: Record<string, number> = { pensar: 1.35, apontar: 1.1, clicar: 0.2, mão: 0.4, teclas: 0.28 };
function luz(cor: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(cor.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contraste(a: string, b: string) {
  const [clara, escura] = [luz(a), luz(b)].sort((x, y) => y - x) as [number, number];
  return (clara + 0.05) / (escura + 0.05);
}

describe("os gabaritos de Interface Humano-Computador", () => {
  it("o campo com mais erros é o segundo, e só cancelado não tem saída", () => {
    const [umEm, outroEm] = numeros(exercicio(ERRO, 8).enunciado) as [number, number];
    expect(exercicio(ERRO, 8).resposta).toMatch(1 / outroEm > 1 / umEm ? /^O segundo\./ : /^O primeiro\./);
    const estados = [...ler(PAPEL, "resumo").matchAll(/^([a-z ]+?) *→ (.+)$/gm)].map((m) => [m[1]!, m[2]!.trim()] as const);
    const semSaida = estados.filter(([, acoes]) => acoes === "(fim)").map(([nome]) => nome);
    expect(semSaida).toHaveLength(1);
    expect(exercicio(PAPEL, 2).resposta).toMatch(new RegExp(`^De ${semSaida[0]}\\.`));
    expect(Object.fromEntries(estados).aprovado).not.toContain("voltar");
  });

  it("a chance de ver, a faixa e a nota do questionário", () => {
    confere(CINCO, 1, ([um, em, pessoas]) => [`${br(1 - um! / em!, 1)}³ = ${porcento(ver(pessoas!, um! / em!))}`]);
    confere(CINCO, 2, ([alvo, taxa]) => {
      const p = taxa! / 100;
      const quantas = Math.ceil(Math.log(1 - alvo! / 100) / Math.log(1 - p));
      return [`São ${quantas}`, `com ${quantas - 1}`, `${br(100 * ver(quantas - 1, p), 2)}%`];
    });
    confere(CINCO, 3, ([certos, n]) => [`de ${wilson(certos!, n!).join(" a ")}`]);
    expect(exercicio(CINCO, 3).resposta).toContain("Três das cinco não terminaram");
    confere(CINCO, 4, ([marca]) => [sus(Array(10).fill(marca))]);
    confere(CINCO, 5, ([marca]) => [`Também ${sus(Array(10).fill(marca))}`]);
    for (const [n, ...celulas] of tabela(CINCO, "Pessoas | Defeito de 31% | De 10% | De 1%"))
      expect(celulas).toEqual([0.31, 0.1, 0.01].map((p) => porcento(ver(Number(n), p))));
    for (const [quantos, taxa] of tabela(CINCO, "Conseguiram | A taxa real pode estar entre")) {
      const [certos, n] = numeros(quantos!) as [number, number];
      expect(taxa, quantos).toBe(wilson(certos, n).join(" e "));
    }
    const [, respostas, nota] = /`([\d ]{19})` dão \*\*(\d+)\*\*/.exec(ler(CINCO, "resumo"))!;
    expect(sus(respostas!.split(" ").map(Number))).toBe(Number(nota));
  });

  it("com 5 de 5, a frase diz quantas em cada dez ainda podem falhar", () => {
    const [certos, n, dez] = [5, 5, ["zero", "uma", "duas", "três", "quatro", "cinco"]] as const;
    const falham = Math.round(10 * (1 - parseInt(wilson(certos, n)[0]!) / 100));
    expect(ler(CINCO, "resumo")).toContain(`Com ${certos} de ${n}, ainda cabe que ${dez[falham]} em cada dez pessoas falhem`);
  });

  it("o número de cada resposta é o da pergunta que ela descreve", () => {
    const perguntas = tabela(PERGUNTAS, "\\ | Pergunta");
    expect(perguntas).toHaveLength(10);
    const qual = (trecho: string) => perguntas.find(([, p]) => p!.includes(trecho))![0]!;
    ["O mesmo nome", "Preciso lembrar", "está acontecendo", "enfeite"].forEach((trecho, i) =>
      expect(exercicio(PERGUNTAS, i + 1).resposta, trecho).toMatch(new RegExp(`^A ${qual(trecho)}[.,]`)),
    );
    expect(exercicio(PERGUNTAS, 4).resposta).toContain(`E a ${qual("Consigo sair")}, se for difícil fechar`);
  });

  it("os tempos da mão, da escolha e das ações", () => {
    confere(TEMPO, 1, ([d, t]) => [`log₂(${d! / t! + 1}) = ${dificuldade(d!, t!)}`, `= ${fitts(d!, t!)} ms`]);
    confere(TEMPO, 2, ([t, d]) => [`log₂(${d! / t! + 1}) = ${dificuldade(d!, t!)}`, `${fitts(d!, t!)} ms`]);
    confere(TEMPO, 3, ([ms]) => [`tem de dar ${ms! / 150}`, `São ${2 ** (ms! / 150) - 1} opções`]);
    const acoes = exercicio(TEMPO, 6).enunciado.match(/pensar|mão|apontar|clicar/g)!;
    confere(TEMPO, 6, () => [
      `${acoes.map((a) => br(ACAO[a]!, 2)).join(" + ")} = ${br(
        acoes.reduce((s, a) => s + ACAO[a]!, 0),
        2,
      )} s`,
    ]);
    expect(exercicio(TEMPO, 7).enunciado).toContain("mil vezes por dia");
    confere(TEMPO, 7, ([poupa, lojas]) => [
      `${br(poupa! * 1000 * lojas!)} segundos`,
      `quase ${Math.ceil((poupa! * 1000 * lojas!) / 3600)} horas`,
    ]);

    for (const [d, t, dif, ms] of tabela(TEMPO, "Distância | Tamanho | Dificuldade | Tempo (ms)"))
      expect([dif, ms]).toEqual([fixo(dificuldade(+d!, +t!)), br(fitts(+d!, +t!))]);
    for (const [n, ms] of tabela(TEMPO, "Opções | Tempo (ms)")) expect(ms, n).toBe(br(hick(Number(n))));
    tem(ler(TEMPO, "resumo").replaceAll("**", ""), `dois menus de 8 levam ${br(2 * hick(8))}`, "dois menus");
    const lista = ACAO.pensar! + ACAO.apontar! + ACAO.clicar!;
    const tempos = [3 * lista, lista + ACAO.mão! + 10 * ACAO.teclas!, ACAO.pensar! + 2 * ACAO.teclas!];
    expect(tabela(TEMPO, "Caminho | Ações | Tempo").map((l) => l[2])).toEqual(tempos.map((s) => `${br(s, 2)} s`));
  });

  it("o contraste de cada cor, e quem passa", () => {
    const limite = (tamanho: number) => (tamanho >= 24 ? 3 : 4.5);
    const [pixels, valor] = numeros(exercicio(TODOS, 1).enunciado) as [number, number];
    expect(exercicio(TODOS, 1).resposta).toMatch(valor >= limite(pixels) ? /^Passa/ : /^Não/);
    tem(exercicio(TODOS, 1).resposta, `bastam ${limite(pixels)}`, "limite do texto grande");
    const [mesmo] = numeros(exercicio(TODOS, 2).enunciado) as [number];
    expect(exercicio(TODOS, 2).resposta).toMatch(mesmo >= limite(16) ? /^Passa/ : /^Não/);
    tem(exercicio(TODOS, 2).resposta, br(limite(16), 1), "limite do texto comum");
    confere(TODOS, 3, () => [`É ${contraste("#336699", "#336699")}`]);
    const amarelo = /#[0-9a-f]{6}/.exec(exercicio(TODOS, 4).enunciado)![0];
    const [branca, preta] = [contraste(amarelo, "#ffffff"), contraste(amarelo, "#000000")];
    confere(TODOS, 4, () => [`Com branco, ${fixo(branca)}`, `Com preto, ${fixo(preta)}`, `Só com ${preta > branca ? "preto" : "branco"}`]);

    const cores = tabela(TODOS, "Texto | Fundo | Contraste | Texto comum");
    expect(cores).toHaveLength(7);
    for (const [texto, fundo, medido, passa] of cores) {
      const c = contraste(texto!, fundo!);
      expect([medido, passa], `${texto} em ${fundo}`).toEqual([fixo(c), c >= 4.5 ? "passa" : "não passa"]);
    }
  });
});
