// Contadores em fila e com carga, e um byte que viaja por um fio só. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const BITS = [3, 2, 1, 0];
  const quadro = (byte) => ["0", ...Array.from({ length: 8 }, (_, i) => String((byte >> i) & 1)), "1"];

  // Em fila: vira um bit por vez e segue enquanto a virada passar adiante.
  const emFila = (titulo, codigo, comeco, segue, frases) => ({
    titulo,
    codigo,
    rodar(foto) {
      let n = comeco;
      const vistos = [n];
      const ver = (linha, texto, bit) => foto(linha, texto, [{ nome: "Os bits", itens: BITS.map((b) => item((n >> b) & 1, `vale ${2 ** b}`, b === bit ? "atual" : "")) }, { nome: "Quem lê o número vê", itens: vistos.map((v, i) => item(v, i === vistos.length - 1 ? "agora" : "", i === vistos.length - 1 ? "atual" : "")) }], [conta("Número agora", n)]);
      ver(0, frases[0]);
      for (let b = 0; b < 4; b++) {
        n ^= 1 << b;
        vistos.push(n);
        const continua = segue((n >> b) & 1);
        ver(b === 0 ? 0 : 1, frases[b + 1], b);
        if (!continua) break;
      }
      if (frases[5]) ver(2, frases[5]);
    },
  });
  return motor({
    sobe: emFila("De 7 para 8, em fila", ["o primeiro bit vira", "um bit caiu? o seguinte vira", "só leia depois de assentar"], 7, (v) => v === 0, ["Quatro bits mostram 7. Vem mais uma subida do relógio.", "O bit do 1 caiu. Por um instante, lê-se 6.", "A queda faz o seguinte virar: 4.", "Mais um: 0.", "O último sobe, e enfim aparece 8.", "Entre o 7 e o 8, passaram três números falsos: 6, 4 e 0."]),
    desce: emFila("De 8 para 7, em fila", ["o primeiro bit vira", "um bit subiu? o seguinte vira", "só leia depois de assentar"], 8, (v) => v === 1, ["Para baixo, cada bit espera o anterior subir. Começa em 8.", "O bit do 1 subiu: lê-se 9.", "O seguinte vira também: 11.", "E mais um: 15!", "O último cai, e chega o 7.", "Descendo, os falsos são maiores que o começo: 9, 11 e 15."]),
    carga: {
      titulo: "De 3 a 7, e de novo",
      codigo: ["conte mais um", "viu o último? carregue o primeiro", "conte quantos números há na volta"],
      rodar(foto) {
        const [de, ate] = [3, 7];
        const vistos = [de];
        const ver = (linha, texto) => foto(linha, texto, [{ nome: "A volta", itens: vistos.map((v, i) => item(v, i && v === de ? "carga" : `pulso ${i}`, i === vistos.length - 1 ? "atual" : "")) }], [conta("Número agora", vistos.at(-1)), conta("Pulsos por volta", vistos.length > ate - de + 1 ? ate - de + 1 : "…")]);
        ver(0, "Começa no 3, um número copiado de fora.");
        for (let v = de + 1; v <= ate; v++) {
          vistos.push(v);
          ver(v === ate ? 1 : 0, v === ate ? "7. É o último: em vez do 8, prepare o 3." : `Mais um pulso: ${v}.`);
        }
        vistos.push(de);
        ver(2, "Voltou ao 3. São cinco pulsos por volta: o circuito divide por 5.");
      },
    },
    serial: {
      titulo: "A letra A num fio só",
      codigo: ["fio parado em 1; um 0 avisa", "mande 8 bits, do menor ao maior", "um 1 fecha", "quem recebe soma os valores"],
      rodar(foto) {
        const sinais = quadro(65);
        const nomes = ["começo", ...Array.from({ length: 8 }, (_, i) => `vale ${2 ** i}`), "fim"];
        const ver = (linha, texto, ate) => {
          const lidos = sinais.slice(1, Math.min(ate, 9));
          const soma = lidos.reduce((s, b, i) => s + Number(b) * 2 ** i, 0);
          foto(linha, texto, [{ nome: "Passou pelo fio", itens: sinais.slice(0, ate).map((b, i) => item(b, nomes[i], i === ate - 1 ? "atual" : i === 0 || i === 9 ? "pronto" : "")) }], [conta("Soma até aqui", soma), conta("Letra", ate === 10 ? String.fromCharCode(soma) : "…")]);
        };
        ver(0, "O fio descansa em 1. Um 0 avisa: vem letra.", 1);
        ver(1, "O primeiro bit é o menor. É 1, e vale 1.", 2);
        ver(1, "Cinco zeros seguidos. A soma continua em 1.", 7);
        ver(1, "Mais um bit em 1. Este vale 64: a soma vai a 65.", 8);
        ver(1, "O último dos oito é 0.", 9);
        ver(3, "Um 1 fecha. 65 é a letra A: dez sinais para oito bits.", 10);
      },
    },
  });
})();
