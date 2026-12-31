// O inventário da clínica: três notas, a pior manda. E a vida de uma informação. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const CUIDADO = ["livre", "comum", "reforçado", "máximo"], PERDAS = ["se vazar", "se mudarem", "se faltar"];
  const coisa = (titulo, nome, notas, porques, fim) => ({
    titulo,
    codigo: ["dê uma nota de 0 a 3 a cada perda", "a pior nota manda", "o motivo escolhe a defesa"],
    rodar(foto) {
      const ver = (l, t, k, e = "atual", cuidado = "…") => foto(l, t, [{ nome: `As notas: ${nome}`, itens: PERDAS.map((p, i) => item(p, i <= k ? `nota ${notas[i]}` : "", l === 0 ? (i === k ? "atual" : i < k ? "pronto" : "") : notas[i] === Math.max(...notas) ? "marcado" : "pronto")) }], [conta("Cuidado", cuidado)]);
      porques.forEach((p, i) => ver(0, p, i));
      const c = CUIDADO[Math.max(...notas)];
      ver(1, `A pior nota é ${Math.max(...notas)}. O cuidado é ${c}.`, 3, "marcado", c);
      ver(2, fim, 3, "marcado", c);
    },
  });
  const VIDA = [["criar", "pedir demais", "A ficha pede a profissão do dono do bicho. Ninguém usa. O que não existe não vaza."], ["levar", "grupo de mensagens", "A ficha vai pelo grupo de mensagens. Todos do grupo ficam com uma cópia."], ["usar", "tela virada", "A tela fica virada para a sala de espera. Quem espera lê."], ["guardar", "aberta a todos", "A planilha fica aberta a todos, para sempre."], ["descartar", "disco dentro", "O computador velho foi doado com o disco dentro. É a etapa mais esquecida."]];
  return motor({
    precos: coisa("A tabela de preços", "tabela de preços", [0, 2, 1], ["Se todos virem a tabela, tudo bem: ela é pública.", "Se alguém mudar um preço, a clínica cobra errado.", "Se ela faltar, dá para perguntar à Nair."], "O motivo é a mudança. A defesa é cuidar de quem pode mexer, e não esconder."),
    endereco: coisa("O endereço dos clientes", "endereço dos clientes", [3, 1, 1], ["A lista diz quem vai viajar e quando. Se vazar, a casa fica exposta.", "Um endereço errado atrapalha uma entrega.", "Se faltar, liga-se para o cliente."], "O motivo é o sigilo. A defesa é esconder: tirar a lista da parede."),
    dose: coisa("A dose dos remédios", "dose dos remédios", [1, 3, 3], ["Quem vir a dose não ganha quase nada.", "Uma dose trocada pode matar um bicho.", "Sem a dose numa emergência, ninguém trata."], "Também é máximo, por outros motivos: conferir quem muda e ter uma cópia à mão."),
    media: {
      titulo: "A média esconde",
      codigo: ["some e divida por três", "compare com a pior nota", "fique com a pior"],
      rodar(foto) {
        const n = [0, 0, 3], itens = (e) => PERDAS.map((p, i) => item(p, `nota ${n[i]}`, i === 2 ? e : ""));
        foto(0, "O telefone do plantão: não é segredo, quase não muda, mas não pode faltar.", [{ nome: "As notas", itens: itens("atual") }], [conta("Pela média", "…"), conta("Pela pior", "…")]);
        foto(1, "Pela média, (0 + 0 + 3) ÷ 3 dá 1: cuidado comum. O 3 sumiu na conta.", [{ nome: "As notas", itens: itens("marcado") }], [conta("Pela média", CUIDADO[(0 + 0 + 3) / 3]), conta("Pela pior", "…")]);
        foto(2, "Pela pior, é máximo. A defesa é simples: cole o número na parede.", [{ nome: "As notas", itens: itens("marcado") }], [conta("Pela média", CUIDADO[1]), conta("Pela pior", CUIDADO[3])]);
      },
    },
    vida: {
      titulo: "A vida da ficha",
      codigo: ["em cada etapa, procure a porta", "a última também conta"],
      rodar(foto) { VIDA.forEach(([, , t], k) => foto(k === 4 ? 1 : 0, t, [{ nome: "As etapas", itens: VIDA.map(([n, p], i) => item(n, i <= k ? p : "", i === k ? "atual" : i < k ? "pronto" : "")) }], [conta("Portas achadas", k + 1)])); },
    },
  });
})();
