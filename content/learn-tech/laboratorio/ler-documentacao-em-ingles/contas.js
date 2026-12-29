// Quatro hábitos de quem lê documentação: o título certo, o exemplo antes, a palavra que manda e o erro em partes. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const EN = { lang: "en" };
  return motor({
    titulo: {
      titulo: "Em que parte entrar?",
      codigo: ["diga a sua pergunta", "leia só os títulos", "entre em um"],
      rodar(foto) {
        const P = ["Example", "Parameters", "Returns", "Throws"]; const feitos = [];
        const ver = (l, x, i, pergunta, parte) => foto(l, x, [{ nome: "Títulos da página de uma função", itens: P.map((p, k) => item(p, feitos.includes(k) ? "aberta" : "", k === i ? "atual" : feitos.includes(k) ? "pronto" : "", EN)) }], [conta("Pergunta", pergunta), conta("Entrar em", parte, parte === "…" ? {} : EN)]);
        const abre = (x, i, pergunta) => { feitos.push(i); ver(2, x, i, pergunta, P[i]); };
        ver(0, "Uma página inventada, com quatro títulos. A sua pergunta: quantos valores eu passo para esta função?", -1, "o que entra?", "…");
        ver(1, "Leia só os títulos. Em qual deles entrar?", -1, "o que entra?", "…");
        abre("Parameters: o que entra. Ali está cada valor, e se é obrigatório.", 1, "o que entra?");
        ver(1, "Agora você quer guardar a resposta dela numa variável. O que vem de volta?", -1, "o que sai?", "…");
        abre("Returns: o que sai.", 2, "o que sai?");
        ver(1, "E se o valor for errado? Em que título está o que acontece?", -1, "quando falha?", "…");
        abre("Throws: quando falha, e com que tipo de erro.", 3, "quando falha?");
        foto(undefined, "Três perguntas, três partes curtas. Ninguém precisou ler a página inteira.", [{ nome: "Títulos da página de uma função", itens: P.map((p, k) => item(p, feitos.includes(k) ? "aberta" : "", feitos.includes(k) ? "pronto" : "", EN)) }], [conta("Perguntas", feitos.length), conta("Partes abertas", feitos.length)]);
      },
    },
    exemplo: {
      titulo: "O exemplo primeiro",
      codigo: ["leia o exemplo", "arrisque uma regra", "teste a regra", "confira no texto"],
      rodar(foto) {
        const pad = (t, n) => t.padStart(n, "0"), C = [["7", 3], ["42", 5], ["1234", 2]], q = (t) => `“${t}”`;
        const ver = (l, x, i, n, a, b) => foto(l, x, C.map(([t, k], j) => ({ nome: j ? `Caso ${j}` : "Exemplo da página", itens: [item(`${q(t)} e ${k}`, "entra", j === i ? "atual" : ""), item(j < n ? q(pad(t, k)) : "…", "sai", j < n ? (j === i ? "atual" : "pronto") : "")] })), [conta("Pelo exemplo", a), conta("Só pelo texto", b)]);
        ver(0, "Uma função inventada, de nome pad. Entram “7” e 3, e sai “007”. Que regra é essa?", 0, 1, "…", "…");
        ver(1, "Palpite: ela põe zeros na frente até o texto ter 3 caracteres.", 0, 1, "…", "…");
        ver(2, "Se a regra vale, o que sai com “42” e 5?", 1, 1, "…", "…");
        ver(2, `Três zeros e o 42: sai ${q(pad("42", 5))}, com 5 caracteres.`, 1, 2, "…", "…");
        ver(2, "E com “1234” e 2? O exemplo não mostra esse caso. Em que parte da página você procuraria?", 2, 2, "…", "…");
        ver(3, `Em Returns, que diz o que sai. Ali está escrito: texto maior volta inteiro. Sai ${q(pad("1234", 2))}.`, 2, 3, "…", "…");
        ver(undefined, "O exemplo deu a regra depressa. O texto respondeu o caso que ele não mostrava.", -1, 3, "1 caso", "1 caso");
      },
    },
    manda: {
      titulo: "A palavra que manda",
      codigo: ["ache a palavra", "ela obriga?", "e se eu não fizer?", "tem exceção?"],
      rodar(foto) {
        const P = [["must", "tem de"], ["should", "é recomendado"], ["may", "pode"], ["unless", "a não ser que"]];
        const ver = (l, x, i, n, a, b) => foto(l, x, [{ nome: "Palavras curtas da documentação", itens: P.map(([p, d], k) => item(p, k < n ? d : "…", k === i ? "atual" : k < n ? "pronto" : "", EN)) }], [conta("Obriga", a, a === "…" ? {} : EN), conta("Recomenda", b, b === "…" ? {} : EN)]);
        ver(0, "Quatro palavras curtas, que mudam a frase inteira. Qual delas obriga?", -1, 0, "…", "…");
        ver(1, "must: tem de. Esta obriga.", 0, 1, "must", "…");
        ver(2, "should: é recomendado. Dá para não fazer, com um bom motivo.", 1, 2, "must", "should");
        ver(1, "may: pode, se quiser. Às vezes é só um aviso: pode acontecer.", 2, 3, "must", "should");
        ver(3, "unless abre uma exceção. “Envia, unless paused”: se a fila estiver paused, em pausa, envia ou não?", 3, 3, "must", "should");
        ver(3, "Não envia. unless é “a não ser que”: envia, a não ser que esteja em pausa.", 3, 4, "must", "should");
        ver(undefined, "Só uma das quatro obriga. Antes de seguir uma instrução, ache a palavra que manda.", -1, 4, "must", "should");
      },
    },
    erro: {
      titulo: "O erro em pedaços",
      codigo: ["que tipo de problema?", "o que queria, o que chegou?", "onde percebeu, quem chamou?"],
      rodar(foto) {
        const M = [["ImageError", "o tipo"], ["expected number", "o que queria"], ["received “big”", "o que chegou"], ["image.js, linha 8", "onde percebeu"], ["app.js, linha 3", "quem chamou"]];
        const ver = (l, x, i, n, a, b) => foto(l, x, [{ nome: "Mensagem inventada, em pedaços", itens: M.map(([p, d], k) => item(p, k < n ? d : "…", i.includes(k) ? "atual" : k < n ? "pronto" : "", /^(expected|received)/.test(p) ? EN : {})) }], [conta("Procurar por", a), conta("Quem chamou", b)]);
        ver(0, "Uma mensagem de erro, cortada em cinco. Que pedaço diz o tipo do problema?", [], 0, "…", "…");
        ver(0, "O primeiro: é um problema com imagem. E que pedaço diz o valor que chegou errado?", [0], 1, "…", "…");
        ver(1, "expected é o que ele queria: um número. received é o que chegou: o texto “big”.", [1, 2], 3, "“big”", "…");
        ver(2, "Na linha 8 de image.js, o programa percebeu o problema. O “big” foi escrito ali?", [3], 4, "“big”", "…");
        ver(2, "Talvez não: ali ele só foi recebido. Quem chamou foi app.js, na linha 3.", [4], 5, "“big”", "app.js");
        ver(undefined, "Olhe onde percebeu e quem chamou. Depois, siga o valor até achar onde ele nasceu.", [], 5, "“big”", "app.js");
      },
    },
  });
})();
