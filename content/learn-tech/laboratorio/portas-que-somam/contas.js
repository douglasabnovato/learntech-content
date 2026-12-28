// O somador de quatro bits, as duas portas que lembram e a busca do caso em que duas regras diferem. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const VALE = [1, 2, 4, 8];

  const somar = (titulo, x, y, fim) => ({
    titulo,
    codigo: ["da direita para a esquerda:", "  fica: A XOR B XOR o que vem", "  vai 1 se dois ou três são 1", "o último “vai” vira o bit de 16"],
    rodar(foto) {
      const bit = (n, i) => (n >> i) & 1;
      const fica = [];
      let vem = 0;
      const ver = (linha, texto, i = -1, extra = []) => {
        const fileira = (nome, n) => ({ nome, itens: [3, 2, 1, 0].map((k) => item(bit(n, k), VALE[k], k === i ? "marcado" : "")) });
        foto(linha, texto, [fileira(`A = ${x}`, x), fileira(`B = ${y}`, y), { nome: "Fica", itens: [...extra, ...fica.map((f, k) => item(f, VALE[fica.length - 1 - k], !k && i >= 0 ? "atual" : "pronto"))] }], [conta("Vai para a esquerda", vem)]);
      };
      ver(0, `Os dois números entram em binário. Nenhum “+” será usado: só portas.`);
      for (let i = 0; i < 4; i++) {
        const [a, b, veio] = [bit(x, i), bit(y, i), vem];
        const uns = a + b + veio;
        fica.unshift(a ^ b ^ veio);
        vem = (a & b) | ((a ^ b) & veio);
        ver(vem ? 2 : 1, `${i ? `Entram ${a}, ${b} e ${veio}, que veio da direita` : `Entram ${a} e ${b}, sem nada à direita`}: ${["nenhum 1", "um 1", "dois 1", "três 1"][uns]}. Fica ${fica[0]} e vai ${vem}.`, i);
      }
      const ultimo = vem;
      vem = 0;
      ver(3, fim, -1, ultimo ? [item(1, 16, "atual")] : []);
    },
  });

  const casos = (titulo, regras, f, g, fim) => ({
    titulo,
    codigo: ["para cada caso de A, B e C:", "  responde pela regra comprida", "  responde pela regra curta", "  diferentes? para e mostra"],
    rodar(foto) {
      const vistos = [];
      const saida = () => [conta("Comprida", regras[0]), conta("Curta", regras[1])];
      const ver = (linha, texto) => foto(linha, texto, [{ nome: "Casos já conferidos, A B C", itens: vistos.map((v, i) => item(v.nome, v.igual ? "iguais" : "diferentes", i === vistos.length - 1 && linha ? (v.igual ? "pronto" : "atual") : "pronto")) }], saida());
      ver(0, "São três letras: 8 casos ao todo. As duas regras precisam concordar em todos.");
      for (let n = 0; n < 8; n++) {
        const [a, b, c] = [(n >> 2) & 1, (n >> 1) & 1, n & 1];
        const [p, q] = [f(a, b, c), g(a, b, c)].map(Number);
        vistos.push({ nome: `${a}${b}${c}`, igual: p === q });
        if (p !== q) {
          ver(3, `A = ${a}, B = ${b}, C = ${c}: a comprida dá ${p}, e a curta dá ${q}. A troca estava errada.`);
          return;
        }
        ver(2, `A = ${a}, B = ${b}, C = ${c}: as duas dão ${p}.`);
      }
      ver(0, fim);
    },
  });

  return motor({
    nove: somar("9 + 7, só com portas", 9, 7, "O último “vai” vale 16, e os outros ficaram em 0. 9 + 7 = 16."),
    cinco: somar("5 + 6, só com portas", 5, 6, "8 + 2 + 1 = 11. O último “vai” é 0: a soma coube em quatro bits."),
    lembrar: {
      titulo: "Duas portas que lembram",
      codigo: ["Q = NÃO OU (apaga, o outro)", "outro = NÃO OU (liga, Q)", "os dois fios em 0: mantém"],
      rodar(foto) {
        const nor = (a, b) => (a || b ? 0 : 1);
        let [q, outro] = [0, 1];
        const passar = (liga, apaga, linha, texto) => {
          for (let i = 0; i < 3; i++) {
            q = nor(apaga, outro);
            outro = nor(liga, q);
          }
          foto(linha, texto, [{ nome: "Fios que entram", itens: [item(liga, "liga", liga ? "marcado" : ""), item(apaga, "apaga", apaga ? "marcado" : "")] }, { nome: "O que as portas guardam", itens: [item(q, "Q", "atual"), item(outro, "outro")] }], [conta("Guardado", q)]);
        };
        passar(0, 0, 2, "Começa guardando 0. A saída de cada porta entra na outra, em círculo.");
        passar(1, 0, 1, "O fio “liga” vai a 1. O outro cai para 0, e o Q sobe para 1.");
        passar(0, 0, 2, "O fio voltou a 0, e o Q continua em 1. A resposta já não depende só do que entra agora.");
        passar(0, 1, 0, "O fio “apaga” vai a 1, e o Q cai para 0.");
        passar(0, 0, 2, "Solta o fio, e o 0 fica. São as mesmas entradas do passo 3, com outra resposta: isso é memória.");
      },
    },
    errada: casos("A troca que estava errada", ["(A e B) ou (não A e C)", "B ou C"], (a, b, c) => (a && b) || (!a && c), (a, b, c) => b || c, ""),
    certa: casos("Uma troca que está certa", ["(A e B) ou (A e não B) ou C", "A ou C"], (a, b, c) => (a && b) || (a && !b) || c, (a, b, c) => a || c, "Oito casos, oito acordos. Agora, sim, dá para usar a regra curta."),
  });
})();
