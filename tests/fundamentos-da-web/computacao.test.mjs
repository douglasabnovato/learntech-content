/* Testes da aula Computação: rodam o código do texto, das cenas e do exemplo. */
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { test } from "vitest";
import { conferirCenas, fim, sorteio } from "./apoio/conferir.mjs";
import "../../content/learn-tech/fundamentos-da-web/html/demonstracao/analise.js";
import "../../content/learn-tech/fundamentos-da-web/computacao/demonstracao/algoritmos.js";
import "../../content/learn-tech/fundamentos-da-web/computacao/demonstracao/pascal.js";
import "../../content/learn-tech/fundamentos-da-web/computacao/demonstracao/programas.js";
import "../../content/learn-tech/fundamentos-da-web/computacao/demonstracao/entradas.js";
import "../../content/learn-tech/fundamentos-da-web/computacao/demonstracao/cenas-da-aula.js";

const AQUI = new URL("../../content/learn-tech/fundamentos-da-web/computacao/", import.meta.url);

const { Algoritmos: A, Analise, ENTRADAS, Laboratorio, PROGRAMAS, Pascal } = globalThis;
const ler = (arquivo) => readFileSync(new URL(arquivo, AQUI)).toString().replaceAll("\r\n", "\n");
const blocos = (arquivo) => ler(arquivo).split(/^## /m).slice(1).map((p) => [parseInt(p, 10), [...p.matchAll(/```(?:js|pascal)\n([\s\S]*?)```/g)].map((m) => m[1]).join("\n")]);
const CODIGO = Object.fromEntries(blocos("exercicios.md"));
const USOS = Object.fromEntries(blocos("usos-praticos.md"));
const pegar = (codigo, nome) => new Function(`"use strict"; ${codigo}; return ${nome};`)();
const pascal = (codigo, entradas) => {
  const { saida, erro } = Pascal.rodar(codigo, entradas);
  assert.equal(erro, null);
  return saida;
};
const programa = (nome, entradas = ENTRADAS[nome]) => pascal(PROGRAMAS[nome], entradas);
const numeros = (t) => t.match(/-?\d+(\.\d+)?/g).map(Number);
const ordem = (a, b) => a - b;

test("as cenas estão coerentes", () => {
  conferirCenas(Laboratorio);
  const final = fim(Laboratorio, "bolha");
  assert.deepEqual(Object.values(final.Vetor).map(Number), [1, 3, 7, 9]);
  assert.equal(Number(fim(Laboratorio, "matriz").Somas.total), 18);
  assert.equal(fim(Laboratorio, "hamming").Mensagem.corrigida, fim(Laboratorio, "hamming").Mensagem.enviada);
});

test("os programas em Pascal rodam até o fim", () => {
  assert.ok(Object.keys(PROGRAMAS).length >= 20);
  for (const nome of Object.keys(PROGRAMAS)) if (!nome.includes("diagonal (com erro)")) programa(nome);
  for (const nome of Object.keys(ENTRADAS)) assert.ok(PROGRAMAS[nome], nome);
});

test("os programas dão as respostas esperadas, erros incluídos", () => {
  assert.match(programa("1. Começo/Maior e menor"), /Maior = 9\nMenor = 2/);
  assert.match(programa("1. Começo/Tipo de triângulo (com erro)"), /ISÓSCELES/);
  assert.match(programa("1. Começo/Tipo de triângulo (com erro)", "1 2 9"), /NÃO É/);
  assert.equal(programa("1. Começo/Fibonacci"), "1; 1; 2; 3; 5; 8; 13; 21; 34; 55; ");
  assert.match(programa("1. Começo/Soma de frações"), /S = 6\.4167/); // 1/4 + 2/3 + 3/2 + 4/1
  assert.match(programa("1. Começo/Média da turma"), /3 alunos: 7\.17/);
  assert.match(programa("1. Começo/Média da turma", "999"), /Nenhuma nota/);
  for (const n of ["Mudar o contador do for (com erro)", "De dois em dois, com while"]) assert.deepEqual(numeros(programa(`1. Começo/${n}`)), [1, 3, 5, 7, 9]);
  assert.match(programa("2. Vetor/Acima da média"), /Média: 8\.0\nAluno 4 .*\nAluno 5 .*\n$/);
  assert.deepEqual(numeros(programa("2. Vetor/Inverter")), [49, 36, 25, 16, 9, 4, 1]);
  assert.equal(numeros(programa("2. Vetor/União (com erro)")).length, 30);
  assert.equal(programa("2. Vetor/Elementos comuns (com erro)"), `12; ${"0; ".repeat(9)}`);
  assert.equal(numeros(programa("2. Vetor/Só em R (com erro)")).length, 10);
  const [antes, depois] = programa("2. Vetor/Ordenar pela bolha").split("\n").map(numeros);
  assert.deepEqual(depois, [...antes].sort(ordem));
  for (const [k, onde] of [[33, 11], [3, 1], [300, 100]]) for (const n of ["Busca binária", "Busca um a um"]) assert.match(programa(`2. Vetor/${n}`, k), new RegExp(`^${k} está na posição ${onde}\\.`));
  for (const n of ["Busca binária", "Busca um a um"]) assert.match(programa(`2. Vetor/${n}`, 34), /não está/);
  assert.match(programa("3. Matriz/Somas de linhas e colunas"), /Diagonal: 12\nTotal: 36/);
  assert.match(programa("3. Matriz/Abaixo da diagonal"), /Soma: 35/);
  assert.equal(programa("3. Matriz/Trocar linhas por colunas"), "1 4\n2 5\n3 6\n");
  assert.match(Pascal.rodar(PROGRAMAS["3. Matriz/Dividir pela diagonal (com erro)"]).erro, /divisão por zero/);
  const pecas = numeros(programa("3. Matriz/Contar peças de xadrez").split("\n").at(-2));
  assert.equal(pecas.reduce((a, b) => a + b), 64);
  assert.deepEqual(numeros(programa("3. Matriz/Multiplicar A por B")), [17, 8, 38, 17, 59, 26]);
});

test("o interpretador recusa com uma explicação", () => {
  const erro = (corpo, declarar = "var i : integer; v : array[1..3] of integer; r : real;") => {
    try {
      return Pascal.rodar(`Program X; ${declarar}\nBegin\n${corpo}\nEnd.`).erro;
    } catch (e) {
      return e.message;
    }
  };
  assert.match(erro("v[4] := 1;"), /linha 3: a posição 4 não existe/);
  assert.match(erro("i := 1 div 0;"), /divisão por zero/);
  assert.match(erro("while true do i := i + 1;"), /não termina/);
  assert.match(erro("readln(i);"), /mais uma entrada/);
  assert.match(erro("j := 1;"), /j não foi declarada/);
  assert.match(erro("i := 1 / 2;"), /não cabe/);
  assert.match(erro("i = 1;"), /esperava :=/);
  assert.match(erro("i := 'abc;"), /não entendi/);
  assert.match(erro("v := i[1];"), /índice/);
  assert.match(erro("if i = 0 then i := 1 i := 2;"), /esperava ; ou end/);
  assert.equal(pascal("Program P; var a : integer; Begin a := 7; writeln(a div 2, ' ', a mod 2, ' ', a / 2, ' ', 2 + 3 * 4, ' ', not (a = 7), ' ', -a); write('it''s ', 3.14159:6:2); End."), "3 1 3.5 14 FALSE -7\nit's   3.14");
  // Nada do texto do programa vira JavaScript.
  assert.equal(pascal("Program P; Begin writeln('\"); throw 1; (\"'); End."), '"); throw 1; ("\n');
});

test("exercícios 3 a 6: os programas corrigidos", () => {
  for (const [lados, tipo] of [["3 3 3", "EQUILÁTERO"], ["3 3 4", "ISÓSCELES"], ["4 3 3", "ISÓSCELES"], ["3 4 5", "QUALQUER"], ["1 2 3", "NÃO É TRIÂNGULO"]]) assert.equal(pascal(CODIGO[3], lados).trim(), tipo);
  const ate = (de, fim) => Array.from({ length: fim - de + 1 }, (_, i) => de + i);
  assert.deepEqual(numeros(pascal(CODIGO[4])), ate(3, 22));
  assert.deepEqual(numeros(pascal(CODIGO[5])), ate(3, 12));
  assert.deepEqual(numeros(pascal(CODIGO[6])), [3, 4]);
});

test("exercícios 7 a 12", () => {
  const primeira = pegar(CODIGO[7], "primeira");
  const r = sorteio(3);
  for (let k = 0; k < 500; k++) {
    const lista = Array.from({ length: r(12) }, () => r(6)).sort(ordem);
    const alvo = r(7);
    assert.equal(primeira(lista, alvo), lista.indexOf(alvo));
  }
  const multiplicar = pegar(CODIGO[8], "multiplicar");
  assert.deepEqual(multiplicar([[1, 2, 3], [4, 5, 6], [7, 8, 9]], [[1, 0], [2, 1], [4, 2]]), [[17, 8], [38, 17], [59, 26]]);
  assert.throws(() => multiplicar([[1, 2]], [[1, 2]]), /colunas de A/);
  assert.equal(A.selecao(Array(20).fill(0)).comparacoes, 190);
  assert.deepEqual(A.corrigir([0, 1, 1, 0, 1, 1, 1]), { posicao: 5, bits: [0, 1, 1, 0, 0, 1, 1], dados: [1, 0, 1, 1] });
  const altura = (z) => A.projetar([0, 3, z], { distancia: 6 })[1];
  assert.ok(Math.abs(altura(0) / altura(-12) - 3) < 1e-9);
  const banco = new DatabaseSync(":memory:");
  banco.exec("CREATE TABLE pessoas (id INTEGER PRIMARY KEY, nome TEXT); INSERT INTO pessoas (nome) VALUES ('Joana D''Arc'), ('Bia')");
  const procurar = pegar(CODIGO[12], "procurar");
  assert.deepEqual(procurar(banco, "Joana D'Arc").map((p) => p.id), [1]);
  assert.deepEqual(procurar(banco, "x' OR '1'='1"), []);
});

test("procurar e ordenar", () => {
  const r = sorteio(9);
  for (let k = 0; k < 400; k++) {
    const lista = Array.from({ length: r(40) }, () => r(50));
    const certa = [...lista].sort(ordem);
    for (const f of [A.bolha, A.selecao, A.intercalacao]) assert.deepEqual(f(lista).lista, certa, f.name);
    const alvo = r(50);
    const unica = [...new Set(certa)];
    assert.equal(A.binaria(unica, alvo).posicao, unica.indexOf(alvo));
    assert.equal(A.sequencial(lista, alvo).posicao, lista.indexOf(alvo));
    assert.equal(A.selecao(lista).comparacoes, (lista.length * (lista.length - 1)) / 2 || 0);
  }
  const mil = Array.from({ length: 1000 }, (_, i) => i);
  assert.deepEqual([A.bolha(mil).comparacoes, A.bolha([...mil].reverse()).comparacoes], [999, 499500]);
  assert.ok(A.intercalacao(mil).comparacoes < 10000);
  assert.ok(Math.max(...mil.map((x) => A.binaria(mil, x).comparacoes)) === 10);
});

test("Hamming corrige qualquer erro de um bit", () => {
  const validas = [];
  for (let n = 0; n < 16; n++) {
    const dados = [8, 4, 2, 1].map((p) => (n & p ? 1 : 0));
    const enviados = A.proteger(dados);
    validas.push(enviados);
    assert.deepEqual(A.corrigir(enviados), { posicao: 0, bits: enviados, dados });
    for (let i = 0; i < 7; i++) assert.deepEqual(A.corrigir(enviados.map((b, k) => (k === i ? 1 - b : b))), { posicao: i + 1, bits: enviados, dados });
  }
  const distancias = validas.flatMap((a, i) => validas.slice(i + 1).map((b) => a.filter((x, k) => x !== b[k]).length));
  assert.equal(Math.min(...distancias), 3);
});

test("a evolução respeita o limite e só melhora", () => {
  const r = sorteio(4);
  for (let semente = 1; semente <= 60; semente++) {
    const itens = Array.from({ length: 8 }, () => ({ peso: 1 + r(6), valor: 1 + r(9) }));
    const melhor = A.todas(itens, 12);
    const historia = A.evoluir({ itens, limite: 12, semente });
    historia.forEach((h, i) => {
      assert.ok(h.nota <= melhor.nota && (i === 0 || h.nota >= historia[i - 1].nota));
      if (h.nota) assert.ok(A.peso(itens, h.genes) <= 12);
    });
  }
  // A cena: com estes itens, os números das notas são os mesmos.
  const itens = [{ peso: 1, valor: 5 }, { peso: 4, valor: 2 }, { peso: 3, valor: 2 }, { peso: 2, valor: 4 }];
  assert.deepEqual([[1, 1, 0, 0], [0, 0, 1, 1], [1, 0, 0, 1]].map((g) => A.valor(itens, g)), [7, 6, 9]);
});

test("o cubo e os usos práticos", () => {
  assert.equal(A.CUBO.arestas.length, 12);
  for (const [a, b] of A.CUBO.arestas) assert.equal(Math.hypot(...A.CUBO.pontos[a].map((x, i) => x - A.CUBO.pontos[b][i])), 2);
  assert.ok(Math.abs(Math.hypot(...A.girar([1, 1, 1], 37)) - Math.sqrt(3)) < 1e-12);
  const fixo = (z) => A.projetar([1, 1, z], { distancia: 5, perspectiva: false });
  assert.deepEqual(fixo(1), fixo(-1));
  const eanValido = pegar(USOS[2], "eanValido");
  const certo = "4006381333931";
  assert.ok(eanValido(certo));
  for (let i = 0; i < 13; i++) for (let d = 1; d < 10; d++) assert.ok(!eanValido(certo.slice(0, i) + ((Number(certo[i]) + d) % 10) + certo.slice(i + 1)));
  assert.deepEqual(pegar(USOS[3], "juntar")([{ id: 1, clienteId: 7 }, { id: 2, clienteId: 9 }], [{ id: 7, nome: "Bia" }]).map((p) => p.cliente), ["Bia", "desconhecido"]);
});

test("a página não tem avisos, e os links existem", () => {
  const { raiz, problemas } = Analise.analisar(ler("demonstracao/index.html"));
  assert.deepEqual(problemas, []);
  for (const { atributos } of Analise.todos(raiz)) {
    const alvo = atributos.href ?? atributos.src;
    if (alvo) assert.ok(existsSync(new URL(alvo, new URL("demonstracao/index.html", AQUI))), alvo);
  }
});
