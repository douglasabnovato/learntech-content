// Oito luzes num byte, o aviso que chega duas vezes e a porta que vira torneira. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const LUZES = { tempo: 1, falta: 2, bola: 4, extra: 8 };
  const casas = (n, marca = 0, estado = "atual") => Array.from({ length: 8 }, (_, i) => 128 >> i).map((p) => item(n & p ? 1 : 0, p, marca & p ? estado : ""));
  const acesas = (n) => [["tempo", 1], ["falta", 2], ["bola do A", 4], ["prorrogação", 8]].filter(([, p]) => n & p).map(([nome]) => nome).join(", ") || "nenhuma";

  function cena(titulo, codigo, passos) {
    return {
      titulo,
      codigo,
      rodar(foto) {
        let luzes = 0;
        for (const [linha, texto, mascara, conta1] of passos) {
          if (conta1) luzes = conta1(luzes, mascara);
          const fileiras = [{ nome: "Luzes", itens: casas(luzes, mascara) }];
          if (mascara) fileiras.unshift({ nome: "Máscara", itens: casas(mascara, mascara, "marcado") });
          foto(linha, texto, fileiras, [conta("O byte vale", luzes), conta("Acesas", acesas(luzes))]);
        }
      },
    };
  }
  const liga = (n, m) => n | m;
  const apaga = (n, m) => n & ~m;
  const troca = (n, m) => n ^ m;
  const { tempo, falta, bola } = LUZES;
  const CODIGO = ["ligar: luzes OU máscara", "desligar: luzes E NÃO máscara", "trocar: luzes XOR máscara", "perguntar: luzes E máscara"];

  return motor({
    luzes: cena("Oito luzes num byte", CODIGO, [
      [0, "As oito luzes estão apagadas. Cada casa vale o dobro da casa à direita.", 0],
      [0, "Liga o tempo e a bola do A de uma vez: a máscara tem os dois bits, 1 + 4 = 5.", tempo | bola, liga],
      [0, "Liga o tempo de novo. OU com 1 dá 1: nada muda.", tempo, liga],
      [1, "Desliga o tempo. Só a casa da máscara vai a 0, e a bola do A continua.", tempo, apaga],
      [2, "Troca a bola do A. Estava acesa e apagou.", bola, troca],
      [2, "Troca outra vez, e ela volta. Trocar duas vezes é não fazer nada.", bola, troca],
      [3, "A falta está acesa? A casa dela é 0. A resposta é não, e nada muda no byte.", falta],
    ]),
    duasVezes: {
      titulo: "O aviso que chega 2 vezes",
      codigo: ["chega o aviso “destacar”", "  com trocar: XOR 1", "  com ligar: OU 1"],
      rodar(foto) {
        const ver = (linha, texto, t, l, qual) => foto(linha, texto, [{ nome: "Botão que troca", itens: [item(t, t ? "aceso" : "apagado", qual ? "atual" : "")] }, { nome: "Botão que liga", itens: [item(l, l ? "aceso" : "apagado", qual ? "atual" : "")] }], [conta("Avisos que chegaram", linha === 0 ? 0 : qual)]);
        ver(0, "Dois botões “destacar”. Um usa trocar, e o outro usa ligar. A rede está ruim.", 0, 0, 0);
        ver(1, "Chega o aviso. Os dois acendem, e ninguém nota diferença.", 1, 1, 1);
        ver(1, "O mesmo aviso chega de novo. O que troca apagou. O que liga continua aceso.", 0, 1, 2);
        ver(2, "Ligar dá o mesmo resultado com um aviso ou com dez. Prefira ligar e desligar.", 0, 1, 2);
      },
    },
    torneira: {
      titulo: "A porta vira torneira",
      codigo: ["o relógio pisca: 0, 1, 0, 1", "NÃO E do relógio com a chave A", "NÃO OU disso com a chave B"],
      rodar(foto) {
        const RELOGIO = [0, 1, 0, 1];
        const nand = (a, b) => (a && b ? 0 : 1);
        const nor = (a, b) => (a || b ? 0 : 1);
        const passar = (A, B, texto) => {
          const meio = RELOGIO.map((r) => nand(A, r));
          const luz = meio.map((m) => nor(m, B));
          foto(2, texto, [{ nome: "Relógio", itens: RELOGIO.map((x) => item(x)) }, { nome: "Depois do NÃO E", itens: meio.map((x) => item(x)) }, { nome: "Luz", itens: luz.map((x) => item(x, "", x ? "atual" : "")) }], [conta("Chave A", A), conta("Chave B", B)]);
        };
        foto(0, "O relógio pisca sem parar. Com que chaves a luz pisca junto?", [{ nome: "Relógio", itens: RELOGIO.map((x) => item(x, "", x ? "atual" : "")) }], [conta("Chave A", "?"), conta("Chave B", "?")]);
        passar(0, 0, "A desligada: o NÃO E dá sempre 1, e o NÃO OU com 1 dá 0. A luz fica apagada.");
        passar(0, 1, "Com A desligada, a B não muda nada: a luz continua apagada.");
        passar(1, 0, "A ligada e B desligada: a luz pisca junto com o relógio. A torneira abriu.");
        passar(1, 1, "Com B ligada, o NÃO OU dá sempre 0. A B apaga tudo, mesmo com A aberta.");
      },
    },
  });
})();
