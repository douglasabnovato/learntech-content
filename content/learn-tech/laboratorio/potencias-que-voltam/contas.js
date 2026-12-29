// As voltas das potências, o expoente reduzido e os quadrados sucessivos. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const voltar = (base, m, frases) => ({
    titulo: `Potências de ${base}, por ${m}`,
    codigo: [`multiplique por ${base}`, `fique com o resto por ${m}`, "voltou ao 1? pare"],
    rodar(foto) {
      const pot = [1];
      const ver = (linha, texto, volta) => foto(linha, texto, [{ nome: "Potências", itens: pot.map((p, i) => item(p, `a ${i}`, i === pot.length - 1 ? "atual" : "")) }], [conta("Voltou ao 1 em", volta), conta("Restos que apareceram", new Set(pot).size)]);
      ver(0, frases[0], "…");
      while (pot.length === 1 || pot.at(-1) !== 1) {
        const antes = pot.at(-1);
        pot.push((antes * base) % m);
        const fim = pot.at(-1) === 1;
        ver(fim ? 2 : 1, fim ? frases[1] : `${antes} × ${base} = ${antes * base}, e sobra ${pot.at(-1)}.`, fim ? `${pot.length - 1} passos` : "…");
      }
    },
  });
  return motor({
    tres: voltar(3, 7, ["Comece no 1 e multiplique por 3, guardando o resto por 7.", "Voltou em 6 passos, que é 7 − 1. No caminho, passou por todos os restos, menos o 0."]),
    dois: voltar(2, 7, ["Agora com o 2, pelo mesmo 7.", "Voltou em 3. O teorema garante o 6, e 3 cabe duas vezes nele."]),
    cem: {
      titulo: "2¹⁰⁰, por 13",
      codigo: ["por 13, as potências de 2 voltam a cada 12", "divida o expoente por 12", "calcule só o que sobrou"],
      rodar(foto) {
        const ver = (linha, texto, itens, r) => foto(linha, texto, [{ nome: "O expoente", itens }], [conta("Resto de 2¹⁰⁰ por 13", r)]);
        ver(0, "13 é primo. Pelo teorema de Fermat, 2 elevado a 12 deixa 1.", [item("100", "expoente", "atual")], "…");
        ver(1, "100 = 8 × 12 + 4. As oito voltas valem 1.", [item("8 × 12", "vale 1", "pronto"), item(100 % 12, "sobra", "atual")], "…");
        ver(2, "Sobra 2 elevado a 4, que é 16. E 16 por 13 deixa 3.", [item("8 × 12", "vale 1", "pronto"), item(`2⁴ = ${2 ** (100 % 12)}`, "sobra", "atual")], 2 ** (100 % 12) % 13);
      },
    },
    rapida: {
      titulo: "3¹³ com cinco multiplicações",
      codigo: ["eleve ao quadrado, e de novo", "13 = 8 + 4 + 1", "junte só as que formam o 13"],
      rodar(foto) {
        const M = 7;
        const pot = { 1: 3 % M };
        let contas = 0;
        const usa = [8, 4, 1];
        const ver = (linha, texto, novo, r = "…") => foto(linha, texto, [{ nome: "3 elevado a…, por 7", itens: Object.entries(pot).map(([e, v]) => item(v, `a ${e}`, linha > 0 && usa.includes(Number(e)) ? "pronto" : Number(e) === novo ? "atual" : "")) }], [conta("Multiplicações", contas), conta("Resto de 3¹³ por 7", r)]);
        ver(0, "3 elevado a 1 é 3. Vamos guardar sempre o resto por 7.", 1);
        for (const e of [2, 4, 8]) {
          const antes = pot[e / 2];
          pot[e] = (antes * antes) % M;
          contas++;
          ver(0, `${antes} × ${antes} = ${antes * antes}, e sobra ${pot[e]}.`, e);
        }
        ver(1, "13 é 8 + 4 + 1. O quadrado, 3 elevado a 2, fica de fora.", 0);
        const r1 = (pot[8] * pot[4]) % M;
        const r2 = (r1 * pot[1]) % M;
        contas += 2;
        ver(2, `${pot[8]} × ${pot[4]} deixa ${r1}, e ${r1} × ${pot[1]} deixa ${r2}. Foram 5 multiplicações, e não 12.`, 0, r2);
      },
    },
  });
})();
