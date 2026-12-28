// As cenas desta demonstração: a ordem dos filtros, e a diferença entre sincronizar e copiar.
globalThis.Oficina = Memoria((() => {
  // Um valor que aparece sem aspas.
  const cru = (texto) => ({ toString: () => texto });
  const LOJA = { nome: "de @loja: Promoções, e pare", se: (c) => c.de === "loja", pasta: "Promoções", pare: true };
  const FATURA = { nome: '"fatura" no assunto: Contas, e pare', se: (c) => c.assunto.toLowerCase().includes("fatura"), pasta: "Contas", pare: true };
  const ESCOLA = { nome: "de @escola: estrela", se: (c) => c.de === "escola", estrela: true };
  const linhas = (regras) => ["chega uma mensagem", ...regras.map((r, i) => `${i + 1}. ${r.nome}`)];

  // Passa uma carta pelos filtros, de cima para baixo, com um texto para cada parada.
  function filtrar(m, foto, carta, regras, textos, falha) {
    const v = m.variaveis;
    m.criar("mensagem", carta);
    Object.assign(v, { pasta: cru("Entrada"), estrela: cru("não") });
    foto(0, "Ela começa na Entrada, sem estrela. Os filtros são lidos de cima para baixo.", { olha: ["1", "pasta", "estrela"] });
    for (const [i, r] of regras.entries()) {
      const serve = r.se(carta);
      const muda = [];
      if (serve && r.pasta) {
        v.pasta = cru(r.pasta);
        muda.push("pasta");
      }
      if (serve && r.estrela) {
        v.estrela = cru("sim");
        muda.push("estrela");
      }
      const acaba = i === regras.length - 1 || (serve && r.pare);
      const olha = [r.se === FATURA.se ? "1.assunto" : "1.de"];
      if (acaba && falha) foto(i + 1, textos[i], { errado: [falha.onde], olha, falha: falha.texto });
      else foto(i + 1, textos[i], { muda, olha });
      if (acaba) break;
    }
  }
  const cena = (titulo, carta, regras, textos, falha) => ({ titulo, codigo: linhas(regras), rodar: (m, foto) => filtrar(m, foto, { ...carta }, regras, textos, falha) });

  const daLoja = { de: "loja", assunto: "Sua fatura chegou" };
  const daEscola = { de: "escola", assunto: "Fatura de março" };

  return {
    reuniao: cena("Uma mensagem passa pelos três filtros", { de: "escola", assunto: "Reunião de pais" }, [LOJA, FATURA, ESCOLA], [
      "O remetente não é a loja. A mensagem segue para o próximo filtro.",
      "Não há fatura no assunto. Segue de novo.",
      "É da escola: ganha a estrela e fica na Entrada.",
    ]),
    sumiu: cena("Erro: a fatura no meio das ofertas", daLoja, [LOJA, FATURA, ESCOLA], ["É da loja: vai para Promoções, e o filtro manda parar. Os outros dois nem são lidos."], {
      onde: "pasta",
      texto: "a fatura devia estar em Contas",
    }),
    subiu: cena("O conserto: a fatura em primeiro", daLoja, [FATURA, LOJA, ESCOLA], ["Os filtros são os mesmos, em outra ordem. Agora a fatura vai para Contas."]),
    semEstrela: cena("Erro: a escola perdeu a estrela", daEscola, [LOJA, FATURA, ESCOLA], ["Não é da loja. Segue.", "É uma fatura: vai para Contas, e o filtro manda parar."], {
      onde: "estrela",
      texto: "o filtro da estrela nunca foi lido",
    }),
    comEstrela: cena("O conserto: a estrela em primeiro", daEscola, [ESCOLA, LOJA, FATURA], [
      "É da escola: ganha a estrela. Este filtro não manda parar.",
      "Não é da loja. Segue.",
      "É uma fatura: vai para Contas, e a estrela continua.",
    ]),
    contem: {
      titulo: 'Erro: o "contém" pega demais',
      codigo: ['"conta" no assunto: Contas', "# o certo", '"sua conta" no assunto: Contas'],
      rodar(m, foto) {
        const v = m.variaveis;
        m.criar("mensagem", { de: "colega", assunto: "Novo contato" });
        v.pasta = cru("Contas");
        foto(0, "O filtro procura as letras, e não a palavra. Elas estão dentro de contato.", { errado: ["pasta"], olha: ["1.assunto"], falha: "não era uma conta" });
        v.pasta = cru("Entrada");
        foto(2, "Um pedaço maior do assunto erra menos. Olhe a pasta por um mês antes de confiar.", { muda: ["pasta"], olha: ["1.assunto"] });
      },
    },
    nuvem: {
      titulo: "Erro: achar que sincronizar é copiar",
      codigo: ["segunda: copie a tese", "terça: escreva mais 5 páginas", "quarta: apague o texto e salve", "# o certo", "abra a cópia de segunda"],
      rodar(m, foto) {
        const v = m.variaveis;
        const paginas = (n) => cru(`${n} páginas`);
        Object.assign(v, { computador: paginas(40), nuvem: paginas(40), copia: paginas(40) });
        foto(0, "A pasta da nuvem fica igual à do computador. A cópia foi feita à parte.", { muda: ["copia"], olha: ["computador", "nuvem"] });
        Object.assign(v, { computador: paginas(45), nuvem: paginas(45) });
        foto(1, "A nuvem acompanha sozinha. A cópia ficou com 40.", { muda: ["computador", "nuvem"], olha: ["copia"] });
        Object.assign(v, { computador: paginas(0), nuvem: paginas(0) });
        foto(2, "Alguém apagou o texto sem querer. A nuvem repetiu na hora.", { muda: ["computador"], errado: ["nuvem"], olha: ["copia"], falha: "a nuvem copiou o estrago" });
        v.computador = paginas(40);
        v.nuvem = paginas(40);
        foto(4, "Voltam 40 páginas. Perderam-se 5, e não 45.", { muda: ["computador"], olha: ["copia"] });
      },
    },
  };
})());
