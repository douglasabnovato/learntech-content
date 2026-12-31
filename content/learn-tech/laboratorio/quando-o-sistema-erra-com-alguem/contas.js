// A mesma renda, vista pela média do ano e mês a mês, e a decisão que precisa de motivo. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const MES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"], LIMITE = 800;
  const br = (n) => n.toLocaleString("pt-BR"), reais = (n) => `R$ ${br(n)}`;
  const FAUSTO = [3000, 3000, 3000, 3000, 3000, 3000, 0, 0, 0, 0, 0, 0], AJUDA = [0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1];
  const media = (r) => r.reduce((s, x) => s + x, 0) / 12;
  const divida = (r, a) => r.reduce((s, x, i) => s + (a[i] && x >= LIMITE ? 400 : 0), 0);
  const quadro = (r, a, e = () => "") => [{ nome: "Renda de cada mês", itens: r.map((x, i) => item(MES[i], `${br(x)}${a[i] ? " +ajuda" : ""}`, e(i))) }];
  const compara = (titulo, renda, ajuda, abertura, fim) => ({
    titulo,
    codigo: ["some o ano e divida por 12", "a média passou de 800? cobre", "agora olhe mês a mês", "compare as duas respostas"],
    rodar(foto) {
      const m = media(renda), rm = renda.map(() => m), dm = divida(rm, ajuda), d = divida(renda, ajuda), q = ajuda.filter(Boolean).length;
      const ver = (l, t, r, e, a, b) => foto(l, t, quadro(r, ajuda, e), [conta("Pela média", a), conta("Mês a mês", b)]);
      ver(0, abertura, renda, () => "", "…", "…");
      ver(0, `${br(m * 12)} ÷ 12 = ${br(m)}. O programa passa a achar que todo mês foi assim.`, rm, () => "atual", "…", "…");
      ver(1, dm ? `${br(m)} passa de 800. Para o programa, a ajuda dos ${q} meses foi indevida: ${q} × 400.` : `${br(m)} fica abaixo de 800. Para o programa, não há dívida.`, rm, (i) => (ajuda[i] && dm ? "marcado" : ""), reais(dm), "…");
      ver(2, d ? "" : "Nos meses com ajuda, a renda de verdade ficou abaixo de 800. A ajuda era devida.", renda, (i) => (ajuda[i] ? "atual" : ""), reais(dm), reais(d));
      ver(3, fim, renda, (i) => (ajuda[i] ? "pronto" : ""), reais(dm), reais(d));
    },
  });
  return motor({
    fausto: compara("A dívida do Fausto", FAUSTO, AJUDA, "A regra: R$ 400 em cada mês com renda abaixo de R$ 800. Fausto trabalhou até junho.", "A conta da média estava certa. A pergunta, errada: a regra fala do mês, e não do ano."),
    igual: compara("Renda igual todo mês", Array(12).fill(700), Array(12).fill(1), "Outra pessoa: R$ 700 em todos os meses, com ajuda no ano todo. A média vai errar?", "Com renda igual, média e mês dizem o mesmo. Um teste só com este caso não acharia o erro."),
    janeiro: compara("Tudo em janeiro", [9000, ...Array(11).fill(0)], [0, ...Array(11).fill(1)], "R$ 9.000 em janeiro e nada depois. Ajuda de fevereiro a dezembro. E agora?", "As duas respostas são iguais, por sorte. Acertar um caso não prova que o método serve."),
    decidir: {
      titulo: "Quando não decidir",
      codigo: ["tenho a renda de cada mês?", "não: não decida, chame uma pessoa", "sim: decida e diga o motivo", "diga os dados, como contestar, quem muda e o que vale até lá"],
      rodar(foto) {
        const C = ["motivo", "dados usados", "como contestar", "quem pode mudar", "enquanto isso"], T = {};
        const ver = (l, t, r, e = -1) => foto(l, t, [{ nome: "A carta", itens: C.map((x, i) => item(x, T[i] ?? "falta", T[i] === undefined ? "" : i === e ? "atual" : "pronto")) }], [conta("Situação", r)]);
        ver(0, "O programa só tem a renda do ano. A regra é por mês. O que ele deve fazer?", "…");
        T[0] = "só há a renda do ano"; ver(1, "Não decide. Escreve o motivo e passa o caso a uma pessoa.", "em análise", 0);
        T[1] = "renda do ano, do fisco"; ver(3, "Diz que dados usou e de onde vieram.", "em análise", 1);
        T[2] = "balcão, telefone, carta"; ver(3, "Diz como contestar, sem exigir internet.", "em análise", 2);
        T[3] = "a equipe de revisão"; ver(3, "Diz quem tem poder de mudar a resposta.", "em análise", 3);
        T[4] = "nada é cobrado"; ver(3, "E o que vale até lá. Com as cinco coisas, o erro pode ser corrigido.", "em análise", 4);
      },
    },
  });
})();
