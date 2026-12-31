// A situação do brinquedo, o laço que pula um item e a sala de festas. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const ESTADOS = {
    prateleira: { emprestar: "emprestado", quebrar: "conserto" },
    emprestado: { devolver: "prateleira", quebrar: "conserto" },
    conserto: { consertar: "prateleira", aposentar: "aposentado" },
    aposentado: {},
  };
  const percorrer = (titulo, copia) => ({
    titulo,
    codigo: [copia ? "percorra uma cópia da lista" : "percorra a própria lista", "olhe o item desta posição", "é o b: tire da lista", "acabou: compare o que foi visto"],
    rodar(foto) {
      const lista = ["a", "b", "c", "d"], caminho = copia ? [...lista] : lista, vistos = [];
      const ver = (linha, texto, atual) => foto(linha, texto, [
        { nome: "A lista", itens: lista.map((x) => item(x, "", x === atual ? "atual" : linha === 3 && !vistos.includes(x) ? "marcado" : "")) },
        { nome: "Vistos", itens: vistos.length ? vistos.map((x) => item(x, "", linha === 3 ? "pronto" : "")) : [item("nenhum")] },
      ], [conta("Vistos", `${vistos.length} de 4`)]);
      ver(0, "Quatro itens. O laço vai olhar todos e tirar o b no caminho.", "");
      for (let i = 0; i < caminho.length; i++) {
        const x = caminho[i];
        vistos.push(x);
        ver(1, x === "d" && !copia ? `Posição ${i + 1}: agora é o d. E o c?` : `Posição ${i + 1}: é o ${x}.`, x);
        if (x === "b") { lista.splice(lista.indexOf("b"), 1); ver(2, copia ? "O b saiu da lista. A cópia, que o laço percorre, não mudou." : "O b saiu, e todos andaram uma casa. O c caiu na posição 2, já visitada.", ""); }
      }
      ver(3, copia ? "Os quatro foram vistos, e o b saiu da lista." : "O c nunca foi visto. Nenhum erro apareceu: é por isso que engana.", "");
    },
  });
  return motor({
    estados: {
      titulo: "O que dá para fazer?",
      codigo: ["veja a situação de agora", "a ação está na lista dela: mude", "não está: recuse e diga por quê"],
      rodar(foto) {
        let estado = "prateleira";
        const ver = (linha, texto, acao) => foto(linha, texto, [
          { nome: "As situações", itens: Object.keys(ESTADOS).map((e) => item(e, "", e === estado ? "atual" : "")) },
          { nome: "Daqui, dá para", itens: Object.keys(ESTADOS[estado]).length ? Object.entries(ESTADOS[estado]).map(([a, para]) => item(a, `vai para ${para}`)) : [item("nada", "fim")] },
        ], [conta("Pedido", acao), conta("Aceito?", linha === 0 ? "–" : linha === 1 ? "sim" : "não")]);
        ver(0, "O carrinho está na prateleira. Só duas ações existem daqui.", "nenhum");
        for (const [acao, texto] of [
          ["emprestar", "Emprestado. Agora dá para devolver, e já não dá para emprestar."],
          ["quebrar", "Quebrou na casa da criança. Foi para o conserto."],
          ["emprestar", "Do conserto não se empresta. A situação não muda."],
          ["aposentar", "Não teve jeito. Aposentado, e daqui não sai nenhuma ação."],
          ["consertar", "Tarde demais. Na lista desta situação não há nada."],
        ]) {
          const proximo = Object.hasOwn(ESTADOS[estado], acao) && ESTADOS[estado][acao];
          if (proximo) estado = proximo;
          ver(proximo ? 1 : 2, texto, acao);
        }
      },
    },
    pula: percorrer("O item que ninguém viu", false),
    copia: percorrer("Percorrer uma cópia", true),
    festa: {
      titulo: "Um combinado no meio",
      codigo: ["antes da festa", "começou: o centro ajusta as três", "parabéns: o centro muda som e luz", "acabou: o centro volta tudo"],
      rodar(foto) {
        const sala = { som: "desligado", luz: "acesa", porta: "aberta" };
        const COMBINADO = [{}, { som: "alto", luz: "colorida", porta: "fechada" }, { som: "baixo", luz: "apagada" }, { som: "desligado", luz: "acesa", porta: "aberta" }];
        ["Som, luz e porta dependem umas das outras, e nenhuma conhece as outras.", "Avisaram o centro: começou. Ele muda as três peças.", "Hora do bolo. A porta não muda, e nem fica sabendo.", "Tudo volta ao começo. O combinado inteiro está num lugar só."].forEach((texto, k) => {
          Object.assign(sala, COMBINADO[k]);
          foto(k, texto, [{ nome: "O centro", itens: [item(["esperando", "começou", "parabéns", "acabou"][k])] }, { nome: "A sala", itens: Object.keys(sala).map((p) => item(p, sala[p], p in COMBINADO[k] ? "atual" : "")) }], [conta("Ligações com o centro", 3), conta("Se cada uma falasse com as outras", 3)]);
        });
      },
    },
  });
})();
