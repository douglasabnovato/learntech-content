/* Testes da aula Git e GitHub: rodam o código do texto, das cenas e do exemplo. */
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "vitest";
import { conferirCenas, fim } from "./apoio/conferir.mjs";
import "../../content/learn-tech/fundamentos-da-web/html/demonstracao/analise.js";
import { comparar, sequencia } from "./apoio/comparar-git.mjs";
import "../../content/learn-tech/fundamentos-da-web/git-e-github/demonstracao/missoes.js";
import "../../content/learn-tech/fundamentos-da-web/git-e-github/demonstracao/cenas-da-aula.js";

const AQUI = new URL("../../content/learn-tech/fundamentos-da-web/git-e-github/", import.meta.url);

const { Analise, Laboratorio, Missoes, Repo, preparar } = globalThis;
const ler = (arquivo) => readFileSync(new URL(arquivo, AQUI)).toString().replaceAll("\r\n", "\n");
const EXERCICIOS = Object.fromEntries(
  ler("exercicios.md").split(/^## /m).slice(1).map((p) => [parseInt(p, 10), [...p.matchAll(/```bash\n([\s\S]*?)```/g)].flatMap((m) => m[1].trim().split("\n"))]),
);
function rodar(comandos) {
  const r = Repo.novo();
  for (const c of comandos) {
    const { ok, texto } = r.rodar(c);
    assert.ok(ok, `${c}: ${texto}`);
  }
  const doMain = [...r.ancestrais(r.s.branches.main)].map((id) => r.commits.get(id));
  return { r, doMain, arquivos: r.commits.get(r.s.branches.main).arquivos };
}

test("as cenas estão coerentes", () => conferirCenas(Laboratorio));

test("o fim das cenas", () => {
  assert.equal(fim(Laboratorio, "preparado")["Último commit"]["index.html"], "Oi");
  assert.deepEqual(fim(Laboratorio, "branch").Branches, { main: "c1", menu: "c1, c2" });
  assert.deepEqual(fim(Laboratorio, "merge").Branches, { main: "c1, c2, c3, c4", menu: "c1, c2" });
  assert.deepEqual(fim(Laboratorio, "rebase").Branches, { main: "c1, c3, c4", menu: "c1, c3, c4" });
  assert.deepEqual(fim(Laboratorio, "conflito")["index.html"], { 1: "Oi e feliz ano novo" });
  assert.deepEqual(fim(Laboratorio, "revert")["Sua máquina"], { main: "c1, c2, c3", "origin/main": "c1, c2, c3" });
  assert.equal(fim(Laboratorio, "stash").Guardado.quantos, "0");
  assert.equal(fim(Laboratorio, "remoto").Remoto.main, "c1, c2, c4");
});

test("exercícios 3 a 9, no simulador", () => {
  assert.deepEqual(rodar(EXERCICIOS[3]).doMain.map((c) => c.mensagem), ["Muda a saudação", "Cria o menu", "Começo do projeto"]);
  const quatro = rodar(EXERCICIOS[4]);
  assert.deepEqual([Object.keys(quatro.r.s.branches), quatro.arquivos["index.html"]], [["main"], "Olá, visitante"]);
  const cinco = rodar(EXERCICIOS[5]);
  assert.deepEqual([cinco.arquivos["index.html"], cinco.doMain.length], ["Oi e feliz ano novo", 4]);
  const seis = rodar(EXERCICIOS[6]);
  assert.deepEqual(seis.r.estado(), [["??", "rascunho.txt"]]);
  const sete = rodar(EXERCICIOS[7]);
  assert.deepEqual([sete.doMain.length, Object.keys(sete.arquivos).length], [2, 2]);
  const oito = rodar(EXERCICIOS[8]);
  assert.deepEqual([oito.arquivos["index.html"], oito.r.s.remoto.main], ["Olá", oito.r.s.branches.main]);
  const nove = rodar(EXERCICIOS[9]);
  assert.deepEqual([nove.r.s.atual, nove.r.s.pasta["menu.html"], nove.r.s.stash.length], ["menu", "pela metade", 0]);
});

test("cada missão começa por fazer e termina com a solução", () => {
  for (const [nome, m] of Object.entries(Missoes)) {
    const r = preparar(m);
    assert.equal(m.pronto(r), false, nome);
    for (const c of m.solucao) assert.ok((c === "colega" ? r.colega("contato.html", "x") : r.rodar(c)).ok, `${nome}: ${c}`);
    assert.equal(m.pronto(r), true, nome);
  }
});

test("um comando recusado não muda nada", () => {
  const r = Repo.novo();
  r.rodar('echo "x" > a.txt');
  const antes = JSON.stringify([r.s, [...r.commits]]);
  for (const c of ["", "git", "ls", "git push --force", "git switch nada", "git commit", 'git commit -m ""', "git merge nada", "git rebase -i main", "git add nada", "git reset --hard HEAD~9", "git branch HEAD", "git branch -d main", "git stash pop", "git revert c9", "git pull", "git constructor", "git checkout c1", 'echo "x" > ../a', "rm nada", "echo", "git branch main/x"]) {
    assert.equal(r.rodar(c).ok, false, c);
    assert.equal(JSON.stringify([r.s, [...r.commits]]), antes, c);
  }
});

test("o desenho dos commits não perde nem repete nenhum", () => {
  const { r } = rodar([...EXERCICIOS[5], "git switch -c x", "echo a > a.txt", "git add .", 'git commit -m "a"', "git switch main", "git reset --hard HEAD~1"]);
  const g = r.grafo();
  assert.deepEqual(g.map((c) => c.id).sort(), [...r.commits.keys()].sort());
  g.forEach((c, i) => c.pais.forEach((p) => assert.equal(g.slice(i + 1).find((x) => x.id === p).coluna, c.destino[p])));
  assert.deepEqual(g.filter((c) => c.solto).map((c) => c.id), []);
});

test("o simulador e o Git instalado fazem o mesmo", { timeout: 300000 }, async () => {
  const semEspaco = (l) => l.map((c) => c.replace(/"([^"]*)"(?= >)/, (_, t) => t.replace(/[\s,]+/g, "-")));
  const roteiros = [...[3, 4, 5, 6, 7, 8, 9].map((n) => semEspaco(EXERCICIOS[n])), sequencia(1, 25), sequencia(2, 25)];
  const contas = await Promise.all(roteiros.map(comparar));
  assert.ok(contas.every((c) => c.rodados > 0));
});

test("a página não tem avisos, e os links existem", () => {
  const { raiz, problemas } = Analise.analisar(ler("demonstracao/index.html"));
  assert.deepEqual(problemas, []);
  for (const { atributos } of Analise.todos(raiz)) {
    const alvo = atributos.href ?? atributos.src;
    if (alvo) assert.ok(existsSync(new URL(`demonstracao/${alvo}`, AQUI)), alvo);
  }
});
