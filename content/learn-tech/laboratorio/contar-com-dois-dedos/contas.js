// Trocar de base dividindo, somar com "vai um" e cortar três bytes em quatro letras. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const ALGARISMOS = "0123456789ABCDEF";
  const LISTA = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  const bits = (n, casas) => n.toString(2).padStart(casas, "0");

  const dividir = (titulo, base, escrever, fim) => ({
    titulo,
    codigo: ["enquanto o número não for 0:", `  divide por ${base}`, "  o resto entra na frente", "  segue com o resultado inteiro", "lê os restos, na ordem"],
    rodar(foto) {
      let n = 754;
      const casas = [];
      const ver = (linha, texto, nova = false) =>
        foto(linha, texto, [{ nome: "Restos, o último na frente", itens: casas.map((c, i) => item(escrever(c), "", nova && !i ? "atual" : "pronto")) }], [conta("Falta dividir", n)]);
      ver(0, `Começa com 754. A base é ${base}.`);
      while (n > 0) {
        const [inteiro, resto] = [Math.floor(n / base), n % base];
        const antes = n;
        casas.unshift(resto);
        n = inteiro;
        ver(2, `${antes} ÷ ${base} dá ${inteiro}, e sobra ${resto}.${resto > 9 && base === 16 ? ` Em base 16, ${resto} se escreve ${escrever(resto)}.` : ""}`, true);
      }
      ver(4, fim);
    },
  });

  const somar = (titulo, a, b, base, nomes, fim) => ({
    titulo,
    codigo: ["da direita para a esquerda:", "  soma a coluna, com o que veio", `  passou de ${base - 1}? tira ${base} e vai 1`, "  não passou? fica como está", "acabaram as colunas"],
    rodar(foto) {
      const saida = [];
      let vai = 0;
      const casa = (l, i) => l.at(-i) ?? 0;
      const largura = Math.max(a.length, b.length);
      const algarismo = (c) => (base === 60 ? String(c).padStart(2, "0") : ALGARISMOS[c]);
      const ver = (linha, texto, coluna = 0) => {
        const fileira = (nome, l) => ({ nome, itens: Array.from({ length: largura }, (_, k) => largura - k).map((i) => item(algarismo(casa(l, i)), "", i === coluna ? "marcado" : "")) });
        foto(linha, texto, [fileira(nomes[0], a), fileira(nomes[1], b), { nome: "Resultado", itens: saida.map((c, i) => item(algarismo(c), "", coluna && !i ? "atual" : "pronto")) }], [conta("Vai para a esquerda", vai)]);
      };
      ver(0, `As colunas são somadas como na escola. Só muda o limite: aqui, é ${base - 1}.`);
      for (let i = 1; i <= largura || vai; i++) {
        const [x, y, veio] = [casa(a, i), casa(b, i), vai];
        const s = x + y + veio;
        saida.unshift(s % base);
        vai = Math.floor(s / base);
        const soma = i > largura ? "Não há mais coluna, e sobrou o 1 que veio" : `${x} + ${y}${veio ? ` + ${veio}` : ""} = ${s}`;
        ver(vai ? 2 : 3, vai ? `${soma}. Passou de ${base - 1}: fica ${s % base} e vai 1.` : i > largura ? `${soma}: ele desce.` : `${soma}. Não passou: fica ${algarismo(s)}.`, i);
      }
      ver(4, fim);
    },
  });

  return motor({
    relogio: dividir("754 segundos no relógio", 60, String, "12 e 34: são 12 minutos e 34 segundos. O placar mostra 12:34."),
    hexa: dividir("754 em hexadecimal", 16, (c) => ALGARISMOS[c], "754 em base 16 é 2F2. A receita foi a mesma do relógio."),
    somaRelogio: somar("12:34 mais 2:45", [12, 34], [2, 45], 60, ["12 min 34 s", "2 min 45 s"], "O resultado é 15:19."),
    somaHexa: somar("2F2 mais 1E", [2, 15, 2], [1, 14], 16, ["2F2", "1E"], "2F2 + 1E = 310. Em decimal, 754 + 30 = 784."),
    base64: {
      titulo: "GOL em Base64",
      codigo: ["troca cada letra pelo número dela", "escreve cada número em 8 bits", "corta tudo de 6 em 6", "cada pedaço escolhe na lista de 64"],
      rodar(foto) {
        const letras = [..."GOL"];
        const numeros = letras.map((l) => l.charCodeAt(0));
        const tudo = numeros.map((n) => bits(n, 8)).join("");
        const pedacos = tudo.match(/.{6}/g);
        const lugares = pedacos.map((p) => parseInt(p, 2));
        const ver = (linha, texto, fileiras) => foto(linha, texto, fileiras, [conta("Bits ao todo", 24)]);
        const entrada = (estado = "") => ({ nome: "Letras", itens: letras.map((l, i) => item(l, numeros[i], estado)) });
        const oito = (estado = "") => ({ nome: "3 grupos de 8 bits", itens: numeros.map((n) => item(bits(n, 8), "", estado)) });
        const seis = (estado, detalhe) => ({ nome: "4 grupos de 6 bits", itens: pedacos.map((p, i) => item(p, detalhe ? lugares[i] : "", estado)) });
        ver(0, "São três letras, e cada uma é um número: 71, 79 e 76.", [entrada("atual")]);
        ver(1, "Cada número ocupa 8 bits. Juntos, são 24.", [entrada(), oito("atual")]);
        ver(2, "Os mesmos 24 bits, cortados de 6 em 6, dão quatro pedaços. Nada foi somado nem perdido.", [oito(), seis("atual", false)]);
        ver(3, `Cada pedaço vai de 0 a 63 e escolhe um caractere na lista. GOL vira ${lugares.map((n) => LISTA[n]).join("")}: três viram quatro.`, [seis("", true), { nome: "Em Base64", itens: lugares.map((n) => item(LISTA[n], n, "atual")) }]);
      },
    },
  });
})();
