// A herança que multiplica, as quatro partes de um padrão e as três famílias. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  return motor({
    misturas: {
      titulo: "Uma classe por mistura",
      codigo: ["comece com o brinquedo puro", "extra novo: copie cada classe e ponha o extra na cópia", "por composição: faça só uma peça para o extra"],
      rodar(foto) {
        let classes = ["puro"];
        const pecas = ["brinquedo"];
        const ver = (linha, texto, novas, estado) =>
          foto(linha, texto, [
            { nome: "Por herança", itens: classes.map((c) => item(c, "", novas.includes(c) ? "atual" : "")) },
            { nome: "Por composição", itens: pecas.map((p, i) => item(p, "", i === pecas.length - 1 && estado ? "pronto" : "")) },
          ], [conta("Classes por herança", classes.length), conta("Peças por composição", pecas.length)]);
        ver(0, "Um brinquedo sem extras: uma classe, dos dois jeitos.", ["puro"], false);
        for (const [extra, texto] of [["pilha", "Chegou a pilha. Uma classe com e uma sem."], ["capa", "Chegou a capa. Toda classe anterior ganhou uma cópia com capa."], ["etiqueta", "Terceiro extra: 8 classes. Por composição, 4 peças bastam."]]) {
          const novas = classes.map((c) => (c === "puro" ? extra : `${c} + ${extra}`));
          classes = [...classes, ...novas];
          pecas.push(extra);
          ver(1, texto, novas, true);
        }
        foto(2, "Com dez extras, a herança pede 1.024 classes. A composição, 11 peças.", [
          { nome: "Por herança", itens: [item("2 × 2 × … × 2", "dez vezes", "marcado")] },
          { nome: "Por composição", itens: [item("brinquedo", "1"), item("extras", "10", "pronto")] },
        ], [conta("Classes por herança", (2 ** 10).toLocaleString("pt-BR")), conta("Peças por composição", 10 + 1)]);
      },
    },
    partes: {
      titulo: "As quatro partes",
      codigo: ["problema: quando aparece?", "solução: quem são as peças?", "preço: o que piora?", "nome: como falamos disso?"],
      rodar(foto) {
        const PARTES = [["problema", "extras que se misturam"], ["solução", "cada extra embrulha o anterior"], ["preço", "muitos objetos pequenos"], ["nome", "decorador"]];
        const TEXTOS = ["Comece pelo problema: um brinquedo pode levar vários extras, em qualquer mistura.", "A solução diz quem são as peças e quem chama quem.", "O preço: são muitos objetos pequenos, e fica difícil seguir a pilha.", "Só agora o nome. Ele resume as outras três partes numa conversa."];
        PARTES.forEach((_, k) => foto(k, TEXTOS[k], [{ nome: "O decorador", itens: PARTES.map(([n, d], i) => item(n, i <= k ? d : "?", i === k ? "atual" : i < k ? "pronto" : "")) }], [conta("Partes conhecidas", `${k + 1} de 4`), conta("Dá para decidir usar?", k < 2 ? "ainda não" : "sim")]));
      },
    },
    familias: {
      titulo: "Que família é?",
      codigo: ["leia o problema", "quem faz o objeto? criação", "como se encaixam? estrutura", "quem faz o quê, quem avisa quem? comportamento"],
      rodar(foto) {
        const FAMILIAS = ["criação", "estrutura", "comportamento"], dentro = [[], [], []];
        const ver = (linha, texto, caso, k) => foto(linha, texto, FAMILIAS.map((nome, i) => ({ nome, itens: dentro[i].map((c) => item(c, "", i === k && c === caso ? "atual" : "")) })), [conta("Casos separados", `${dentro.flat().length} de 5`)]);
        ver(0, "Cinco problemas da brinquedoteca. Diga a família antes de cada clique.", "", -1);
        for (const [caso, k, texto] of [
          ["kit que combina", 0, "Montar um kit em que tudo combina: a dúvida é quem cria as peças."],
          ["somar extras", 1, "Somar pilha e sacola ao brinquedo: a dúvida é como se encaixam."],
          ["desfazer a baixa", 2, "Desfazer uma baixa: a dúvida é quem faz a ação e quem a guarda."],
          ["caixa em caixa", 1, "Contar peças de caixas dentro de caixas: é encaixe outra vez."],
          ["copiar um kit", 0, "Partir de um kit pronto e mudar um item: volta a ser criação."],
        ]) { dentro[k].push(caso); ver(k + 1, texto, caso, k); }
      },
    },
  });
})();
