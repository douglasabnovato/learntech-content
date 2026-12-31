// Erros: a lista importada, a ordem das partes, o erro que sobe e o erro engolido. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const LINHAS = ["banana;450", "maçã", ";300", "uva;dez", "pera;-5", "manga;700"];
  const problema = (l) => { const p = l.split(";"); if (p.length !== 2) return "sem preço"; if (!p[0]) return "sem nome"; if (!/^-?\d+$/.test(p[1])) return "não é número"; return Number(p[1]) > 0 ? "" : "não é maior que 0"; };
  const ordem = (titulo, falha) => ({
    titulo,
    codigo: ["tente: escreva A", "deu erro: escreva B", "sem erro: escreva C", "sempre: escreva D"],
    rodar(foto) {
      const saiu = [], pulou = falha ? 2 : 1, passos = falha ? [0, 1, 3] : [0, 2, 3];
      const T = falha ? ["O A aparece. Logo depois vem o erro.", "O erro é o esperado, e alguém o trata.", "O C foi pulado. O D roda também depois do erro."] : ["O A aparece, e nada dá errado.", "Sem erro, o B é pulado, e vem o C.", "O D roda sempre. É o lugar de fechar o que foi aberto."];
      const ver = (l, t, fim) => foto(l, t, [{ nome: "As partes", itens: ["tente", "deu erro", "sem erro", "sempre"].map((n, i) => item(n, saiu.includes("ABCD"[i]) ? "rodou" : i === pulou && fim === true ? "pulado" : "", i === l && !(fim === "abre") ? "atual" : saiu.includes("ABCD"[i]) ? "pronto" : "")) }], [conta("Na tela", saiu.join(" ") || "nada")]);
      ver(0, falha ? "Desta vez, o trecho vai falhar logo depois do A." : "Desta vez, nada vai falhar.", "abre");
      passos.forEach((p, i) => { saiu.push("ABCD"[p]); ver(p, T[i], i > 0); });
    },
  });
  return motor({
    importa: {
      titulo: "Uma lista com problemas",
      codigo: ["leia a próxima linha", "serve: guarde", "não serve: anote e siga", "acabou: mostre as duas listas"],
      rodar(foto) {
        const res = [];
        const ver = (l, t, k) => foto(l, t, [{ nome: "As linhas", itens: LINHAS.map((x, i) => item(x, res[i] === undefined ? "" : res[i] || "guardada", res[i] ? "marcado" : i === k ? "atual" : res[i] === "" ? "pronto" : "")) }], [conta("Guardadas", res.filter((r) => r === "").length), conta("Anotadas", res.filter(Boolean).length)]);
        const T = ["Nome e preço em ordem: guardada.", "Falta o preço. A linha é anotada, e a leitura continua.", "Falta o nome. Outra anotação.", "O preço veio como dez, por extenso. Não é número.", "Preço negativo não serve.", "Esta está boa, e só foi lida porque a leitura não parou."];
        ver(0, "Seis linhas de nome e preço. Queremos as boas, e saber o que houve com as outras.", -1);
        LINHAS.forEach((l, k) => { res[k] = problema(l); ver(res[k] ? 2 : 1, T[k], k); });
        ver(3, "Duas guardadas e quatro anotadas, cada uma com o seu motivo.", -1);
      },
    },
    certo: ordem("Nada deu errado", false),
    errado: ordem("Deu erro", true),
    sobe: {
      titulo: "O erro sobe",
      codigo: ["quem descobriu avisa", "sabe resolver? trate", "não sabe: passe a quem chamou"],
      rodar(foto) {
        const NOMES = ["ler o número", "ler a linha", "importar", "o programa"], nota = [];
        const ver = (l, t, k, s) => foto(l, t, [{ nome: "Quem chamou vem depois", itens: NOMES.map((n, i) => item(n, nota[i] || "", i === k ? s : "")) }], [conta("O erro está em", k === 2 ? "ninguém: foi tratado" : NOMES[k])]);
        nota[0] = "descobriu"; ver(0, "O preço é dez, por extenso. Ler o número não consegue, e avisa.", 0, "marcado");
        nota[1] = "traduziu"; ver(2, "Ler a linha não resolve, mas explica melhor: preço não é número. E passa para quem a chamou.", 1, "atual");
        nota[2] = "tratou"; ver(1, "Importar sabe o que fazer: anotar a linha e seguir.", 2, "pronto");
        nota[3] = "nem soube"; ver(1, "O programa continua. O erro parou em quem sabia resolver.", 2, "pronto");
      },
    },
    engole: {
      titulo: "O erro engolido",
      codigo: ["o programa tem um nome errado", "tratar qualquer erro", "tratar só número inválido"],
      rodar(foto) {
        const ver = (l, t, a, b, s) => foto(l, t, [{ nome: "O que cada tratamento mostra", itens: [item("qualquer erro", a, a ? "marcado" : ""), item("só número inválido", b, l === 2 ? "pronto" : "")] }], [conta("Defeito à vista", s)]);
        ver(0, "A pessoa digitou certo. O defeito é nosso: escrevemos totl no lugar de total.", "", "", "ainda não");
        ver(1, "Quem trata qualquer erro diz: digite um número válido. A culpa caiu na pessoa.", "culpa a pessoa", "", "não");
        ver(2, "Quem trata só o esperado deixa o outro aparecer: o nome totl não existe.", "culpa a pessoa", "mostra o defeito", "sim");
      },
    },
  });
})();
