// Quatro caminhos para o aviso, o que derruba cada um e a ordem da fila. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const CAMINHOS = [["mensagem", ["energia", "internet"]], ["página", ["energia", "internet"]], ["rádio a pilha", ["quem fala no rádio"]], ["bater na porta", ["quem vai à rua"]]];
  const corte = (titulo, abertura, faltas, fim) => ({
    titulo,
    codigo: ["risque uma coisa", "derrube quem depende dela", "conte o que ficou de pé"],
    rodar(foto) {
      const sem = [];
      const ver = (l, t, n = "…") => foto(l, t, [{ nome: "Caminhos do aviso", itens: CAMINHOS.map(([c, d]) => { const caiu = d.some((x) => sem.includes(x)); return item(c, caiu ? "caiu" : "de pé", caiu ? "marcado" : l === 2 ? "pronto" : ""); }) }], [conta("Faltou", sem.join(" e ") || "nada"), conta("De pé", n)]);
      ver(0, abertura);
      for (const [f, fala] of faltas) { sem.push(f); ver(1, fala); }
      const vivos = CAMINHOS.filter(([, d]) => !d.some((x) => sem.includes(x)));
      ver(2, fim, `${vivos.length} de ${CAMINHOS.length}`);
    },
  });
  const fila = (titulo, abertura, passos) => ({
    titulo,
    codigo: ["a fila solta 5 por segundo", "conte quantas já saíram", "as 80 da Rua de Baixo saíram todas?"],
    rodar(foto) {
      const ver = (l, t, s, baixo) => foto(l, t, [{ nome: "Mensagens", itens: [item(`${5 * s}`, "saíram", s ? "pronto" : ""), item(`${600 - 5 * s}`, "na fila", s < 120 ? "atual" : "")] }], [conta("Segundos", s), conta("Rua de Baixo", baixo)]);
      ver(0, abertura, 0, "…");
      for (const [l, t, s, b] of passos) ver(l, t, s, b);
    },
  });
  return motor({
    energia: corte("Caiu a energia", "Quatro caminhos para avisar. A energia do bairro cai. Quantos sobram?", [["energia", "A mensagem e a página dependem dela. Caem as duas, juntas."]], "Pareciam dois caminhos e, sem energia, eram um. O rádio a pilha falha por outro motivo."),
    internet: corte("Caiu só a internet", "A luz continua acesa, e a internet para. O que cai?", [["internet", "De novo a mensagem e a página. As duas dependem das mesmas coisas."]], "Outro computador não ajudaria: ele usaria a mesma internet."),
    duas: corte("Duas faltas juntas", "No pior dia, falta mais de uma coisa. Que caminhos vão restar?", [["energia", "Primeiro, a energia. Caem a mensagem e a página."], ["quem fala no rádio", "E a pessoa do rádio não chegou. O rádio funciona, mas ninguém fala nele."]], "Sobrou bater na porta. Gente também é parte do que precisa estar de pé."),
    cadastro: fila("Por ordem de cadastro", "São 600 mensagens. As 80 da Rua de Baixo estão espalhadas. Quando sai a última delas?", [[1, "Em 16 segundos saíram 80. Mas são de ruas misturadas.", 16, "algumas"], [1, "Um minuto: metade da fila.", 60, "algumas"], [2, "A última do cadastro é da Rua de Baixo. Ela esperou 120 segundos.", 120, "todas, em 120 s"]]),
    perigo: fila("Primeiro quem corre risco", "A mesma fila, o mesmo serviço. Só a ordem muda: a Rua de Baixo vai na frente.", [[2, "80 ÷ 5 = 16. Em 16 segundos, todas as da Rua de Baixo já saíram.", 16, "todas, em 16 s"], [1, "As outras ruas seguem na fila, como antes.", 60, "todas, em 16 s"], [1, "A fila inteira ainda leva 120 segundos. Nada foi comprado. Falta só o tempo de cada uma chegar.", 120, "todas, em 16 s"]]),
  });
})();
