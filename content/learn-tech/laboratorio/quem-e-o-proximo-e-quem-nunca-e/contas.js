// A fila com prioridade, o envelhecimento, o sorteio e o caso de Marte. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const TODOS = [
    { nome: "A", chega: 0, dura: 6, prio: 3 },
    { nome: "B", chega: 0, dura: 6, prio: 3 },
    { nome: "C", chega: 0, dura: 4, prio: 1 },
    { nome: "D", chega: 4, dura: 4, prio: 6 },
  ];
  const fila = (titulo, envelhece) => ({
    titulo,
    codigo: ["roda a maior prioridade; entre iguais, reveza", "cada vez usa até 2 instantes", envelhece ? "a cada duas vezes de lado, sobe 1" : "ninguém sobe por esperar"],
    rodar(foto) {
      const vivos = TODOS.map((p, vez) => ({ ...p, falta: p.dura, atual: p.prio, espera: 0, vez }));
      const ordem = [];
      let t = 0;
      let contador = 4;
      let comecouC = "…";
      const ver = (texto, quem, linha) => foto(linha, texto, [{ nome: "Processos", itens: vivos.filter((p) => p.chega <= t).map((p) => item(p.nome, p.falta ? `prioridade ${p.atual}` : "acabou", p === quem ? "atual" : p.falta ? "" : "pronto")) }, { nome: "Quem rodou", itens: ordem.map((n) => item(n)) }], [conta("Instante", t), conta("O C começou em", comecouC)]);
      ver("A e B têm prioridade 3, e o C, 1. O D ainda vai chegar, com 6.", null, 0);
      while (vivos.some((p) => p.falta)) {
        const prontos = vivos.filter((p) => p.falta && p.chega <= t);
        const p = prontos.reduce((a, b) => (b.atual > a.atual || (b.atual === a.atual && b.vez < a.vez) ? b : a));
        const primeira = p.falta === p.dura;
        const subiu = p.atual > p.prio && p.falta > 2;
        if (p.nome === "C" && primeira) comecouC = t;
        const roda = Math.min(2, p.falta);
        p.falta -= roda;
        t += roda;
        ordem.push(p.nome.repeat(roda));
        p.vez = contador++;
        p.atual = p.prio;
        p.espera = 0;
        let alguem = false;
        if (envelhece)
          for (const q of prontos)
            if (q !== p && ++q.espera % 2 === 0) {
              q.atual = Math.min(7, q.atual + 1);
              alguem = true;
            }
        const texto = p.nome === "C" && primeira ? `O C roda pela primeira vez, no instante ${comecouC}.` : p.nome === "D" && primeira ? "Chegou o D, com 6. Passa na frente de todos." : `Roda o ${p.nome}.${p.falta ? "" : " Acabou."}${subiu ? " Voltou à prioridade de origem." : ""}`;
        ver(texto + (alguem ? " Quem esperou subiu um ponto." : ""), p, alguem ? 2 : primeira ? 0 : 1);
      }
    },
  });
  return motor({
    fixa: fila("Sem envelhecer", false),
    envelhece: fila("Envelhecendo", true),
    sorteio: {
      titulo: "Sorteio com bilhetes",
      codigo: ["A tem 50 bilhetes; B, 30; C, 20", "sorteie um bilhete de 0 a 99", "roda o dono dele"],
      rodar(foto) {
        const BILHETES = { A: 50, B: 30, C: 20 };
        let s = 7;
        const acaso = () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 2 ** 32;
        const vezes = { A: 0, B: 0, C: 0 };
        let feitos = 0;
        const ver = (linha, texto) => foto(linha, texto, [{ nome: "Vezes de cada um", itens: Object.entries(vezes).map(([n, v]) => item(n, `${v.toLocaleString("pt-BR")} vez${v === 1 ? "" : "es"}`, v && v === Math.max(...Object.values(vezes)) ? "atual" : "")) }], [conta("Sorteios", feitos.toLocaleString("pt-BR")), ...Object.keys(BILHETES).map((n) => conta(`Parte do ${n}`, feitos ? `${Math.round((100 * vezes[n]) / feitos)}%` : "…"))]);
        ver(0, "O justo seria 50%, 30% e 20%. Quem tem bilhete sempre tem chance.");
        for (const [ate, texto] of [[10, "Com dez sorteios, a divisão ainda sai torta."], [100, "Com cem, começa a parecer."], [1000, "Com mil, chega perto do combinado."], [100000, "Com cem mil, bate. Ninguém ficou sem vez."]]) {
          for (; feitos < ate; feitos++) {
            let n = Math.floor(acaso() * 100);
            for (const [nome, b] of Object.entries(BILHETES)) {
              if (n < b) {
                vezes[nome]++;
                break;
              }
              n -= b;
            }
          }
          ver(ate === 10 ? 1 : 2, texto);
        }
      },
    },
    marte: {
      titulo: "A sonda em Marte",
      codigo: ["a sem importância pega a tranca", "a importante precisa da mesma tranca", "a média entra no meio", "o conserto: quem segura herda a prioridade"],
      rodar(foto) {
        const ver = (linha, texto, roda, herda) => foto(linha, texto, [{ nome: "Tarefas", itens: [["importante", 7], ["média", 4], ["simples", herda ? 7 : 1]].map(([n, p]) => item(n, `prioridade ${p}`, n === roda ? "atual" : n === "importante" && linha > 0 && roda !== n ? "marcado" : "")) }], [conta("Quem roda", roda), conta("A tranca está com", linha === 3 && roda === "importante" ? "importante" : "simples")]);
        ver(0, "A simples roda e pega a tranca do barramento.", "simples", false);
        ver(1, "A importante acorda e pede a tranca. Tem de esperar: até aqui, é normal.", "simples", false);
        ver(2, "Entra a média. Não quer a tranca, mas passa na frente da simples. A importante fica presa.", "média", false);
        ver(3, "Com a herança, a simples vira 7 enquanto segura a tranca. A média não passa.", "simples", true);
        ver(3, "Ela solta, volta a 1, e a importante roda. A média espera a sua vez.", "importante", false);
      },
    },
  });
})();
