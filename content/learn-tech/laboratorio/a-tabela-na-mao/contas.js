// O domingo que rendeu demais: a junção que duplica, a limpeza e a casa sem par. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const LEITURAS = [[1, 300], [2, 500], [3, null], [4, 200], [5, 400], [5, 400]].map(([casa, litros]) => ({ casa, litros }));
  const CADASTRO = [[1, "Lagoa", "A"], [2, "Lagoa", "B"], [2, "Lagoa", "C"], [3, "Vila", "D"], [5, "Vila", "E"]].map(([casa, bairro, dono]) => ({ casa, bairro, dono }));
  const litros = (l) => (l.litros === null ? "vazio" : `${l.litros} L`);
  const soma = (linhas) => linhas.reduce((s, l) => s + l.litros, 0);
  const total = (linhas) => soma(linhas).toLocaleString("pt-BR", { useGrouping: "always" });
  const pares = (l, cadastro) => cadastro.filter((c) => c.casa === l.casa);
  const juntar = (l, cadastro, guarda) => { const p = pares(l, cadastro); return p.length ? p.map((c) => ({ ...l, bairro: c.bairro })) : guarda ? [{ ...l, bairro: "sem cadastro" }] : []; };
  const unicas = LEITURAS.filter((l, i) => LEITURAS.findIndex((x) => x.casa === l.casa && x.litros === l.litros) === i);
  const comValor = unicas.filter((l) => l.litros !== null);
  const casas = CADASTRO.filter((c, i) => CADASTRO.findIndex((x) => x.casa === c.casa && x.bairro === c.bairro) === i);
  const fileiras = (leituras, cadastro, saida, i, novas) => [
    { nome: "Leituras", itens: leituras.map((l, k) => item(`casa ${l.casa}`, litros(l), k === i ? "marcado" : k < i ? "pronto" : "")) },
    { nome: "Cadastro", itens: cadastro.map((c) => item(`casa ${c.casa}`, c.dono ? `${c.bairro}, ${c.dono}` : c.bairro, i >= 0 && leituras[i]?.casa === c.casa ? "marcado" : "")) },
    { nome: "Tabela junta", itens: saida.map((l, k) => item(`${l.casa}: ${litros(l)}`, l.bairro, k >= saida.length - novas ? "atual" : "pronto")) },
  ];
  return motor({
    dobro: {
      titulo: "Seis linhas viram sete",
      codigo: ["para cada leitura:", "  procura a casa no cadastro", "  uma linha para cada par achado", "  nenhum par: guarda assim mesmo"],
      rodar(foto) {
        const saida = [];
        const ver = (linha, texto, i = -1, novas = 0) => foto(linha, texto, fileiras(LEITURAS, CADASTRO, saida, i, novas), [conta("Leituras", LEITURAS.length), conta("Linhas juntas", saida.length), conta("Soma antes de juntar", `${total(LEITURAS)} L`), conta("Soma depois", `${total(saida)} L`)]);
        ver(0, "Seis leituras de domingo e o cadastro, com o bairro e o dono. Quantas linhas vão sair?");
        const FALAS = ["A casa 1 está uma vez no cadastro: sai uma linha.", "A casa 2 trocou de dono e está duas vezes. Os mesmos 500 litros saem em dobro!", "A casa 3 não mandou leitura. O vazio entra na soma como se fosse zero.", "A casa 4 não está no cadastro. Fica, com o aviso “sem cadastro”.", "A casa 5 tem um par: sai uma linha.", "É a mesma leitura da casa 5, enviada outra vez. Também entra."];
        LEITURAS.forEach((l, i) => { const p = juntar(l, CADASTRO, true); saida.push(...p); ver(pares(l, CADASTRO).length ? 2 : 3, FALAS[i], i, p.length); });
        // O fecho resume a cena: nenhuma linha do método está rodando.
        ver(undefined, `Entraram ${LEITURAS.length} linhas e saíram ${saida.length}. A soma passou de ${total(LEITURAS)} para ${total(saida)} litros, sem nenhum erro na tela.`);
      },
    },
    limpar: {
      titulo: "Limpar antes de juntar",
      codigo: ["tira a leitura repetida", "tira a leitura vazia, e conta", "deixa cada casa uma vez no cadastro", "só então junta"],
      rodar(foto) {
        const ver = (linha, texto, l, c, s = [], novas = 0) => foto(linha, texto, fileiras(l, c, s, -1, novas), [conta("Leituras", l.length), conta("Linhas juntas", s.length), conta("Soma das leituras", `${total(l)} L`)]);
        ver(0, "As mesmas tabelas. Antes de juntar, três faxinas.", LEITURAS, CADASTRO);
        ver(0, "A casa 5 mandou a mesma leitura duas vezes. Se o horário fosse outro, seriam duas boas.", unicas, CADASTRO);
        ver(1, "A casa 3 sai da conta, anotada como “sem leitura”. Vazio não é zero.", comValor, CADASTRO);
        ver(2, "Para saber o bairro, o dono não importa. Sem ele, a casa 2 aparece uma vez só.", comValor, casas.map(({ casa, bairro }) => ({ casa, bairro })));
        const certa = comValor.flatMap((l) => juntar(l, casas, true));
        ver(3, `Entraram ${comValor.length}, saíram ${certa.length}, e a soma é a mesma: ${total(certa)} litros.`, comValor, casas.map(({ casa, bairro }) => ({ casa, bairro })), certa, certa.length);
      },
    },
    some: {
      titulo: "A casa que ia sumir",
      codigo: ["só quem tem par (inner)", "todas as leituras (left)"],
      rodar(foto) {
        const ver = (linha, texto, s, novas = 0) => foto(linha, texto, fileiras(comValor, casas.map(({ casa, bairro }) => ({ casa, bairro })), s, -1, novas), [conta("Soma das leituras", `${total(comValor)} L`), conta("Soma da tabela junta", `${total(s)} L`)]);
        const [so, todas] = [false, true].map((g) => comValor.flatMap((l) => juntar(l, casas, g)));
        ver(0, "A casa 4 gastou 200 litros, mas não está no cadastro. O que acontece com ela?", []);
        ver(0, `Guardando só quem tem par, ela some, e ${soma(comValor) - soma(so)} litros desaparecem do relatório.`, so, so.length);
        ver(1, "Guardando todas as leituras, ela fica num grupo próprio, e alguém vai conferir o cadastro.", todas, todas.length);
      },
    },
  });
})();
