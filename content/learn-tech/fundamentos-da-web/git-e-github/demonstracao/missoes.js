// Os treinos da página: como começa, o que se pede e como saber que deu certo.
const gravado = (arquivo, texto, mensagem) => [`echo "${texto}" > ${arquivo}`, "git add .", `git commit -m "${mensagem}"`];
const limpo = (r) => !r.estado().length && !r.s.mesclando;
const doMain = (r) => r.commits.get(r.s.branches.main);

globalThis.Missoes = {
  primeiro: {
    nome: "O primeiro commit seu",
    antes: [],
    missao: "crie o arquivo sobre.html com um texto e grave um commit em main.",
    pronto: (r) => limpo(r) && "sobre.html" in doMain(r).arquivos,
    solucao: ['echo "Quem somos" > sobre.html', "git add sobre.html", 'git commit -m "Cria a página sobre"'],
  },
  branch: {
    nome: "Uma branch para o menu",
    antes: [],
    missao: "crie menu.html numa branch chamada menu e depois junte em main.",
    pronto: (r) => limpo(r) && "menu.html" in doMain(r).arquivos && (r.s.branches.menu === undefined || r.ancestrais(r.s.branches.main).has(r.s.branches.menu)),
    solucao: ["git switch -c menu", ...gravado("menu.html", "Início", "Cria o menu"), "git switch main", "git merge menu"],
  },
  conflito: {
    nome: "Um conflito",
    antes: ["git switch -c festa", ...gravado("index.html", "Feliz ano novo", "Saudação de festa"), "git switch main", ...gravado("index.html", "Oi", "Saudação curta")],
    missao: "junte a branch festa em main e resolva o conflito.",
    pronto: (r) => limpo(r) && r.ancestrais(r.s.branches.main).has("c2"),
    solucao: ["git merge festa", 'echo "Oi e feliz ano novo" > index.html', "git add index.html", 'git commit -m "Junta as saudações"'],
  },
  resgate: {
    nome: "O commit perdido",
    antes: [...gravado("index.html", "Texto importante", "Escreve o texto"), "git reset --hard HEAD~1"],
    missao: "alguém usou reset --hard e perdeu o c2. Faça main voltar para ele.",
    pronto: (r) => limpo(r) && r.s.branches.main === "c2",
    solucao: ["git reset --hard c2"],
  },
  equipe: {
    nome: "Trabalho em equipe",
    antes: ["git push -u origin main"],
    missao: "clique em Outra pessoa envia. Depois grave um commit seu e envie, sem perder o da outra pessoa.",
    pronto: (r) => limpo(r) && r.s.remoto.main === r.s.branches.main && [...r.ancestrais(r.s.branches.main)].some((id) => r.commits.get(id).quem === "colega") && [...r.ancestrais(r.s.branches.main)].filter((id) => r.commits.get(id).quem === "você").length > 1,
    solucao: ["colega", ...gravado("rodape.html", "Rodapé", "Cria o rodapé"), "git pull --rebase", "git push"],
  },
};

globalThis.preparar = (missao) => {
  const r = Repo.novo();
  for (const c of missao.antes) r.rodar(c);
  return r;
};
