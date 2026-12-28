// As etapas entre a leitura do rio e a porta avisada, e quando a água chega. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const AGUA = 120;
  const caminho = (titulo, abertura, etapas, fim) => ({
    titulo,
    codigo: ["faça a próxima etapa", "some os minutos", "a água chega em 120: deu tempo?"],
    rodar(foto) {
      let soma = 0;
      const ver = (l, t, feitas, r = "…") => foto(l, t, [{ nome: "Da régua até a porta", itens: etapas.map(([x, m, parte], i) => item(x, `${m} min, ${parte}`, i < feitas - 1 || r !== "…" ? "pronto" : i === feitas - 1 ? "atual" : "")) }], [conta("Minutos", soma), conta("Todas avisadas a tempo?", r)]);
      ver(0, abertura, 0);
      etapas.forEach(([, m, , fala], i) => { soma += m; ver(1, fala(soma), i + 1); });
      ver(2, fim(soma), etapas.length, soma <= AGUA ? "sim" : "não");
    },
  });
  const LER = ["ler a régua", 5, "pessoas", () => "Dona Zefa lê 2,10 m e anota. Cinco minutos."];
  const ABRIR = ["abrir o caderno", 60, "combinados", (s) => `Ninguém combinou quem olha o caderno. Mais uma hora: já são ${s} minutos.`];
  const DECIDE = ["achar quem decide", 35, "combinados", (s) => `Quem manda avisar? Procuram por 35 minutos. São ${s}.`];
  const LIGAR = ["ligar uma a uma", 40, "tecnologia", (s) => `Vinte casas, 2 minutos cada: 40 minutos. São ${s}.`];
  const AUTO = ["ligação automática", 1, "tecnologia", (s) => `O programa liga para as vinte de uma vez, em 1 minuto. São ${s}.`];
  return motor({
    dia: caminho("O dia da cheia", "O rio foi lido às três. A água entra na rua 120 minutos depois. O aviso chega antes?", [LER, ABRIR, DECIDE, LIGAR], (s) => `Levou ${s}, e a água, ${AGUA}. Só metade das casas soube antes. Onde você mexeria?`),
    automatica: caminho("Só a ligação automática", "O bairro troca só a tecnologia. Quanto tempo ela poupa?", [LER, ABRIR, DECIDE, AUTO], (s) => `${s} minutos: poupou 39 e chega com pouca folga. Os combinados ainda gastam 95.`),
    combinado: caminho("Só o combinado", "Agora, sem comprar nada: Dona Zefa liga direto para a Nair, que decide.", [LER, LIGAR], (s) => `${s} minutos. O combinado poupou 95, e a ligação automática pouparia 39.`),
    dois: caminho("Os dois juntos", "O combinado e a ligação automática. Diga o total antes de avançar.", [LER, AUTO], (s) => `${s} minutos. Mexer em uma parte ajuda. Mexer nas duas ajuda mais.`),
    previsao: {
      titulo: "Quando a água chega?",
      codigo: ["quanto subiu na última hora?", "quanto falta até a rua?", "divida: falta ÷ subida", "já passou da rua? avise agora"],
      rodar(foto) {
        const L = [[13, 140], [14, 170], [15, 210]], RUA = 290, sobe = L[2][1] - L[1][1], falta = RUA - L[2][1];
        const ver = (l, t, a = "…", b = "…", c = "…") => foto(l, t, [{ nome: "A régua do rio", itens: L.map(([h, x], i) => item(`${x} cm`, `às ${h}h`, l === 0 && a !== "…" && i > 0 ? "atual" : l === 1 && i === 2 ? "atual" : "")) }], [conta("Subida", a), conta("Falta", b), conta("Chega em", c)]);
        ver(0, `A água entra na rua quando a régua marca ${RUA} cm. São 15h. Quanto tempo resta?`);
        ver(0, `De 170 para 210: subiu ${sobe} cm em uma hora.`, `${sobe} cm por hora`);
        ver(1, `De 210 até ${RUA} faltam ${falta} cm.`, `${sobe} cm por hora`, `${falta} cm`);
        ver(2, `${falta} ÷ ${sobe} = ${falta / sobe}. Se o ritmo não mudar, em ${falta / sobe} horas. É motivo para não esperar.`, `${sobe} cm por hora`, `${falta} cm`, `${falta / sobe} horas`);
        ver(3, "210 ainda não passou de 290. Mas o rio pode subir mais depressa: a conta serve para não esperar.", `${sobe} cm por hora`, `${falta} cm`, `${falta / sobe} horas, ou menos`);
      },
    },
  });
})();
