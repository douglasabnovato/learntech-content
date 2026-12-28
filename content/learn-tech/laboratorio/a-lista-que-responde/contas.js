// Procurar num vetor, dois nomes para a mesma lista, ordenar números como texto e o botão que erra de item. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const AVISOS = [
    { id: 1, nome: "Guarda-chuva", lugar: "Praça" },
    { id: 2, nome: "Chaves", lugar: "Padaria" },
    { id: 3, nome: "Óculos", lugar: "Praça" },
  ];
  const simples = (t) => t.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();
  const procurar = (texto) => AVISOS.filter((a) => simples(`${a.nome} ${a.lugar}`).includes(simples(texto)));
  return motor({
    busca: {
      titulo: "A lista que encolhe",
      codigo: ["o vetor guarda tudo", "a pessoa digita", "o filter devolve outra lista", "a tela é desenhada de novo"],
      rodar(foto) {
        const ver = (linha, texto, busca) => {
          const achou = procurar(busca);
          foto(linha, texto, [{ nome: "O vetor", itens: AVISOS.map((a) => item(a.nome, a.lugar)) }, { nome: "A tela", itens: achou.length ? achou.map((a) => item(a.nome, a.lugar, "atual")) : [item(`Nada com “${busca}”`, "", "marcado")] }], [conta("Digitado", busca || "nada"), conta("Achados", achou.length)]);
        };
        ver(0, "Nada digitado: a tela mostra o vetor inteiro.", "");
        ver(2, "Digitou praca, sem cedilha. A busca tira os acentos dos dois lados, e acha dois.", "praca");
        ver(2, "Com OCULOS em maiúsculas, também acha.", "OCULOS");
        ver(3, "Bola não existe. O vazio também se desenha: diga o que foi procurado.", "bola");
        ver(3, "Apagou tudo, e a lista voltou. O vetor nunca mudou; só a tela.", "");
      },
    },
    nomes: {
      titulo: "Dois nomes, uma lista",
      codigo: ["const lista = avisos", "lista.push('Boné')", "const copia = [...avisos]", "copia.push('Bola')"],
      rodar(foto) {
        const ver = (linha, texto, a, outro, b, novo = "") => foto(linha, texto, [{ nome: "avisos", itens: a.map((n) => item(n, "", n === novo ? "atual" : "")) }, { nome: outro, itens: b.map((n) => item(n, "", n === novo ? "atual" : "")) }], [conta("Itens em avisos", a.length)]);
        const base = ["Chaves", "Óculos"];
        ver(0, "Parece uma cópia, e não é: são dois nomes para a mesma lista.", base, "lista", base);
        ver(1, "Pôr o Boné em lista pôs também em avisos.", [...base, "Boné"], "lista", [...base, "Boné"], "Boné");
        ver(2, "Os três pontos abrem a lista antiga dentro de uma nova. Agora são duas.", [...base, "Boné"], "copia", [...base, "Boné"]);
        ver(3, "A Bola entrou só na cópia. A antiga continua lá, para comparar ou desfazer.", [...base, "Boné"], "copia", [...base, "Boné", "Bola"], "Bola");
      },
    },
    ordenar: {
      titulo: "O 10 antes do 9",
      codigo: ["[10, 9, 1].sort()", "compara como texto: '10' e '9'", ".sort((a, b) => a - b)"],
      rodar(foto) {
        const ver = (linha, texto, lista, estado = "") => foto(linha, texto, [{ nome: "A lista", itens: lista.map((n) => item(String(n), "", estado)) }], [conta("Do menor ao maior", estado === "pronto" ? "sim" : "não")]);
        ver(0, "Três números para ordenar. Como você acha que o sort, sozinho, vai deixar?", [10, 9, 1]);
        ver(1, "Ele compara como texto, letra por letra. O “1” de 10 vem antes do “9”.", [10, 9, 1].sort(), "marcado");
        ver(2, "Diga como comparar: a menos b. Se der negativo, o a vem primeiro.", [10, 9, 1].sort((a, b) => a - b), "pronto");
      },
    },
    posicao: {
      titulo: "O botão errou de item",
      codigo: ["a tela mostra a busca “praça”", "botão guarda a posição", "botão guarda o id"],
      rodar(foto) {
        const tela = procurar("praça");
        const ver = (linha, texto, certo, tocado = -1) => foto(linha, texto, [{ nome: "O vetor", itens: AVISOS.map((a, i) => item(a.nome, `posição ${i}, id ${a.id}`, i === tocado ? (certo ? "pronto" : "marcado") : "")) }, { nome: "A tela", itens: tela.map((a, i) => item(a.nome, `posição ${i}`, i === 1 && linha ? "atual" : "")) }], [conta("Foi devolvido", tocado < 0 ? "?" : AVISOS[tocado].nome)]);
        ver(0, "A busca deixou dois na tela. A pessoa vai marcar os óculos como devolvidos.", true);
        ver(1, "O botão guardou a posição 1 da tela. No vetor, a posição 1 é outra coisa: as chaves.", false, 1);
        ver(2, "O id não muda quando se filtra nem quando se ordena. Com ele, o botão acerta.", true, AVISOS.findIndex((a) => a.id === tela[1].id));
      },
    },
  });
})();
