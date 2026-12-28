// O texto que sobrevive, a queda, um ouvinte por letra e a cópia apagada cedo. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  return motor({
    ligacao: {
      titulo: "O filho ligou",
      codigo: ["a pessoa digita", "sai da frente: guarda no aparelho", "o sistema encerra o app", "ao abrir, procura a cópia"],
      rodar(foto) {
        let memoria = "";
        let disco = "";
        const ver = (linha, texto, vivo, estado = "", aSalvo = "sim") => foto(linha, texto, [{ nome: "Na memória do app", itens: vivo && memoria ? [item(memoria, "", linha === 0 ? "atual" : estado)] : [] }, { nome: "No aparelho", itens: disco ? [item(disco, "", linha === 1 ? "atual" : "")] : [] }], [conta("App", vivo ? "aberto" : "encerrado"), conta("Texto a salvo?", aSalvo)]);
        memoria = "peito laranja";
        ver(0, "A Dona Lina descreve a ave. O texto só existe na memória do app.", true, "", "não");
        disco = memoria;
        ver(1, "O telefone toca, e o app sai da frente. É a última chance segura de guardar.", true);
        memoria = "";
        ver(2, "Falta memória, e o sistema encerra o app. O que estava só na memória some.", false);
        memoria = disco;
        ver(3, "Ela volta. O app procura a cópia antes de mostrar a tela vazia.", true, "pronto");
      },
    },
    queda: {
      titulo: "O app quebrou",
      codigo: ["a pessoa digita mais", "pausa curta: guarda também", "o app morre sem aviso", "ao abrir, procura a cópia"],
      rodar(foto) {
        const ver = (linha, texto, memoria, disco, perdido, estado = "") => foto(linha, texto, [{ nome: "Na memória do app", itens: memoria ? [item(memoria, "", linha === 0 ? "atual" : estado)] : [] }, { nome: "No aparelho", itens: [item(disco, "", linha === 1 ? "atual" : "")] }], [conta("Perdido", perdido)]);
        const [A, B] = ["peito laranja", "peito laranja, bico curto"];
        ver(0, "Havia uma cópia guardada. Ela continua: “bico curto”.", B, A, "nada ainda");
        ver(2, "O app quebra sem passar pelo segundo plano. Ninguém guardou o resto.", "", A, "bico curto");
        ver(3, "Ao abrir, volta só o que estava guardado.", A, A, "bico curto", "marcado");
        ver(1, "Do outro jeito: uma pausa na digitação já guarda.", B, B, "nada");
        ver(2, "O app quebra de novo, no mesmo ponto.", "", B, "nada");
        ver(3, "E o texto volta inteiro. Só se perderia o que veio depois da última pausa.", B, B, "nada", "pronto");
      },
    },
    ouvintes: {
      titulo: "Um ouvinte por letra",
      codigo: ["a cada letra, um ouvinte novo", "return () => escuta.remove()", "ao sair, cada ouvinte guarda"],
      rodar(foto) {
        const ver = (linha, texto, guardam, estado = "") => foto(linha, texto, [{ nome: "Ouvintes ligados", itens: guardam.map((t, i) => item(`guarda “${t}”`, "", i < guardam.length - 1 ? "marcado" : estado)) }], [conta("Gravações ao sair", guardam.length)]);
        ver(0, "A pessoa digita a letra “s”. Um ouvinte espera o app sair da frente para guardar.", ["s"], "atual");
        ver(0, "Digita “o” e “c”. O efeito roda a cada letra, e cada vez liga mais um.", ["s", "so", "soc"], "atual");
        ver(2, "Ao sair, os três gravam. Se um antigo terminar por último, fica o texto velho.", ["s", "so", "soc"]);
        ver(1, "Com o return, o ouvinte antigo é desligado antes de ligar o novo. Sobra um.", ["soc"], "pronto");
      },
    },
    cedo: {
      titulo: "Apagar cedo demais",
      codigo: ["envia o texto", "apaga a cópia", "o servidor confirma"],
      rodar(foto) {
        const ver = (linha, texto, copia, servidor, situacao, estado = "") => foto(linha, texto, [{ nome: "Cópia no aparelho", itens: copia ? [item(copia, "", estado)] : [] }, { nome: "No servidor", itens: servidor ? [item(servidor, "", "pronto")] : [] }], [conta("O texto existe?", situacao)]);
        const T = "peito laranja";
        ver(0, "O texto parte para o servidor. O sinal está fraco.", T, "", "sim");
        ver(1, "O app apaga a cópia logo, e o envio falha. O texto não está em lugar nenhum.", "", "", "não");
        ver(0, "Do outro jeito: a cópia fica até a resposta. O envio falha, e ela ainda está ali.", T, "", "sim", "pronto");
        ver(2, "Na segunda tentativa, o servidor confirma. Agora existe lá.", T, T, "sim");
        ver(1, "Só então a cópia sai do aparelho.", "", T, "sim");
      },
    },
  });
})();
