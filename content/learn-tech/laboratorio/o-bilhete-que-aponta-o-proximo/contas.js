// Dois riscos no bilhete, a lista de um lado só, os usados por último e o nó de apoio. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  // Cada pessoa tem um bilhete com quem está antes e quem está depois.
  const ligar = (nomes) => new Map(nomes.map((n, i) => [n, { antes: nomes[i - 1] ?? "–", depois: nomes[i + 1] ?? "–" }]));
  return motor({
    riscos: {
      titulo: "Dois riscos no papel",
      codigo: ["no = onde.pop('Beto')", "no.antes.depois = no.depois", "no.depois.antes = no.antes", "lista comum: os de trás andam"],
      rodar(foto) {
        const b = ligar(["Ana", "Beto", "Caio", "Dora"]);
        const ver = (linha, texto, marcas, riscos) => foto(linha, texto, [{ nome: "Bilhetes: antes e depois", itens: [...b].map(([n, x]) => item(n, `${x.antes} · ${x.depois}`, marcas[n] ?? "")) }], [conta("Riscos", riscos)]);
        ver(0, "O Beto quer desistir. O dicionário entrega o bilhete dele, e já esquece o nome.", { Beto: "marcado" }, 0);
        b.get("Ana").depois = "Caio";
        ver(1, "Primeiro risco: depois da Ana, agora, vem o Caio.", { Ana: "atual", Beto: "marcado" }, 1);
        b.get("Caio").antes = "Ana";
        ver(2, "Segundo risco: antes do Caio, a Ana. Ninguém mais aponta para o Beto.", { Caio: "atual", Beto: "marcado" }, 2);
        b.delete("Beto");
        ver(3, "O Beto saiu, e ninguém trocou de lugar. Com duzentas pessoas, seriam os mesmos dois.", {}, 2);
      },
    },
    simples: {
      titulo: "Quem vem antes do Caio?",
      codigo: ["bilhete só com o depois", "começa pela primeira", "o depois dela é o Caio?", "achou: agora, um risco"],
      rodar(foto) {
        const nomes = ["Ana", "Beto", "Caio", "Dora"];
        const ver = (linha, texto, aqui, estado, olhados, lista = nomes) => foto(linha, texto, [{ nome: "Bilhetes: só o depois", itens: lista.map((n, i) => item(n, `→ ${lista[i + 1] ?? "–"}`, n === aqui ? estado : "")) }], [conta("Bilhetes lidos", olhados)]);
        ver(0, "Agora cada bilhete diz só quem vem depois. O Caio quer sair.", "Caio", "marcado", 0);
        ver(1, "O bilhete do Caio não diz quem está antes. É preciso começar pela Ana.", "Ana", "atual", 1);
        ver(2, "Depois do Beto vem o Caio: achamos. Numa fila longa, seriam muitos bilhetes.", "Beto", "atual", 2);
        ver(3, "Um risco no bilhete do Beto, e pronto. O caro foi descobrir em qual riscar.", "Beto", "pronto", 2, ["Ana", "Beto", "Dora"]);
      },
    },
    usados: {
      titulo: "As fichas à mão",
      codigo: ["já está à mão: vai para o fim", "não está: busca no fundo", "passou de três: sai a primeira"],
      rodar(foto) {
        const mao = [];
        let idas = 0;
        const TEXTOS = ["Ficha 1: não está no balcão. Uma ida ao fundo.", "Ficha 2: outra ida.", "Ficha 3: mais uma. O balcão encheu.", "Ficha 1 de novo: já estava à mão. Só muda de lugar, para o fim.", "Ficha 4: vai ao fundo, e a 2 sai. Era a esquecida há mais tempo.", "Ficha 1: de graça outra vez.", "Ficha 2: tinha acabado de sair. Volta ao fundo, e agora sai a 3."];
        [1, 2, 3, 1, 4, 1, 2].forEach((n, i) => {
          const tinha = mao.includes(n);
          if (tinha) mao.splice(mao.indexOf(n), 1);
          else idas++;
          mao.push(n);
          const saiu = mao.length > 3 ? mao.shift() : 0;
          foto(tinha ? 0 : saiu ? 2 : 1, TEXTOS[i], [{ nome: "À mão, da mais esquecida à mais recente", itens: mao.map((f) => item(`ficha ${f}`, "", f === n ? (tinha ? "pronto" : "atual") : "")) }, { nome: "Saiu agora", itens: saiu ? [item(`ficha ${saiu}`, "", "marcado")] : [] }], [conta("Idas ao fundo", idas)]);
        });
      },
    },
    apoio: {
      titulo: "O último a desistir",
      codigo: ["a ponta liga o fim ao começo", "chegar: entra antes da ponta", "desistir: os mesmos dois riscos", "vazia: a ponta aponta para si"],
      rodar(foto) {
        const ver = (linha, texto, nomes, novo) => {
          const roda = ["ponta", ...nomes];
          foto(linha, texto, [{ nome: "Bilhetes: antes e depois", itens: roda.map((n, i) => item(n, `${roda.at(i - 1)} · ${roda[(i + 1) % roda.length]}`, n === "ponta" ? "marcado" : n === novo ? "atual" : "")) }], [conta("Pessoas na fila", nomes.length)]);
        };
        ver(0, "A fila nasce com um bilhete que não é de ninguém: a ponta. Ela aponta para si mesma.", [], "");
        ver(1, "A Dora chega. Antes e depois dela, a ponta.", ["Dora"], "Dora");
        ver(1, "O Caio chega e fica entre a Dora e a ponta.", ["Dora", "Caio"], "Caio");
        ver(2, "A Dora sai pela mesma regra de sempre. Não foi preciso um if para “a primeira”.", ["Caio"], "");
        ver(3, "Sai o único. A mesma regra de novo, e a fila vazia ficou como nasceu.", [], "");
      },
    },
  });
})();
