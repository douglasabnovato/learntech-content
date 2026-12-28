// As cenas desta demonstração: o que a rotina recebe, e o que ela pode mudar.
globalThis.Oficina = Memoria((() => {
  const lista = (m, itens) => m.criar("lista", { ...itens });
  const sabores = (m) => lista(m, ["coco: 12", "uva: 30", "limão: 21"]);
  const vendas = [14, 9, 20, 7, 32];

  // Guarda os pares numa lista de cinco lugares, que começa toda em zero.
  function guardarPares(m, foto) {
    const v = m.variaveis;
    v.vendas = lista(m, vendas);
    v.pares = lista(m, vendas.map(() => 0));
    v.ocupados = 0;
    foto(0, "São cinco lugares, e todos começam em zero. Nenhum está ocupado.", { muda: ["2", "ocupados"] });
    vendas.forEach((x, k) => {
      if (x % 2) return;
      v.pares.campos[v.ocupados] = x;
      v.ocupados++;
      foto(4, `${x} é par. Vai para o próximo lugar livre, e a conta sobe para ${v.ocupados}.`, { muda: [`2.${v.ocupados - 1}`, "ocupados"], olha: [`1.${k}`] });
    });
  }
  const guardar = ["const pares = new Array(5).fill(0);", "let ocupados = 0;", "for (const v of vendas)", "  if (v % 2 === 0)", "    pares[ocupados++] = v;"];

  return {
    numero: {
      titulo: "O número chega como cópia",
      codigo: ["function dobra(n) { n = n * 2; }", "let preco = 5;", "dobra(preco);", "console.log(preco);"],
      rodar(m, foto) {
        const v = m.variaveis;
        v.preco = 5;
        foto(1, "A caixa preco guarda 5.", { muda: ["preco"] });
        v.n = 5;
        foto(2, "A rotina recebe uma cópia. É como dar uma foto do caderno.", { muda: ["n"], olha: ["preco"] });
        v.n = 10;
        foto(0, "Ela dobra a cópia. A caixa de fora não sabe de nada.", { muda: ["n"], olha: ["preco"] });
        delete v.n;
        m.tela.push("5");
        foto(3, "A rotina acabou, e a cópia sumiu com ela. O preço continua 5.", { olha: ["preco"] });
      },
    },
    lista: {
      titulo: "A lista chega pelo endereço",
      codigo: ["function dobra(v) {", "  for (let i = 0; i < v.length; i++)", "    v[i] = v[i] * 2;", "}", "const precos = [5, 7];", "dobra(precos);"],
      rodar(m, foto) {
        const v = m.variaveis;
        v.precos = lista(m, [5, 7]);
        foto(4, "A caixa precos não guarda a lista. Guarda onde ela está.", { muda: ["precos", "1"] });
        v.v = v.precos;
        foto(5, "A rotina recebe uma cópia do endereço. As duas caixas levam à mesma lista.", { muda: ["v"], olha: ["precos", "1"] });
        v.precos.campos[0] = 10;
        foto(2, "Ela muda o primeiro número. É a única lista que existe.", { muda: ["1.0"], olha: ["v"] });
        v.precos.campos[1] = 14;
        foto(2, "E o segundo.", { muda: ["1.1"], olha: ["v"] });
        delete v.v;
        foto(5, "A rotina acabou. Quem olhar para precos vê 10 e 14.", { olha: ["precos", "1"] });
      },
    },
    trocar: {
      titulo: "Trocar a lista inteira não mexe na de fora",
      codigo: ["function troca(v) { v = [0, 0]; }", "const precos = [5, 7];", "troca(precos);"],
      rodar(m, foto) {
        const v = m.variaveis;
        v.precos = lista(m, [5, 7]);
        foto(1, "Uma lista com dois preços.", { muda: ["precos", "1"] });
        v.v = v.precos;
        foto(2, "A rotina recebe o endereço dela.", { muda: ["v"], olha: ["1"] });
        v.v = lista(m, [0, 0]);
        foto(0, "Agora v aponta para outra lista. A de fora continua onde estava.", { muda: ["v", "2"], olha: ["precos"] });
        delete v.v;
        foto(2, "A caixa v sumiu. Os preços ainda são 5 e 7.", { olha: ["precos", "1"] });
      },
    },
    ordenar: {
      titulo: "Erro: ordenar o cardápio dos outros",
      codigo: ["function maisVendidos(lista) {", "  lista.sort((a, b) => b.vendas - a.vendas);", "  return lista.slice(0, 2);", "}", "maisVendidos(cardapio);"],
      rodar(m, foto) {
        const v = m.variaveis;
        v.cardapio = sabores(m);
        foto(4, "O cardápio da parede, com as vendas de cada sabor.", { muda: ["cardapio", "1"] });
        v.lista = v.cardapio;
        foto(0, "A rotina recebe o endereço do cardápio.", { muda: ["lista"], olha: ["1"] });
        Object.assign(v.cardapio.campos, ["uva: 30", "limão: 21", "coco: 12"]);
        foto(1, "O sort põe em ordem a própria lista, e ela é o cardápio.", { errado: ["1"], olha: ["lista", "cardapio"], falha: "o cardápio da parede saiu de ordem" });
      },
    },
    copiar: {
      titulo: "O conserto: copiar antes de ordenar",
      codigo: ["function maisVendidos(lista) {", "  const copia = [...lista];", "  copia.sort((a, b) => b.vendas - a.vendas);", "  return copia.slice(0, 2);", "}", "maisVendidos(cardapio);"],
      rodar(m, foto) {
        const v = m.variaveis;
        v.cardapio = sabores(m);
        v.lista = v.cardapio;
        foto(0, "A rotina recebe o endereço do cardápio, como antes.", { muda: ["lista"], olha: ["1"] });
        v.copia = sabores(m);
        foto(1, "Os três pontos criam outra lista, com os mesmos itens.", { muda: ["copia", "2"], olha: ["1"] });
        Object.assign(v.copia.campos, ["uva: 30", "limão: 21", "coco: 12"]);
        foto(2, "O sort mexe só na cópia. O cardápio continua como estava.", { muda: ["2"], olha: ["cardapio", "1"] });
        lista(m, ["uva: 30", "limão: 21"]);
        foto(3, "O slice devolve os dois primeiros, numa lista nova.", { muda: ["3"], olha: ["2.0", "2.1"] });
      },
    },
    rasa: {
      titulo: "Erro: achar que a cópia vai até o fundo",
      codigo: ["const copia = [...cardapio];", "copia[0].vendas = 99;", "// o certo", "const copia = structuredClone(cardapio);", "copia[0].vendas = 99;"],
      rodar(m, foto) {
        const v = m.variaveis;
        const coco = m.criar("sabor", { sabor: "coco", vendas: 12 });
        v.cardapio = lista(m, [coco]);
        v.copia = lista(m, [coco]);
        foto(0, "A lista é nova, mas o sabor dentro dela é o mesmo: as duas guardam o objeto 1.", { muda: ["copia", "3"], olha: ["1", "2.0"] });
        coco.campos.vendas = 99;
        foto(1, "A mudança foi feita pela cópia, e aparece no cardápio.", { errado: ["1.vendas"], olha: ["2.0", "3.0"], falha: "o cardápio também mudou" });
        coco.campos.vendas = 12;
        v.copia.campos[0] = m.criar("sabor", { sabor: "coco", vendas: 12 });
        foto(3, "Começando de novo com structuredClone, o sabor também é copiado.", { muda: ["3.0", "4"], olha: ["2.0"] });
        v.copia.campos[0].campos.vendas = 99;
        foto(4, "Agora só a cópia muda. O cardápio continua com 12.", { muda: ["4.vendas"], olha: ["1.vendas"] });
      },
    },
    lugares: {
      titulo: "Erro: mostrar também os lugares vazios",
      codigo: [...guardar, "console.log(pares.join(' '));", "// o certo", "console.log(pares.slice(0, ocupados).join(' '));"],
      rodar(m, foto) {
        guardarPares(m, foto);
        m.tela.push("14 20 32 0 0");
        foto(5, "O programa mostra os cinco lugares. Os dois zeros parecem resposta.", { errado: ["2.3", "2.4"], olha: ["ocupados"], falha: "só três lugares estão ocupados" });
        m.tela.push("14 20 32");
        foto(7, "Tamanho é 5, e ocupação é 3. Mostre só os ocupados.", { olha: ["ocupados", "2.0", "2.1", "2.2"] });
      },
    },
    fora: {
      titulo: "Erro: a conta que continua da anterior",
      codigo: ["let quantos = 0;", "function contaImpares(de, ate) {", "  for (let n = de; n <= ate; n++)", "    if (n % 2) quantos++;", "}", "contaImpares(1, 5);", "contaImpares(1, 5);"],
      rodar(m, foto) {
        const v = m.variaveis;
        v.quantos = 0;
        foto(0, "A conta fica numa caixa de fora, que todos usam.", { muda: ["quantos"] });
        v.quantos = 3;
        foto(5, "De 1 a 5 há três ímpares: 1, 3 e 5. Está certo.", { muda: ["quantos"] });
        v.quantos = 6;
        foto(6, "A mesma pergunta, outra vez. Ninguém zerou a caixa, e a conta seguiu do 3.", { errado: ["quantos"], falha: "de 1 a 5 continua havendo 3 ímpares, e não 6" });
      },
    },
  };
})());
