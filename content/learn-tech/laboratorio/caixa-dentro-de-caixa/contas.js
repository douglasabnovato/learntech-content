// O peso da doação, com a pilha de quem espera; a mesma conta com um laço; e a torre de três caixas. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const caixa = (nome, latas, caixas = []) => ({ nome, latas, caixas });
  const doacao = () => caixa("Grande", [2, 3], [caixa("Azul", [5], [caixa("Pequena", [1, 1])]), caixa("Verde", [4])]);
  const soma = (l) => l.reduce((a, b) => a + b, 0);

  return motor({
    peso: {
      titulo: "O peso da doação",
      codigo: ["peso(caixa):", "  total = soma das latas", "  para cada caixa de dentro:", "    total += peso(dentro)", "  responde total"],
      rodar(foto) {
        const pilha = [];
        const prontas = [];
        let fundo = 0;
        let abertas = 0;
        const ver = (linha, texto, estado = "atual") =>
          foto(
            linha,
            texto,
            [
              { nome: "Pilha: a última é a que trabalha", itens: pilha.map((c, i) => item(c.nome, `${c.total} kg`, i === pilha.length - 1 ? estado : "")) },
              { nome: "Já responderam", itens: prontas.map((c) => item(c.nome, `${c.total} kg`, "pronto")) },
            ],
            [conta("Caixas abertas", abertas), conta("Maior pilha até aqui", fundo)],
          );
        function peso(c) {
          const minha = { nome: c.nome, total: 0 };
          pilha.push(minha);
          abertas++;
          fundo = Math.max(fundo, pilha.length);
          ver(0, `Abriu a ${c.nome}.${pilha.length > 1 ? ` A ${pilha.at(-2).nome} fica esperando, com ${pilha.at(-2).total} kg guardados.` : " Ela ainda não sabe o seu peso."}`);
          minha.total = soma(c.latas);
          ver(1, `As latas da ${c.nome} somam ${minha.total} kg.${c.caixas.length ? "" : " Não há caixa dentro: ela pode responder na hora."}`);
          for (const dentro of c.caixas) {
            const veio = peso(dentro);
            const antes = minha.total;
            minha.total += veio;
            ver(3, `A ${dentro.nome} respondeu ${veio}. A ${c.nome} volta a trabalhar: ${antes} + ${veio} = ${minha.total}.`, "atual");
          }
          pilha.pop();
          prontas.push(minha);
          ver(4, `A ${c.nome} responde ${minha.total} kg e sai da pilha.${pilha.length ? "" : " Era a última: acabou."}`, "marcado");
          return minha.total;
        }
        peso(doacao());
      },
    },
    laco: {
      titulo: "O mesmo, com um laço",
      codigo: ["abrir = [grande], total = 0", "enquanto abrir tem caixas:", "  atual = tira a última", "  total += latas da atual", "  põe em abrir as de dentro"],
      rodar(foto) {
        const abrir = [doacao()];
        let total = 0;
        let agora = null;
        const ver = (linha, texto) =>
          foto(
            linha,
            texto,
            [
              { nome: "Lista do que falta abrir", itens: abrir.map((c) => item(c.nome, "fechada", c.nova ? "marcado" : "")) },
              { nome: "Aberta agora", itens: agora ? [item(agora.nome, `${soma(agora.latas)} kg em latas`, "atual")] : [] },
            ],
            [conta("Total", `${total} kg`)],
          );
        ver(0, "A pilha agora é uma lista sua. Ela começa só com a Grande.");
        while (abrir.length > 0) {
          agora = abrir.pop();
          ver(2, `Tirou a última da lista: a ${agora.nome}.`);
          const antes = total;
          total += soma(agora.latas);
          ver(3, `Somou as latas: ${antes} + ${soma(agora.latas)} = ${total}.`);
          abrir.push(...agora.caixas.map((c) => ({ ...c, nova: true })));
          ver(4, agora.caixas.length ? agora.caixas.length > 1 ? `Entraram na lista as caixas de dentro: ${agora.caixas.map((c) => c.nome).join(" e ")}.` : `Entrou na lista a caixa de dentro: ${agora.caixas[0].nome}.` : `A ${agora.nome} não tem caixa dentro. Nada entra na lista.`);
          for (const c of abrir) c.nova = false;
        }
        agora = null;
        ver(1, `A lista ficou vazia. O total é ${total} kg, o mesmo da recursão.`);
      },
    },
    torre: {
      titulo: "A torre de três caixas",
      codigo: ["mover(n, de, para, apoio):", "  se n é 0, nada a fazer", "  mover(n − 1, de, apoio, para)", "  leva a caixa n", "  mover(n − 1, apoio, para, de)"],
      rodar(foto) {
        const cantos = { A: [3, 2, 1], B: [], C: [] };
        const TAMANHO = { 1: "pequena", 2: "média", 3: "grande" };
        let feitos = 0;
        const ver = (linha, texto, movida = 0) =>
          foto(
            linha,
            texto,
            Object.entries(cantos).map(([nome, l]) => ({ nome: `Canto ${nome}, de baixo para cima`, itens: l.map((n) => item(n, TAMANHO[n], n === movida ? "atual" : "")) })),
            [conta("Movimentos", feitos)],
          );
        ver(0, "Leve as três do canto A para o C, uma por vez, sem pôr a maior sobre a menor.");
        function mover(n, de, para, apoio) {
          if (n === 0) return;
          mover(n - 1, de, apoio, para);
          cantos[para].push(cantos[de].pop());
          feitos++;
          ver(3, n === 3 ? `A grande vai de ${de} para ${para}. Só deu porque as outras duas esperam no ${apoio}.` : `A ${TAMANHO[n]} vai de ${de} para ${para}.${feitos === 7 ? " Pronto: 7 movimentos, e não dá com menos." : ""}`, n);
          mover(n - 1, apoio, para, de);
        }
        mover(3, "A", "C", "B");
      },
    },
  });
})();
