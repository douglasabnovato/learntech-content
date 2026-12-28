// Ler um endereço: cortar o que não conta até sobrar o dono. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const le = (titulo, e, abertura, fim) => ({
    titulo,
    codigo: ["tire o https:// do começo", "pare na primeira /, ? ou #", "há @? vale o que vem após o último", "há : e número? é só a porta", "do fim: 2 nomes (3 em .com.br)"],
    rodar(foto) {
      const resto = e.replace("https://", ""), c = resto.search(/[/?#]/), caminho = resto.slice(c), frente = resto.slice(0, c), a = frente.lastIndexOf("@");
      const antes = a >= 0 ? frente.slice(0, a + 1) : "", comPorta = frente.slice(a + 1), [host, porta] = comPorta.split(":"), partes = host.split("."), dono = partes.slice(-2).join("."), sub = partes.slice(0, -2).join(".");
      const P = [["https://", 0], [antes, 2], ...(sub ? [[`${sub}.`, 4]] : []), [dono, 9], [porta ? `:${porta}` : "", 3], [caminho, 1]].filter(([x]) => x);
      const ver = (l, t, r = "…", passo = l) => foto(l, t, [{ nome: "O endereço, em pedaços", itens: P.map(([x, k]) => item(x, k === 9 && passo === 4 ? "o dono" : k <= passo && ordem(k) <= ordem(passo) ? "não conta" : "", k === 9 && passo === 4 ? "pronto" : k === l && passo === l ? "atual" : "")) }], [conta("Dono", r)]);
      const ordem = (k) => k;
      foto(0, abertura, [{ nome: "O endereço, em pedaços", itens: P.map(([x]) => item(x, "", "")) }], [conta("Dono", "…")]);
      ver(0, "O https:// diz que a conversa vai cifrada. Não diz se o dono é honesto.");
      ver(1, `O nome do site termina na primeira barra. ${caminho} não conta.`);
      ver(2, antes ? `Há um @. O que vem antes dele é enfeite: ${antes}` : "Não há @. Nada a cortar aqui.");
      if (porta) ver(3, `O :${porta} é a porta do servidor. Não faz parte do nome.`);
      ver(4, fim(dono, sub), dono);
    },
  });
  return motor({
    simples: le("Um endereço comum", "https://registro.example/boleto", "O boleto do domínio chegou com este endereço. De quem ele é?", (d) => `Sobraram dois nomes. O dono é ${d}.`),
    arroba: le("Um @ no meio", "https://registro.example@pagamento-dominios.example/boleto", "O começo é conhecido: registro.example. O dono é ele?", (d) => `O dono é ${d}. O nome conhecido estava no começo, onde o olho para.`),
    comprido: le("O nome no começo", "https://registro.example.seguro-cliente.example/entrar", "De novo, começa com registro.example. E agora?", (d) => `Lendo do fim, o dono é ${d}. O resto, ele inventa como quiser.`),
    ajuda: le("Ajuda na frente", "https://ajuda.registro.example:8443/entrar", "Este começa com outra palavra e tem um número no meio. É falso?", (d) => `O dono é ${d}. A palavra ajuda é uma parte do site dele.`),
    irmao: {
      titulo: "O irmão com pressa",
      codigo: ["pede dinheiro, senha ou mudança?", "confirme por outro caminho", "só depois, decida"],
      rodar(foto) {
        const S = ["pede dinheiro", "tem pressa", "número novo"];
        const ver = (l, t, n, c = [], r = "…") => foto(l, t, [{ nome: "Os sinais", itens: S.map((s, i) => item(s, i < n ? "sim" : "", i < n ? "marcado" : "")) }, { nome: "Os caminhos", itens: c }], [conta("Decisão", r)]);
        ver(0, "A foto é a do irmão da Nair. Ele pede um pagamento até as 14h.", 1);
        ver(0, "Pede dinheiro, tem pressa e o número é novo. São três sinais. Ainda falta conferir.", 3);
        ver(1, "Ligar para o número que veio na mensagem não vale: quem atende é quem escreveu.", 3, [item("número novo", "não vale", "marcado")]);
        ver(1, "Nair liga para o número antigo, que ela já tinha.", 3, [item("número novo", "não vale", "marcado"), item("número antigo", "ligando", "atual")]);
        ver(2, "O irmão atende e não sabe de nada. Fim do golpe.", 3, [item("número novo", "não vale", "marcado"), item("número antigo", "atendeu", "pronto")], "não paga");
      },
    },
  });
})();
