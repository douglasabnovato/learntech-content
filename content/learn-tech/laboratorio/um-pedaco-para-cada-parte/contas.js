// Tradução por segmentos, buracos na memória e código dividido. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const TABELA = { código: { base: 4000, limite: 900, pode: ["ler", "executar"] }, dados: { base: 1200, limite: 300, pode: ["ler", "gravar"] }, pilha: { base: 7000, limite: 500, pode: ["ler", "gravar"] } };
  function traduzir(nome, posicao, quer) {
    const s = TABELA[nome];
    if (!s) return "erro: segmento não existe";
    if (posicao >= s.limite) return "erro: passou do limite";
    if (!s.pode.includes(quer)) return "erro: não pode";
    return s.base + posicao;
  }
  const TOTAL = 1000;
  function buracos(l) {
    const r = [];
    let fim = 0;
    for (const o of l) {
      if (o.base > fim) r.push(o.base - fim);
      fim = o.base + o.tamanho;
    }
    if (fim < TOTAL) r.push(TOTAL - fim);
    return r;
  }
  return motor({
    traduzir: {
      titulo: "Cinco pedidos",
      codigo: ["a parte existe?", "a posição é menor que o limite?", "o pedido é permitido?", "some a base"],
      rodar(foto) {
        for (const [quer, nome, pos, texto] of [["ler", "dados", 250, "250 é menor que 300, e dados se pode ler. 1200 + 250."], ["executar", "código", 899, "899 é a última posição do código. 4000 + 899."], ["gravar", "dados", 300, "Dados vão de 0 a 299. O endereço 1500 existe, mas não é desta parte."], ["gravar", "código", 10, "A posição está certa, mas em código não se grava."], ["ler", "mapa", 0, "Não há nenhuma parte com esse nome."]]) {
          const r = traduzir(nome, pos, quer);
          const erro = typeof r === "string";
          foto(!erro ? 3 : r.includes("existe") ? 0 : r.includes("limite") ? 1 : 2, texto, [{ nome: "Segmentos", itens: Object.entries(TABELA).map(([n, s]) => item(n, `base ${s.base}, limite ${s.limite}`, n === nome ? (erro ? "marcado" : "atual") : "")) }], [conta("Pedido", `${quer} ${nome}, ${pos}`), conta("Resposta", r)]);
        }
      },
    },
    buracos: {
      titulo: "450 livres, e 300 não cabem",
      codigo: ["some os buracos", "algum é grande o bastante?", "junte tudo num canto"],
      rodar(foto) {
        let l = [{ nome: "A", base: 0, tamanho: 200 }, { nome: "B", base: 300, tamanho: 250 }, { nome: "C", base: 700, tamanho: 100 }];
        const antes = l;
        let copiados = 0;
        const ver = (linha, texto) => foto(linha, texto, [{ nome: "Programas", itens: l.map((o, i) => item(o.nome, `do ${o.base} ao ${o.base + o.tamanho}`, o.base !== antes[i].base ? "atual" : "")) }, { nome: "Buracos", itens: buracos(l).map((b) => item(b, "MB", b >= 300 ? "pronto" : "marcado")) }], [conta("Livres", buracos(l).reduce((a, b) => a + b, 0)), conta("Cabem 300?", Math.max(...buracos(l)) >= 300 ? "sim" : "não"), conta("MB copiados", copiados)]);
        ver(0, "Três buracos: 100, 150 e 200. Somados, 450 MB.");
        ver(1, "O maior tem 200. Um programa de 300 não entra em nenhum.");
        for (const i of [1, 2]) {
          l = l.map((o, k) => (k === i ? { ...o, base: l[k - 1].base + l[k - 1].tamanho } : o));
          copiados += l[i].tamanho;
          ver(2, i === 1 ? "Encoste o B no A: 250 MB copiados." : "Encoste o C no B. Os 450 ficaram seguidos, e o de 300 cabe. O preço: 350 copiados.");
        }
      },
    },
    dividir: {
      titulo: "Dez pessoas, um código",
      codigo: ["cada pessoa: 900 de código e 800 do resto", "sem dividir: tudo dez vezes", "dividindo: um código só"],
      rodar(foto) {
        const ver = (linha, texto, pessoas, divide) => {
          const codigo = divide ? 900 : 900 * pessoas;
          foto(linha, texto, [{ nome: "Na memória", itens: [item(codigo.toLocaleString("pt-BR"), divide ? "um código" : `código, ${pessoas} vez${pessoas > 1 ? "es" : ""}`, divide ? "pronto" : "atual"), item((800 * pessoas).toLocaleString("pt-BR"), `resto, ${pessoas} vez${pessoas > 1 ? "es" : ""}`)] }], [conta("Pessoas", pessoas), conta("Total", (codigo + 800 * pessoas).toLocaleString("pt-BR"))]);
        };
        ver(0, "Uma pessoa abre o editor: 1.700.", 1, false);
        ver(1, "Dez pessoas, cada uma com o seu código: 17.000.", 10, false);
        ver(2, "As dez tabelas apontam para o mesmo código, que ninguém muda: 8.900.", 10, true);
      },
    },
    disco: {
      titulo: "Trocar com o disco",
      codigo: ["sai um programa inteiro", "entra outro", "divida pelo que o disco faz por segundo"],
      rodar(foto) {
        const ver = (linha, texto, sai, entra) => foto(linha, texto, [{ nome: "Pelo disco", itens: [item(sai, "MB saem", sai ? "marcado" : ""), item(entra, "MB entram", entra ? "atual" : "")] }], [conta("Disco, MB por segundo", 200), conta("Segundos parados", ((sai + entra) / 200).toLocaleString("pt-BR"))]);
        ver(0, "Sai um programa de 400 MB. Já são 2 segundos.", 400, 0);
        ver(1, "Entra outro de 400. São 4 segundos antes de ele fazer qualquer coisa.", 400, 400);
        ver(2, "E se fossem só as páginas em uso, digamos 20 e 20? Um quinto de segundo.", 20, 20);
      },
    },
  });
})();
