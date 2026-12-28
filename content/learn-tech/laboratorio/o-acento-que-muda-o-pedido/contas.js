// A troca que revela a crase, a palavra trocada, quem manda no verbo e o corretor que só compara. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  return motor({
    crase: {
      titulo: "Troque e escute",
      codigo: ["troque por uma palavra masculina", "virou “ao”? leva crase", "não virou? em geral não leva", "cidade: use “voltei”"],
      rodar(foto) {
        const ver = (linha, texto, antes, troca, ficou, estado) => foto(linha, texto, [{ nome: "A dúvida", itens: [item(antes, "", ficou ? "" : "atual")] }, { nome: "A troca", itens: troca ? [item(troca, "", "atual")] : [] }, { nome: "Fica assim", itens: ficou ? [item(ficou, /à/.test(ficou) ? "com crase" : "sem crase", estado)] : [] }], [conta("Leva crase?", !ficou ? "a descobrir" : /à/.test(ficou) ? "sim" : "não")]);
        ver(0, "“Fui a praça” ou “fui à praça”? Troque a praça por um lugar masculino.", "fui a / à praça", "", "", "");
        ver(1, "“Fui ao parque.” Apareceram dois sons juntos, o “a” e o “o”. Com a praça, são dois “a”.", "fui a / à praça", "fui ao parque", "fui à praça", "pronto");
        ver(2, "“Vi o parque.” Só há o artigo, e um “a” só não leva crase.", "vi a / à praça", "vi o parque", "vi a praça", "pronto");
        ver(3, "Com lugares: “voltei da Bahia”. Voltei “da”, vou “à”.", "vou a / à Bahia", "voltei da Bahia", "vou à Bahia", "pronto");
        ver(3, "“Voltei de Brasília.” Voltei “de”, vou “a”, sem crase.", "vou a / à Brasília", "voltei de Brasília", "vou a Brasília", "pronto");
      },
    },
    palavra: {
      titulo: "A palavra que serve",
      codigo: ["mas ou mais: cabe “porém”?", "mal ou mau: cabe “bem”?", "há ou a: cabe “faz”?", "senão: cabe “do contrário”?"],
      rodar(foto) {
        const CASOS = [["queria ir, ___ choveu", "queria ir, porém choveu", "mas", "Cabe “porém”. Então é “mas”. O “mais” é o contrário de “menos”."], ["o som está ___ instalado", "o som está bem instalado", "mal", "Cabe “bem”. O contrário de “bem” é “mal”; o de “bom” é “mau”."], ["voltamos daqui ___ dois dias", "daqui faz dois dias?", "a", "“Faz” não cabe: ainda vai acontecer. Fica o “a”, sem h."], ["fale agora, ___ perde a vez", "fale agora, do contrário perde a vez", "senão", "Cabe “do contrário”. Então é uma palavra só."]];
        CASOS.forEach(([frase, troca, certa, texto], n) => foto(n, texto, [{ nome: "A frase", itens: [item(frase, "")] }, { nome: "A troca", itens: [item(troca, n === 2 ? "não cabe" : "cabe", n === 2 ? "marcado" : "atual")] }, { nome: "A palavra", itens: [item(certa, "", "pronto")] }], [conta("Dúvidas resolvidas", `${n + 1} de 4`)]));
      },
    },
    verbo: {
      titulo: "Quem manda no verbo?",
      codigo: ["ache o verbo", "pergunte: quem?", "ponha os dois de acordo", "“haver” de existir: sem dono"],
      rodar(foto) {
        const ver = (linha, texto, partes, dono) => foto(linha, texto, [{ nome: "A frase", itens: partes.map(([p, d = "", e = ""]) => item(p, d, e)) }], [conta("Quem manda", dono)]);
        ver(0, "“Filmes” está ao lado do verbo, e puxa o ouvido para “estão”. Cuidado.", [["a lista"], ["dos filmes", "o vizinho", "marcado"], ["está ou estão?", "o verbo", "atual"], ["na porta"]], "?");
        ver(1, "Quem está na porta? A lista. É ela que manda, mesmo de longe.", [["a lista", "quem está", "atual"], ["dos filmes", "o vizinho"], ["está", "o verbo", "pronto"], ["na porta"]], "a lista, uma só");
        ver(2, "Quem falta? Duas cadeiras. O dono veio depois do verbo, e continua mandando.", [["faltam", "o verbo", "pronto"], ["duas cadeiras", "quem falta", "atual"]], "duas cadeiras");
        ver(3, "Com “haver” no sentido de existir, ninguém manda. Fica no singular.", [["havia", "o verbo", "pronto"], ["muitas pessoas", "não manda"]], "ninguém");
      },
    },
    corretor: {
      titulo: "O corretor só compara",
      codigo: ["a palavra está na lista?", "está: passa", "não está: sublinha", "o sentido fica com você"],
      rodar(foto) {
        const LISTA = new Set("a às as chegou sessão trás traz sua cadeira 19h atrasado".split(" "));
        const ver = (linha, texto, frase, errada) => {
          const p = frase.split(" ");
          const fora = p.filter((x) => !LISTA.has(x.toLowerCase()));
          foto(linha, texto, [{ nome: "O que ele vê", itens: p.map((x) => item(x, fora.includes(x) ? "fora da lista" : "na lista", fora.includes(x) ? "atual" : x === errada ? "marcado" : "")) }], [conta("Ele aponta", fora.length), conta("Erros de verdade", errada ? 1 : 0)]);
        };
        ver(2, "“Atrazado” não existe na lista. Este ele pega.", "Chegou atrazado", "atrazado");
        ver(1, "“Trás” existe: está em “para trás”. Ele deixa passar, e a frase está errada.", "Trás sua cadeira", "Trás");
        ver(1, "“As” existe também. Falta a crase da hora marcada, e ele não aponta.", "Sessão as 19h", "as");
        ver(3, "Corrigida por gente. Os corretores de hoje pegam mais que este, e ainda erram.", "Sessão às 19h", "");
      },
    },
  });
})();
