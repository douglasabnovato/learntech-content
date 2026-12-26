/* Testes da aula Linguagens e algoritmos: rodam o código do texto, das cenas e do exemplo. */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "vitest";
import { conferirCenas, fim, sorteio } from "./apoio/conferir.mjs";
import "../../content/learn-tech/fundamentos-da-web/html/demonstracao/analise.js";
import "../../content/learn-tech/fundamentos-da-web/linguagens-e-algoritmos/demonstracao/portugol.js";
import "../../content/learn-tech/fundamentos-da-web/linguagens-e-algoritmos/demonstracao/programas.js";
import "../../content/learn-tech/fundamentos-da-web/linguagens-e-algoritmos/demonstracao/quebra.js";
import "../../content/learn-tech/fundamentos-da-web/linguagens-e-algoritmos/demonstracao/cenas-da-aula.js";

const AQUI = new URL("../../content/learn-tech/fundamentos-da-web/linguagens-e-algoritmos/", import.meta.url);

const { Analise, Laboratorio, Portugol: P, Programas, Quebra } = globalThis;
const ler = (arquivo) => readFileSync(new URL(arquivo, AQUI)).toString().replaceAll("\r\n", "\n");
const saida = (codigo, entradas = []) => {
  const r = P.rodar(codigo, entradas);
  assert.equal(r.erro, null);
  return r.saida;
};
const erro = (codigo, entradas = []) => {
  try {
    const { erro: e } = P.rodar(codigo, entradas, { limite: 1000 });
    return e && `${e.tipo} ${e.linha}`;
  } catch (e) {
    return `${e.tipo} ${e.linha}`;
  }
};

test("as cenas estão coerentes", () => conferirCenas(Laboratorio));

test("o fim das cenas", () => {
  assert.equal(fim(Laboratorio, "erros").Resultado.total, "8");
  assert.deepEqual(Laboratorio.rodar("erros").fotos.map((f) => f.paineis[0].itens[0].valor), ["léxico", "sintático", "semântico", "não parou"]);
  assert.deepEqual(Laboratorio.rodar("traduzir").fotos.map((f) => f.paineis[0].itens.length), [6, 6, 4]);
  assert.deepEqual(fim(Laboratorio, "maquina")["Variáveis"], { "preço": "20", total: "65" });
  assert.deepEqual(Laboratorio.rodar("decisao").fotos.at(-1).saida, ["Passou", "Não passou"]);
  assert.deepEqual(fim(Laboratorio, "enquanto")["Variáveis"], { n: "3", x: "5", soma: "35", i: "4" });
  assert.equal(fim(Laboratorio, "repita")["Variável"].x, "11");
  assert.deepEqual(fim(Laboratorio, "hanoi").Hastes, { A: "vazia", B: "vazia", C: "3 2 1" });
  assert.equal(Laboratorio.rodar("hanoi").fotos.length, 8);
  assert.deepEqual(fim(Laboratorio, "jarras").Litros, { A: "4", B: "4", C: "0" });
  assert.deepEqual(Laboratorio.rodar("logica").fotos.map((f) => f.paineis[0].itens.filter((i) => i.valor === "possível").length), [3, 1, 2, 1]);
});

test("os programas de exemplo", () => {
  const esperado = { saudacao: ["Boa tarde!"], maior: ["Maior: 13"], media: ["Média: 5.5", "Passou"], soma: ["Soma: 35"], fatorial: ["5! = 120"], par: ["ímpar"], letras: ["A frase tem 7 caracteres"], dia: ["Fim de semana"], senha: ["Acertou em 3"] };
  assert.deepEqual(Object.keys(Programas), Object.keys(esperado));
  for (const [nome, { codigo, entradas }] of Object.entries(Programas)) assert.deepEqual(saida(codigo, entradas), esperado[nome], nome);
});

test("exercício 2: tipo de erro", () => {
  assert.deepEqual(["idade <- 20 $", 'se idade > 18 escreva "ok" fim_se', "escreva idade", 'x <- "3" * 2'].map((c) => erro(c).split(" ")[0]), ["léxico", "sintático", "semântico", "semântico"]);
});

test("exercícios 3 a 8: o código que está no texto", () => {
  const partes = Object.fromEntries(ler("exercicios.md").split(/^## /m).slice(1).map((p) => [parseInt(p, 10), /```text\n([\s\S]*?)```/.exec(p)?.[1].trim()]));
  const iguais = { 3: "maior", 4: "media", 5: "fatorial", 6: "par", 7: "letras" };
  for (const [n, nome] of Object.entries(iguais)) assert.equal(partes[n], Programas[nome].codigo, nome);
  assert.deepEqual(saida(partes[3], [4, 4]), ["São iguais"]);
  assert.deepEqual(saida(partes[4].replace(/[()]/g, ""), [4, 7])[0], "Média: 7.5");
  assert.deepEqual(saida(partes[5], [0]), ["0! = 1"]);
  assert.deepEqual([0, -3, 10].map((n) => saida(partes[6], [n])[0]), ["par", "ímpar", "par"]);
  assert.deepEqual(saida(partes[8]), ["27"]);
});

test("exercício 9 e o exemplo do resumo", () => {
  assert.deepEqual(saida("idade <- 16\nacompanhado <- verdadeiro\nescreva idade >= 18 ou (idade >= 14 e acompanhado)"), ["verdadeiro"]);
  const [codigo] = [...ler("resumo.md").matchAll(/```text\n([\s\S]*?)```/g)].map((m) => m[1]).filter((c) => c.includes("fim_para"));
  assert.deepEqual(saida(codigo), ["15"]);
  assert.deepEqual(saida("escreva 17 div 5, 17 mod 5"), ["32"]);
});

test("exercícios 10 e 11: moedas, torre e jarras", () => {
  for (let n = 1; n <= 81; n++) {
    let pior = 0;
    for (let leve = 1; leve <= n; leve++) {
      const { falsa, pesagens } = Quebra.moedas(n, leve);
      assert.equal(falsa, leve);
      assert.ok(pesagens.every(({ a, b }) => a.length === b.length));
      pior = Math.max(pior, pesagens.length);
    }
    let ideal = 0;
    while (3 ** ideal < n) ideal++;
    assert.equal(pior, ideal, `${n} moedas`);
  }
  assert.deepEqual([3, 4, 10].map((n) => Quebra.hanoi(n).length), [7, 15, 1023]);
  const caminho = Quebra.jarras([8, 5, 3], [8, 0, 0], [4, 4, 0]);
  assert.equal(caminho.length - 1, 7);
  assert.ok(caminho.every((e) => e[0] + e[1] + e[2] === 8));
  assert.equal(Quebra.jarras([8, 4, 2], [8, 0, 0], [5, 3, 0]), null);
});

test("os erros têm tipo e linha", () => {
  const casos = {
    'x <- 1\ny <- "abc': "léxico 2",
    "1a <- 2": "léxico 1",
    "leia n\nse n > 3\nescreva n\nfim_se": "sintático 3",
    "a <- 1 < 2 < 3": "sintático 1",
    "enquanto verdadeiro faça": "sintático 1",
    "para i de 1 até 3 passo 0 faça fim_para": "sintático 1",
    "se 3 então fim_se": "semântico 1",
    "x <- verdadeiro + 1": "semântico 1",
    "x <- 1\nescreva x / 0": "de execução 2",
    "se falso então y <- 1 fim_se\nescreva y": "de execução 2",
    "leia x": "de execução 1",
    'x <- "a"\nescreva x - 1': "de execução 2",
    "enquanto verdadeiro faça fim_enquanto": "de execução 1",
  };
  for (const [codigo, esperado] of Object.entries(casos)) assert.equal(erro(codigo), esperado, codigo);
});

test("2.000 expressões iguais às do JavaScript", () => {
  const s = sorteio(11);
  const OPS = [["+", "+"], ["-", "-"], ["*", "*"], ["/", "/"], ["mod", "%"]];
  const gerar = (nivel) => {
    if (nivel === 0 || s(4) === 0) return Array(2).fill(s(5) ? String(1 + s(20)) : "a");
    if (s(6) === 0) return gerar(nivel - 1).map((t) => `(-${t})`);
    const [a, b] = [gerar(nivel - 1), gerar(nivel - 1)];
    const op = OPS[s(5)];
    const fechar = s(2) ? (t) => `(${t})` : (t) => t;
    return [0, 1].map((i) => fechar(`${a[i]} ${op[i]} ${b[i]}`));
  };
  let comparadas = 0;
  while (comparadas < 2000) {
    const [nossa, deles] = gerar(4);
    const certo = new Function("a", `return ${deles}`)(7) + 0;
    if (!Number.isFinite(certo)) continue;
    comparadas++;
    for (const otimizar of [true, false]) {
      const { instrucoes } = P.compilar(`a <- 7\nx <- ${nossa}`, { otimizar });
      const r = P.executar(instrucoes);
      if (r.erro) assert.equal(r.erro.message, "divisão por zero");
      else assert.equal(r.variaveis.get("x"), certo, nossa);
    }
  }
});

test("para, escolha e lógica", () => {
  assert.deepEqual(saida("para i de 3 até 1 passo -1 faça escreva i fim_para"), ["3", "2", "1"]);
  assert.deepEqual(saida("para i de 1 até 0 faça escreva i fim_para"), []);
  assert.deepEqual([1, 4, 9].map((d) => saida(Programas.dia.codigo, [d])[0]), ["Fim de semana", "Dia útil", "Use de 1 a 7"]);
  assert.deepEqual(saida("escreva falso e 1 / 0 = 1, verdadeiro ou 1 / 0 = 1"), ["falsoverdadeiro"]);
  assert.deepEqual(saida('escreva -2 ^ 2, " ", 2 ^ 3 ^ 2, " ", não verdadeiro ou verdadeiro'), ["-4 512 verdadeiro"]);
  assert.deepEqual(saida("SE verdadeiro ENTAO escreva 1 FIM_SE // fim"), ["1"]);
});

test("escolha com tipos diferentes, vírgula e conta sem resultado", () => {
  const codigo = 'leia x\nescolha x\ncaso 1:\n  escreva "um"\ncaso "a":\n  escreva "letra a"\noutro_caso:\n  escreva "outro"\nfim_escolha';
  assert.deepEqual(["1", "a", "b"].map((x) => saida(codigo, [x])[0]), ["um", "letra a", "outro"]);
  assert.throws(() => P.compilar('escolha 1 + 1\ncaso 2:\n escreva 1\ncaso "a":\n escreva 2\nfim_escolha'), (e) => e.linha === 4 && /o caso é texto, e a escolha é número/.test(e.message));
  assert.deepEqual(saida("leia m\nescreva m + 1", ["5,5"]), ["6.5"]);
  assert.match(P.rodar("leia m\nescreva m * 2", ["1.000,5"]).erro.message, /escreva 1000,5, sem o ponto do milhar/);
  assert.doesNotMatch(P.rodar("leia m\nescreva m * 2", ["abc"]).erro.message, /milhar/);
  assert.match(P.rodar("leia m\nescreva m", ["1.000"]).erro.message, /"1\.000" tem dois sentidos: escreva 1000, sem o ponto do milhar, ou 1,000, com vírgula/);
  assert.match(P.rodar("leia m\nescreva m", ["-2.500.000"]).erro.message, /escreva -2500000, sem o ponto do milhar$/);
  assert.deepEqual(["1000", "1,000", "0.125", "3.14", "1.5", "1000.250"].map((x) => saida("leia m\nescreva m * 2", [x])[0]), ["2000", "2", "0.25", "6.28", "3", "2000.5"]);
  assert.match(P.rodar("escreva (0 - 8) ^ 0.5").erro.message, /não tem resultado/);
  assert.throws(() => P.compilar("repita escreva 1"), /"até"/);
});

test("a página não tem avisos de estrutura", () => {
  assert.deepEqual(Analise.analisar(ler("demonstracao/index.html")).problemas, []);
});
