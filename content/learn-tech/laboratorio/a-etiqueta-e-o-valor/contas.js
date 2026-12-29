// Nomes são etiquetas: apelido, cópia, cópia rasa e a procura do nome. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const etiquetas = (copia) => ({
    titulo: copia ? "Uma cópia" : "Duas etiquetas",
    codigo: ["casa é uma lista", copia ? "trabalho é uma cópia de casa" : "trabalho = casa", "ponha café em trabalho", "mostre casa"],
    rodar(foto) {
      const listas = [["arroz", "feijão"]], nomes = { casa: 0 };
      const ver = (l, t, n = -1, mostra = "") => foto(l, t, [{ nome: "Os nomes", itens: Object.keys(nomes).map((x) => item(x, `na lista ${nomes[x] + 1}`)) }, { nome: "As listas", itens: listas.map((x, i) => item(`lista ${i + 1}`, x.join(", "), i === n ? "atual" : "")) }], [conta("Listas", listas.length), conta("Na tela", mostra || "nada")]);
      ver(0, "O nome casa é uma etiqueta amarrada a uma lista.", 0);
      if (copia) listas.push([...listas[0]]);
      nomes.trabalho = copia ? 1 : 0;
      ver(1, copia ? "Agora há duas listas, com os mesmos itens." : "Nenhuma lista nova. São duas etiquetas na mesma lista.", nomes.trabalho);
      listas[nomes.trabalho].push("café");
      ver(2, `O café entra na lista ${nomes.trabalho + 1}, onde a etiqueta trabalho está.`, nomes.trabalho);
      ver(3, copia ? "A lista de casa não mudou. Eram duas listas." : "Casa também mostra o café. Era a mesma lista o tempo todo.", 0, listas[0].join(", "));
    },
  });
  const procura = (titulo, nome, lugares, fora, textos) => ({
    titulo,
    codigo: ["olhe dentro da função", "olhe na função de fora", "olhe no arquivo", "olhe nos nomes prontos", "achou: pare"],
    rodar(foto) {
      const visto = [];
      const ver = (l, t, k, achou = "…") => foto(l, t, [{ nome: `Onde procurar ${nome}`, itens: ["na função", "na de fora", "no arquivo", "nomes prontos"].map((x, i) => item(x, visto[i] || "", visto[i] === "achou" ? "pronto" : i === k ? "atual" : "")) }, ...(fora ? [{ nome: "Fora do caminho", itens: [item("quem chamou", fora)] }] : [])], [conta("Valor", achou)]);
      ver(0, textos[0], -1);
      const fim = lugares.findIndex(Boolean);
      for (let k = 0; k < fim; k++) { visto[k] = k === 1 ? "não há" : "não tem"; ver(k, textos[k + 1], k); }
      ver(fim, textos[4], fim);
      visto[fim] = "achou"; for (let k = fim + 1; k < 4; k++) visto[k] = "nem olhou"; ver(4, textos[fim + 1], fim, lugares[fim]);
    },
  });
  return motor({
    apelido: etiquetas(false),
    copia: etiquetas(true),
    rasa: {
      titulo: "Lista dentro de lista",
      codigo: ["semana guarda duas listas", "outra é uma cópia de semana", "ponha ovo na 1ª de outra", "mostre semana"],
      rodar(foto) {
        const dentro = { A: ["arroz"], B: ["pão"] }, fora = [["A", "B"]];
        const ver = (l, t, a = "", mostra = "nada") => foto(l, t, [{ nome: "As listas de fora", itens: fora.map((x, i) => item(i ? "outra" : "semana", x.join(" e "))) }, { nome: "As listas de dentro", itens: Object.keys(dentro).map((x) => item(x, dentro[x].join(", "), x === a ? "atual" : "")) }], [conta("Na tela", mostra)]);
        const texto = () => fora[0].map((x) => dentro[x].join(" com ")).join(" | ");
        ver(0, "Semana é uma lista que aponta para duas listas, A e B.");
        fora.push([...fora[0]]);
        ver(1, "A lista de fora é nova. Mas ela aponta para as mesmas A e B.");
        dentro[fora[1][0]].push("ovo");
        ver(2, "A primeira de outra é a A. O ovo entra na A.", "A");
        ver(3, "Semana também aponta para a A, e mostra o ovo. Para separar tudo, use a cópia profunda.", "A", texto());
      },
    },
    arquivo: procura("Quem chamou não conta", "cidade", ["", "", "a do arquivo", "print"], "outra cidade", ["Há um cidade escrito no arquivo e outro em quem chamou. A função mostrar pede cidade: qual ela acha?", "Dentro da função mostrar, ninguém criou cidade.", "Ela não foi escrita dentro de outra função.", "O arquivo tem. A cidade de quem chamou nem foi olhada.", "Agora olha no arquivo."]),
    coberto: procura("Um nome pronto coberto", "list", ["", "", "[1, 2]", "o list do Python"], "", ["Alguém escreveu list = [1, 2] no arquivo. Uma função pede list.", "Dentro da função, não tem.", "Também não há função de fora.", "O arquivo tem um list, e a procura para. O list do Python ficou coberto.", "Agora olha no arquivo."]),
  });
})();
