// Um roteiro com dois balcões e um kit de festa que não se mistura. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  class Balcao {
    criarFicha() { throw new Error("cada balcão diz qual ficha usa"); }
  }
  const jogos = Object.assign(new Balcao(), { criarFicha: () => ["peças", "manual"] });
  const rodas = Object.assign(new Balcao(), { criarFicha: () => ["freio", "pneu", "capacete"] });
  const balcao = (titulo, peca, nome, dono) => ({
    titulo,
    codigo: ["receba o brinquedo", "crie a ficha: é o passo do balcão", "confira o que a ficha pede", "responda"],
    rodar(foto) {
      const ver = (linha, texto, itens, resposta) => foto(linha, texto, [
        { nome: "O roteiro, igual para todos", itens: ["receber", "criar ficha", "conferir", "responder"].map((p, i) => item(p, "", i === linha ? "atual" : i < linha ? "pronto" : "")) },
        { nome: "A ficha deste balcão", itens },
      ], [conta("Balcão", nome), conta("Resposta", resposta)]);
      ver(0, `Chegou: ${peca}. O roteiro não sabe que ficha vem.`, [item("?")], "…");
      let ficha;
      try { ficha = dono.criarFicha(); } catch (erro) {
        ver(1, "Este balcão não disse qual ficha usa. O roteiro para com um erro claro.", [item("nenhuma", "", "marcado")], "erro");
        ver(1, `A mensagem: “${erro.message}”. Em Java, nem compilaria.`, [item("nenhuma", "", "marcado")], "erro");
        return;
      }
      ver(1, `O balcão de ${nome} criou a ficha dele, com ${ficha.length} itens.`, ficha.map((f) => item(f, "", "atual")), "…");
      ver(2, "O roteiro pergunta à ficha o que falta, sem saber de que tipo ela é.", ficha.map((f) => item(f, "ver")), "…");
      ver(3, "O roteiro ficou escrito uma vez só. Balcão novo só diz a ficha dele.", ficha.map((f) => item(f, "ver", "pronto")), `${ficha.length} itens a conferir`);
    },
  });
  return motor({
    jogos: balcao("O balcão de jogos", "o dominó", "jogos", jogos),
    rodas: balcao("O balcão de rodas", "o patinete", "rodas", rodas),
    esquecido: balcao("O passo esquecido", "a pipa", "sem nome", new Balcao()),
    festa: {
      titulo: "A festa que combina",
      codigo: ["peças soltas: escolha cada uma", "fábrica do mar: peça tudo a ela", "fábrica da floresta: peça tudo a ela", "tema novo: outra fábrica, inteira"],
      rodar(foto) {
        const TEMAS = { mar: ["toalha de ondas", "convite de peixe"], floresta: ["toalha de folhas", "convite de onça"], espaço: ["toalha de estrelas", "convite de foguete"] };
        const temaDe = (p) => Object.keys(TEMAS).find((t) => TEMAS[t].includes(p));
        const ver = (linha, texto, kit, fabrica) => {
          const combina = new Set(kit.map(temaDe)).size === 1;
          foto(linha, texto, [{ nome: "O kit", itens: kit.map((p) => item(p, temaDe(p), combina ? "pronto" : "marcado")) }], [conta("Quem criou", fabrica), conta("Combina?", combina ? "sim" : "não")]);
        };
        ver(0, "Cada peça está certa. A mistura, não: mar com floresta.", [TEMAS.mar[0], TEMAS.floresta[1]], "duas escolhas");
        ver(1, "Uma fábrica só entrega a família inteira. Não há como misturar.", TEMAS.mar, "fábrica do mar");
        ver(2, "Trocou a fábrica, trocou tudo junto. Quem monta a festa não mudou.", TEMAS.floresta, "fábrica da floresta");
        ver(3, "Tema novo é uma fábrica nova. Peça nova, como o chapéu, mexeria em todas.", TEMAS.espaço, "fábrica do espaço");
      },
    },
  });
})();
