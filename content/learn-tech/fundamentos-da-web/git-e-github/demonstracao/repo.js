// Um Git pequeno, só na memória, para ver o que cada comando muda.
// Cada arquivo tem uma linha só. O que ele não sabe fazer, ele avisa: "fora do simulador".
globalThis.Repo = (() => {
  const AJUDA = ["echo \"texto\" > arquivo", "rm arquivo", "git status", "git add arquivo  (ou .)", "git commit -m \"mensagem\"", "git log --oneline", "git branch [nome]", "git branch -d nome", "git switch [-c] nome", "git merge [--no-ff] nome", "git merge --abort", "git rebase nome", "git restore [--staged] arquivo", "git reset [--soft|--mixed|--hard] [alvo]", "git revert alvo", "git stash [-u]", "git stash pop | apply | list | drop", "git push [-u origin nome]", "git fetch", "git pull [--rebase|--no-rebase]"];
  const NOME = /^[A-Za-z0-9][\w-]*(\/[\w-]+)*$/;

  class Recado extends Error {
    constructor(texto, fora) {
      super(texto);
      this.fora = fora;
    }
  }
  const erro = (texto) => {
    throw new Recado(texto, false);
  };
  const fora = (texto) => {
    throw new Recado(`Fora do simulador: ${texto}`, true);
  };

  const nomes = (...arvores) => [...new Set(arvores.flatMap((a) => Object.keys(a)))].sort();
  const iguais = (a, b) => nomes(a, b).every((f) => a[f] === b[f]);
  const por = (arvore, f, valor) => (valor === undefined ? delete arvore[f] : (arvore[f] = valor));
  const lista = (fs) => fs.join(", ");

  // Compara os dois lados com o ponto em comum. Só há conflito se os dois mudaram, e diferente.
  function juntar(base, nosso, deles) {
    const arvore = {};
    const conflitos = [];
    for (const f of nomes(base, nosso, deles)) {
      const [b, n, d] = [base[f], nosso[f], deles[f]];
      if (n === d || b === d) por(arvore, f, n);
      else if (b === n) por(arvore, f, d);
      else conflitos.push(f);
    }
    return { arvore, conflitos };
  }

  function novo() {
    const commits = new Map();
    let ultimo = 0;
    const criar = (mensagem, pais, arquivos, quem = "você") => {
      const c = { id: `c${++ultimo}`, mensagem, pais, arquivos: { ...arquivos }, quem };
      commits.set(c.id, c);
      return c.id;
    };
    const primeiro = criar("Começo do projeto", [], { "index.html": "Olá" });
    const s = { atual: "main", branches: { main: primeiro }, pasta: { "index.html": "Olá" }, area: { "index.html": "Olá" }, stash: [], mesclando: null, origin: {}, remoto: {}, segue: {} };

    const topo = () => s.branches[s.atual];
    const arvore = (id) => commits.get(id).arquivos;
    const daqui = () => arvore(topo());
    function ancestrais(id) {
      const vistos = new Set();
      const pilha = [id];
      while (pilha.length) {
        const x = pilha.pop();
        if (vistos.has(x)) continue;
        vistos.add(x);
        pilha.push(...commits.get(x).pais);
      }
      return vistos;
    }
    const contem = (id, antigo) => ancestrais(id).has(antigo);
    function base(a, b) {
      const deB = ancestrais(b);
      const comuns = [...ancestrais(a)].filter((x) => deB.has(x));
      const melhores = comuns.filter((x) => !comuns.some((y) => y !== x && contem(y, x)));
      if (melhores.length > 1) fora("há mais de um ponto em comum entre as duas linhas.");
      return melhores[0];
    }
    function achar(alvo) {
      const m = /^([^~^]+)(?:~(\d+)|(\^))?$/.exec(alvo) ?? erro(`Não conheço "${alvo}".`);
      const inicio = m[1] === "HEAD" ? topo() : (s.branches[m[1]] ?? (m[1].startsWith("origin/") ? s.origin[m[1].slice(7)] : undefined) ?? (commits.has(m[1]) ? m[1] : undefined));
      let id = inicio ?? erro(`Não conheço "${m[1]}".`);
      for (let n = m[3] ? 1 : Number(m[2] ?? 0); n > 0; n--) id = commits.get(id).pais[0] ?? erro("Não há commits tão antigos assim.");
      return id;
    }
    const sujo = () => !iguais(daqui(), s.area) || nomes(s.area).some((f) => s.pasta[f] !== s.area[f]);
    const novosNaPasta = () => nomes(s.pasta).filter((f) => !(f in s.area));

    // Ir de uma versão a outra sem perder o que ainda não foi gravado.
    function mudarPara(alvo) {
      const [antes, depois] = [daqui(), arvore(alvo)];
      const [area, pasta] = [{ ...s.area }, { ...s.pasta }];
      const presos = [];
      for (const f of nomes(antes, depois, s.area)) {
        if (antes[f] === depois[f] || s.area[f] === depois[f]) continue;
        const limpo = s.area[f] === antes[f] && (s.pasta[f] === s.area[f] || (s.pasta[f] === undefined && s.area[f] !== undefined));
        if (!limpo) presos.push(f);
        por(area, f, depois[f]);
        por(pasta, f, depois[f]);
      }
      if (presos.length) erro(`Parei para não perder o que você mudou em: ${lista(presos)}. Grave um commit ou use git stash.`);
      Object.assign(s, { area, pasta });
    }
    // O mesmo cuidado, para o resultado de uma junção.
    function conferirPasta(mudam) {
      const presos = mudam.filter((f) => (f in s.area ? s.pasta[f] !== s.area[f] && s.pasta[f] !== undefined : f in s.pasta));
      if (presos.length) erro(`Parei para não perder o que você mudou em: ${lista(presos)}. Grave um commit ou use git stash.`);
    }
    function aplicar(resultado) {
      const antes = s.area;
      const mudam = nomes(antes, resultado).filter((f) => antes[f] !== resultado[f]);
      conferirPasta(mudam);
      for (const f of mudam) por(s.pasta, f, resultado[f]);
      s.area = { ...resultado };
    }

    function mesclar(id, rotulo, mensagem, semAtalho) {
      if (contem(topo(), id)) return "Já está tudo aqui. Nada a juntar.";
      if (contem(id, topo()) && !semAtalho) {
        mudarPara(id);
        s.branches[s.atual] = id;
        return `Avanço direto (fast-forward): ${s.atual} só andou até ${id}. Nenhum commit novo.`;
      }
      const comum = base(topo(), id);
      if (!iguais(daqui(), s.area)) erro("Há mudanças preparadas. Grave o commit antes de juntar.");
      const { arvore: junto, conflitos } = juntar(arvore(comum), daqui(), arvore(id));
      if (conflitos.some((f) => !(f in daqui()) || !(f in arvore(id)))) fora("um lado mudou o arquivo e o outro o apagou.");
      if (conflitos.length) {
        const nosso = daqui();
        const final = { ...junto, ...Object.fromEntries(conflitos.map((f) => [f, nosso[f]])) };
        conferirPasta(conflitos);
        aplicar(final);
        for (const f of conflitos) s.pasta[f] = `<<<<<<< HEAD\n${nosso[f]}\n=======\n${arvore(id)[f]}\n>>>>>>> ${rotulo}`;
        s.mesclando = { id, mensagem, conflitos, novos: conflitos.filter((f) => !(f in arvore(comum))) };
        return `CONFLITO em ${lista(conflitos)}. Escolha o texto final com echo, use git add e depois git commit. Para desistir: git merge --abort.`;
      }
      aplicar(junto);
      s.branches[s.atual] = criar(mensagem, [topo(), id], junto);
      return `Juntou as duas linhas no commit ${topo()}, que tem dois pais.`;
    }

    function rebasear(alvo, nome) {
      if (sujo()) erro("Há mudanças sem commit. Grave ou guarde com git stash antes do rebase.");
      const deles = ancestrais(alvo);
      const meus = [...ancestrais(topo())].filter((x) => !deles.has(x)).map((x) => commits.get(x));
      if (meus.some((c) => c.pais.length > 1)) fora("há um commit de merge no caminho.");
      if (contem(topo(), alvo)) return "Já está em cima. Nada a refazer.";
      const comum = base(topo(), alvo);
      const diferenca = (c) => {
        const antes = c.pais.length ? arvore(c.pais[0]) : {};
        return JSON.stringify(nomes(antes, c.arquivos).filter((f) => antes[f] !== c.arquivos[f]).map((f) => [f, antes[f] ?? null, c.arquivos[f] ?? null]));
      };
      const jaTem = new Set([...deles].filter((x) => !contem(comum, x)).map((x) => commits.get(x)).filter((c) => c.pais.length < 2).map(diferenca));
      const fila = [];
      for (let x = topo(); x !== comum; x = commits.get(x).pais[0]) fila.unshift(commits.get(x));
      let atual = arvore(alvo);
      const refeitos = [];
      const tocados = new Set(nomes(atual));
      for (const c of fila) {
        if (jaTem.has(diferenca(c))) continue;
        const { arvore: junto, conflitos } = juntar(arvore(c.pais[0]), atual, c.arquivos);
        if (conflitos.length) fora(`o rebase para com conflito em ${lista(conflitos)}. No Git, você resolveria e usaria git rebase --continue. Aqui, nada mudou.`);
        nomes(junto).forEach((f) => tocados.add(f));
        if (!iguais(junto, atual)) refeitos.push([c.mensagem, junto]);
        atual = junto;
      }
      const presos = novosNaPasta().filter((f) => tocados.has(f));
      if (presos.length) erro(`Parei para não perder um arquivo que o Git não conhece: ${lista(presos)}.`);
      let id = alvo;
      for (const [mensagem, arquivos] of refeitos) id = criar(mensagem, [id], arquivos);
      for (const f of nomes(s.area)) delete s.pasta[f];
      Object.assign(s.pasta, atual);
      s.area = { ...atual };
      s.branches[s.atual] = id;
      return refeitos.length ? `Refez ${refeitos.length} commit(s) em cima de ${nome}. São commits novos, com outro código.` : `${s.atual} agora está igual a ${nome}.`;
    }

    function estado() {
      const linhas = [];
      const h = daqui();
      for (const f of nomes(h, s.area)) {
        if (s.mesclando?.conflitos.includes(f)) {
          linhas.push([s.mesclando.novos?.includes(f) ? "AA" : "UU", f]);
          continue;
        }
        const x = h[f] === s.area[f] ? " " : !(f in h) ? "A" : !(f in s.area) ? "D" : "M";
        const y = !(f in s.area) || s.pasta[f] === s.area[f] ? " " : f in s.pasta ? "M" : "D";
        if (x + y !== "  ") linhas.push([x + y, f]);
      }
      return [...linhas, ...novosNaPasta().map((f) => ["??", f])];
    }

    function guardar(comNovos) {
      const conhecidos = nomes(daqui(), s.area);
      const novos = comNovos ? novosNaPasta().filter((f) => !conhecidos.includes(f)) : [];
      if (nomes(daqui()).some((f) => !(f in s.area) && f in s.pasta)) fora("um arquivo saiu do Git e voltou à pasta. Use git add antes.");
      if (!sujo() && !novos.length) return "Nada para guardar.";
      if (nomes(s.area).some((f) => !(f in daqui()) && !(f in s.pasta))) fora("um arquivo novo foi preparado e depois apagado.");
      const pegar = (fs) => Object.fromEntries(fs.filter((f) => f in s.pasta).map((f) => [f, s.pasta[f]]));
      s.stash.unshift({ base: { ...daqui() }, pasta: pegar(conhecidos), novos: pegar(novos), texto: `Em ${s.atual}: ${commits.get(topo()).mensagem}` });
      for (const f of [...nomes(s.area), ...novos]) delete s.pasta[f];
      Object.assign(s.pasta, daqui());
      s.area = { ...daqui() };
      return "Guardado. A pasta voltou ao último commit.";
    }
    function devolver(tirar) {
      const g = s.stash[0] ?? erro("Não há nada guardado.");
      const { arvore: junto, conflitos } = juntar(g.base, s.area, g.pasta);
      if (conflitos.length) fora(`daria conflito em ${lista(conflitos)}. Aqui, nada mudou, e o guardado continua lá.`);
      const mudam = nomes(s.area, junto).filter((f) => s.area[f] !== junto[f]);
      conferirPasta(mudam);
      if (nomes(g.novos).some((f) => f in s.pasta || f in junto)) fora("um arquivo guardado já existe na pasta.");
      for (const f of mudam) {
        por(s.pasta, f, junto[f]);
        if (!(f in s.area)) s.area[f] = junto[f];
      }
      Object.assign(s.pasta, g.novos);
      if (tirar) s.stash.shift();
      return tirar ? "Voltou para a pasta, e saiu do guardado." : "Voltou para a pasta. Uma cópia continua guardada.";
    }

    function buscar() {
      const mudou = Object.keys(s.remoto).filter((b) => s.origin[b] !== s.remoto[b]);
      Object.assign(s.origin, s.remoto);
      return mudou.length ? `Trouxe as novidades para ${mudou.map((b) => `origin/${b}`).join(", ")}. A sua pasta não mudou.` : "Nenhuma novidade.";
    }
    function puxar(args) {
      const jeito = args.find((a) => a.startsWith("--"));
      if (jeito && !["--rebase", "--no-rebase", "--ff-only"].includes(jeito)) fora(`git pull ${jeito}.`);
      const resto = args.filter((a) => a !== jeito);
      if (resto.length && (resto.length !== 2 || resto[0] !== "origin")) fora(`git pull ${resto.join(" ")}.`);
      if (jeito === "--rebase" && sujo()) erro("Há mudanças sem commit. Grave ou guarde com git stash antes.");
      const ramo = resto[1] ?? s.segue[s.atual];
      if (!resto.length || ramo in s.remoto) buscar();
      if (!ramo) erro(`A branch ${s.atual} não sabe de onde puxar. Diga: git pull origin main.`);
      if (!(ramo in s.remoto)) erro(`O remoto não tem a branch ${ramo}.`);
      const id = s.remoto[ramo];
      if (contem(topo(), id)) return "Já está atualizado.";
      if (!contem(id, topo()) && (!jeito || jeito === "--ff-only")) erro("As duas linhas têm commits diferentes. Diga como juntar: git pull --rebase ou git pull --no-rebase.");
      return jeito === "--rebase" ? rebasear(id, `origin/${ramo}`) : mesclar(id, id, `Merge branch '${ramo}' of origin${s.atual === "main" ? "" : ` into ${s.atual}`}`);
    }
    function empurrar(args) {
      const u = args.includes("-u") || args.includes("--set-upstream");
      const resto = args.filter((a) => a !== "-u" && a !== "--set-upstream");
      if (resto.some((a) => a.startsWith("-"))) fora("empurrar à força apaga o trabalho dos outros. Veja o resumo.");
      if (resto.length && (resto.length !== 2 || resto[0] !== "origin")) fora(`git push ${resto.join(" ")}.`);
      if (!resto.length && !s.segue[s.atual]) erro(`A branch ${s.atual} ainda não existe no remoto. Na primeira vez: git push -u origin ${s.atual}`);
      const ramo = resto[1] ?? s.atual;
      const id = s.branches[ramo] ?? erro(`Não há uma branch ${ramo}.`);
      if (s.remoto[ramo] && !contem(id, s.remoto[ramo])) erro("Recusado: o remoto tem commits que você não tem. Traga antes, com git pull --rebase.");
      const igual = s.remoto[ramo] === id;
      s.remoto[ramo] = s.origin[ramo] = id;
      if (u) s.segue[ramo] = ramo;
      return igual ? "Já estava tudo lá." : `Enviou ${ramo} até ${id}.`;
    }

    const comandos = {
      status() {
        const O_QUE = { "??": "novo, o Git ainda não conhece", UU: "em conflito", AA: "em conflito" };
        const X = { A: "novo", M: "alterado", D: "apagado" };
        const linhas = estado().map(([xy, f]) => `  ${f}: ${O_QUE[xy] ?? [xy[0] !== " " && `${X[xy[0]]}, preparado`, xy[1] !== " " && `${X[xy[1]]}, falta preparar`].filter(Boolean).join("; e ")}`);
        return [`Na branch ${s.atual}${s.mesclando ? ", no meio de um merge" : ""}`, ...(linhas.length ? linhas : ["Nada a gravar."])].join("\n");
      },
      add(args) {
        if (!args.length) erro("Diga o arquivo, ou use git add .");
        const fs = args.includes(".") ? nomes(s.area, s.pasta) : args;
        for (const f of fs) {
          if (!(f in s.area) && !(f in s.pasta)) erro(`Não há um arquivo ${f}.`);
          if (s.pasta[f]?.startsWith("<<<<<<<")) fora(`${f} ainda tem as marcas de conflito. O Git deixaria passar: confira sempre.`);
        }
        for (const f of fs) {
          por(s.area, f, s.pasta[f]);
          if (s.mesclando) s.mesclando.conflitos = s.mesclando.conflitos.filter((c) => c !== f);
        }
        return `Preparado: ${lista(fs)}.`;
      },
      commit(args, texto) {
        const m = /^git commit -m (?:"([^"]+)"|'([^']+)')$/.exec(texto);
        if (!m && !(s.mesclando && !args.length)) fora("use git commit -m \"mensagem\".");
        if (s.mesclando?.conflitos.length) erro(`Ainda há conflito em ${lista(s.mesclando.conflitos)}. Resolva e use git add.`);
        if (!s.mesclando && iguais(daqui(), s.area)) erro(estado().length ? "Nada preparado. Use git add antes." : "Nada mudou desde o último commit.");
        const mensagem = (m ? (m[1] ?? m[2]) : s.mesclando.mensagem).trim() || erro("A mensagem está vazia.");
        s.branches[s.atual] = criar(mensagem, s.mesclando ? [topo(), s.mesclando.id] : [topo()], s.area);
        s.mesclando = null;
        return `Gravou ${topo()}: ${mensagem}`;
      },
      log() {
        return [...ancestrais(topo())].sort((a, b) => b.slice(1) - a.slice(1)).map((id) => `${id} ${commits.get(id).mensagem}`).join("\n");
      },
      branch(args) {
        if (!args.length) return Object.keys(s.branches).sort().map((b) => `${b === s.atual ? "*" : " "} ${b}`).join("\n");
        const [a, b] = args;
        if (a === "-d" || a === "-D") {
          const id = s.branches[b] ?? erro(`Não há uma branch ${b ?? "sem nome"}.`);
          if (b === s.atual) erro("Você está nela. Vá para outra antes.");
          const onde = s.segue[b] ? s.origin[s.segue[b]] : topo();
          if (a === "-d" && !contem(onde, id)) erro(`${b} tem commits que não estão em outro lugar. Junte antes, ou use -D para perder.`);
          delete s.branches[b];
          delete s.segue[b];
          return `Apagou o nome ${b}. Os commits juntados continuam.`;
        }
        if (args.length > 1) fora(`git branch ${args.join(" ")}.`);
        if (!NOME.test(a) || a === "HEAD") erro(`"${a}" não serve como nome.`);
        if (a in s.branches) erro(`Já existe uma branch ${a}.`);
        if (commits.has(a) || a.startsWith("origin/") || Object.keys(s.branches).some((x) => x.startsWith(`${a}/`) || a.startsWith(`${x}/`))) fora(`o nome ${a} confunde com outro.`);
        s.branches[a] = topo();
        return `Criou ${a} em ${topo()}. Você continua em ${s.atual}.`;
      },
      switch(args) {
        const cria = ["-c", "-b"].includes(args[0]);
        const nome = cria ? args[1] : args[0];
        if (!nome || args.length !== (cria ? 2 : 1)) fora("use git switch nome ou git switch -c nome.");
        if (cria) comandos.branch([nome]);
        else {
          if (!(nome in s.branches)) erro(`Não há uma branch ${nome}.`);
          if (nome === s.atual) return `Você já está em ${nome}.`;
          mudarPara(s.branches[nome]);
        }
        s.atual = nome;
        return cria ? `Criou ${nome} e foi para ela.` : `Agora em ${nome}.`;
      },
      merge(args) {
        const semAtalho = args[0] === "--no-ff";
        const nome = args[semAtalho ? 1 : 0];
        if (!nome || nome.startsWith("-") || args.length > (semAtalho ? 2 : 1)) fora("use git merge nome.");
        if (!(nome in s.branches) && !nome.startsWith("origin/")) erro(`Não há uma branch ${nome}.`);
        const oque = nome in s.branches ? "branch" : "remote-tracking branch";
        return mesclar(achar(nome), nome, `Merge ${oque} '${nome}'${s.atual === "main" ? "" : ` into ${s.atual}`}`, semAtalho);
      },
      rebase(args) {
        if (args.length !== 1 || args[0].startsWith("-")) fora("use git rebase nome.");
        return rebasear(achar(args[0]), args[0]);
      },
      restore(args) {
        const tirar = args[0] === "--staged";
        const fs = tirar ? args.slice(1) : args;
        if (!fs.length || fs.some((f) => f.startsWith("-") || f === ".")) fora("use git restore arquivo.");
        for (const f of fs) if (!(f in s.area) && !(tirar && f in daqui())) erro(`O Git não conhece ${f}.`);
        for (const f of fs) tirar ? por(s.area, f, daqui()[f]) : por(s.pasta, f, s.area[f]);
        return tirar ? `Saiu da área de preparo: ${lista(fs)}. A pasta não mudou.` : `A pasta voltou à versão preparada de ${lista(fs)}. O que você tinha escrito se perdeu.`;
      },
      reset(args) {
        const modo = args[0]?.startsWith("--") ? args[0] : "--mixed";
        const resto = args.filter((a) => a !== modo);
        if (!["--soft", "--mixed", "--hard"].includes(modo) || resto.length > 1) fora("use git reset [--soft|--mixed|--hard] alvo.");
        const id = achar(resto[0] ?? "HEAD");
        if (modo === "--hard") {
          for (const f of nomes(s.area)) delete s.pasta[f];
          Object.assign(s.pasta, arvore(id));
        }
        if (modo !== "--soft") s.area = { ...arvore(id) };
        s.branches[s.atual] = id;
        return `${s.atual} aponta para ${id}. ${{ "--soft": "O preparo e a pasta não mudaram.", "--mixed": "O preparo voltou; a pasta não mudou.", "--hard": "O preparo e a pasta também voltaram. O que não tinha commit se perdeu." }[modo]}`;
      },
      revert(args) {
        if (args.length !== 1 || args[0].startsWith("-")) fora("use git revert commit.");
        const c = commits.get(achar(args[0]));
        if (c.pais.length > 1) fora("desfazer um merge pede a opção -m.");
        if (!iguais(daqui(), s.area)) erro("Há mudanças preparadas. Grave o commit antes.");
        const { arvore: junto, conflitos } = juntar(c.arquivos, daqui(), c.pais.length ? arvore(c.pais[0]) : {});
        if (conflitos.length) fora(`daria conflito em ${lista(conflitos)}. Aqui, nada mudou.`);
        if (iguais(junto, daqui())) fora("isso já está desfeito.");
        aplicar(junto);
        const feito = /^Revert "(.*)"$/.exec(c.mensagem);
        s.branches[s.atual] = criar(feito && !feito[1].startsWith('Revert "') ? `Reapply "${feito[1]}"` : `Revert "${c.mensagem}"`, [topo()], junto);
        return `Criou ${topo()}, que desfaz ${c.id}. O histórico continua inteiro.`;
      },
      stash(args) {
        const [a = "push"] = args;
        if (args.length > 1 && !(a === "push" && args[1] === "-u" && args.length === 2)) fora(`git stash ${args.join(" ")}.`);
        if (["push", "-u", "--include-untracked"].includes(a)) return guardar(a !== "push" || args[1] === "-u");
        if (a === "pop" || a === "apply") return devolver(a === "pop");
        if (a === "list") return s.stash.map((g, i) => `stash@{${i}}: ${g.texto}`).join("\n") || "Nada guardado.";
        if (a === "drop") return s.stash.shift() ? "Jogou fora o último guardado." : erro("Não há nada guardado.");
        return fora(`git stash ${a}.`);
      },
      push: empurrar,
      fetch: (args) => (args.length && args.join() !== "origin" ? fora("use git fetch.") : buscar()),
      pull: puxar,
    };
    comandos.checkout = (args) => (args.length === 1 && !(args[0] in s.branches) ? (args[0] in s.area ? comandos.restore(args) : commits.has(args[0]) ? fora("ir a um commit sem branch. Crie uma com git switch -c.") : erro(`Não conheço "${args[0]}".`)) : args[0] === "--" ? comandos.restore(args.slice(1)) : comandos.switch(args));

    function executar(texto) {
      const eco = /^echo\s+(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))\s*>\s*(\S+)$/.exec(texto);
      if (eco || /^rm\s+\S+$/.test(texto)) {
        const f = eco ? eco[4] : texto.split(/\s+/)[1];
        if (!/^[\w-][\w.-]*$/.test(f)) fora("use um nome simples, sem pastas e sem ponto no começo.");
        if (!eco) return f in s.pasta ? (delete s.pasta[f], `Apagou ${f} da pasta.`) : erro(`Não há um arquivo ${f}.`);
        const linha = eco[1] ?? eco[2] ?? eco[3];
        if (!linha.trim()) fora("escreva algum texto.");
        s.pasta[f] = linha;
        return `Escreveu em ${f}.`;
      }
      if (/^echo\b|^rm\b/.test(texto)) fora('use echo "texto" > arquivo ou rm arquivo.');
      const [git, nome, ...args] = texto.split(/\s+/);
      if (git !== "git" || !nome) fora(`não conheço "${git}". Escreva ajuda para ver os comandos.`);
      if (s.mesclando) {
        if (nome === "merge" && args.join() === "--abort") {
          const h = daqui();
          const { conflitos } = s.mesclando;
          const mudou = nomes(h, s.area).filter((f) => conflitos.includes(f) || h[f] !== s.area[f]);
          const presos = mudou.filter((f) => !conflitos.includes(f) && s.pasta[f] !== s.area[f] && f in s.pasta);
          if (presos.length) erro(`Há mudanças sem preparo em ${lista(presos)}.`);
          for (const f of mudou) por(s.pasta, f, h[f]);
          s.area = { ...h };
          s.mesclando = null;
          return "Desistiu do merge. Tudo voltou ao que era.";
        }
        if (nome === "merge" && args.join() === "--continue") return comandos.commit([], "");
        if (!["status", "add", "commit", "log"].includes(nome)) fora("termine o merge antes: git add e git commit, ou git merge --abort.");
      }
      if (!Object.hasOwn(comandos, nome)) fora(`git ${nome}. Escreva ajuda para ver os comandos.`);
      return comandos[nome](args, texto);
    }

    return {
      s,
      commits,
      ancestrais,
      estado,
      rodar(linha) {
        const texto = linha.trim();
        if (texto === "ajuda") return { ok: true, texto: AJUDA.join("\n") };
        const antes = structuredClone(s);
        const [quantos, quais] = [ultimo, new Set(commits.keys())];
        try {
          return { ok: true, texto: executar(texto) };
        } catch (e) {
          if (!(e instanceof Recado)) throw e;
          // Um comando recusado não muda nada, menos o que o pull já trouxe do remoto.
          const { origin } = s;
          Object.assign(s, antes, e.fora ? {} : { origin });
          ultimo = quantos;
          for (const id of commits.keys()) if (!quais.has(id)) commits.delete(id);
          return { ok: false, fora: e.fora, texto: e.message };
        }
      },
      // Outra pessoa grava no remoto, pela máquina dela.
      colega(arquivo, texto) {
        const de = s.remoto.main;
        if (!de) return { ok: false, texto: "Ainda não há nada no remoto. Envie antes: git push -u origin main" };
        if (arvore(de)[arquivo] === texto) return { ok: false, texto: "Isso já está lá." };
        s.remoto.main = criar(`Muda ${arquivo}`, [de], { ...arvore(de), [arquivo]: texto }, "colega");
        return { ok: true, texto: `Outra pessoa enviou um commit ao remoto. Você ainda não sabe disso: use git fetch.` };
      },
      // O desenho: do mais novo ao mais antigo, com a coluna de cada um.
      grafo() {
        const pontas = {};
        const anotar = (id, nome) => (pontas[id] ??= []).push(nome);
        for (const [b, id] of Object.entries(s.branches)) anotar(id, b === s.atual ? `HEAD → ${b}` : b);
        for (const [b, id] of Object.entries(s.origin)) anotar(id, `origin/${b}`);
        const vivos = new Set(Object.keys(pontas).flatMap((id) => [...ancestrais(id)]));
        const naoVistos = new Set(Object.values(s.remoto).flatMap((id) => [...ancestrais(id)]).filter((id) => !vivos.has(id)));
        const ordem = [...commits.values()].reverse().filter((c) => !naoVistos.has(c.id));
        const faixas = [];
        return ordem.map((c) => {
          let coluna = faixas.indexOf(c.id);
          const temFilho = coluna >= 0;
          if (coluna < 0) coluna = faixas.includes(null) ? faixas.indexOf(null) : faixas.length;
          faixas.forEach((x, i) => x === c.id && (faixas[i] = null));
          const antes = [...faixas];
          c.pais.forEach((p, i) => {
            if (faixas.includes(p)) return;
            const livre = i ? (faixas.includes(null) ? faixas.indexOf(null) : faixas.length) : coluna;
            faixas[livre] = p;
          });
          const destino = Object.fromEntries(c.pais.map((p) => [p, faixas.indexOf(p)]));
          return { id: c.id, mensagem: c.mensagem, quem: c.quem, pais: c.pais, destino, temFilho, coluna, faixas: antes, nomes: pontas[c.id] ?? [], solto: !vivos.has(c.id) };
        });
      },
    };
  }
  return { novo, AJUDA };
})();
