// Juntar duas listas, separar em pedaços, contar três turnos e montar subconjuntos, um passo por vez. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const COZINHA = ["Ana", "Beto", "Caio", "Duda"], BARRACA = ["Caio", "Duda", "Eva"], RUA = ["Ana", "Beto", "Caio", "Duda", "Eva", "Fábio", "Gil"];
  return motor({
    camisetas: {
      titulo: "Quantas camisetas?",
      codigo: ["comece com a lista da cozinha", "pegue o próximo nome da barraca", "já está: não repita", "não está: acrescente"],
      rodar(foto) {
        const uniao = [...COZINHA];
        const ver = (linha, texto, nome, repetido) =>
          foto(linha, texto, [{ nome: "Lista da barraca", itens: BARRACA.map((n) => item(n, "", n === nome ? "atual" : "")) }, { nome: "Quem ganha camiseta", itens: uniao.map((n) => item(n, "", n === repetido ? "marcado" : n === nome ? "atual" : "")) }], [conta("Camisetas", uniao.length)]);
        ver(0, "Quatro nomes na cozinha, quatro camisetas. Faltam os três da barraca.");
        for (const nome of BARRACA) {
          const ja = uniao.includes(nome);
          if (!ja) uniao.push(nome);
          ver(ja ? 2 : 3, ja ? `${nome} já está na lista. Uma pessoa, uma camiseta.` : `${nome} é um nome novo. Entra, e o total sobe para ${uniao.length}.`, nome, ja ? nome : "");
        }
      },
    },
    pedacos: {
      titulo: "Os quatro pedaços",
      codigo: ["ponha cada morador num pedaço só", "união: em pelo menos uma", "interseção: nas duas", "diferença: na cozinha, e não na barraca", "complementar: fora da cozinha"],
      rodar(foto) {
        const pedaco = (n) => (COZINHA.includes(n) ? (BARRACA.includes(n) ? 1 : 0) : BARRACA.includes(n) ? 2 : 3);
        const NOMES = ["Só na cozinha", "Nas duas", "Só na barraca", "Em nenhuma"];
        const ver = (linha, texto, quais) =>
          foto(linha, texto, NOMES.map((nome, k) => ({ nome, itens: RUA.filter((n) => pedaco(n) === k).map((n) => item(n, "", quais.includes(k) ? "pronto" : "")) })), [conta("Pessoas", RUA.filter((n) => quais.includes(pedaco(n))).length)]);
        ver(0, "Sete moradores, cada um em um pedaço só. Eles são o universo.", [0, 1, 2, 3]);
        ver(1, "União: três pedaços. Quem está nas duas listas conta uma vez.", [0, 1, 2]);
        ver(2, "Interseção: só o pedaço do meio. Caio e Duda precisam de turnos em horas diferentes.", [1]);
        ver(3, "Diferença: saem os que também estão na barraca.", [0]);
        ver(4, "Complementar: todos os moradores que não cozinham. Eva entra aqui.", [2, 3]);
      },
    },
    turnos: {
      titulo: "Comece pelo meio",
      codigo: ["escreva quem está nos três turnos", "tire o meio de cada par", "tire tudo isso de cada turno", "some os pedaços"],
      rodar(foto) {
        const M = 22, T = 18, N = 12, MT = 8, MN = 5, TN = 4, MTN = 2;
        const pares = [MT, MN, TN].map((n) => n - MTN), sos = [M - MT - MN + MTN, T - MT - TN + MTN, N - MN - TN + MTN];
        const soma = (l) => l.reduce((a, b) => a + b, 0);
        const ver = (linha, texto, passo) => {
          const linhaDe = (nome, nomes, valores, chega) => ({ nome, itens: nomes.map((n, i) => item(n, passo >= chega ? valores[i] : "?", passo === chega ? "atual" : passo === 3 ? "pronto" : "")) });
          const prontos = [[MTN], pares, sos].slice(0, passo + 1).flat();
          foto(linha, texto, [linhaDe("Nos três", ["M, T e N"], [MTN], 0), linhaDe("Em dois, e só em dois", ["M e T", "M e N", "T e N"], pares, 1), linhaDe("Em um só", ["só M", "só T", "só N"], sos, 2)], [conta("Já contados", soma(prontos))]);
        };
        ver(0, "Nos três turnos há 2 pessoas. É o único número que já vem pronto.", 0);
        ver(1, "Manhã e tarde têm 8, mas 2 são dos três turnos. Sobram 6. Faça igual nos outros pares.", 1);
        ver(2, "Só de manhã: 22 menos 6, menos 3 e menos 2. São 11.", 2);
        ver(3, "Ninguém foi contado duas vezes: 37 pessoas. Dos 40 inscritos, 3 estão sem turno.", 3);
      },
    },
    subconjuntos: {
      titulo: "Entra ou não entra?",
      codigo: ["comece com o grupo vazio", "pegue a próxima pessoa", "copie cada grupo, agora com ela"],
      rodar(foto) {
        let grupos = [""];
        const ver = (linha, texto, novos) => foto(linha, texto, [{ nome: "Grupos possíveis", itens: grupos.map((g) => item(g || "vazio", "", novos.includes(g) ? "atual" : "")) }], [conta("Grupos", grupos.length)]);
        ver(0, "Sem olhar para ninguém, há um grupo só: o vazio.", [""]);
        for (const [nome, letra, texto] of [["Caio", "C", "Caio entra ou não entra. Um grupo vira dois."], ["Duda", "D", "Cada grupo ganha uma cópia com Duda. Dois viram quatro."], ["Eva", "E", "Com Eva, dobra de novo: 2 × 2 × 2 = 8. O vazio e o grupo todo também contam."]]) {
          const novos = grupos.map((g) => g + letra);
          grupos = [...grupos, ...novos];
          ver(2, texto, novos);
        }
      },
    },
  });
})();
