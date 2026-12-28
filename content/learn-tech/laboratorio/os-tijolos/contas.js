// O crivo até 30, a quebra do 360 e um número que escapa da lista. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  function quebrar(n) {
    const f = [];
    for (let p = 2; p * p <= n; p++)
      while (n % p === 0) {
        f.push(p);
        n /= p;
      }
    return n > 1 ? [...f, n] : f;
  }
  return motor({
    crivo: {
      titulo: "O crivo até 30",
      codigo: ["o menor não riscado é primo", "risque os múltiplos dele", "passou da raiz? pare"],
      rodar(foto) {
        const numeros = Array.from({ length: 29 }, (_, i) => i + 2);
        const riscado = new Map();
        const ver = (linha, texto, p, fim = false) => foto(linha, texto, [{ nome: "De 2 a 30", itens: numeros.map((n) => item(n, riscado.has(n) ? `por ${riscado.get(n)}` : fim || (p && n <= p) ? "primo" : "", riscado.has(n) ? (riscado.get(n) === p ? "marcado" : "nada") : n === p ? "atual" : fim || (p && n < p) ? "pronto" : "")) }], [conta("Riscados", riscado.size), conta("Sem risco", numeros.length - riscado.size)]);
        ver(0, "Vinte e nove números, e nenhum riscado.", 0);
        for (const p of [2, 3, 5]) {
          let agora = 0;
          for (let k = p * p; k <= 30; k += p)
            if (!riscado.has(k)) {
              riscado.set(k, p);
              agora++;
            }
          ver(1, p === 5 ? "Com o 5, só o 25 ainda não tinha saído." : `O ${p} é primo. Risque os múltiplos: ${p === 2 ? `${agora} saem de uma vez` : `mais ${agora}`}.`, p);
        }
        ver(2, "7 × 7 é 49, que passa de 30. Pare: os dez que sobraram são primos.", 0, true);
      },
    },
    quebra: {
      titulo: "Quebrar o 360",
      codigo: ["divida pelo menor primo que der", "não dá mais? vá ao próximo", "sobrou 1? leia os pedaços"],
      rodar(foto) {
        let n = 360;
        const feitos = [];
        const ver = (linha, texto) => foto(linha, texto, [{ nome: "Pedaços", itens: feitos.map((p, i) => item(p, "", i === feitos.length - 1 ? "atual" : "pronto")) }], [conta("Falta quebrar", n), conta("Confere", feitos.reduce((s, x) => s * x, n))]);
        ver(0, "360 é par. Comece pelo 2.");
        for (const p of quebrar(360)) {
          const novo = !feitos.includes(p) && feitos.length > 0;
          const de = n;
          feitos.push(p);
          n /= p;
          ver(n === 1 ? 2 : novo ? 1 : 0, n === 1 ? "O 5 fecha a conta. São 2, 2, 2, 3, 3 e 5, por qualquer caminho." : `${de} por ${p} dá ${n}.${novo ? " O 2 não dividia mais." : ""}`);
        }
      },
    },
    escapa: {
      titulo: "O que escapa da lista",
      codigo: ["pegue uma lista de primos", "multiplique todos e some 1", "o resto por cada um é 1"],
      rodar(foto) {
        const lista = [2, 3, 5, 7, 11, 13];
        for (const [linha, quantos, texto] of [
          [0, 2, "A lista só tem 2 e 3. O produto mais 1 é 7: um primo fora da lista."],
          [1, 4, "Com 2, 3, 5 e 7, dá 211. É primo, e também está fora."],
          [2, 6, "Com seis primos, dá 30.031. Resto 1 por todos. Desta vez, não é primo."],
        ]) {
          const l = lista.slice(0, quantos);
          const n = l.reduce((s, p) => s * p, 1) + 1;
          foto(linha, texto, [{ nome: "A lista", itens: l.map((p) => item(p, `resto ${n % p}`)) }, { nome: "Os primos do número novo", itens: quebrar(n).map((p) => item(p, l.includes(p) ? "na lista" : "fora", "atual")) }], [conta("Produto mais 1", n.toLocaleString("pt-BR"))]);
        }
      },
    },
  });
})();
