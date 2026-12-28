// Selos de 4 e 5, um palpite que falha no 41º e a prova falsa dos cavalos. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const primo = (n) => {
    for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
    return n > 1;
  };
  return motor({
    selos: {
      titulo: "Selos de 4 e de 5",
      codigo: ["prove 12, 13, 14 e 15", "o valor n volta a n − 4", "junte um selo de 4"],
      rodar(foto) {
        const como = { 12: [4, 4, 4], 13: [4, 4, 5], 14: [4, 5, 5], 15: [5, 5, 5] };
        const ver = (linha, texto, n) => foto(linha, texto, [{ nome: "Valores que já dão", itens: Object.keys(como).map((v) => item(v, Number(v) < 16 ? "provado" : `${v - 4} + 4`, Number(v) === n ? "atual" : "pronto")) }, { nome: n ? `Os selos do ${n}` : "Os selos", itens: n ? como[n].map((s) => item(s)) : [] }], [conta("Maior valor pronto", Math.max(...Object.keys(como)))]);
        ver(0, "Quatro contas à mão: 12, 13, 14 e 15. Todas dão.", 15);
        for (const n of [16, 17, 18, 19, 20]) {
          como[n] = [...como[n - 4], 4];
          ver(n % 2 ? 2 : 1, n === 16 ? "O 16 volta quatro casas: o 12 já deu. Junte um selo de 4." : n === 20 ? "O 20 se apoia no 16, que se apoiava no 12. Os dominós não param mais." : `O ${n} se apoia no ${n - 4}.`, n);
        }
      },
    },
    palpite: {
      titulo: "Quarenta acertos",
      codigo: ["n² + n + 41 é sempre primo?", "teste, um por um", "um contraexemplo basta"],
      rodar(foto) {
        const f = (n) => n * n + n + 41;
        let testados = 0;
        const vistos = [];
        const frases = { 0: "Um palpite: a conta dá sempre primo. Com n = 0, dá 41. É primo.", 1: "Com 1, dá 43. Primo.", 2: "Com 2, dá 47. Primo.", 20: "Pulamos para o 20: 461. Vinte e um acertos.", 39: "Com 39, dá 1.601, ainda primo. São quarenta acertos seguidos.", 40: "Com 40, dá 1.681, que é 41 × 41. Quarenta exemplos não provavam nada." };
        for (let n = 0; n <= 40; n++) {
          testados += primo(f(n)) ? 1 : 0;
          if (!(n in frases)) continue;
          vistos.push(n);
          foto(n === 0 ? 0 : n === 40 ? 2 : 1, frases[n], [{ nome: "Resultados", itens: vistos.map((v) => item(f(v), `n = ${v}`, !primo(f(v)) ? "marcado" : v === n ? "atual" : "")) }], [conta("Acertos até aqui", testados), conta("Vale para todos?", n === 40 ? "não" : "não se sabe")]);
        }
      },
    },
    cavalos: {
      titulo: "A prova dos cavalos",
      codigo: ["um cavalo tem uma cor só", "de k para k + 1: tire um de cada ponta", "o grupo do meio liga as cores"],
      rodar(foto) {
        const ver = (linha, texto, k) => {
          const nomes = ["Aço", "Brisa", "Cravo", "Dama"].slice(0, k);
          const meio = k > 1 ? nomes.slice(1, -1) : nomes;
          foto(linha, texto, [{ nome: "Sem o último", itens: (k > 1 ? nomes.slice(0, -1) : nomes).map((n) => item(n, "", meio.includes(n) ? "atual" : "")) }, { nome: "Sem o primeiro", itens: (k > 1 ? nomes.slice(1) : nomes).map((n) => item(n, "", meio.includes(n) ? "atual" : "")) }], [conta("Cavalos", k), conta("Nos dois grupos", k > 1 ? meio.length : "não se usa")]);
        };
        ver(0, "Com um cavalo, é claro: todos têm a mesma cor.", 1);
        ver(2, "De 3 para 4, o passo parece bom: Brisa e Cravo estão nos dois grupos.", 4);
        ver(2, "De 2 para 3, ainda há um no meio: Brisa.", 3);
        ver(1, "De 1 para 2, não há ninguém no meio. Nada liga as cores: a prova cai aqui.", 2);
      },
    },
  });
})();
