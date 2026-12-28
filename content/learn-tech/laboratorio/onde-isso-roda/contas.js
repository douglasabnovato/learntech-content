// Máquinas e caminhos da casa de sementes: derrube um e veja que tarefas param. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta, mapa } = Passos;
  const LUGARES = { celular: [50, 30], balcão: [50, 110], servidor: [160, 70], banco: [280, 30], mensagens: [265, 110] };
  const RUAS = [["celular", "servidor"], ["balcão", "servidor"], ["servidor", "banco"], ["servidor", "mensagens"]];
  const TAREFAS = { "ver o catálogo": ["celular", "servidor", "banco"], emprestar: ["balcão", "servidor", "banco"], avisar: ["servidor", "banco", "mensagens"] };
  const cena = (titulo, { no = "", rua = "", copia = false }, textos, linhas) => ({
    titulo,
    codigo: linhas ?? ["escolha as tarefas que importam", "derrube uma parte", "siga o caminho de cada tarefa", "conte o que parou"],
    rodar(foto) {
      const feitas = {};
      let k = 0, caiu = false;
      const ruas = () => RUAS.filter(([a]) => !(caiu && a === rua));
      const liga = (a, b) => ruas().some((r) => r.includes(a) && r.includes(b));
      const passa = (t) => (copia && t === "emprestar" ? true : TAREFAS[t].every((n) => !(caiu && n === no)) && TAREFAS[t].every((n) => n === "servidor" || liga(n, "servidor")));
      const ver = (linha, tarefa) => {
        const caminho = tarefa ? (copia && tarefa === "emprestar" ? ["balcão"] : TAREFAS[tarefa]) : [];
        const marcas = Object.fromEntries(Object.keys(LUGARES).map((n) => [n, caiu && n === no ? "marcado" : caminho.includes(n) ? "atual" : ""]));
        const d = mapa(LUGARES, ruas(), 138, marcas, (a, b) => (caminho.includes(a) && caminho.includes(b) ? "usada" : ""), (n) => (caiu && n === no ? "caiu" : copia && n === "balcão" ? "+ cópia" : ""));
        const descricao = `Quem fala com quem: ${ruas().map(([a, b]) => `${a} e ${b}`).join("; ")}.${caiu ? (no ? ` Caiu: ${no}.` : ` Sem o caminho entre ${rua} e servidor.`) : ""}`;
        foto(linha, textos[k++], [{ nome: "As tarefas", itens: Object.keys(TAREFAS).map((t) => item(t, feitas[t] ?? "", feitas[t] === "parou" ? "marcado" : feitas[t] ? "pronto" : "")) }], [conta("Funcionam", caiu && Object.keys(feitas).length < 3 ? "…" : Object.keys(TAREFAS).filter(passa).length)], { ...d, descricao });
      };
      ver(0);
      caiu = true;
      ver(1);
      for (const t of Object.keys(TAREFAS)) {
        feitas[t] = passa(t) ? "funciona" : "parou";
        ver(2, t);
      }
      ver(3);
    },
  });
  return motor({
    banco: cena("Caiu o banco", { no: "banco" }, ["Cinco máquinas e quatro caminhos. As três tarefas funcionam.", "O banco caiu. Antes de seguir: quais tarefas passam por ele?", "Ver o catálogo vai do celular ao banco. Parou.", "Emprestar também guarda no banco. Parou.", "O aviso lê no banco quem está perto do prazo. Parou.", "Tudo parou. Esta máquina é a primeira candidata a ter um par."]),
    mensagens: cena("Caíram as mensagens", { no: "mensagens" }, ["O serviço de mensagens é de outra empresa.", "Ele caiu, e não há o que consertar daqui.", "Ver o catálogo não passa por ele. Funciona.", "Emprestar também não. Funciona, desde que não espere pelo aviso.", "Avisar precisa dele. Parou.", "Só o aviso parou, e ele pode esperar numa fila."]),
    internet: cena("Caiu a internet da sede", { rua: "balcão" }, ["Sábado de feira. Tudo ligado.", "Sumiu um caminho, e nenhuma máquina. O balcão está aceso, e não alcança o servidor.", "O celular do sócio usa a rede dele. Funciona.", "Emprestar sai do balcão e não chega ao servidor. Parou.", "O servidor continua no ar, longe da sede. O aviso funciona.", "Só parou a tarefa que não podia parar no sábado."]),
    copia: cena("Com a cópia do dia", { rua: "balcão", copia: true }, ["O balcão ganhou o programa e uma cópia desta manhã: catálogo, sócios e empréstimos abertos.", "A internet da sede caiu outra vez.", "Ver o catálogo pelo celular não mudou.", "Emprestar agora se resolve no balcão: usa a cópia, anota e manda depois.", "O aviso também não mudou.", "Nada parou. O preço: com dois balcões, o mesmo pacote poderia sair duas vezes."]),
  });
})();
