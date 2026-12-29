// A corrente e a ficha, e a luz que acaba no meio, com e sem diário. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const TABELA = { 12: 5, 5: 31, 31: 8, 8: 44, 44: 17, 17: -1 }, FEITO = ["bloco 40 ocupado", "ficha aponta o 40", "pasta tem a ata"];
  const acha = (titulo, comFicha) => ({
    titulo,
    codigo: comFicha ? ["abra a ficha do arquivo", "olhe a linha 5", "leia o bloco"] : ["a pasta diz o primeiro bloco", "a tabela diz o próximo", "chegou ao 5º: leia o bloco"],
    rodar(foto) {
      const blocos = []; for (let b = 12; b !== -1; b = TABELA[b]) blocos.push(b);
      let consultas = 0;
      const ver = (linha, texto, ate, atual) => foto(linha, texto, [{ nome: comFicha ? "A ficha do arquivo" : "A corrente", itens: blocos.slice(0, ate).map((b, i) => item(`${i + 1}º`, `bloco ${b}`, i === atual ? "atual" : "")) }], [conta("Consultas até o 5º", consultas)]);
      if (comFicha) {
        ver(0, "Quero o quinto pedaço do mesmo arquivo. A ficha tem todos os endereços.", 6, -1);
        consultas = 1; ver(1, "Vou direto à linha 5.", 6, 4);
        ver(2, "Bloco 44, com uma consulta. A ficha não precisa dos anteriores.", 6, 4);
      } else {
        ver(0, "Quero o quinto pedaço da ata. A pasta só sabe o primeiro: bloco 12.", 1, 0);
        for (let i = 1; i <= 4; i++) { consultas++; ver(i === 4 ? 2 : 1, [`Depois do 12 vem o 5.`, "Depois do 5, o 31.", "Depois do 31, o 8.", "Depois do 8, o 44: é o quinto. Foram quatro consultas."][i - 1], i + 1, i); }
      }
    },
  });
  const luz = (titulo, codigo, faz) => ({
    titulo, codigo,
    rodar(foto) {
      const disco = [], diario = [];
      const ver = (linha, texto, { diz = "…", perdida = false } = {}) => foto(linha, texto, [
        { nome: "No disco", itens: FEITO.map((a) => item(a, disco.includes(a) ? "feito" : "falta", disco.includes(a) ? "pronto" : diz === "se contradiz" ? "marcado" : "")) },
        ...(diario.length ? [{ nome: "No diário", itens: diario.map((d) => item(d, perdida ? "descartado" : "", perdida ? "marcado" : "")) }] : []),
      ], [conta("Anotações", diz)]);
      faz(ver, disco, diario);
    },
  });
  return motor({
    corrente: acha("Seguir a corrente", false),
    ficha: acha("Ir pela ficha", true),
    sem: luz("A luz acabou, sem diário", ["anote o bloco", "anote a ficha", "anote a pasta", "religou: confira"], (ver, disco) => {
      ver(0, "Salvar a ata pede três anotações no disco.");
      disco.push(FEITO[0]); ver(0, "A primeira foi feita: o bloco 40 está marcado como ocupado.");
      ver(1, "A luz acabou aqui.");
      ver(3, "O bloco está ocupado, e nenhuma ficha aponta para ele. Ninguém sabe o que faltava.", { diz: "se contradiz" });
    }),
    com: luz("Com diário, lote completo", ["escreva o lote no diário", "escreva FIM", "faça as anotações", "religou: refaça os lotes com FIM"], (ver, disco, diario) => {
      ver(0, "Agora, primeiro se escreve o que será feito.");
      diario.push("lote da ata"); ver(0, "O lote tem as três anotações. O disco ainda não mudou.");
      diario.push("FIM"); ver(1, "O FIM diz que o lote está inteiro.");
      disco.push(FEITO[0]); ver(2, "A primeira anotação foi feita, e a luz acabou.");
      disco.push(FEITO[1], FEITO[2]); ver(3, "Ao religar, o lote tem FIM. O sistema refaz tudo.", { diz: "combinam" });
    }),
    corte: luz("Com diário, lote cortado", ["escreva o lote no diário", "escreva FIM", "faça as anotações", "religou: lote sem FIM, descarte"], (ver, disco, diario) => {
      ver(0, "A mesma ata. A luz vai acabar mais cedo.");
      diario.push("lote da ata"); ver(0, "O lote está no diário, e a luz acabou antes do FIM.");
      ver(3, "Sem FIM, o lote é descartado. A ata não foi salva, mas nada se contradiz.", { diz: "combinam", perdida: true });
    }),
  });
})();
