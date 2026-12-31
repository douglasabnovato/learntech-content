// Oito pessoas inventadas, três exigências e quem cada regra deixa na chuva. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const G = [["Ana", 1, 1, 1], ["Bento", 1, 0, 1], ["Cida", 1, 1, 0], ["Davi", 1, 1, 1], ["Elza", 0, 0, 0], ["Fausto", 1, 0, 0], ["Gil", 0, 1, 1], ["Hilda", 1, 1, 1]];
  const NOMES = ["CPF", "comprovante", "celular"];
  const tem = (p) => NOMES.filter((_, i) => p[i + 1]).join(", ") || "nenhum dos três";
  const quadro = (fora, fim, det = tem) => [{ nome: "Quem chegou ao abrigo", itens: G.map((p) => item(p[0], det(p), fora(p) ? "marcado" : fim ? "pronto" : "")) }];
  return motor({
    juntas: {
      titulo: "Três regras leves",
      codigo: ["peça mais uma coisa", "quem não tem fica de fora", "conte quem sobrou na chuva"],
      rodar(foto) {
        const pede = [], vale = [], fora = (p) => vale.some((i) => !p[i + 1]);
        const ver = (l, t, r, fim) => foto(l, t, quadro(fora, fim), [conta("A regra pede", pede.map((i) => NOMES[i]).join(", ") || "nada"), conta("De fora", r)]);
        ver(0, "Oito pessoas inventadas, às duas da manhã. O abrigo ainda não pede nada.", "0 de 8");
        pede.push(0); vale.push(0); ver(1, "“É só o CPF.” Elza e Gil ficam de fora.", "2 de 8");
        pede.push(1); vale.push(1); ver(1, "“E um comprovante de endereço.” O de Bento e o de Fausto estão debaixo d’água.", "4 de 8");
        pede.push(2); ver(1, "“E um código no celular.” Quem mais fica de fora? Olhe antes de avançar.", "…");
        vale.push(2); ver(2, "A Cida. Cada pedido parecia leve, e juntos deixaram cinco de oito na chuva.", "5 de 8", true);
      },
    },
    uma: {
      titulo: "Basta um dos três",
      codigo: ["tem algum dos três?", "então entra", "conte quem sobrou na chuva"],
      rodar(foto) {
        const nada = (p) => !p[1] && !p[2] && !p[3];
        const ver = (l, t, f, r, fim) => foto(l, t, quadro(f, fim), [conta("A regra pede", "qualquer um dos três"), conta("De fora", r)]);
        ver(0, "Outra regra: basta CPF, ou comprovante, ou celular. Quem ainda não entra?", () => false, "…");
        ver(1, "Sete pessoas têm pelo menos um. Entram.", nada, "…", true);
        ver(2, "Elza não tem nenhum. A regra melhorou, e ainda falha com quem talvez mais precise.", nada, "1 de 8", true);
      },
    },
    ordem: {
      titulo: "Primeiro, o cobertor",
      codigo: ["a pessoa entra", "recebe o cobertor", "seca, completa a ficha com o que houver"],
      rodar(foto) {
        const ver = (l, t, r, fim, det) => foto(l, t, quadro(() => false, fim, det), [conta("De fora", r), conta("Ficha", l === 2 ? "com o que cada um tem" : "depois")]);
        ver(0, "E se a ficha não for a porta? Troque só a ordem dos passos.", "…", false);
        ver(0, "Os oito entram.", "0 de 8", true, () => "entrou");
        ver(1, "Os oito recebem cobertor. Um a mais custa um cobertor. Negar um pode custar uma vida.", "0 de 8", true, () => "com cobertor");
        ver(2, "Agora a ficha. A de Elza leva o nome e o que ela contar. O registro veio depois do direito.", "0 de 8", true, (p) => (p[0] === "Elza" ? "nome e relato" : tem(p)));
      },
    },
    perguntas: {
      titulo: "Foto para ganhar água?",
      codigo: ["serve para o objetivo?", "há jeito mais leve?", "vale o preço?"],
      rodar(foto) {
        const P = ["serve?", "há mais leve?", "vale o preço?"], R = [];
        const ver = (l, t, r) => foto(l, t, [{ nome: "As três perguntas", itens: P.map((x, i) => item(x, R[i] ?? "", i < R.length ? (i === 1 ? "marcado" : "pronto") : i === l && r === "…" ? "atual" : "")) }], [conta("Pedir foto do rosto", r)]);
        ver(0, "Alguém propõe fotografar o rosto de quem pega água, para ninguém levar duas vezes.", "…");
        R.push("em parte"); ver(1, "Ajuda, em parte: mostra quem já levou. Passe à segunda pergunta.", "…");
        R.push("há"); ver(1, "Há: uma lista com nome e quantidade, feita por quem entrega.", "não");
        ver(1, "Parou aqui. Se há jeito mais leve, use o mais leve. A terceira pergunta nem é necessária.", "não");
      },
    },
  });
})();
