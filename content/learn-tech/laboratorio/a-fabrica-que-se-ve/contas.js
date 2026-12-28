// O aviso da prensa, olhando um dia ou uma semana, e o preço da quebra. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  const curto = (n) => String(n).replace(".", ",");
  let semente = 9;
  const sorteio = () => (semente = (semente * 1103515245 + 12345) % 2147483648) / 2147483648;
  const forca = Array.from({ length: 90 }, (_, dia) => 50 + (sorteio() - 0.5) * 6 + (dia > 55 ? (dia - 55) * 0.4 : 0));
  const media = (v) => v.reduce((s, x) => s + x, 0) / v.length;
  const normal = forca.slice(0, 30);
  const m = media(normal);
  const d = Math.sqrt(normal.reduce((s, x) => s + (x - m) ** 2, 0) / 29);
  const olhar = (janela, vezes) => {
    const dias = faixa(30, 89, 1).filter((dia) => media(forca.slice(dia - janela + 1, dia + 1)) > m + vezes * d);
    return { falsos: dias.filter((dia) => dia < 56).length, certo: dias.find((dia) => dia >= 56) };
  };
  const frouxo = (demora) => `Sem alarme falso, mas o limite ficou frouxo: o aviso só vem com ${demora} dias de desgaste.`;
  const cena = (titulo, janela, texto) => ({
    titulo,
    controle: "Limite, em variações acima do costume",
    legenda: "Cheia: alarmes falsos, em dias. Tracejada: dias de desgaste até o aviso certo.",
    valores: faixa(0.5, 4, 0.5),
    inicio: 1.5,
    mostrar: (v) => `${curto(v)} ${v < 2 ? "variação" : "variações"}`,
    foto(v) {
      const { falsos, certo } = olhar(janela, v);
      const demora = certo - 55;
      return {
        texto: texto(falsos, v, demora),
        conta: [`limite: ${numero(m, 2)} + ${curto(v)} × ${numero(d, 2)} ≈ ${numero(m + v * d, 1)}`, `o desgaste começa no dia 56; aviso no ${certo}`].map(inteira),
        barras: [barra("Alarmes falsos", falsos, 26, `${falsos} ${falsos === 1 ? "dia" : "dias"}`), barra("Desgaste até avisar", demora, 26, `${demora} ${demora === 1 ? "dia" : "dias"}`)],
        ys: [falsos, demora],
      };
    },
  });
  return motor({
    dia: cena("Olhar um dia só", 1, (f, v, demora) => (f ? "Limite baixo grita à toa: era só um dia ruim. Quem ouve isso toda semana para de ouvir." : v > 3.5 ? frouxo(demora) : "Sem alarme falso. O limite precisou subir para aguentar os dias ruins.")),
    semana: cena("A média da semana", 7, (f, v, demora) => {
      const sozinho = olhar(1, v).falsos;
      if (f) return "Mesmo a média da semana grita à toa com um limite tão baixo.";
      if (v >= 3) return frouxo(demora);
      return sozinho ? `Nenhum alarme falso. Com este mesmo limite, olhar um dia só gritaria à toa em ${sozinho} dias.` : "Nenhum alarme falso. Com este limite, olhar um dia só também bastaria, e avisaria antes.";
    }),
    quebra: {
      titulo: "Quando esperar quebrar",
      controle: "Preço de cada quebra",
      legenda: "Reais por ano. Cheia: esperar quebrar. Tracejada: medir (2 trocas de 800, sensor de 600 e 0,2 quebra).",
      valores: [300, 600, 900, 1200, 1500, 1800, 2500, 4000, 6000, 9000],
      inicio: 9000,
      mostrar: (v) => `${numero(v)} reais`,
      foto(v) {
        const [espera, mede] = [1.5 * v, 2200 + 0.2 * v];
        return {
          texto: espera < mede ? "Quebra barata: se ninguém se machuca, esperar quebrar é a escolha certa." : "Quebra cara: medir e trocar antes custa menos no ano.",
          conta: [`esperar: 1,5 × ${numero(v)} = ${numero(espera)}`, `medir: 2.200 + 0,2 × ${numero(v)} = ${numero(mede)}`].map(inteira),
          barras: [barra("Esperar quebrar", espera, 13500, `${numero(espera)} reais`), barra("Medir e trocar", mede, 13500, `${numero(mede)} reais`)],
          ys: [espera, mede],
        };
      },
    },
  });
})();
