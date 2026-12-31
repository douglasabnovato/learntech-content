// O resto que escolhe o vizinho, o teste de mesa e a busca pelo meio. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const escala = (titulo, semana, lista, abertura, fala) => ({
    titulo,
    codigo: ["divida a semana pelo tamanho", "fique com o resto", "resto zero? é o último", "se não, conte até o resto"],
    rodar(foto) {
      const n = lista.length, q = Math.floor(semana / n), r = semana % n, i = r === 0 ? n - 1 : r - 1;
      const ver = (l, t, e, a = "…", b = "…") => foto(l, t, [{ nome: "A escala", itens: lista.map((x, k) => item(x, `${k + 1}º`, k === i ? e : "")) }], [conta("Resto", a), conta(`Semana ${semana}`, b)]);
      ver(0, abertura, "");
      ver(0, `Na lista há ${n} apartamentos. ${semana} = ${q} × ${n} + ${r}.`, "");
      ver(1, r ? `São ${q} voltas inteiras, e sobram ${r}. As voltas inteiras não mudam nada.` : `${q === 1 ? "É uma volta inteira" : `São ${q} voltas inteiras`}, e não sobra nada. O resto é zero.`, "", r);
      ver(r ? 3 : 2, r ? `Conte até o ${r}º da lista.` : "Não existe o “0º” da lista. Sem esta linha, a regra quebraria aqui.", "atual", r);
      ver(r ? 3 : 2, fala(lista[i]), "pronto", r, lista[i]);
    },
  });
  const P = [11, 12, 21, 22, 31];
  return motor({
    trinta: escala("Quem limpa na semana 38?", 38, P, "Cinco apartamentos se revezam na escada. Quem limpa na semana 38?", (x) => `É o ${x}. Sem escrever as 38 semanas.`),
    ponta: escala("A semana que quebra", 5, P, "Agora a semana 5. Diga antes: qual é o resto?", (x) => `Resto zero é o último: o ${x}. É a ponta que ninguém testa.`),
    entrou: escala("Entrou um vizinho", 38, [...P, 32], "O 32 entrou no fim da lista. A semana 38 ainda é do 21?", (x) => `Agora é o ${x}. A regra ainda serve, mas a ordem pulou: ao mudar a lista, recomece a contagem das semanas.`),
    maior: {
      titulo: "A maior nota",
      codigo: ["guarde a primeira", "olhe a próxima", "é maior que a guardada? troque", "acabou: a guardada é a resposta"],
      rodar(foto) {
        const notas = [6, 9, 4, 9];
        let g = notas[0];
        const ver = (l, t, i, fim) => foto(l, t, [{ nome: "As notas", itens: notas.map((x, k) => item(x, `${k + 1}ª`, k === i ? "atual" : k < i || fim ? "pronto" : "")) }], [conta(fim ? "Resposta" : "Guardada", g)]);
        ver(0, "Teste de mesa: seguir a regra com lápis. Guarde a primeira nota, 6.", 0);
        notas.slice(1).forEach((x, k) => {
          ver(1, `Vem o ${x}. A guardada é ${g}. Troca ou não?`, k + 1);
          const troca = x > g, antes = g; if (troca) g = x;
          ver(2, troca ? `${x} é maior que ${antes}. Troca.` : x === g ? `${x} não é maior que ${g}: é igual. Não troca.` : `${x} é menor que ${g}. Não troca.`, k + 1);
        });
        ver(3, "Acabou a lista: a maior é 9. E se a lista viesse vazia? Falta escrever esse caso.", 4, true);
      },
    },
    meio: {
      titulo: "Maior ou menor?",
      codigo: ["pergunte o número do meio", "acertou? pare", "maior: jogue fora o meio e a parte de baixo", "menor: jogue fora o meio e a parte de cima"],
      rodar(foto) {
        let a = 1, b = 100, n = 0; const x = 100, ditos = [];
        const ver = (l, t) => foto(l, t, [{ nome: "Perguntas feitas", itens: ditos.map((y, i) => item(y, y === x ? "acertou" : "maior", y === x ? "pronto" : i === ditos.length - 1 ? "atual" : "")) }], [conta("Ainda pode ser", a === b ? `só o ${a}` : `de ${a} a ${b}`), conta("Quantos sobram", b - a + 1)]);
        ver(0, "Pensei num número de 1 a 100. Quantas perguntas bastam, no pior caso?");
        for (;;) {
          const m = Math.floor((a + b) / 2); n++; ditos.push(m);
          if (m === x) { a = b = m; ver(1, `É ${m}! Foram ${n} perguntas. Nenhum número de 1 a 100 pede mais que isso.`); return; }
          a = m + 1; ver(2, `É ${m}? “Maior.” Sai tudo até ${m}: ${b - a + 1 === 1 ? "sobra 1 número" : `sobram ${b - a + 1}`}.`);
        }
      },
    },
  });
})();
