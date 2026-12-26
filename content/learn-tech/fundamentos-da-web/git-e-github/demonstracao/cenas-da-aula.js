// As cenas da aula: Git. Todas rodam no simulador de repo.js.
globalThis.Laboratorio = Cenas((() => {
  const ou = (o) => (Object.keys(o).length ? { ...o } : { arquivos: "nenhum" });
  const doCommit = (r) => r.commits.get(r.s.branches[r.s.atual]).arquivos;
  const tres = (r) => ({ Pasta: ou(r.s.pasta), Preparado: ou(r.s.area), "Último commit": ou(doCommit(r)) });
  // Do commit mais antigo ao mais novo.
  const linha = (r, id) => (id ? [...r.ancestrais(id)].sort((a, b) => a.slice(1) - b.slice(1)).join(", ") : "ainda não há");
  const branches = (r) => ({ Branches: Object.fromEntries(Object.entries(r.s.branches).map(([b, id]) => [b, linha(r, id)])), "Você está em": { branch: r.s.atual } });
  const comPasta = (r) => ({ ...branches(r), Pasta: ou(r.s.pasta) });
  const dois = (r) => ({ "Sua máquina": { main: linha(r, r.s.branches.main), "origin/main": linha(r, r.s.origin.main) }, Remoto: { main: linha(r, r.s.remoto.main) } });
  const conflito = (r) => ({ "index.html": Object.fromEntries(r.s.pasta["index.html"].split("\n").map((t, i) => [i + 1, t])), Branches: branches(r).Branches });

  const gravar = (arquivo, texto, mensagem) => [`echo "${texto}" > ${arquivo}`, "git add .", `git commit -m "${mensagem}"`];
  const MENU = ["git switch -c menu", ...gravar("menu.html", "Início", "Cria o menu"), "git switch main"];

  // Um passo: [linha, texto, opções]. Roda as linhas do código até ela, sem repetir.
  // "volta" repõe o começo. "colega" age no remoto. "recusa" é o erro esperado do Git.
  const cena = (titulo, antes, codigo, ver, passos) => ({
    titulo,
    codigo,
    rodar(m, foto) {
      const comecar = () => {
        const r = Repo.novo();
        for (const c of antes) if (!r.rodar(c).ok) throw new Error(`${titulo}: ${c}`);
        return r;
      };
      let repo = comecar();
      let feitas = 0;
      for (const [n, texto, { volta, colega, recusa, falha, olha, saida } = {}] of passos) {
        if (volta) {
          repo = comecar();
          feitas = n;
        }
        if (colega) repo.colega(...colega);
        for (; feitas <= n; feitas++) {
          const r = repo.rodar(codigo[feitas]);
          if (r.ok === Boolean(recusa && feitas === n)) throw new Error(`${titulo}: ${codigo[feitas]}: ${r.texto}`);
          if (saida && feitas === n) m.saida.push(...r.texto.split("\n"));
        }
        m.paineis = ver(repo);
        foto(n, texto, { ...(falha && { falha }), ...(olha && { olha }) });
      }
    },
  });

  return {
    areas: cena("Os três lugares de um arquivo", [], ["git status", 'echo "Oi" > index.html', "git add index.html", 'git commit -m "Muda a saudação"'], tres, [
      [0, "A pasta, a área de preparo e o último commit estão iguais. Nada a gravar."],
      [1, "Só a pasta mudou. O Git percebe, mas ainda não guardou nada."],
      [2, "git add copia para a área de preparo: isto vai no próximo commit."],
      [3, "git commit grava o que estava preparado. Os três voltam a ser iguais."],
    ]),
    preparado: cena("O commit leva só o preparado", [], ['echo "Oi" > index.html', "git add index.html", 'echo "Oi, gente" > index.html', "git status", 'git commit -m "Muda a saudação"'], tres, [
      [0, "A primeira mudança, na pasta."],
      [1, "Preparada."],
      [2, "Outra mudança no mesmo arquivo, depois do add.", { olha: ["Preparado.index.html"] }],
      [3, "O arquivo aparece como preparado e, ao mesmo tempo, por preparar.", { saida: true }],
      [4, "Foi o texto preparado, e não o da pasta. Para levar o novo, faltou outro git add.", { olha: ["Preparado.index.html"] }],
    ]),
    branch: cena("Uma branch é só um nome", [], ["git switch -c menu", 'echo "Início" > menu.html', "git add menu.html", 'git commit -m "Cria o menu"', "git switch main"], comPasta, [
      [0, "Dois nomes para o mesmo commit. Nada foi copiado."],
      [1, "Um arquivo novo, só na pasta por enquanto."],
      [3, "Preparado e gravado em c2. Só anda a branch em que você está."],
      [4, "De volta a main, o arquivo some da pasta. Ele está guardado em menu.", { olha: ["Branches.menu"] }],
    ]),
    direto: cena("Juntar sem commit novo", MENU, ["git log --oneline", "git merge menu", "git branch -d menu"], comPasta, [
      [0, "main ficou em c1, enquanto menu andou até c2.", { saida: true }],
      [1, "main só precisa avançar até c2. É o avanço direto, ou fast-forward.", { olha: ["Branches.menu"] }],
      [2, "O nome menu já não faz falta. Os commits continuam em main."],
    ]),
    merge: cena("Juntar duas linhas com merge", MENU, ['echo "Oi" > index.html', "git add .", 'git commit -m "Muda a saudação"', "git merge menu"], comPasta, [
      [0, "Agora main também muda, em outro arquivo."],
      [2, "As duas saíram de c1, e cada uma tem um commit que a outra não tem."],
      [3, "O Git junta as mudanças em c4, que tem dois pais: c3 e c2. As duas linhas ficam na história.", { olha: ["Branches.menu"] }],
    ]),
    rebase: cena("Refazer em cima do novo com rebase", [...MENU, ...gravar("index.html", "Oi", "Muda a saudação")], ["git switch menu", "git rebase main", "git switch main", "git merge menu"], branches, [
      [0, "A mesma situação da cena anterior: menu tem c2, e main tem c3."],
      [1, "O trabalho de c2 foi refeito em cima de c3, num commit novo: c4. O c2 ficou para trás.", { olha: ["Branches.main"] }],
      [2, "Voltamos para main."],
      [3, "Agora basta avançar, e a história fica numa linha só. Só faça rebase do que ninguém mais baixou.", { olha: ["Branches.menu"] }],
    ]),
    conflito: cena("Erro: os dois mudaram a mesma linha", ["git switch -c festa", ...gravar("index.html", "Feliz ano novo", "Saudação de festa"), "git switch main"], ['echo "Oi" > index.html', "git add .", 'git commit -m "Saudação curta"', "git merge festa", 'echo "Oi e feliz ano novo" > index.html', "git add .", 'git commit -m "Junta as saudações"'], conflito, [
      [2, "A branch festa mudou a saudação. Agora main muda a mesma linha."],
      [3, "O Git não escolhe por você: põe os dois textos no arquivo, entre marcas. Em cima, o seu; embaixo, o que chega.", { falha: "a mesma linha mudou nos dois lados" }],
      [4, "Escreva o texto final e apague as três marcas."],
      [6, "git add avisa que resolveu, e git commit termina o merge. Para desistir no meio, use git merge --abort."],
    ]),
    voltar: cena("Desfazer antes do commit", ['echo "Oi" > index.html', "git add ."], ["git status", "git restore --staged index.html", "git restore index.html"], tres, [
      [0, "A mudança está preparada, e você se arrependeu."],
      [1, "Saiu do preparo. A pasta continua com o seu texto.", { olha: ["Último commit.index.html"] }],
      [2, "Agora a pasta também voltou. Cuidado: o texto não tinha commit, e o Git não o traz de volta.", { olha: ["Preparado.index.html"] }],
    ]),
    reset: cena("Três jeitos de voltar um commit", gravar("index.html", "Oi", "Muda a saudação"), ["git reset --soft HEAD~1", "git reset --mixed HEAD~1", "git reset --hard HEAD~1", "git reset --hard c2"], (r) => ({ main: { "aponta para": r.s.branches.main }, ...tres(r) }), [
      [0, "Partindo de c2. Com --soft, só o nome main volta. O texto fica preparado.", { volta: true }],
      [1, "De novo, partindo de c2. --mixed é o padrão: o preparo volta também.", { volta: true }],
      [2, "De novo. Com --hard volta tudo, até a pasta.", { volta: true }],
      [3, "O commit c2 perdeu o nome, mas ainda existe. Com o código dele, dá para voltar. O git reflog mostra os códigos."],
    ]),
    revert: cena("Desfazer o que já foi enviado", [...gravar("index.html", "Oi", "Muda a saudação"), "git push -u origin main"], ["git status", "git revert HEAD", "git push"], (r) => ({ ...dois(r), Pasta: ou(r.s.pasta) }), [
      [0, "c2 tem um erro e já está no remoto. Outras pessoas podem ter baixado."],
      [1, "revert cria c3, com a mudança ao contrário. c2 continua na história."],
      [2, "O envio é normal, porque nada foi apagado. É o jeito seguro de desfazer em grupo.", { olha: ["Sua máquina.main"] }],
    ]),
    stash: cena("Guardar o que está pela metade", ["git switch -c menu", 'echo "Pela metade" > index.html'], ["git status", "git stash", "git switch main", "git switch menu", "git stash pop"], (r) => ({ "Você está em": { branch: r.s.atual }, Pasta: ou(r.s.pasta), Guardado: { quantos: r.s.stash.length } }), [
      [0, "Você está no meio de uma mudança, e surge algo urgente em main."],
      [1, "git stash guarda a mudança, e a pasta volta ao último commit."],
      [2, "Agora dá para trocar de branch e resolver a urgência."],
      [3, "Resolvido. De volta a menu."],
      [4, "pop devolve a mudança e a tira do guardado. Arquivos novos só vão com git stash -u."],
    ]),
    remoto: cena("Erro: alguém enviou antes", ["git push -u origin main"], ["git status", ...gravar("rodape.html", "Rodapé", "Cria o rodapé"), "git push", "git pull --rebase", "git push"], dois, [
      [0, "origin/main é a sua lembrança do remoto. Aqui, os três estão iguais."],
      [0, "Outra pessoa enviou c2. A sua lembrança ainda não sabe.", { colega: ["index.html", "Olá!"] }],
      [3, "Sem saber, você grava c3 em cima de c1."],
      [4, "O Git recusa: aceitar apagaria c2. Não use --force para passar por cima.", { recusa: true, falha: "o remoto tem um commit que você não tem", saida: true, olha: ["Remoto.main"] }],
      [5, "Traz c2 e refaz o seu trabalho em cima dele, em c4.", { olha: ["Remoto.main"] }],
      [6, "Agora o remoto só avança, e aceita.", { olha: ["Sua máquina.main"] }],
    ]),
  };
})());
