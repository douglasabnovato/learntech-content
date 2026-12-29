// De quantas cópias ler para não ver o valor velho, e quanto tempo o conjunto fica no ar. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;

  // De quantos jeitos se escolhem k entre n.
  const escolhas = (n, k) => (k < 0 || k > n ? 0 : Array.from({ length: k }, (_, i) => i).reduce((r, i) => (r * (n - i)) / (i + 1), 1));
  // A leitura vê o velho quando todas as cópias lidas estão entre as que não receberam a gravação.
  const velhas = (copias, grava, le) => escolhas(copias - grava, le) / escolhas(copias, le);
  const noAr = (n, precisa, p) => faixa(precisa, n, 1).reduce((s, v) => s + escolhas(n, v) * p ** v * (1 - p) ** (n - v), 0);

  function leitura(grava) {
    return {
      titulo: `Gravar em ${grava} de 5`,
      controle: "De quantas cópias se lê",
      legenda: "Chance de ler só cópias velhas, em %, para cada tamanho de leitura.",
      valores: faixa(1, 5, 1),
      inicio: 1,
      mostrar: (n) => (n === 1 ? "Ler de 1 cópia" : `Ler de ${n} cópias`),
      foto(n) {
        const parte = 100 * velhas(5, grava, n);
        const cruza = grava + n > 5;
        return {
          texto: cruza ? "Os dois grupos sempre se cruzam. Alguém tem a versão nova." : "Dá para ler só de quem não recebeu a gravação.",
          conta: [`${grava} + ${n} = ${grava + n}, ${cruza ? "maior que 5" : "e precisa passar de 5"}`],
          barras: [barra("Leem o velho", parte, 100, `${numero(parte)}%`)],
          ys: [parte],
        };
      },
    };
  }
  const maioria = (n) => Math.floor(n / 2) + 1;
  function firmeza(titulo, precisa, texto) {
    const paradas = (n) => (1 - noAr(n, precisa(n), 0.99)) * 8760;
    const pior = Math.max(...faixa(1, 7, 1).map(paradas));
    return {
      titulo,
      controle: "Máquinas",
      legenda: "Horas paradas por ano, com cada máquina no ar 99% do tempo e falhas independentes.",
      valores: faixa(1, 7, 1),
      inicio: 1,
      mostrar: (n) => (n === 1 ? "1 máquina" : `${n} máquinas`),
      foto(n) {
        const p = noAr(n, precisa(n), 0.99);
        const horas = paradas(n);
        return {
          texto: texto(n),
          conta: [`precisa de ${precisa(n)} de ${n}: no ar ${numero(100 * p, 5)}% do tempo`],
          barras: [barra("Horas paradas por ano", horas, pior, horas < 1 ? "menos de 1" : numero(horas))],
          ys: [horas],
        };
      },
    };
  }

  return motor({
    dois: leitura(2),
    tres: leitura(3),
    maioria: firmeza("Basta a maioria", maioria, (n) =>
      n === 1
        ? "Uma só: se ela para, tudo para."
        : n % 2
          ? `${n === 3 ? "Pode" : "Podem"} cair ${n - maioria(n)}, e o conjunto continua.`
          : "Número par: um a mais para falhar, e aguenta as mesmas quedas do ímpar anterior.",
    ),
    todas: firmeza(
      "Precisa de todas",
      (n) => n,
      (n) => (n === 1 ? "O ponto de partida é igual ao de antes." : "Mais máquinas, e pior: basta uma parar."),
    ),
  });
})();
