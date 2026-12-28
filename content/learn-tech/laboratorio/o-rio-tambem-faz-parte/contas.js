// Dois trechos com quatro espécies, e a mesma chuva em três terrenos. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const br = (n) => n.toFixed(2).replace(".", ",");
  const trecho = (titulo, vistos, abertura, meio, fim) => ({
    titulo,
    codigo: ["conte as espécies", "ache a parte de cada uma", "parte × parte: dois iguais", "1 menos a soma: dois diferentes"],
    rodar(foto) {
      const n = Object.values(vistos).reduce((s, x) => s + x, 0), partes = Object.entries(vistos).map(([k, x]) => [k, x, x / n]);
      const iguais = partes.reduce((s, x) => s + x[2] ** 2, 0), qt = `${partes.length}`;
      const ver = (l, t, d, a, b, e = "") => foto(l, t, [{ nome: `${n} avistamentos`, itens: partes.map((p) => item(p[0], d(p), e)) }], [conta("Espécies", a), conta("Dois diferentes", b)]);
      ver(0, abertura, (p) => `${p[1]} vezes`, "…", "…");
      ver(1, `${qt} espécies. Agora a parte de cada uma: vezes ÷ ${n}.`, (p) => br(p[2]), qt, "…", "atual");
      ver(2, `${meio} Somando: ${Math.abs(iguais * 100 - Math.round(iguais * 100)) < 1e-9 ? "" : "≈ "}${br(iguais)}.`, (p) => `${br(p[2])}²`, qt, "…", "atual");
      ver(3, fim(br(1 - iguais)), (p) => `${p[1]} vezes`, qt, br(1 - iguais));
    },
  });
  const terreno = {
    titulo: "A mesma chuva, três chãos",
    codigo: ["chuva: 1 mm é 1 litro por m²", "quanto do que caiu escorre?", "compare o que chega ao rio"],
    rodar(foto) {
      const CAI = (10000 * 50) / 1000, C = [["mata", 0.2], ["grama", 0.4], ["cimento", 0.9]];
      const ver = (l, t, k, r) => foto(l, t, [{ nome: "Chega ao rio", itens: C.map(([n, f], i) => item(n, i < k ? `${Math.round(CAI * f)} m³` : "?", i === k - 1 && l === 1 ? "atual" : i < k ? "pronto" : "")) }], [conta("Caiu em cada um", r)]);
      ver(0, "Três terrenos de 10.000 m², e 50 mm de chuva em cada um. Quanta água caiu?", 0, "…");
      ver(0, "10.000 × 50 = 500.000 litros, ou 500 m³. Igual nos três.", 0, `${CAI} m³`);
      ver(1, "Frações inventadas. Na mata, escorre 0,2 do que caiu: 100 m³.", 1, `${CAI} m³`);
      ver(1, "Na grama, 0,4. Diga antes: é quanto mais que na mata?", 1, `${CAI} m³`);
      ver(1, "200 m³: o dobro da mata.", 2, `${CAI} m³`);
      ver(1, "No cimento, 0,9: 450 m³, e mais depressa.", 3, `${CAI} m³`);
      ver(2, "A margem não explica a cheia sozinha: contam a chuva, o terreno todo e as obras rio acima.", 3, `${CAI} m³`);
    },
  };
  return motor({
    mata: trecho("O trecho com mata", { garça: 25, capivara: 25, "martim-pescador": 25, lontra: 25 }, "Cem avistamentos no trecho com mata. Quantas espécies? E são bem divididas?", "0,25 × 0,25, quatro vezes: a chance de sortear dois da mesma, devolvendo o primeiro.", (x) => `1 − 0,25 = ${x}. De cada 4 pares sorteados, em média 3 têm espécies diferentes.`),
    grama: trecho("O trecho com grama", { garça: 85, capivara: 5, "martim-pescador": 5, lontra: 5 }, "Cem no trecho com grama. São quatro espécies também. Então é igual?", "0,85 × 0,85 já dá 0,7225. As outras quase não contam.", (x) => `Só ${x}. As mesmas 4 espécies, e quase tudo é garça. A contagem não mostrava isso.`),
    duas: trecho("Só duas espécies", { garça: 50, capivara: 50 }, "Um lugar com duas espécies, bem divididas. Fica abaixo ou acima do trecho com grama?", "0,5 × 0,5, duas vezes.", (x) => `${x}: mais que o trecho com grama, que tem quatro. Olhe os dois números, e não um só.`),
    terreno,
  });
})();
