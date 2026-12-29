// Uma tabela com um grupo pequeno, e a conta que descobre o que foi escondido. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const T = [["parda", 41], ["branca", 28], ["preta", 17], ["indígena", 3], ["amarela", 0], ["não quis dizer", 6]];
  const TOTAL = T.reduce((s, x) => s + x[1], 0);
  const cena = (titulo, abertura, passos) => ({
    titulo,
    codigo: ["publique a tabela", "esconda o grupo pequeno", "alguém faz: total menos o que se vê", "sobrou um número exato?"],
    rodar(foto) {
      const ver = (l, t, tabela, esconde, total, r) => foto(l, t, [{ nome: "O que foi publicado", itens: tabela.map(([n, q]) => item(n, esconde.includes(n) ? "escondido" : q, esconde.includes(n) ? "marcado" : l === 2 ? "atual" : "")) }], [conta("Total publicado", total), conta("Dá para descobrir?", r)]);
      ver(0, abertura, passos.tabela ?? T, passos.comeca ?? [], passos.total ?? TOTAL, "…");
      for (const [l, t, esc, r] of passos.lista) ver(l, t, passos.tabela ?? T, esc, passos.total ?? TOTAL, r);
    },
  });
  const I = ["indígena"], soma = (esc) => T.filter(([n]) => !esc.includes(n)).reduce((s, x) => s + x[1], 0);
  const JUNTOS = [...T.filter(([n]) => n !== "indígena" && n !== "amarela"), ["indígena ou amarela", 3]];
  return motor({
    uma: cena("Esconder um só", "Números inventados. São 3 casas num grupo: quem lê quase sabe quais são.", { lista: [[1, "O bairro esconde esse número. Parece resolvido. Está?", I, "…"], [2, `Alguém soma o que se vê: 41 + 28 + 17 + 0 + 6 = ${soma(I)}.`, I, "…"], [3, `${TOTAL} − ${soma(I)} = ${TOTAL - soma(I)}. O número escondido voltou.`, I, `sim: ${TOTAL - soma(I)}`]] }),
    juntar: cena("Juntar com um zero", "Outra ideia: juntar os dois grupos menores num só. O 3 some?", { tabela: JUNTOS, lista: [[1, "3 + 0 = 3. O grupo novo continua pequeno, e é escondido.", ["indígena ou amarela"], "…"], [3, "O total devolve o 3 de novo. E a tabela já não diz quantos são de cada grupo.", ["indígena ou amarela"], "sim: 3"]] }),
    duas: cena("Esconder dois", "Agora, esconda também um grupo que não é pequeno.", { comeca: I, lista: [[1, "Dois números escondidos. O que a soma ainda conta?", [...I, "preta"], "…"], [2, `Do total, sobram ${TOTAL - soma([...I, "preta"])}, para os dois juntos.`, [...I, "preta"], "só a soma: 20"], [3, "Pode ser 1 e 19, 3 e 17, 8 e 12… Pela conta, ninguém sabe qual.", [...I, "preta"], "não, só a soma"]] }),
    perto: cena("Sem o total", "Último jeito: esconder só o pequeno, e não dar o total.", { comeca: I, total: "não publicado", lista: [[2, `O que se vê soma ${soma(I)}. Falta o total para fazer a conta.`, I, "…"], [3, "Sem total, a conta para. Nem “perto de 100” serve: menos 92, sobra pouca gente, e isso já é pista.", I, "não"]] }),
  });
})();
