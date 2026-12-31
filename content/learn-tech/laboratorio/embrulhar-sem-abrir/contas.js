// Extras que se somam, na ordem escolhida, e o álbum que só busca a foto pedida. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const carrinho = { camadas: ["carrinho"], preco: () => 4 };
  const EXTRAS = {
    pilha: (b) => ({ camadas: [...b.camadas, "pilha"], preco: () => b.preco() + 2, faz: "+ 2" }),
    sacola: (b) => ({ camadas: [...b.camadas, "sacola"], preco: () => b.preco() + 1, faz: "+ 1" }),
    semanas: (b) => ({ camadas: [...b.camadas, "2 semanas"], preco: () => b.preco() * 2, faz: "× 2" }),
  };
  const pilha = (titulo, ordem, fim) => ({
    titulo,
    codigo: ["comece com o carrinho: R$ 4", "embrulhe com a pilha: some 2", "embrulhe com a sacola: some 1", "embrulhe por semanas: vezes 2"],
    rodar(foto) {
      let b = carrinho;
      const contas = ["4"];
      const ver = (linha, texto, estado) => foto(linha, texto, [{ nome: "De dentro para fora", itens: b.camadas.map((c, i) => item(c, contas[i], estado ?? (i === b.camadas.length - 1 ? "atual" : ""))) }], [conta("Preço", `R$ ${b.preco()}`)]);
      ver(0, "O carrinho não sabe que vai ser embrulhado. E não vai mudar.");
      for (const nome of ordem) {
        const antes = b.preco();
        b = EXTRAS[nome](b);
        contas.push(b.faz);
        ver({ pilha: 1, sacola: 2, semanas: 3 }[nome], `O embrulho pergunta o preço ao de dentro, ${antes}, e responde ${b.preco()}.`);
      }
      ver(ordem.at(-1) === "sacola" ? 2 : 3, fim, "pronto");
    },
  });
  const album = (titulo, nomes, ver2) => ({
    titulo,
    codigo: ["abra o álbum: só os procuradores", "alguém pede uma foto", "ainda não tenho: busque e guarde", "já tenho: mostre a guardada"],
    rodar(foto) {
      const FOTOS = ["urso", "pipa", "dominó"], guardadas = new Set();
      let buscas = 0;
      const ver = (linha, texto, qual, estado) => foto(linha, texto, [{ nome: "O álbum", itens: FOTOS.map((f) => item(f, guardadas.has(f) ? "guardada" : "não buscada", f === qual ? estado : guardadas.has(f) ? "pronto" : "")) }], [conta("Buscas feitas", buscas), conta("Sem o procurador", FOTOS.length)]);
      ver(0, "O álbum abriu na hora. Nenhuma foto pesada foi buscada.");
      for (const [f, texto] of nomes) {
        const tinha = guardadas.has(f);
        if (!tinha) { buscas++; guardadas.add(f); }
        ver(tinha ? 3 : 2, texto, f, tinha ? "pronto" : "atual");
      }
      foto(1, ver2, [{ nome: "O álbum", itens: FOTOS.map((f) => item(f, guardadas.has(f) ? "guardada" : "não buscada", guardadas.has(f) ? "pronto" : "")) }], [conta("Buscas feitas", buscas), conta("Sem o procurador", FOTOS.length)]);
    },
  });
  return motor({
    dentro: pilha("A sacola por semana", ["pilha", "sacola", "semanas"], "R$ 14: a sacola estava dentro, e foi cobrada nas duas semanas."),
    fora: pilha("A sacola uma vez só", ["pilha", "semanas", "sacola"], "R$ 13: as mesmas peças, em outra ordem. A regra da Marta decide."),
    pouco: album("Só o urso, duas vezes", [["urso", "Pediram o urso. O procurador busca a foto de verdade e guarda."], ["urso", "Urso de novo. A foto já está guardada: nenhuma busca."]], "Uma busca, em vez de três. Adiar valeu a pena."),
    tudo: album("Todas as fotos", [["urso", "Primeira foto, primeira busca."], ["pipa", "Segunda foto, segunda busca."], ["dominó", "Terceira foto, terceira busca."]], "Três buscas, o mesmo de antes. Se todos veem tudo, adiar não economiza."),
  });
})();
