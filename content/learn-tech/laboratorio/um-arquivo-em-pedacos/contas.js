// Dez blocos em cinco máquinas: cai uma de cada vez, caem três juntas, e com duas cópias. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const MAQUINAS = [1, 2, 3, 4, 5];
  const codigo = ["guarda cada bloco em várias máquinas", "uma máquina calou:", "  copia de novo o que ela guardava", "  sem nenhuma cópia: bloco perdido"];
  const cena = (titulo, copias, historia) => ({
    titulo,
    codigo,
    rodar(foto) {
      const onde = Array.from({ length: 10 }, (_, i) => Array.from({ length: copias }, (_, c) => MAQUINAS[(i + c * (1 + (i % 2))) % 5]));
      const fora = new Set();
      const vivas = (b) => b.filter((m) => !fora.has(m));
      const perdidos = () => onde.filter((b) => !vivas(b).length).length;
      let novos = [];
      const ver = (linha, texto) => {
        foto(linha, texto, [
          { nome: "Máquinas", itens: MAQUINAS.map((m) => item(`m${m}`, fora.has(m) ? "calou" : `${onde.filter((b) => b.includes(m)).length} blocos`, fora.has(m) ? "marcado" : "pronto")) },
          { nome: "Blocos, e as máquinas onde cada um está", itens: onde.map((b, i) => item(`b${i + 1}`, vivas(b).length ? vivas(b).sort().map((m) => `m${m}`).join(" ") : "perdido", vivas(b).length ? (novos.includes(i) ? "atual" : "") : "marcado")) },
        ], [conta("Menor número de cópias", Math.min(...onde.map((b) => vivas(b).length))), conta("Blocos perdidos", perdidos())]);
        novos = [];
      };
      const cai = (...ms) => ms.forEach((m) => fora.add(m));
      const refaz = () => {
        let feitas = 0;
        onde.forEach((b, i) => b.forEach((m, k) => {
          if (!fora.has(m)) return;
          b[k] = MAQUINAS.find((x) => !fora.has(x) && !b.includes(x));
          novos.push(i);
          feitas++;
        }));
        return feitas;
      };
      historia({ ver, cai, refaz, perdidos });
    },
  });
  return motor({
    refaz: cena("Cai uma, e refaz", 3, ({ ver, cai, refaz, perdidos }) => {
      ver(0, "Um arquivo cortado em dez blocos, com três cópias de cada um. Vamos desligar máquinas.");
      cai(1); ver(1, "A m1 calou. Nada se perdeu, mas vários blocos ficaram com duas cópias só.");
      const n = refaz(); ver(2, `O índice manda copiar de novo: ${n} cópias, nas máquinas que sobraram. Todos voltam a ter três.`);
      cai(2, 3); ver(1, "Agora calam a m2 e a m3, juntas. Será que algum bloco some?");
      ver(3, perdidos() ? "Alguns blocos sumiram." : "Nenhum some. Já foram três máquinas, e nada se perdeu, porque deu tempo de refazer.");
    }),
    juntas: cena("Caem três juntas", 3, ({ ver, cai, perdidos }) => {
      ver(0, "O mesmo começo: dez blocos, três cópias. Desta vez não haverá tempo de copiar.");
      cai(1); ver(1, "A m1 calou. Todo bloco ainda tem pelo menos duas cópias.");
      cai(2); ver(1, "A m2 calou logo depois. Há bloco com uma cópia só, por um fio.");
      cai(3); ver(3, `A m3 também. ${perdidos() === 1 ? "Um bloco estava" : `${perdidos()} blocos estavam`} só nessas três, e se ${perdidos() === 1 ? "perdeu" : "perderam"}.`);
    }),
    duas: cena("Com duas cópias", 2, ({ ver, cai, perdidos }) => {
      ver(0, "Duas cópias gastam um terço a menos de disco. Quantas máquinas podem cair?");
      cai(1); ver(1, "Cai uma, qualquer uma: nada se perde.");
      cai(2); ver(3, `Caem duas juntas, e já ${perdidos() === 1 ? "se perde um bloco" : `se perdem ${perdidos()} blocos`}. As cópias são as quedas que você aguenta, mais uma.`);
    }),
  });
})();
