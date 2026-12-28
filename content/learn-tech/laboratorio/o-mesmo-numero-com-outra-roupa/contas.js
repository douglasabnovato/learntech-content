// Um número só, escrito em várias bases, com o valor de cada casa. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const naBase = (n, base, casas) => n.toString(base).toUpperCase().padStart(casas, "0");
  const chave = (rotulo, ligada) => barra(rotulo, ligada ? 1 : 0, 1, ligada ? "sim" : "não");
  const lista = (l) => (l.length < 2 ? l.join("") : `${l.slice(0, -1).join(", ")} e ${l[l.length - 1]}`);

  const restos = [];
  for (let n = 200; n > 0; n = Math.floor(n / 2)) restos.push({ n, divide: Math.floor(n / 2), resto: n % 2 });

  return motor({
    contar: {
      titulo: "Contar de 0 a 32",
      controle: "Número",
      legenda: "Linha cheia: quantos bits valem 1.",
      valores: faixa(0, 32, 1),
      inicio: 13,
      mostrar: (v) => `Número ${v}`,
      foto(v) {
        const casas = [32, 16, 8, 4, 2, 1];
        const ligadas = casas.filter((c) => v & c);
        return {
          texto: v === 0 ? "Nenhuma casa ligada." : ligadas.length === 1 ? `Só a casa ${v} está ligada. Todas as menores ficaram em zero.` : `${ligadas.join(" + ")} = ${v}. ${v % 2 ? "A casa 1 está ligada: é ímpar." : "A casa 1 está desligada: é par."}`,
          conta: [`binário: ${naBase(v, 2, 6)}`, `octal: ${naBase(v, 8, 1)}   hexadecimal: ${naBase(v, 16, 1)}`],
          barras: casas.map((c) => chave(`Casa ${c}`, v & c)),
          ys: [ligadas.length],
        };
      },
    },
    restos: {
      titulo: "Dividir 200 por 2 até o fim",
      controle: "Divisões feitas",
      legenda: "Linha cheia: o resultado de cada divisão, que cai à metade.",
      valores: faixa(1, restos.length, 1),
      inicio: 1,
      mostrar: (v) => `Divisão ${v}`,
      foto(v) {
        const { n, divide, resto } = restos[v - 1];
        const lidos = restos.slice(0, v).map((r) => r.resto).reverse().join("");
        return {
          texto: v === restos.length ? "Chegou a zero: acabou. Este último resto é o algarismo da frente." : `Resto ${resto}. Ele entra na frente dos que já saíram.`,
          conta: [`${n} ÷ 2 = ${divide}, resto ${resto}`, `restos até aqui: ${lidos}`],
          barras: [barra("Resultado", divide, 100, numero(divide)), barra("Resto", resto, 1, String(resto))],
          ys: [divide],
        };
      },
    },
    cor: {
      titulo: "Uma parte da cor",
      controle: "Quanto de vermelho",
      legenda: "Linha cheia: o valor em decimal, de 0 a 255.",
      valores: faixa(0, 255, 17),
      inicio: 136,
      mostrar: (v) => `#${naBase(v, 16, 2)}0000`,
      foto(v) {
        const alto = Math.floor(v / 16);
        const letra = alto > 9 ? `${naBase(alto, 16, 1)} vale ${alto}. ` : "";
        return {
          texto: v === 0 ? "Nada de vermelho: a cor é preta." : v === 255 ? "F vale 15. É o máximo que cabe em um byte." : `${letra}Os dois algarismos são iguais, mas o primeiro vale 16 vezes mais.`,
          conta: [`${alto} × 16 + ${v % 16} = ${v}`, `binário: ${naBase(v, 2, 8)}`],
          barras: [barra("Vermelho", v, 255, numero(v))],
          ys: [v],
        };
      },
    },
    permissao: {
      titulo: "Um algarismo da permissão",
      controle: "Algarismo",
      legenda: "Linha cheia: quantas coisas a pessoa pode fazer.",
      valores: faixa(0, 7, 1),
      inicio: 5,
      mostrar: (v) => `Algarismo ${v}`,
      foto(v) {
        const pode = [["ler", 4], ["escrever", 2], ["executar", 1]].filter(([, c]) => v & c);
        return {
          texto: v === 0 ? "Não pode nada." : v === 7 ? "Pode ler, escrever e executar: tudo." : `Pode ${lista(pode.map(([nome]) => nome))}, e mais nada.`,
          conta: [`${pode.length ? pode.map(([, c]) => c).join(" + ") : "0"} = ${v}`, `binário: ${naBase(v, 2, 3)}`],
          barras: [chave("Ler, 4", v & 4), chave("Escrever, 2", v & 2), chave("Executar, 1", v & 1)],
          ys: [pode.length],
        };
      },
    },
  });
})();
