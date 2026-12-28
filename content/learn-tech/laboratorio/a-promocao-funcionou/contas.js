// Embaralhar as etiquetas "com" e "sem" para saber se a diferença é rara. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  const COM = [14, 18, 11, 20, 16, 13, 19, 15, 17, 12, 21, 16];
  const SEM = [12, 15, 10, 13, 17, 11, 14, 9, 13, 16, 12, 14];
  function sorteador(semente) {
    return () => {
      semente = (semente + 0x6d2b79f5) | 0;
      let t = Math.imul(semente ^ (semente >>> 15), 1 | semente);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  // As 10 mil embaralhadas do capítulo, com a mesma semente. De cada uma, guarda só o tamanho da diferença.
  const DIFERENCAS = (() => {
    const acaso = sorteador(7);
    const todos = [...COM, ...SEM];
    const soma = todos.reduce((s, x) => s + x, 0);
    return Array.from({ length: 10000 }, () => {
      for (let i = todos.length - 1; i > 0; i--) {
        const j = Math.floor(acaso() * (i + 1));
        [todos[i], todos[j]] = [todos[j], todos[i]];
      }
      const a = todos.slice(0, 12).reduce((s, x) => s + x, 0);
      return Math.abs(2 * a - soma) / 12;
    });
  })();
  const chegaram = (vezes, d) => DIFERENCAS.slice(0, vezes).filter((x) => x >= d - 1e-9).length;
  const p = (iguais, vezes) => (iguais + 1) / (vezes + 1);
  // De quantos jeitos dá para escolher k dias entre 2k.
  const jeitos = (k) => Array.from({ length: k }, (_, i) => i + 1).reduce((t, i) => (t * (k + i)) / i, 1);
  return motor({
    embaralhar: {
      titulo: "Embaralhar os dias",
      controle: "Vezes que se embaralhou",
      legenda: "O valor-p balança com poucas vezes e sossega com muitas. Tracejada: o corte de 0,05.",
      valores: [20, 50, 100, 200, 300, 500, 700, 1000, 1500, 2000, 3000, 4000, 5000, 7000, 10000],
      inicio: 20,
      mostrar: (v) => `${numero(v)} vezes`,
      foto(v) {
        const n = chegaram(v, 3);
        return {
          texto: `${n === 0 ? "Nenhuma chegou" : n === 1 ? "Só 1 chegou" : `${numero(n)} chegaram`} à diferença de 3 canetas que a loja viu.${v >= 1000 ? " Sem efeito, seria raro." : " Embaralhe mais."}`,
          conta: [`(${numero(n)} + 1) ÷ (${numero(v)} + 1)`, `valor-p = ${numero(p(n, v), 3)}`].map(inteira),
          barras: [barra("Valor-p", p(n, v), 0.1, numero(p(n, v), 3)), barra("Corte de costume", 0.05, 0.1, "0,050")],
          ys: [p(n, v), 0.05],
        };
      },
    },
    tamanho: {
      titulo: "Que diferença é rara?",
      controle: "Diferença vista, em canetas por dia",
      legenda: "Quanto maior a diferença, menos vezes o acaso chega até ela.",
      valores: faixa(0, 5, 0.5),
      inicio: 3,
      mostrar: (v) => `Diferença de ${numero(v, 1)}`,
      foto(v) {
        const n = chegaram(10000, v);
        const cada = (100 * n) / 10000;
        return {
          texto: v === 0 ? "Diferença nenhuma: qualquer embaralhada chega a tanto." : `O acaso sozinho chega a isso em ${cada < 0.1 ? "menos de 0,1" : numero(cada, 1)}% das vezes.${cada > 5 ? " Os dados não bastam para dizer que funcionou." : " É raro."}`,
          conta: [`${numero(n)} de 10.000 embaralhadas`, `valor-p = ${numero(p(n, 10000), p(n, 10000) < 0.001 ? 4 : 3)}`].map(inteira),
          barras: [barra("Chegaram a tanto", n, 10000, numero(n)), barra("Ficaram abaixo", 10000 - n, 10000, numero(10000 - n))],
          ys: [cada],
        };
      },
    },
    dias: {
      titulo: "Dias de menos",
      controle: "Dias com o expositor, e outros tantos sem",
      legenda: "O menor valor-p possível, em %. Só serve se puder ficar abaixo de 5.",
      valores: faixa(2, 8, 1),
      inicio: 3,
      mostrar: (v) => `${v} dias com e ${v} sem`,
      foto(v) {
        const n = jeitos(v);
        const menor = 2 / n;
        return {
          texto: menor > 0.05 ? "Nem uma diferença enorme daria valor-p abaixo de 5%. Faltam dias." : "Agora uma diferença grande já pode dar valor-p abaixo de 5%.",
          conta: [`${numero(n)} jeitos de dividir os dias`, `menor valor-p: 2 ÷ ${numero(n)} = ${numero(menor, menor < 0.001 ? 4 : 3)}`].map(inteira),
          barras: [barra("Menor valor-p", menor, 0.4, numero(menor, menor < 0.001 ? 4 : 3)), barra("Corte de costume", 0.05, 0.4, "0,050")],
          ys: [100 * menor],
        };
      },
    },
    testes: {
      titulo: "Quem testa tudo",
      controle: "Mudanças testadas, todas sem efeito",
      legenda: "Chance de pelo menos um alarme falso, em testes independentes com corte de 5%.",
      valores: faixa(1, 40, 1),
      inicio: 1,
      mostrar: (v) => `${v} ${v === 1 ? "teste" : "testes"}`,
      foto(v) {
        const c = 100 * (1 - 0.95 ** v);
        return {
          texto: `A chance de algum "funcionar" por engano é de ${numero(c)}%.${v > 13 ? " É mais fácil achar um alarme falso do que não achar." : ""}`,
          conta: [`nenhum engano: 0,95 elevado a ${v}`, `= ${numero(100 - c)}%`].map(inteira),
          barras: [barra("Algum alarme falso", c, 100, `${numero(c)}%`), barra("Nenhum", 100 - c, 100, `${numero(100 - c)}%`)],
          ys: [c],
        };
      },
    },
  });
})();
