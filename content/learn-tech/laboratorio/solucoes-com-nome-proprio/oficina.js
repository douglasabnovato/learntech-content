// As cenas desta demonstração: a regra na tabela, três ouvintes, a tradução na porta e o ouvinte que nunca sai.
globalThis.Oficina = Memoria({
  estrategia: {
    titulo: "A regra fica na tabela",
    codigo: ["const regras = {", "  comum: (dias) => dias * 2,", "  socio: (dias) => dias,", "  escola: () => 0,", "};", "const regra = regras[tipo];", "if (!regra) throw new Error(tipo);", "return regra(dias);"],
    rodar(m, foto) {
      const regras = { comum: (d) => d * 2, socio: (d) => d, escola: () => 0 };
      const v = m.variaveis;
      const t = m.criar("regras", { comum: "dias × 2", socio: "dias", escola: "zero" }).campos;
      foto(0, "Cada tipo de pessoa tem a sua regra, num lugar só.", { olha: ["1"] });
      v.dias = 5;
      for (const [tipo, linha] of [["comum", 1], ["socio", 2], ["escola", 3]]) {
        v.tipo = tipo;
        v.multa = regras[tipo](5);
        foto(linha, "Quem cobra não sabe qual regra usou. Só pede uma.", { muda: ["tipo", "multa"], olha: ["dias", `1.${tipo}`] });
      }
      v.tipo = "visitante";
      v.multa = undefined;
      foto(6, "O tipo não existe: um erro claro. Cobrar zero esconderia o defeito.", { muda: ["tipo", "multa"], olha: ["1"] });
      t.visitante = "dias × 3";
      v.multa = 15;
      foto(7, "Tipo novo, uma linha nova na tabela. Quem cobra não mudou.", { muda: ["1.visitante", "multa"], olha: ["tipo"] });
    },
  },
  observador: {
    titulo: "Avisar sem conhecer",
    codigo: ["avisos.ouvir(filaDeEspera)", "avisos.ouvir(painel)", "avisos.ouvir(historico)", "avisos.avisar(\"voltou\")", "  try { f(fato); }", "  catch (e) { erros.push(e); }"],
    rodar(m, foto) {
      const v = m.variaveis;
      const nomes = ["fila de espera", "painel", "histórico"];
      v.ouvintes = 0;
      const o = m.criar("Ouvintes", {}).campos;
      nomes.forEach((nome, i) => {
        o[nome] = "escutando";
        v.ouvintes += 1;
        foto(i, i === 0 ? "Quem quer saber se inscreve." : "Mais um. O empréstimo não foi mexido.", { muda: ["ouvintes", `1.${nome}`] });
      });
      Object.assign(v, { fato: "furadeira voltou", erros: 0 });
      foto(3, "A furadeira volta. Um aviso só, para quem estiver escutando.", { muda: ["fato"], olha: ["ouvintes"] });
      o["fila de espera"] = "avisou a Rita";
      foto(4, "O primeiro faz o que sabe fazer.", { muda: ["1.fila de espera"], olha: ["fato"] });
      o.painel = "quebrou";
      v.erros = 1;
      foto(5, "O painel está com defeito. O erro é guardado, e o aviso continua.", { muda: ["1.painel", "erros"] });
      o["histórico"] = "anotou";
      foto(4, "O defeito de um não calou o outro.", { muda: ["1.histórico"], olha: ["1.painel"] });
    },
  },
  adaptador: {
    titulo: "Traduzir na porta",
    codigo: ["enviar({ para, texto })", "carteiro.postMessage(para, {", "  body: texto, kind: \"plain\" })", "# trocou o serviço", "outro.send({ to: para, msg: texto })", "# no teste", "anotados.push({ para, texto })"],
    rodar(m, foto) {
      m.criar("O nosso sistema", { para: "rita@example.org", texto: "voltou" });
      foto(0, "O sistema fala sempre deste jeito.", { olha: ["1"] });
      m.criar("Serviço antigo", { endereço: "rita@example.org", body: "voltou", kind: "plain" });
      foto(1, "O adaptador traduz para a língua do serviço.", { muda: ["2"], olha: ["1"] });
      m.criar("Serviço novo", { to: "rita@example.org", msg: "voltou" });
      foto(4, "Outro serviço, outra língua: escreve-se outro adaptador.", { muda: ["3"], olha: ["1"] });
      m.criar("Serviço de mentira", { anotados: 1 });
      foto(6, "No teste, um que só anota. Ninguém recebe mensagem de verdade.", { muda: ["4"], olha: ["1"] });
      foto(0, "Três serviços, e o nosso lado não mudou uma linha.", { olha: ["1"] });
    },
  },
  esquecido: {
    titulo: "Erro: o ouvinte que nunca sai",
    codigo: ["a página abre: ouvir(mostrar)", "a pessoa sai da página", "a página abre de novo", "avisar(\"voltou\")", "# o certo", "const sair = avisos.ouvir(mostrar)", "ao fechar a página: sair()"],
    rodar(m, foto) {
      const v = m.variaveis;
      v.ouvintes = 1;
      foto(0, "Abriu a página, inscreveu um ouvinte.", { muda: ["ouvintes"] });
      foto(1, "Fechou a página. O ouvinte continua na lista.", { olha: ["ouvintes"] });
      v.ouvintes = 2;
      foto(2, "Abriu de novo, e entrou outro igual.", { muda: ["ouvintes"] });
      for (let i = 0; i < v.ouvintes; i++) m.tela.push("A furadeira voltou!");
      foto(3, "Um fato, e a mesma mensagem duas vezes. Com dez visitas, seriam dez.", { errado: ["ouvintes"], falha: "o mesmo aviso foi tratado 2 vezes" });
      v.ouvintes = 1;
      m.tela = ["A furadeira voltou!"];
      foto(5, "Quem entra recebe a função de sair.", { muda: ["ouvintes"] });
      v.ouvintes = 0;
      foto(6, "Fechou, saiu da lista. A memória também agradece.", { muda: ["ouvintes"] });
    },
  },
});
