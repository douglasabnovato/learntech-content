// Os soldados pista por pista, a mistura dos três números e as pistas que brigam. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const PISTAS = [[3, 2], [5, 3], [7, 2]];
  const ate = (limite, passo, de) => Array.from({ length: Math.ceil((limite - de) / passo) }, (_, i) => de + passo * i);
  return motor({
    soldados: {
      titulo: "Quantos soldados?",
      codigo: ["por 3 sobram 2; por 5, 3; por 7, 2", "fique com quem cumpre uma pista", "junte a pista seguinte"],
      rodar(foto) {
        let passo = 1;
        let numeros = ate(105, 1, 0);
        const mostra = (l, n = 8) => [...l.slice(0, n).map((x) => item(x, "", l.length === 1 ? "pronto" : "")), ...(l.length > n ? [item("…", `mais ${l.length - n}`)] : [])];
        const ver = (linha, texto) => foto(linha, texto, [{ nome: "Ainda podem ser", itens: mostra(numeros) }], [conta("Candidatos", numeros.length), conta("De quanto em quanto", numeros.length === 1 ? "um só até 104" : passo)]);
        ver(0, "São menos de 105. No começo, qualquer número de 0 a 104 pode ser.");
        const textos = ["Por 3, sobram 2. Ficam 2, 5, 8 e assim por diante: um terço deles.", "Por 5, sobram 3. Dos que ficaram, servem 8, 23, 38: de 15 em 15.", "Por 7, sobram 2. Só um resiste: 23."];
        PISTAS.forEach(([m, r], i) => {
          numeros = numeros.filter((x) => x % m === r);
          passo *= m;
          ver(i ? 2 : 1, textos[i]);
        });
      },
    },
    mistura: {
      titulo: "Três números prontos",
      codigo: ["70 deixa 1 por 3, e 0 nas outras", "21 deixa 1 por 5; 15, por 7", "misture com os restos e reduza"],
      rodar(foto) {
        const prontos = PISTAS.map(([m]) => {
          const outras = 105 / m;
          return Array.from({ length: m }, (_, k) => outras * k).find((x) => x % m === 1);
        });
        let soma = 0;
        const ver = (linha, texto, quantos) => foto(linha, texto, [{ nome: "Cada um cuida de uma pista", itens: prontos.map((n, i) => item(n, `restos ${PISTAS.map(([m]) => n % m).join(", ")}`, i === quantos - 1 && quantos < 4 ? "atual" : i < quantos ? "pronto" : "")) }], [conta("Soma", soma), conta("Resto por 105", quantos === 4 ? soma % 105 : "…")]);
        ver(0, "Os restos são por 3, por 5 e por 7. Cada número vale 1 numa pista e 0 nas outras.", 0);
        ["Por 3 sobram 2: entram dois de 70.", "Por 5 sobram 3: entram três de 21. O resto por 3 não muda.", "Por 7 sobram 2: entram dois de 15."].forEach((texto, i) => {
          soma += PISTAS[i][1] * prontos[i];
          ver(i ? 1 : 0, texto, i + 1);
        });
        ver(2, "233 cumpre as três. Tire 105 duas vezes: 23, o mesmo de antes.", 4);
      },
    },
    brigam: {
      titulo: "Pistas que brigam",
      codigo: ["por 4 sobra 1", "por 6 sobram 3, ou 2", "alguém cumpre as duas?"],
      rodar(foto) {
        const l = ate(24, 4, 1);
        const ver = (linha, texto, r) => {
          const ok = l.filter((x) => x % 6 === r);
          foto(linha, texto, [{ nome: "Deixam 1 por 4", itens: l.map((x) => item(x, `por 6: ${x % 6}`, x % 6 === r ? "atual" : "")) }], [conta("Cumprem as duas", r === null ? "…" : ok.join(" e ") || "nenhum")]);
        };
        ver(0, "4 e 6 têm um divisor comum, o 2. Aqui estão os números até 23 que deixam 1 por 4.", null);
        ver(1, "Por 6, sobram 3? O 9 e o 21 servem. Repete de 12 em 12, e não de 24 em 24.", 3);
        ver(2, "Por 6, sobram 2? Ninguém. A primeira pista diz ímpar, e a segunda, par.", 2);
      },
    },
  });
})();
