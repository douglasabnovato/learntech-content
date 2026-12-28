// O envelope, o tempo no ar e as conexões. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  const noAr = (n) => (4096 / 125000) * (12.25 + 8 + Math.max(0, Math.ceil((8 * n - 4) / 40) * 5));
  return motor({
    envelope: {
      titulo: "O peso do envelope",
      controle: "Tamanho do recado",
      legenda: "Bytes da mensagem inteira. Cheia: HTTP. Tracejada: MQTT.",
      valores: [1, 2, 4, 10, 20, 50, 100],
      inicio: 4,
      mostrar: (v) => `${v} ${v === 1 ? "byte" : "bytes"}`,
      foto(v) {
        const capa = 107 + String(v).length;
        const [http, mqtt, coap] = [capa + v, 23 + v, 25 + v];
        return {
          texto: v < 20 ? `${v < 10 ? "Quase tudo" : "A maior parte"} é envelope. No CoAP, seriam ${coap} bytes.` : v < 100 ? `O recado cresce, e o envelope pesa menos. No CoAP, seriam ${coap} bytes.` : `Com cem bytes, o HTTP já não chega ao dobro do MQTT. No CoAP, seriam ${coap} bytes.`,
          conta: [`HTTP: ${capa} + ${v} = ${http}`, `MQTT: 23 + ${v} = ${mqtt}`].map(inteira),
          barras: [barra("HTTP", http, 210, `${http} bytes`), barra("MQTT", mqtt, 210, `${mqtt} bytes`)],
          ys: [http, mqtt],
        };
      },
    },
    radio: {
      titulo: "O tempo no ar do LoRa",
      controle: "Bytes em cada envio",
      legenda: "Cheia: segundos no ar. Tracejada: minutos até poder falar de novo.",
      valores: [1, 2, 4, 8, 12, 20, 30, 44, 51],
      inicio: 4,
      mostrar: (v) => `${v} ${v === 1 ? "byte" : "bytes"}`,
      foto(v) {
        const s = noAr(v);
        const espera = (s * 99) / 60;
        return {
          texto: v <= 4 ? "O envio paga um pedágio fixo, e o rádio manda em blocos: os primeiros bytes custam o mesmo." : v === 44 ? "É o tamanho do texto JSON do capítulo. Em quatro bytes cabem os mesmos três números." : "Mais bytes, mais tempo no ar, e mais espera até poder falar de novo.",
          conta: [`no ar: ${numero(s, 2)} s`, `espera de 99 vezes isso: ${numero(espera, 1)} min`],
          barras: [barra("Falando", s, 2.5, `${numero(s, 2)} s`), barra("Calado, depois", espera, 4.1, `${numero(espera, 1)} min`)],
          ys: [s, espera],
        };
      },
    },
    conexoes: {
      titulo: "Um no meio, ou todos",
      controle: "Aparelhos, para cinco programas",
      legenda: "Conexões. Cheia: cada um com cada um. Tracejada: com o intermediário.",
      valores: faixa(1, 20, 1),
      inicio: 10,
      mostrar: (v) => `${v} ${v === 1 ? "aparelho" : "aparelhos"}`,
      foto(v) {
        const [direto, meio] = [v * 5, v + 5];
        return {
          texto: meio > direto ? "Com um aparelho só, falar direto usa menos conexões." : "Com o intermediário, cada um abre uma conexão só. O preço: se ele parar, ninguém fala.",
          conta: [`direto: ${v} × 5 = ${direto}`, `com intermediário: ${v} + 5 = ${meio}`].map(inteira),
          barras: [barra("Cada um com cada um", direto, 100, `${direto}`), barra("Com o intermediário", meio, 100, `${meio}`)],
          ys: [direto, meio],
        };
      },
    },
  });
})();
