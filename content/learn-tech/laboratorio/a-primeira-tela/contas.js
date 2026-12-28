// O total que discorda, a ação que vira estado, a mesma lista e o botão sem nome. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const plural = (n, nome) => `${n} ${nome}${n === 1 ? "" : "s"}`;
  return motor({
    contador: {
      titulo: "O número que não muda",
      codigo: ["a lista guarda o que foi visto", "o contador guarda o total", "a tela mostra o contador", "a tela mostra o tamanho da lista"],
      rodar(foto) {
        const ver = (linha, texto, lista, contador, tela, estado = "") => foto(linha, texto, [{ nome: "A lista", itens: lista.map((a, i) => item(a, "", linha === 0 && i === 3 ? "atual" : "")) }, { nome: "A tela mostra", itens: [item(tela, "", estado)] }], [conta("Na lista", lista.length), conta("No contador", contador)]);
        const TRES = ["sabiá", "sabiá", "tucano"];
        const QUATRO = [...TRES, "garça"];
        ver(1, "Três pássaros. A lista e o contador guardam a mesma coisa, e concordam.", TRES, 3, "3 pássaros");
        ver(0, "O Téo toca em “garça”. A lista cresceu, e ninguém mexeu no contador.", QUATRO, 3, "3 pássaros");
        ver(2, "A tela lê o contador. Quatro na lista, e “3 pássaros” na tela.", QUATRO, 3, "3 pássaros", "marcado");
        ver(3, "Sem contador nenhum, a tela calcula o total pela lista. Os dois não têm como discordar.", QUATRO, "não há", "4 pássaros", "pronto");
      },
    },
    acao: {
      titulo: "O toque vira ação",
      codigo: ["estado = o que foi visto", "vi: lista nova, com mais um", "errei: lista nova, sem o último", "tela = conta sobre o estado"],
      rodar(foto) {
        const mudar = (vistos, acao) => (acao === "errei" ? vistos.slice(0, -1) : [...vistos, acao]);
        let vistos = [];
        const ver = (linha, texto) => foto(linha, texto, [{ nome: "O estado", itens: vistos.map((a, i) => item(a, "", linha === 1 && i === vistos.length - 1 ? "atual" : "")) }], [conta("Pássaros", vistos.length), conta("Espécies", new Set(vistos).size)]);
        ver(0, "O estado começa vazio. O que a tela mostra sai dele.");
        vistos = mudar(vistos, "sabiá");
        ver(1, "Um toque em “sabiá”. O toque não mexe na tela: ele muda o estado.");
        vistos = mudar(vistos, "sabiá");
        ver(1, "Outro sabiá. Os pássaros sobem, e as espécies não.");
        vistos = mudar(vistos, "tucano");
        ver(1, "Um tucano. Agora sobem os dois.");
        vistos = mudar(vistos, "errei");
        ver(2, "“Errei”. O último sai, e os dois números se acertam sozinhos.");
      },
    },
    mesma: {
      titulo: "A mesma lista ou outra?",
      codigo: ["o React compara antes e depois", "vistos.push(ave)", "[...vistos, ave]"],
      rodar(foto) {
        const ver = (linha, texto, antes, depois, tela, estado, redesenha) => foto(linha, texto, [{ nome: "Antes e depois", itens: [item(antes, "antes"), item(depois, "depois", linha ? "atual" : "")] }, { nome: "A tela mostra", itens: [item(tela, "", estado)] }], [conta("Redesenha?", redesenha)]);
        ver(0, "A lista A tem 2 pássaros, e a tela também. O React compara a lista de antes com a de depois.", "lista A", "lista A", "2 pássaros", "", "não");
        ver(1, "O push põe mais um dentro da lista A. É a mesma lista: para o React, nada mudou.", "lista A", "lista A", "2 pássaros", "marcado", "não");
        ver(2, "Copiar cria a lista B, com 3. É outra: o React redesenha.", "lista A", "lista B", plural(3, "pássaro"), "pronto", "sim");
      },
    },
    ouvir: {
      titulo: "O que se ouve",
      codigo: ["botão só com desenho", "accessibilityLabel", "texto dentro do botão"],
      rodar(foto) {
        const ver = (linha, texto, botao, fala, estado, serve) => foto(linha, texto, [{ nome: "Na tela", itens: [item(botao)] }, { nome: "O leitor fala", itens: [item(fala, "", estado)] }], [conta("Dá para saber o que faz?", serve)]);
        ver(0, "Um botão com o desenho de uma lixeira. Quem não vê ouve só que é um botão.", "🗑", "botão", "marcado", "não");
        ver(1, "Com um rótulo que diz a ação, a pessoa sabe o que vai acontecer.", "🗑", "apagar a última anotação, botão", "pronto", "sim");
        ver(2, "Quando há texto dentro, o rótulo sai dele. A ordem e as palavras exatas variam entre leitores.", "Vi um sabiá", "Vi um sabiá, botão", "pronto", "sim");
      },
    },
  });
})();
