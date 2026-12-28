// As cenas desta demonstração: o programa antigo e o consertado, com entradas escolhidas.
globalThis.Oficina = Memoria((() => {
  const produto = (medidas, conta) => ["resultado <- 1", `// vet guarda ${medidas.join(", ")}`, "para i de 1 até 3 faça", `  resultado <- resultado * ${conta}`, "fimpara", "escreva(resultado)"];
  const vet = (m, medidas) => (m.variaveis.vet = m.criar("lista", Object.fromEntries(medidas.map((x, i) => [i + 1, x]))));
  function multiplicar(m, foto, medidas, antigo) {
    const v = m.variaveis;
    vet(m, medidas);
    v.resultado = 1;
    foto(0, `As medidas do pote são ${medidas.slice(0, 2).join(", ")} e ${medidas[2]}. O resultado começa em 1.`, { muda: ["resultado"], olha: ["1"] });
    medidas.forEach((x, k) => {
      v.i = k + 1;
      const vez = antigo ? v.i : x;
      v.resultado *= vez;
      const texto = antigo ? `O programa multiplica por i, que é ${vez}. Na posição ${v.i} está guardado ${x}.` : `Na posição ${v.i} está guardado ${x}. O programa multiplica por ${x}.`;
      foto(3, texto, { muda: ["i", "resultado"], olha: [`1.${v.i}`] });
    });
    m.tela.push(String(v.resultado));
  }

  return {
    sorte: {
      titulo: "O teste que passa por sorte",
      codigo: produto([1, 2, 3], "i"),
      rodar(m, foto) {
        multiplicar(m, foto, [1, 2, 3], true);
        foto(5, "Deu 6, como devia. Cada valor é igual à própria posição, e ninguém percebe o erro.", { olha: ["resultado", "1"] });
      },
    },
    posicao: {
      titulo: "Erro: a posição no lugar do conteúdo",
      codigo: produto([2, 3, 4], "i"),
      rodar(m, foto) {
        multiplicar(m, foto, [2, 3, 4], true);
        foto(5, "Deu 6 outra vez. O programa nunca olhou para o que está guardado.", { errado: ["resultado"], olha: ["1"], falha: "2 x 3 x 4 é 24, e saiu 6" });
      },
    },
    conserto: {
      titulo: "O conserto: uma linha só",
      codigo: produto([2, 3, 4], "vet[i]"),
      rodar(m, foto) {
        multiplicar(m, foto, [2, 3, 4], false);
        foto(5, "24. O caso errado ficou certo. Agora rode de novo os que já davam certo.", { olha: ["resultado"] });
      },
    },
    hora: {
      titulo: "Erro: a variável trocada",
      codigo: ["hora <- s div 3600", "resto <- s mod 3600", "minuto <- resto div 60", "segundo <- minuto mod 60", "// o certo", "segundo <- s mod 60"],
      rodar(m, foto) {
        const v = m.variaveis;
        v.s = 3725;
        v.hora = 1;
        foto(0, "Em 3.725 segundos cabe 1 hora inteira.", { muda: ["hora"], olha: ["s"] });
        v.resto = 125;
        foto(1, "Tirando a hora, sobram 125 segundos.", { muda: ["resto"], olha: ["s"] });
        v.minuto = 2;
        foto(2, "Neles cabem 2 minutos.", { muda: ["minuto"], olha: ["resto"] });
        v.segundo = 2;
        foto(3, "O segundo saiu do minuto. A conta de volta dá 3600 + 120 + 2, que é 3.722.", { errado: ["segundo"], olha: ["minuto"], falha: "sumiram 3 segundos" });
        v.segundo = 5;
        foto(5, "Saindo de s, são 5. A conta de volta dá 3.725, como na entrada.", { muda: ["segundo"], olha: ["s"] });
      },
    },
    media: {
      titulo: "Erro: a média que passa do maior",
      codigo: ["// a segunda nota vale o dobro", "media <- (a + b) * 2 / 3", "// o certo", "media <- (a + b * 2) / 3"],
      rodar(m, foto) {
        const v = m.variaveis;
        Object.assign(v, { a: 9, b: 9 });
        foto(0, "Duas notas iguais são um bom teste: a média tem de ser 9, com qualquer peso.", { olha: ["a", "b"] });
        v.media = 12;
        foto(1, "18 vezes 2 é 36, e 36 por 3 é 12. O peso caiu sobre as duas notas.", { errado: ["media"], olha: ["a", "b"], falha: "a média passou da maior nota" });
        v.media = 9;
        foto(3, "Com o peso só na segunda, 9 mais 18 é 27, e 27 por 3 é 9.", { muda: ["media"], olha: ["a", "b"] });
      },
    },
    zero: {
      titulo: "Erro: multiplicar começando em zero",
      codigo: ["r <- 0", "para j de 1 até 4 faça", "  r <- r * j", "fimpara", "// o certo", "r <- 1"],
      rodar(m, foto) {
        const v = m.variaveis;
        v.r = 0;
        foto(0, "O fatorial de 4 é 1 x 2 x 3 x 4, que dá 24. O resultado começa em 0.", { muda: ["r"] });
        v.j = 1;
        foto(2, "0 vezes 1 é 0.", { muda: ["j"], olha: ["r"] });
        v.j = 4;
        foto(2, "As outras voltas não mudam nada: zero vezes qualquer coisa é zero.", { muda: ["j"], errado: ["r"], falha: "devia dar 24, e deu 0" });
        v.r = 1;
        delete v.j;
        foto(5, "Soma começa em 0. Multiplicação começa em 1.", { muda: ["r"] });
      },
    },
  };
})());
