// As cenas desta demonstração: os buracos do primeiro desenho, o conserto, o dígito e a soma que não vê a troca.
globalThis.Oficina = Memoria(
  (() => {
    const juntar = (antes, novo) => (antes === "nada" || antes === "ninguém" ? novo : `${antes}, ${novo}`);
    // Pesos 2, 3, 4… da direita para a esquerda.
    const parcelas = (codigo) => [...codigo].reverse().map((c, i) => [Number(c), i + 2]);
    const digito = (soma) => {
      const d = (11 - (soma % 11)) % 11;
      return d === 10 ? "X" : String(d);
    };
    const somar = (codigo) => parcelas(codigo).reduce((s, [c, peso]) => s + c * peso, 0);
    const somaSimples = (codigo) => [...codigo].reduce((s, c) => s + Number(c), 0);

    return {
      buracos: {
        titulo: "Procurar os buracos",
        codigo: [
          "cliente → pedido → 1 Vender",
          "cadastro → preço do item → 1 Vender",
          "1 Vender → nota → cliente",
          "1 Vender → baixa → estoque",
          "estoque → saldo → 2 Comprar",
          "2 Comprar → encomenda → fornecedor",
          "confira cada peça",
        ],
        rodar(m, foto) {
          const vender = m.criar("1 Vender", { recebe: "nada", entrega: "nada" }).campos;
          const comprar = m.criar("2 Comprar", { recebe: "nada", entrega: "nada" }).campos;
          const estoque = m.criar("Arquivo estoque", { "quem escreve": "ninguém", "quem lê": "ninguém" }).campos;
          const cadastro = m.criar("Arquivo cadastro", { "quem escreve": "ninguém", "quem lê": "ninguém" }).campos;
          vender.recebe = juntar(vender.recebe, "pedido");
          foto(0, "O pedido entra em Vender.", { muda: ["1.recebe"] });
          vender.recebe = juntar(vender.recebe, "preço do item");
          cadastro["quem lê"] = "1 Vender";
          foto(1, "Vender lê o preço no cadastro.", { muda: ["1.recebe", "4.quem lê"] });
          vender.entrega = juntar(vender.entrega, "nota");
          foto(2, "A nota sai com nome, item e preço. Tudo isso entrou.", { muda: ["1.entrega"], olha: ["1.recebe"] });
          vender.entrega = juntar(vender.entrega, "baixa");
          estoque["quem escreve"] = "1 Vender";
          foto(3, "Vendeu, baixa no estoque.", { muda: ["1.entrega", "3.quem escreve"] });
          comprar.recebe = juntar(comprar.recebe, "saldo");
          estoque["quem lê"] = "2 Comprar";
          foto(4, "Comprar recebe o saldo: item e quantidade.", { muda: ["2.recebe", "3.quem lê"] });
          comprar.entrega = juntar(comprar.entrega, "encomenda");
          foto(5, "A encomenda sai com o código do fornecedor.", { muda: ["2.entrega"] });
          foto(6, "Primeiro buraco: de onde veio o código do fornecedor? Do saldo, não.", { errado: ["2.entrega"], olha: ["2.recebe"] });
          foto(6, "Segundo: o cadastro é lido, e ninguém o preenche.", { errado: ["4.quem escreve"], olha: ["4.quem lê"] });
          foto(6, "Terceiro: quem escreve no estoque só dá baixa. A entrega do fornecedor sumiu.", { errado: ["3.quem escreve"] });
        },
      },
      conserto: {
        titulo: "Fechar os três",
        codigo: [
          "cadastro → fornecedor do item → 2 Comprar",
          "fornecedor → entrega → 3 Receber",
          "3 Receber → entrada → estoque",
          "gerente → ficha → 4 Cadastrar",
          "4 Cadastrar → ficha → cadastro",
        ],
        rodar(m, foto) {
          const comprar = m.criar("2 Comprar", { recebe: "saldo", entrega: "encomenda" }).campos;
          const estoque = m.criar("Arquivo estoque", { "quem escreve": "1 Vender", "quem lê": "2 Comprar" }).campos;
          const cadastro = m.criar("Arquivo cadastro", { "quem escreve": "ninguém", "quem lê": "1 Vender" }).campos;
          const v = m.variaveis;
          v["quem está fora"] = "cliente, fornecedor";
          comprar.recebe = juntar(comprar.recebe, "fornecedor do item");
          cadastro["quem lê"] = juntar(cadastro["quem lê"], "2 Comprar");
          foto(0, "Agora Comprar sabe a quem encomendar.", { muda: ["1.recebe", "3.quem lê"], olha: ["1.entrega"] });
          v["processo novo"] = "3 Receber";
          foto(1, "A entrega ganhou quem a receba e confira o fornecedor.", { muda: ["processo novo"] });
          estoque["quem escreve"] = juntar(estoque["quem escreve"], "3 Receber");
          foto(2, "O estoque também sobe.", { muda: ["2.quem escreve"], olha: ["processo novo"] });
          v["quem está fora"] = "cliente, fornecedor, gerente";
          v["processo novo"] = "4 Cadastrar";
          foto(3, "Apareceu uma pessoa que ninguém entrevistou: quem muda o preço.", { muda: ["quem está fora", "processo novo"] });
          cadastro["quem escreve"] = "4 Cadastrar";
          foto(4, "Todo arquivo tem quem escreva e quem leia. O gerente entra também no desenho de fora.", {
            muda: ["3.quem escreve"],
            olha: ["quem está fora", "2.quem escreve", "2.quem lê", "3.quem lê"],
          });
        },
      },
      digito: {
        titulo: "O dígito que denuncia",
        codigo: ["algarismo × peso, da direita", "resto da soma por 11", "11 − resto: é o dígito", "chegou 4812-3: refaça a conta"],
        rodar(m, foto) {
          const v = m.variaveis;
          Object.assign(v, { código: "4182", soma: 0 });
          for (const [c, peso] of parcelas("4182")) {
            v.soma += c * peso;
            foto(0, `${c} × ${peso} = ${c * peso}. A soma vai a ${v.soma}.`, { muda: ["soma"], olha: ["código"] });
          }
          v.resto = v.soma % 11;
          foto(1, `${v.soma} dividido por 11 deixa resto ${v.resto}.`, { muda: ["resto"], olha: ["soma"] });
          v.dígito = digito(v.soma);
          foto(2, `11 − ${v.resto} = ${v.dígito}. O código completo é 4182-${v.dígito}.`, { muda: ["dígito"], olha: ["resto"] });
          Object.assign(v, { código: "4812", soma: somar("4812") });
          v.resto = v.soma % 11;
          const certo = digito(v.soma);
          foto(3, `O 1 e o 8 trocaram de lugar. A soma dá ${v.soma}, e o dígito seria ${certo}. O 3 não bate: recuse.`, {
            muda: ["código", "soma", "resto"],
            errado: ["dígito"],
          });
        },
      },
      simples: {
        titulo: "Erro: somar sem pesos",
        codigo: ["some os algarismos", "o dígito é o fim da soma", "chegou com dois trocados: confira", "# o certo", "um peso para cada lugar"],
        rodar(m, foto) {
          const v = m.variaveis;
          const fim = (codigo) => String(somaSimples(codigo) % 10);
          Object.assign(v, { código: "4182", soma: somaSimples("4182") });
          foto(0, "4 + 1 + 8 + 2 = 15.", { muda: ["soma"], olha: ["código"] });
          v.dígito = fim("4182");
          foto(1, "O código sai como 4182-5.", { muda: ["dígito"], olha: ["soma"] });
          v.código = "4812";
          v.soma = somaSimples("4812");
          v.resposta = fim("4812") === v.dígito ? "aceito" : "recusado";
          foto(2, "4 + 8 + 1 + 2 também dá 15.", { errado: ["código", "resposta"], olha: ["soma", "dígito"], falha: "4812-5 foi aceito, e o certo era 4182-5" });
          v["com pesos"] = `${somar("4182")} e ${somar("4812")}`;
          foto(4, "Com pesos, trocar de lugar muda a soma, e o dígito denuncia.", { muda: ["com pesos"] });
        },
      },
    };
  })(),
);
