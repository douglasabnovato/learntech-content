// Recursão: as chamadas que esperam, o caso de parada e a conta refeita. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const CAIXAS = { nome: "mudança", peso: 2, dentro: [{ nome: "livros", peso: 3, dentro: [{ nome: "estojo", peso: 1, dentro: [] }] }, { nome: "panelas", peso: 4, dentro: [] }] };
  const sinal = (n) => String(n).replace("-", "−");
  const desce = (titulo, inicio, abertura) => ({
    titulo,
    codigo: ["dias é 0? responda 0", "não: 1 mais as semanas de dias − 7", "chamadas demais: erro"],
    rodar(foto) {
      const pilha = [];
      const ver = (l, t, s = "atual", diz = "olha os dias", r = "…") => foto(l, t, [{ nome: "Chamadas abertas", itens: pilha.map((n, i) => item(`${sinal(n)} dias`, i === pilha.length - 1 ? diz : "espera", i === pilha.length - 1 ? s : "")) }], [conta("Semanas", r)]);
      for (let n = inicio; n >= 0; n -= 7) {
        pilha.push(n);
        if (n > 0) ver(1, n === inicio ? abertura : `${n} não é 0. Chama de novo, com ${sinal(n - 7)}.`);
        else {
          ver(0, "Chegou ao 0. Responde 0, sem chamar de novo.", "pronto", "responde 0");
          for (let s = 1; pilha.length > 1; s++) { pilha.pop(); ver(1, `A de ${pilha.at(-1)} dias recebe ${s - 1}, soma 1 e responde ${s}.`, "pronto", `responde ${s}`, pilha.length > 1 ? "…" : s); }
          return;
        }
      }
      pilha.push(pilha.at(-1) - 7);
      ver(1, `De ${pilha.at(-2)}, foi para ${sinal(pilha.at(-1))}. Pulou o 0, e o 0 era a única saída.`, "marcado", "passou do 0");
      ver(2, "Ela seguiria descendo para sempre. O Python interrompe perto de mil chamadas.", "marcado", "passou do 0", "erro");
    },
  });
  const vezes = (n) => (n < 2 ? 1 : 1 + vezes(n - 1) + vezes(n - 2));
  return motor({
    peso: {
      titulo: "Quanto pesa tudo?",
      codigo: ["comece com o peso da caixa", "há outra dentro: pese antes", "some o que ela respondeu", "nada mais dentro: responda"],
      rodar(foto) {
        const abertas = [], prontas = [];
        const ver = (l, t, e = "atual", r = "…") => foto(l, t, [{ nome: "Caixas abertas", itens: abertas.map(([n, s], i) => item(n, `soma ${s}`, i === abertas.length - 1 ? e : "")) }, { nome: "Já responderam", itens: prontas.map(([n, s]) => item(n, `total ${s}`, "pronto")) }], [conta("Peso de tudo", r)]);
        const pesa = (c) => {
          const eu = [c.nome, c.peso];
          abertas.push(eu);
          ver(0, `Abre ${c.nome}. A caixa, sozinha, pesa ${c.peso}.`);
          for (const d of c.dentro) {
            ver(1, `Em ${c.nome} há ${d.nome}. ${c.nome[0].toUpperCase() + c.nome.slice(1)} espera, com ${eu[1]}.`, "");
            const t = pesa(d); eu[1] += t;
            ver(2, `${d.nome[0].toUpperCase() + d.nome.slice(1)}: ${t}. A soma de ${c.nome} vai a ${eu[1]}.`);
          }
          abertas.pop(); prontas.push(eu);
          ver(3, `Nada mais dentro de ${c.nome}. Ela responde ${eu[1]}.`, "", abertas.length ? "…" : eu[1]);
          return eu[1];
        };
        pesa(CAIXAS);
      },
    },
    chega: desce("Chega ao zero", 21, "Quantas semanas há em 21 dias? 21 não é 0. Chama de novo, com 14."),
    pula: desce("Pula o zero", 10, "A mesma função, com 10 dias. 10 não é 0. Chama de novo, com 3."),
    refaz: {
      titulo: "A conta refeita",
      codigo: ["some os dois anteriores", "cada um soma os seus", "guarde o que já calculou"],
      rodar(foto) {
        const N = [2, 5, 10, 20], T = ["Para achar o número 2 da sequência de Fibonacci, são 3 contas dos dois jeitos.", "No 5, sem guardar, são 15 contas. O 3 foi calculado duas vezes.", "No 10, já são 177. Guardando, 11.", "No 20, são 21.891 contra 21. A fórmula é a mesma; só mudou guardar."];
        N.forEach((n, k) => foto(k === 0 ? 0 : k === 3 ? 2 : 1, T[k], [["Sem guardar", vezes], ["Guardando", (x) => x + 1]].map(([nome, f]) => ({ nome, itens: N.slice(0, k + 1).map((x, i) => item(`número ${x}`, f(x).toLocaleString("pt-BR"), i === k ? "atual" : "")) })), [conta("Sem guardar", vezes(n).toLocaleString("pt-BR")), conta("Guardando", n + 1)]));
      },
    },
  });
})();
