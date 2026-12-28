// As cenas desta demonstração: que célula cada fórmula olha depois de arrastada.
globalThis.Oficina = Memoria((() => {
  // Um valor que aparece sem aspas.
  const cru = (texto) => ({ toString: () => texto });
  const br = (x, casas = 2) => cru(x.toFixed(casas).replace(".", ","));
  const festa = { 2: [60, 0.8], 3: [12, 9.5], 4: [3, 7], 5: [1, 150] };
  const total = (l) => festa[l][0] * festa[l][1];
  const soma = [2, 3, 4, 5].reduce((s, l) => s + total(l), 0);
  const linha = (m, l) => m.criar(`Linha ${l}`, { [`B${l}`]: festa[l][0], [`C${l}`]: br(festa[l][1]) });
  const colunaD = (m) => m.criar("Coluna D", { D2: br(total(2)), D3: br(total(3)), D4: br(total(4)), D5: br(total(5)), D6: br(soma), D7: cru("vazia") });

  return {
    relativo: {
      titulo: "O endereço anda junto",
      codigo: ["D2: =B2*C2", "arraste para D3", "arraste para D4", "arraste para D5"],
      rodar(m, foto) {
        const itens = { 2: "Pão", 3: "Suco", 4: "Copos", 5: "Som" };
        const linhas = [2, 3, 4, 5].map((l) => Object.assign(linha(m, l).campos, { [`D${l}`]: cru("vazia") }));
        for (const l of [2, 3, 4, 5]) {
          m.variaveis.formula = cru(`=B${l}*C${l}`);
          linhas[l - 2][`D${l}`] = br(total(l));
          const comeco = l === 2 ? "A fórmula multiplica a quantidade pelo preço." : `Uma linha para baixo, e ela passa a olhar a linha ${l}.`;
          foto(l - 2, `${comeco} ${itens[l]}: ${br(total(l))}.`, { muda: ["formula", `${l - 1}.D${l}`], olha: [`${l - 1}.B${l}`, `${l - 1}.C${l}`] });
        }
      },
    },
    parte: {
      titulo: "Erro: dividir por uma célula vazia",
      codigo: ["E2: =D2/D6", "arraste para E3: =D3/D7", "# o certo", "E3: =D3/$D$6"],
      rodar(m, foto) {
        const v = m.variaveis;
        colunaD(m);
        v.E2 = br(total(2) / soma);
        foto(0, "Que parte da festa é o pão? 48 dividido por 333 dá 0,14.", { muda: ["E2"], olha: ["1.D2", "1.D6"] });
        v.E3 = cru("#DIV/0!");
        foto(1, "Os dois endereços andaram. D3 está certo, mas o total ficou para trás, em D6.", { errado: ["E3", "1.D7"], olha: ["1.D3"], falha: "D7 está vazia, e não se divide por zero" });
        v.E3 = br(total(3) / soma);
        foto(3, "Os dois cifrões prendem o D e o 6. Agora ela olha o total: 0,34.", { muda: ["E3"], olha: ["1.D3", "1.D6"] });
      },
    },
    tabuada: {
      titulo: "Travar um lado só: a tabuada",
      codigo: ["B2: =$A2*B$1", "arraste para o lado, até D2", "arraste para baixo, até D5"],
      rodar(m, foto) {
        const v = m.variaveis;
        m.criar("Coluna A", { A2: 1, A3: 2, A4: 3, A5: 4 });
        m.criar("Linha 1", { B1: 1, C1: 2, D1: 3 });
        v.formula = cru("=$A2*B$1");
        v.B2 = 1;
        foto(0, "O cifrão prende o que vem depois dele: a coluna A e a linha 1.", { muda: ["formula", "B2"], olha: ["1.A2", "2.B1"] });
        v.formula = cru("=$A2*D$1");
        v.D2 = 3;
        foto(1, "Para o lado, só a coluna solta mudou: de B para D.", { muda: ["formula", "D2"], olha: ["1.A2", "2.D1"] });
        v.formula = cru("=$A5*D$1");
        v.D5 = 12;
        foto(2, "Para baixo, só a linha solta mudou: de 2 para 5. É 4 vezes 3.", { muda: ["formula", "D5"], olha: ["1.A5", "2.D1"] });
      },
    },
    lugar: {
      titulo: "Erro: o cifrão no lugar errado",
      codigo: ["D2: =B2*$C$2", "arraste para D3: =B3*$C$2", "# o certo", "D3: =B3*C3"],
      rodar(m, foto) {
        const v = m.variaveis;
        linha(m, 2);
        linha(m, 3);
        v.D2 = br(total(2));
        foto(0, "Na primeira linha, o resultado sai certo: 48.", { muda: ["D2"], olha: ["1.B2", "1.C2"] });
        v.D3 = br(festa[3][0] * festa[2][1]);
        foto(1, "A quantidade andou, e o preço ficou preso no do pão.", { errado: ["D3"], olha: ["2.B3", "1.C2"], falha: "o suco saiu pelo preço do pão" });
        v.D3 = br(total(3));
        foto(3, "Sem cifrão, os dois andam juntos: 12 vezes 9,50.", { muda: ["D3"], olha: ["2.B3", "2.C3"] });
      },
    },
    texto: {
      titulo: "Erro: digitar o R$ na célula",
      codigo: ['D2: "R$ 48"', "D6: =SOMA(D2:D5)", "# o certo", "D2: 48, formatado como moeda", "D6: =SOMA(D2:D5)"],
      rodar(m, foto) {
        const d = colunaD(m);
        delete d.campos.D7;
        d.campos.D6 = cru("vazia");
        d.campos.D2 = "R$ 48";
        foto(0, "Para a planilha, isto pode ser um texto. As aspas aqui são só para lembrar disso.", { muda: ["1.D2"] });
        d.campos.D6 = br(soma - total(2));
        foto(1, "A soma pulou o texto e não avisou.", { errado: ["1.D6"], olha: ["1.D2"], falha: "a soma deu 285, e a festa custa 333" });
        d.campos.D2 = br(total(2));
        d.campos.D6 = cru("vazia");
        foto(3, "Digite só o número. O R$ entra pelo formato da célula.", { muda: ["1.D2"] });
        d.campos.D6 = br(soma);
        foto(4, "Agora os quatro valores entram na conta.", { muda: ["1.D6"], olha: ["1.D2", "1.D3", "1.D4", "1.D5"] });
      },
    },
    f4: {
      titulo: "A tecla F4 passa pelos quatro",
      codigo: ["D6", "$D$6", "D$6", "$D6"],
      rodar(m, foto) {
        const v = m.variaveis;
        const estado = (coluna, fila) => Object.assign(v, { coluna: cru(coluna), linha: cru(fila) });
        estado("anda", "anda");
        foto(0, "Sem cifrão, a coluna e a linha andam quando você arrasta.", { muda: ["coluna", "linha"] });
        estado("presa", "presa");
        foto(1, "Primeiro F4: os dois lados ficam presos.", { muda: ["coluna", "linha"] });
        estado("anda", "presa");
        foto(2, "Segundo F4: só a linha fica presa.", { muda: ["coluna"], olha: ["linha"] });
        estado("presa", "anda");
        foto(3, "Terceiro F4: só a coluna fica presa. O próximo volta ao começo.", { muda: ["coluna", "linha"] });
      },
    },
  };
})());
