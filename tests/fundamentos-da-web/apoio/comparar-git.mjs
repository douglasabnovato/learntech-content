/* global Repo */
/* eslint-disable @typescript-eslint/no-unused-expressions */
// Roda os mesmos comandos no simulador e no Git instalado, e compara tudo depois de cada um.
// Trabalha numa pasta temporária, com configuração própria: não lê nem muda a sua.
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, unlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { inflateSync } from "node:zlib";
import { sorteio } from "./conferir.mjs";
import "../../../content/learn-tech/fundamentos-da-web/git-e-github/demonstracao/repo.js";

const sha = (x) => createHash("sha1").update(x).digest();
const objeto = (tipo, corpo) => sha(Buffer.concat([Buffer.from(`${tipo} ${corpo.length}\0`), corpo]));
// O código da árvore, calculado como o Git calcula.
const codigoDaArvore = (arquivos) => objeto("tree", Buffer.concat(Object.keys(arquivos).sort().flatMap((f) => [Buffer.from(`100644 ${f}\0`), objeto("blob", Buffer.from(`${arquivos[f]}\n`))]))).toString("hex");
const limparMarca = (t) => t.replace(/>>>>>>> .*/, ">>>>>>> X");

export async function comparar(comandos) {
  const raiz = mkdtempSync(path.join(tmpdir(), "aula-git-"));
  const [eu, colega, remoto] = ["eu", "colega", "remoto.git"].map((n) => path.join(raiz, n));
  const config = path.join(raiz, "config");
  writeFileSync(config, "[user]\n name = Teste\n email = teste@example.com\n[init]\n defaultBranch = main\n[core]\n autocrlf = false\n editor = true\n fsync = none\n[merge]\n renames = false\n[gc]\n auto = 0\n[maintenance]\n auto = false\n[advice]\n detachedHead = false\n");
  const env = { ...process.env, GIT_CONFIG_GLOBAL: config, GIT_CONFIG_NOSYSTEM: "1", GIT_CEILING_DIRECTORIES: raiz, GIT_TERMINAL_PROMPT: "0" };
  const git = (args, cwd = eu) => new Promise((f) => execFile("git", args, { cwd, env }, (e, so, se) => f({ ok: !e, texto: so + se, so })));
  const contas = { rodados: 0, recusados: 0, fora: 0, conflitos: 0 };
  try {
    mkdirSync(eu);
    await git(["init", "-q", "--bare", remoto], raiz);
    await git(["init", "-q"]);
    await git(["remote", "add", "origin", remoto]);
    writeFileSync(path.join(eu, "index.html"), "Olá\n");
    await git(["add", "."]);
    await git(["commit", "-q", "-m", "Começo do projeto"]);

    const repo = Repo.novo();
    const formas = [new Map(), new Map()];
    const pastaDe = (id) => [path.join(eu, ".git"), remoto, path.join(colega, ".git")].find((p) => existsSync(path.join(p, "objects", id.slice(0, 2), id.slice(2))));
    function formaReal(id) {
      if (!formas[0].has(id)) {
        const texto = inflateSync(readFileSync(path.join(pastaDe(id), "objects", id.slice(0, 2), id.slice(2)))).toString();
        const [topo, mensagem] = [texto.slice(0, texto.indexOf("\n\n")), texto.slice(texto.indexOf("\n\n") + 2).split("\n")[0]];
        const pais = [...topo.matchAll(/^parent (\w+)/gm)].map((m) => formaReal(m[1]));
        formas[0].set(id, sha(JSON.stringify([/tree (\w+)/.exec(topo)[1], mensagem.replace(/ of .*remoto(\.git)?/, " of origin"), pais])).toString("hex"));
      }
      return formas[0].get(id);
    }
    function forma(id) {
      const c = repo.commits.get(id);
      return sha(JSON.stringify([codigoDaArvore(c.arquivos), c.mensagem, c.pais.map(forma)])).toString("hex");
    }
    const refs = (pasta, dentro = "") => (existsSync(pasta) ? Object.assign({}, ...readdirSync(pasta, { withFileTypes: true }).filter((d) => d.name !== "HEAD").map((d) => (d.isDirectory() ? refs(path.join(pasta, d.name), `${dentro}${d.name}/`) : { [dentro + d.name]: formaReal(readFileSync(path.join(pasta, d.name), "utf8").trim()) }))) : {});
    const formar = (m) => Object.fromEntries(Object.entries(m).map(([b, id]) => [b, forma(id)]));

    async function conferir(depois, mudou = true) {
      const { s } = repo;
      const real = {
        head: readFileSync(path.join(eu, ".git/HEAD"), "utf8").trim(),
        branches: refs(path.join(eu, ".git/refs/heads")),
        origin: refs(path.join(eu, ".git/refs/remotes/origin")),
        remoto: refs(path.join(remoto, "refs/heads")),
        pasta: Object.fromEntries(readdirSync(eu).filter((f) => f !== ".git").map((f) => [f, limparMarca(readFileSync(path.join(eu, f), "utf8")).trimEnd()])),
        estado: mudou ? (await git(["status", "--porcelain"])).so.split("\n").filter(Boolean) : null,
        stash: existsSync(path.join(eu, ".git/logs/refs/stash")) ? readFileSync(path.join(eu, ".git/logs/refs/stash"), "utf8").split("\n").filter(Boolean).length : 0,
      };
      const nosso = { head: `ref: refs/heads/${s.atual}`, branches: formar(s.branches), origin: formar(s.origin), remoto: formar(s.remoto), pasta: Object.fromEntries(Object.entries(s.pasta).map(([f, t]) => [f, limparMarca(t)])), estado: mudou ? repo.estado().map((l) => l.join(" ")) : null, stash: s.stash.length };
      assert.deepEqual(nosso, real, depois);
    }

    const feitos = [];
    await conferir("começo");
    for (const proximo of comandos) {
      const linha = typeof proximo === "function" ? proximo(repo) : proximo;
      feitos.push(linha);
      const trilha = feitos.join("\n");
      let real;
      const c = /^colega (\S+) (\S+)$/.exec(linha);
      const cNumero = [...linha.matchAll(/\bc\d+\b/g)].map((m) => m[0]).find((x) => repo.commits.has(x));
      const codigo = cNumero && [...formas[0]].find(([, f]) => f === forma(cNumero))?.[0];
      const r = c ? repo.colega(c[1], c[2]) : repo.rodar(linha);
      if (r.fora) {
        contas.fora++;
        const m = /^git (rebase|revert) /.exec(linha);
        if (m && r.texto.includes("conflito em")) {
          // O --abort do Git descarta o que não estava gravado. O simulador não chega a começar: por isso, a pasta volta como era.
          const antes = readdirSync(eu).filter((f) => f !== ".git").map((f) => [f, readFileSync(path.join(eu, f))]);
          real = await git(linha.replace(/\bc\d+\b/, codigo).split(" ").slice(1));
          assert.equal(real.ok, false, `deveria parar em conflito:\n${trilha}`);
          await git([m[1], "--abort"]);
          for (const [f, conteudo] of antes) writeFileSync(path.join(eu, f), conteudo);
          contas.conflitos++;
        } else continue;
      } else if (c) {
        if (r.ok) {
          if (!existsSync(colega)) await git(["clone", "-q", remoto, colega], raiz);
          await git(["pull", "-q"], colega);
          writeFileSync(path.join(colega, c[1]), `${c[2]}\n`);
          await git(["add", "."], colega);
          await git(["commit", "-q", "-m", `Muda ${c[1]}`], colega);
          real = await git(["push", "-q"], colega);
          assert.ok(real.ok, real.texto);
        }
      } else {
        const eco = /^echo (\S+) > (\S+)$/.exec(linha);
        if (eco) writeFileSync(path.join(eu, eco[2]), `${eco[1]}\n`);
        else if (linha.startsWith("rm ")) existsSync(path.join(eu, linha.slice(3))) && unlinkSync(path.join(eu, linha.slice(3)));
        else {
          const args = /^git commit -m "(.*)"$/.exec(linha);
          real = await git(args ? ["commit", "-m", args[1]] : (codigo ? linha.replace(/\bc\d+\b/, codigo) : linha).split(" ").slice(1).concat(/^git revert/.test(linha) ? "--no-edit" : []));
          const conflitou = r.texto.startsWith("CONFLITO");
          if (conflitou) contas.conflitos++;
          assert.equal(r.ok && !conflitou, real.ok, `${trilha}\nsimulador: ${r.texto}\ngit: ${real.texto}`);
          r.ok ? contas.rodados++ : contas.recusados++;
        }
      }
      await conferir(`${trilha}\nsimulador: ${r.texto}\ngit: ${real?.texto}`, r.ok);
    }
    return contas;
  } finally {
    rmSync(raiz, { recursive: true, force: true, maxRetries: 5 });
  }
}

export function sequencia(semente, tamanho) {
  const s = sorteio(semente * 7919 + 13);
  const um = (l) => l[s(l.length)];
  const arquivos = ["index.html", "a.txt", "b.txt"];
  let n = 0;
  const fila = [];
  // Editar, preparar e gravar, em seguida: é o que faz as linhas crescerem e se cruzarem.
  const gravar = () => {
    fila.push("git add .", `git commit -m "m${++n}"`);
    return editar();
  };
  const editar = () => `echo t${s(3) ? ++n : s(4)} > ${um(arquivos)}`;
  return Array.from({ length: tamanho }, () => (repo) => {
    const branches = Object.keys(repo.s.branches);
    if (fila.length && !repo.s.mesclando) return fila.shift();
    fila.length = 0;
    if (repo.s.mesclando) return um([editar, editar, () => "git add .", () => `git add ${um(arquivos)}`, () => 'git commit -m "resolve"', () => "git merge --continue", () => "git merge --abort"])();
    const alvo = () => um(["HEAD", "HEAD~1", "HEAD^", "HEAD~2", um(branches), um([...repo.commits.keys()])]);
    const opcoes = [
      [14, gravar], [3, editar], [1, () => `rm ${um(arquivos)}`], [1, () => "git add ."], [1, () => `git add ${um(arquivos)}`],
      [1, () => `git commit -m "m${++n}"`], [2, () => `git switch -c ${um(["x", "y", "z"])}`], [1, () => `git branch ${um(["x", "y", "z"])}`], [6, () => `git switch ${um(["main", ...branches])}`],
      [7, () => `git merge ${um(["", "--no-ff "])}${um(branches)}`], [5, () => `git rebase ${um(branches)}`], [1, () => `git branch ${um(["-d", "-D"])} ${um(branches)}`],
      [2, () => `git restore ${um(["", "--staged "])}${um(arquivos)}`], [2, () => `git reset ${um(["--soft", "--mixed", "--hard"])} ${alvo()}`], [2, () => `git revert ${alvo()}`],
      [2, () => `git stash${um(["", " -u"])}`], [2, () => `git stash ${um(["pop", "pop", "apply", "drop"])}`],
      [2, () => `git push${um(["", ` -u origin ${repo.s.atual}`, ` origin ${repo.s.atual}`])}`], [1, () => "git fetch"], [3, () => `git pull${um(["", " --rebase", " --no-rebase", " --rebase origin main"])}`], [2, () => `colega ${um(arquivos)} r${++n}`], [1, () => "git merge origin/main"],
    ];
    let k = s(opcoes.reduce((t, [peso]) => t + peso, 0));
    return opcoes.find(([peso]) => (k -= peso) < 0)[1]();
  });
}
