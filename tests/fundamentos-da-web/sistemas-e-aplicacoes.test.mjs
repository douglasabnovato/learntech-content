/* Testes da aula Sistemas e aplicações: rodam o código do texto, das cenas e do exemplo. */
import assert from "node:assert/strict";
import { test } from "vitest";
import { conferirCenas, fim, sorteio } from "./apoio/conferir.mjs";
import "../../content/learn-tech/fundamentos-da-web/sistemas-e-aplicacoes/demonstracao/modelos.js";
import "../../content/learn-tech/fundamentos-da-web/sistemas-e-aplicacoes/demonstracao/cenas-da-aula.js";

const { Laboratorio, Modelos } = globalThis;
const { executar, rodizio, desmontar } = Modelos;

test("as cenas estão coerentes", () => conferirCenas(Laboratorio));

test("o fim das cenas", () => {
  assert.equal(fim(Laboratorio, "cpu")["Memória"][7], "5");
  assert.equal(fim(Laboratorio, "armazenado")["Memória"][7], "5");
  assert.equal(fim(Laboratorio, "memorias").SSD["trabalho.txt"], "1 linha");
  assert.equal(fim(Laboratorio, "memorias")["Memória RAM"]["trabalho.txt"], "1 linha");
  assert.deepEqual(fim(Laboratorio, "rodizio").saida, ["navegador: 2", "música: 2", "conversa: 2", "navegador: 1", "conversa: 2"]);
  assert.deepEqual(fim(Laboratorio, "pacotes").saida, ["BOM DIA, MARIA"]);
  assert.deepEqual(fim(Laboratorio, "visita").saida, ["GET /cardapio", "200 OK", "GET /estilo.css", "200 OK"]);
  assert.deepEqual(fim(Laboratorio, "naoExiste").saida, ["GET /cardapo", "404 Not Found"]);
  assert.deepEqual(fim(Laboratorio, "dinamico")["O visitante vê"], { "estático": "Suco: R$ 9", "dinâmico": "Suco: R$ 9" });
  assert.deepEqual(fim(Laboratorio, "api")["Front-end"], { pedido: "GET /api/pratos/7", "prato.nome": "Feijoada", "prato.preco": "32" });
  assert.deepEqual(fim(Laboratorio, "spa"), { Tradicional: { "documentos HTML": "3", "pedidos de dados": "0" }, SPA: { "documentos HTML": "1", "pedidos de dados": "1" }, saida: [] });
});

test("o buraco na mensagem aparece antes de o pacote 2 chegar", () => {
  const telas = Laboratorio.rodar("pacotes").fotos.map((f) => f.saida[0]);
  assert.ok(telas.includes("BOM ____MARIA"));
});

test("500 programas sorteados, contra a conta direta", () => {
  const s = sorteio(7);
  for (let i = 0; i < 500; i++) {
    const contas = Array.from({ length: 1 + s(8) }, () => ({ mais: s(2) === 0, valor: s(100) }));
    const inicio = s(100);
    const base = contas.length + 3;
    const memoria = ["CARREGAR " + base, ...contas.map((c, k) => `${c.mais ? "SOMAR" : "SUBTRAIR"} ${base + 1 + k}`), "GUARDAR 99", "PARAR", inicio, ...contas.map((c) => c.valor)];
    const esperado = contas.reduce((t, c) => (c.mais ? t + c.valor : t - c.valor), inicio);
    assert.equal(executar(memoria), esperado);
    assert.equal(memoria[99], esperado);
  }
});

test("500 filas sorteadas", () => {
  const s = sorteio(11);
  for (let i = 0; i < 500; i++) {
    const programas = Object.fromEntries(Array.from({ length: 1 + s(6) }, (_, k) => [`p${k}`, 1 + s(12)]));
    const fatia = 1 + s(4);
    const turnos = rodizio(programas, fatia);
    for (const [nome, pediu] of Object.entries(programas)) {
      const meus = turnos.filter((t) => t.nome === nome);
      assert.equal(meus.reduce((soma, t) => soma + t.usou, 0), pediu);
      assert.equal(meus.length, Math.ceil(pediu / fatia));
    }
    assert.ok(turnos.every((t) => t.usou >= 1 && t.usou <= fatia));
    assert.deepEqual(turnos.slice(0, Object.keys(programas).length).map((t) => t.nome), Object.keys(programas));
  }
});

test("500 endereços montados e desmontados", () => {
  const s = sorteio(23);
  const palavra = () => Array.from({ length: 1 + s(6) }, () => "abcdefghij"[s(10)]).join("");
  for (let i = 0; i < 500; i++) {
    const protocolo = ["http", "https"][s(2)];
    const servidor = `${palavra()}.example`;
    const porta = s(2) ? 1024 + s(60000) : null;
    const caminho = s(3) ? `/${palavra()}/${palavra()}` : "";
    const dados = Array.from({ length: s(4) }, () => [palavra(), String(s(100))]);
    const ancora = s(2) ? palavra() : "";
    const texto = `${protocolo}://${servidor}${porta ? `:${porta}` : ""}${caminho}${dados.length ? `?${dados.map((d) => d.join("=")).join("&")}` : ""}${ancora ? `#${ancora}` : ""}`;
    const esperado = [["Protocolo", protocolo], ["Servidor", servidor], ["Porta", String(porta ?? (protocolo === "https" ? 443 : 80))], ["Caminho", caminho || "/"], ...dados.map((d) => ["Parâmetro", d.join(" = ")]), ...(ancora ? [["Âncora", ancora]] : [])];
    assert.deepEqual(desmontar(texto).partes.map((p) => p.slice(0, 2)), esperado);
  }
});

test("endereços recusados e estranhos", () => {
  for (const ruim of ["", "cantina.example", "ftp://a.example", "javascript:alert(1)", "https://", "https://a b.example"]) assert.ok(desmontar(ruim).erro, ruim);
  assert.equal(desmontar("https://a.example/#100%").partes.at(-1)[1], "100%");
  assert.equal(desmontar("  https://a.example  ").partes[1][1], "a.example");
});

test("exercício 1: a menor nota", () => {
  let [anotada, ...resto] = [7, 4, 9, 4, 6];
  let trocas = 0;
  for (const nota of resto) if (nota < anotada) [anotada, trocas] = [nota, trocas + 1];
  assert.deepEqual([anotada, trocas], [4, 1]);
});

test("exercícios 3 e 4: a máquina", () => {
  const memoria = ["CARREGAR 5", "SUBTRAIR 6", "SUBTRAIR 6", "GUARDAR 7", "PARAR", 20, 8, 0];
  executar(memoria);
  assert.equal(memoria[7], 4);
  memoria[4] = "CARREGAR 5";
  assert.throws(() => executar(memoria), /"20" não é uma instrução/);
});

test("exercício 6: o rodízio", () => {
  const turnos = rodizio({ A: 5, B: 2, C: 3 }, 2);
  assert.equal(turnos.map((t) => t.nome).join(""), "ABCACA");
  const ultimo = (n) => turnos.findLastIndex((t) => t.nome === n);
  assert.ok(ultimo("B") < ultimo("C") && ultimo("C") < ultimo("A"));
});

test("exercícios 7 e 8", () => {
  assert.equal(256 ** 4, 4294967296);
  assert.deepEqual(desmontar("http://horta.example/mudas/alface?mes=5&tipo=roxa#rega").partes.map((p) => p[1]), ["http", "horta.example", "80", "/mudas/alface", "mes = 5", "tipo = roxa", "rega"]);
});
