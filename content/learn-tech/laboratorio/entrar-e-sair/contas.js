// O crachá em cada pedido, o crachá plantado, a mensagem que conta demais e quem pode o quê. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  return motor({
    cracha: {
      titulo: "A senha uma vez só",
      codigo: ["cadastro: guarda o resumo", "entrada: confere e dá um crachá", "cada pedido: mostra o crachá", "saída: rasga o crachá"],
      rodar(foto) {
        const ver = (linha, texto, nav, serv, estadoN = "", estadoS = "") => foto(linha, texto, [{ nome: "O navegador guarda", itens: nav ? [item(nav, "", estadoN)] : [] }, { nome: "O servidor guarda", itens: serv.map((s, i) => item(s, "", i === serv.length - 1 ? estadoS : "")) }], [conta("Crachás que o servidor conhece", serv.length - 1)]);
        ver(0, "A Ana cria a conta. O servidor guarda só o resumo da senha.", "", ["resumo da senha"], "", "atual");
        ver(1, "Ela entra. O servidor confere e sorteia um crachá. (Os números aqui são inventados.)", "crachá 7c1e", ["resumo da senha", "7c1e é a Ana"], "atual", "atual");
        ver(2, "Nos próximos pedidos, o navegador só mostra o crachá. A senha não viaja mais.", "crachá 7c1e", ["resumo da senha", "7c1e é a Ana"], "atual");
        ver(3, "Ela sai. O servidor esquece o crachá.", "", ["resumo da senha"]);
        ver(2, "Quem tinha copiado o 7c1e tenta usar. O servidor não o conhece mais.", "crachá 7c1e", ["resumo da senha"], "marcado");
      },
    },
    plantado: {
      titulo: "O crachá plantado",
      codigo: ["um crachá já existe antes da entrada", "a pessoa entra com ele", "entra, e o crachá é trocado"],
      rodar(foto) {
        const ver = (linha, texto, ana, estranho, vale, estado = "") => foto(linha, texto, [{ nome: "Quem tem o quê", itens: [item("Ana", ana, linha ? "atual" : ""), item("um estranho", estranho, estado)] }, { nome: "O servidor aceita", itens: [item(vale)] }], [conta("O estranho entra como Ana", linha === 1 ? "sim" : "não")]);
        ver(0, "Um estranho dá um jeito de a Ana usar um crachá que ele já conhece: o A.", "crachá A", "crachá A", "A: ninguém ainda");
        ver(1, "Ela entra, e o servidor continua com o A. O estranho agora também é a Ana.", "crachá A", "crachá A", "A: é a Ana", "marcado");
        ver(2, "Com session_regenerate_id, a entrada sorteia outro, e o A deixa de valer.", "crachá B", "crachá A", "B: é a Ana");
        ver(2, "O estranho mostra o A, e o servidor não o conhece. O modo estrito recusa número que ele não criou.", "crachá B", "não entra", "B: é a Ana", "pronto");
      },
    },
    mensagem: {
      titulo: "O que a recusa conta",
      codigo: ["mensagens diferentes", "a mesma mensagem", "a mesma mensagem e o mesmo tempo"],
      rodar(foto) {
        const ver = (linha, texto, a, b, descobre) => foto(linha, texto, [{ nome: "O estranho tenta", itens: [item("ana@…", a, descobre === "sim" ? "marcado" : ""), item("bia@…", b, descobre === "sim" ? "marcado" : "")] }], [conta("Descobre quem tem conta?", descobre)]);
        ver(0, "A Ana tem conta, e a Bia não. As duas tentativas falham, e as respostas contam a diferença.", "senha errada", "e-mail não existe", "sim");
        ver(1, "Uma frase só para os dois casos. Parece resolvido.", "não conferem", "não conferem", "?");
        ver(1, "Mas o relógio conta: o resumo é lento e só foi feito para a Ana. (Tempos inventados.)", "em 200 ms", "em 5 ms", "sim");
        ver(2, "Gere um resumo também quando a conta não existe. As duas demoram parecido.", "em 200 ms", "em 200 ms", "não");
      },
    },
    pode: {
      titulo: "Quem é e o que pode",
      codigo: ["tem crachá? quem é?", "pode fazer isso?", "faz"],
      rodar(foto) {
        const ver = (linha, texto, quem, papel, acao, resposta, estado = "") => foto(linha, texto, [{ nome: "O pedido", itens: [item(quem, papel, linha === 0 ? "atual" : ""), item(acao, "", linha === 1 ? "atual" : "")] }, { nome: "O servidor", itens: resposta ? [item(resposta, "", estado)] : [] }], [conta("Aprovado", resposta === "aprovado" ? "sim" : "não")]);
        ver(0, "Sem crachá, o servidor manda para a página de entrar.", "ninguém", "sem crachá", "aprovar aviso", "vá entrar", "marcado");
        ver(0, "Se um dia os visitantes tiverem conta: o Beto entrou, e o servidor sabe quem é. Falta saber o que ele pode.", "Beto", "visitante", "aprovar aviso", "");
        ver(1, "Beto não cuida do mural. A página nem mostra o botão, mas ele mandou o pedido por fora. Recusado.", "Beto", "visitante", "aprovar aviso", "não pode", "marcado");
        ver(2, "A Ana cuida do mural: o mesmo pedido passa. A conferência é no servidor, em cada ação.", "Ana", "cuida do mural", "aprovar aviso", "aprovado", "pronto");
      },
    },
  });
})();
