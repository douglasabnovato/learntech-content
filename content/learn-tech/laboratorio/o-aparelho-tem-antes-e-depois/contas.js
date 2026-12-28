// O gasto de um aparelho na vida inteira, por ano, e quando a troca compensa. Sem tela.
globalThis.Contas = (() => {
  const { numero, barra, motor } = Regua;
  const um = (n) => (Math.round(n * 10) / 10).toLocaleString("pt-BR");
  const anos = (a) => (a === 0.5 ? "meio ano" : `${um(a)} ${a < 2 ? "ano" : "anos"}`);
  const troca = (titulo, porKwh, valores, inicio) => ({
    titulo,
    controle: "Anos com a máquina ligada",
    legenda: "Linha cheia: ficar com a velha. Linha tracejada: trocar pela nova. Onde se cruzam, empata. Números inventados.",
    valores, inicio, mostrar: anos,
    foto(a) {
      const v = 900 * porKwh * a, n = 300 + 300 * porKwh * a, max = 900 * porKwh * valores.at(-1);
      return { texto: v === n ? `Empate em ${anos(a)}. Daqui para a frente, a troca compensa.` : v < n ? `Em ${anos(a)}, a troca ainda não compensou: faltam ${numero(n - v)} kg.` : `Em ${anos(a)}, a troca já poupou ${numero(v - n)} kg de CO₂.`, conta: [`velha: ${numero(900 * porKwh)} × ${um(a)} = ${numero(v)}`, `nova: 300 + ${numero(300 * porKwh)} × ${um(a)} = ${numero(n)}`], barras: [barra("Velha", v, max, `${numero(v)} kg`), barra("Nova", n, max, `${numero(n)} kg`)], ys: [v, n] };
    },
  });
  const exato = (x) => (Math.abs(x * 10 - Math.round(x * 10)) < 1e-9 ? "" : "≈ ");
  return motor({
    celular: {
      titulo: "O celular que dura",
      controle: "Anos de uso",
      legenda: "Linha cheia: CO₂ por ano. Ela desce porque a fabricação se divide por mais anos. Números inventados.",
      valores: [1, 2, 3, 4, 5, 6], inicio: 2, mostrar: anos,
      foto(a) {
        const f = 60 / a, t = f + 5;
        return { texto: a === 1 ? "Trocar todo ano: a fabricação inteira cai num ano só." : `Usado por ${anos(a)}, o gasto por ano é ${Number.isInteger(t) ? "" : "≈ "}${um(t)} kg de CO₂.`, conta: [`fabricar: 60 ÷ ${a} ${Number.isInteger(f) ? "=" : "≈"} ${um(f)}`, `mais 5 de uso ${Number.isInteger(t) ? "=" : "≈"} ${um(t)}`], barras: [barra("Fabricar, por ano", f, 60, `${um(f)} kg`), barra("Usar, por ano", 5, 60, "5 kg")], ys: [t] };
      },
    },
    limpa: troca("Trocar a máquina velha?", 0.1, [1, 2, 3, 4, 5, 6, 7, 8], 3),
    suja: troca("E com energia mais suja?", 0.5, [0.5, 1, 1.5, 2, 2.5, 3], 0.5),
    sensor: {
      titulo: "O sensor que dorme",
      controle: "Minutos acordado, a cada 15",
      legenda: "Linha cheia: energia gasta em um ano. Dormindo, a conta supõe gasto zero; na vida real, gasta um pouco.",
      valores: [1, 2, 3, 5, 10, 15], inicio: 15, mostrar: (m) => `${m} de 15 min`,
      foto(m) {
        const k = (43.8 * m) / 15;
        return { texto: m === 15 ? "Acordado o tempo todo. Ele precisa mesmo disso?" : `Acordado ${m} em cada 15 minutos, gasta ${exato(k)}${um(k)} kWh por ano, e não 43,8.`, conta: ["5 W × 8.760 h ÷ 1.000 = 43,8", m === 15 ? "15 ÷ 15 = 1: gasta tudo" : `43,8 × ${m} ÷ 15 ${exato(k) ? "≈" : "="} ${um(k)}`], barras: [barra("Sempre ligado", 43.8, 43.8, "43,8 kWh"), barra("Assim", k, 43.8, `${um(k)} kWh`)], ys: [k] };
      },
    },
  });
})();
