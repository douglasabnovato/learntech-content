// Quatro pedidos atravessam a porta, as camadas e o repositório, com o código de verdade do capítulo. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const CAMADAS = ["registro", "entrada", "rotas", "serviço", "repositório"];
  const pedido = (titulo, p, textos, trocada = false) => ({
    titulo,
    codigo: trocada ? ["entrada: a pessoa entrou?", "registro: anote a resposta", "rotas: quem cuida deste endereço?", "serviço: a regra deixa?", "repositório: guarde"] : ["registro: anote a resposta ao sair", "entrada: a pessoa entrou?", "rotas: quem cuida deste endereço?", "serviço: a regra deixa?", "repositório: guarde"],
    rodar(foto) {
      const ordem = trocada ? ["entrada", "registro", ...CAMADAS.slice(2)] : CAMADAS;
      const linhas = ["pipa"], registro = [], passou = [];
      let k = 0, parou = "";
      const ver = (camada, texto, estado, resposta) => foto(ordem.indexOf(camada), texto, [
        { nome: "O caminho", itens: ordem.map((c) => item(c, c === parou ? "parou aqui" : "", c === camada && c !== parou ? estado : c === parou ? "marcado" : passou.includes(c) ? "pronto" : "")) },
        { nome: "Reservados", itens: linhas.map((l) => item(l)) },
      ], [conta("Resposta", resposta ?? "…"), conta("Linhas no registro", registro.length)]);
      const anda = (camada) => { ver(camada, textos[k++], "atual"); passou.push(camada); };
      const barra = (camada, status) => { parou = camada; ver(camada, textos[k++], "marcado", status); return status; };
      const repositorio = () => { linhas.push(p.brinquedo); anda("repositório"); return 201; };
      const servico = () => (linhas.includes(p.brinquedo) ? barra("serviço", 409) : (anda("serviço"), repositorio()));
      const rotas = () => (p.caminho !== "/reservas" ? barra("rotas", 404) : (anda("rotas"), servico()));
      const anotar = (proximo) => () => { anda("registro"); const r = proximo(); registro.push(r); return r; };
      const exigir = (proximo) => () => (p.pessoa ? (anda("entrada"), proximo()) : barra("entrada", 401));
      const status = (trocada ? exigir(anotar(rotas)) : anotar(exigir(rotas)))();
      ver(trocada ? "entrada" : "registro", textos[k], "atual", status);
    },
  });
  return motor({
    certo: pedido("Bia reserva o urso", { pessoa: "Bia", caminho: "/reservas", brinquedo: "urso" }, ["Todo pedido entra pela mesma porta. O registro deixa passar e espera a volta.", "Bia entrou no sistema. Pode seguir.", "O endereço é o de reservas. O controlador chama o serviço.", "O urso está livre. A regra não sabe que existe uma página.", "Guardado. O repositório não pergunta por quê.", "Na volta, o registro anota 201: reserva criada."]),
    semEntrada: pedido("Sem entrar", { caminho: "/reservas", brinquedo: "urso" }, ["O pedido chegou, e ninguém disse quem é.", "Barrado: 401. Nenhuma página precisa lembrar disso.", "O registro anotou também o pedido recusado."]),
    repetido: pedido("A pipa já tem dono", { pessoa: "Bia", caminho: "/reservas", brinquedo: "pipa" }, ["Entra pela mesma porta.", "Bia entrou no sistema.", "O endereço existe.", "A pipa já está reservada: 409. Quem sabe disso é o serviço, e não a página.", "O registro anota 409. Nada mudou no repositório."]),
    errado: pedido("Endereço que não existe", { pessoa: "Bia", caminho: "/segredos" }, ["Entra pela mesma porta.", "Bia entrou no sistema.", "Nenhuma rota cuida deste endereço: 404.", "O registro anota 404. O serviço nem foi chamado."]),
    trocada: pedido("E se trocar a ordem?", { caminho: "/reservas", brinquedo: "urso" }, ["A entrada passou para a frente do registro. O pedido foi barrado: 401.", "Desta vez, ninguém anotou a tentativa. A ordem dos elos muda o que se sabe."], true),
  });
})();
