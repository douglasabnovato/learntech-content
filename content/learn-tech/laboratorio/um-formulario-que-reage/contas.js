// O que a pessoa vê e o que o formulário envia. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const sim = (rotulo, v) => barra(rotulo, v ? 1 : 0, 1, v ? "sim" : "não");
  const casas = (lista, f) => lista.map((x) => (f(x) ? 1 : 0));

  const comparados = [0, 1, 2, 5, 9, 10, 11, 20];
  const comoTexto = (n) => "10" > String(n);
  const comoNumero = (n) => 10 > n;
  const gradeComparar = {
    regras: [
      { rotulo: "Como texto", casas: casas(comparados, comoTexto) },
      { rotulo: "Como número", casas: casas(comparados, comoNumero) },
    ],
    separa: comparados.map((n) => comoTexto(n) !== comoNumero(n)),
  };

  // [nome, aparece na tela, vai no envio, o que se escreve, o que acontece]. Conferido no navegador.
  const campos = [
    ["Campo comum", true, true, '<input name="turma">', "Aparece e vai no envio."],
    ["Campo sem name", true, false, "<input>", "A pessoa preenche, e o valor se perde sem nenhum aviso."],
    ["Só escondido", false, true, '<p hidden><input name="turma"></p>', "Ninguém vê, e o valor antigo vai no envio."],
    ["Só desligado", true, false, '<input name="turma" disabled>', "Aparece apagado, e não vai."],
    ["Escondido e desligado", false, false, "hidden e disabled", "O certo para um campo que não vale mais: não aparece e não vai."],
    ["Só para leitura", true, true, '<input name="turma" readonly>', "Não dá para mudar, mas vai no envio."],
    ["Caixa desmarcada", true, false, '<input type="checkbox">', "Desmarcada, ela não manda nada: nem “não”."],
  ];
  const gradeCampos = {
    regras: [
      { rotulo: "Aparece", casas: casas(campos, (c) => c[1]) },
      { rotulo: "Vai no envio", casas: casas(campos, (c) => c[2]) },
    ],
    separa: campos.map((c) => c[1] !== c[2]),
  };

  const senha = "12345678";
  const repetida = "12345978";
  const letras = faixa(0, repetida.length, 1);
  const digitado = (n) => repetida.slice(0, n);
  const comPressa = (n) => n > 0 && digitado(n) !== senha;
  const comCalma = (n) => !senha.startsWith(digitado(n));
  const gradeSenha = {
    regras: [
      { rotulo: "Com pressa", casas: casas(letras, comPressa) },
      { rotulo: "Com calma", casas: casas(letras, comCalma) },
    ],
    separa: letras.map((n) => comPressa(n) !== comCalma(n)),
  };

  return motor({
    envio: {
      titulo: "O que sai do formulário",
      controle: "Tipo de campo",
      legenda: "1 é sim, e 0 é não. O ≠ marca onde a tela e o envio não combinam.",
      valores: faixa(0, campos.length - 1, 1),
      inicio: 0,
      mostrar: (v) => campos[v][0],
      foto(v) {
        const [, aparece, vai, codigo, texto] = campos[v];
        return { texto, conta: [codigo], barras: [sim("Aparece", aparece), sim("Vai no envio", vai)], grade: gradeCampos };
      },
    },
    somar: {
      titulo: "A soma que dá 55",
      controle: "Segundo número",
      legenda: "Linha cheia: os dois textos juntos. Linha tracejada: a soma dos números.",
      valores: faixa(1, 9, 1),
      inicio: 5,
      mostrar: (n) => `5 e ${n}`,
      foto(n) {
        const junto = Number("5" + String(n));
        return {
          texto: "O campo entrega texto, e o + junta um no outro. Convertendo antes, a conta é a esperada.",
          conta: [`"5" + "${n}" = "${junto}"`, `5 + ${n} = ${numero(5 + n)}`],
          barras: [barra("Como texto", junto, 59, String(junto)), barra("Como número", 5 + n, 59, numero(5 + n))],
          ys: [junto, 5 + n],
        };
      },
    },
    comparar: {
      titulo: "10 é maior que 9?",
      controle: "Comparar 10 com",
      legenda: "1 é sim, e 0 é não. O ≠ marca onde o texto dá a resposta errada.",
      valores: faixa(0, comparados.length - 1, 1),
      inicio: 4,
      mostrar: (v) => `10 é maior que ${comparados[v]}?`,
      foto(v) {
        const n = comparados[v];
        const errou = comoTexto(n) !== comoNumero(n);
        return {
          texto: errou ? `Como texto, "1" vem antes de "${n}", e a resposta sai errada.` : "Aqui os dois concordam, e o erro passa despercebido.",
          conta: [`"10" > "${n}" dá ${comoTexto(n) ? "sim" : "não"}`, `10 > ${n} dá ${comoNumero(n) ? "sim" : "não"}`],
          barras: [sim("Como texto", comoTexto(n)), sim("Como número", comoNumero(n))],
          grade: gradeComparar,
        };
      },
    },
    senha: {
      titulo: "A hora de avisar",
      controle: "Letras da repetição",
      legenda: "1 é avisar que está diferente. O ≠ marca a bronca em quem ainda não errou.",
      valores: letras,
      inicio: 4,
      mostrar: (n) => (n ? `Digitou ${digitado(n)}` : "Ainda não digitou"),
      foto(n) {
        const texto = comCalma(n)
          ? "A sexta letra saiu trocada. Agora, sim, é hora de avisar."
          : n
            ? "Até aqui está certo, só falta o resto. A regra com pressa já reclama."
            : "Nada digitado, nada a dizer.";
        return {
          texto,
          conta: [`senha: ${senha}`, `repetição: ${digitado(n) || "(vazio)"}`],
          barras: [sim("Com pressa", comPressa(n)), sim("Com calma", comCalma(n))],
          grade: gradeSenha,
        };
      },
    },
  });
})();
