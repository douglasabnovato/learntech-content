// Fios de endereço, e qual das três caixas serve quando o pedido muda. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  // Memória em MB e tempo de ligar em segundos: os números inventados do capítulo.
  const OFERTAS = [
    { nome: "Plaquinha", ram: 0.002, ligaEm: 1, preco: 40 },
    { nome: "Mini", ram: 2000, ligaEm: 40, preco: 450 },
    { nome: "Notebook", ram: 4000, ligaEm: 70, preco: 700 },
  ];
  const lista = (l) => (l.length < 2 ? l.join("") : `${l.slice(0, -1).join(", ")} e ${l.at(-1)}`);
  function tamanho(bytes) {
    if (bytes < 1024) return `${bytes} bytes`;
    const [vezes, nome] = bytes < 2 ** 20 ? [2 ** 10, "KiB"] : bytes < 2 ** 30 ? [2 ** 20, "MiB"] : [2 ** 30, "GiB"];
    return `${numero(bytes / vezes)} ${nome}`;
  }
  const memoria = (mb) => (mb < 1 ? `${numero(mb * 1000)} kB` : `${numero(mb)} MB`);
  const serve = (cabem) => {
    if (!cabem.length) return "Nenhuma das três serve. É preciso procurar outra caixa.";
    const barata = cabem[0];
    return cabem.length === 1 ? `Só serve: ${barata.nome}, por ${barata.preco} reais.` : `Servem: ${lista(cabem.map((o) => o.nome))}. Mais barata: ${barata.nome}, ${barata.preco} reais.`;
  };
  const PEDIDOS = [0.001, 0.002, 0.004, 1, 100, 500, 1000, 2000, 3000, 4000, 6000];
  const ESPERAS = [1, 5, 10, 20, 30, 40, 50, 60, 70, 80];
  // Entre duas e três caixas não há meio: cada caixa é uma fileira, e cada posição, uma coluna.
  const grade = (valores, passa) => ({ regras: OFERTAS.map((o) => ({ rotulo: o.nome, casas: valores.map((v) => (passa(o, v) ? 1 : 0)) })), separa: valores.map(() => false) });
  const [porMemoria, porEspera] = [grade(PEDIDOS, (o, v) => o.ram >= v), grade(ESPERAS, (o, v) => o.ligaEm <= v)];
  return motor({
    fios: {
      titulo: "Um fio a mais dobra",
      controle: "Fios de endereço",
      legenda: "Quantos endereços os fios alcançam. O último fio, sozinho, traz metade deles.",
      valores: faixa(1, 32, 1),
      inicio: 10,
      mostrar: (v) => `${v} ${v === 1 ? "fio" : "fios"}`,
      foto(v) {
        const n = 2 ** v;
        return {
          texto: `${numero(n)} endereços: dá para ${tamanho(n)}. ${v === 32 ? "Com 64 fios, a conta vai muito além." : `Com mais um fio, ${numero(2 * n)}.`}`,
          conta: [`2 elevado a ${v} = ${numero(n)}`, `um byte por endereço: ${tamanho(n)}`].map(inteira),
          barras: [barra("Do que 32 fios alcançam", n, 2 ** 32, `${v === 32 ? "tudo" : `1 parte em ${numero(2 ** (32 - v))}`}`)],
          ys: [n],
        };
      },
    },
    ram: {
      titulo: "Se pedir mais memória",
      controle: "Memória de que o programa precisa",
      legenda: "Uma fileira por caixa. Casa cheia, 1: a memória chega. Casa vazia, 0: falta. Aqui só se olha a memória, e não o tempo de ligar.",
      valores: PEDIDOS,
      inicio: 0.001,
      mostrar: (v) => `Precisa de ${memoria(v)}`,
      foto(v) {
        const cabem = OFERTAS.filter((o) => o.ram >= v);
        return {
          texto: serve(cabem),
          conta: OFERTAS.map((o) => `${o.nome}: ${memoria(o.ram)}, ${o.ram >= v ? "chega" : "falta"}`),
          barras: [barra("Caixas que servem", cabem.length, 3, `${cabem.length} de 3`)],
          grade: porMemoria,
        };
      },
    },
    ligar: {
      titulo: "Se tiver pressa de ligar",
      controle: "Segundos que dá para esperar",
      legenda: "Uma fileira por caixa. Casa cheia, 1: liga a tempo. Casa vazia, 0: liga tarde. Aqui só se olha o tempo, e não a memória.",
      valores: ESPERAS,
      inicio: 5,
      mostrar: (v) => `Esperar até ${v} ${v === 1 ? "segundo" : "segundos"}`,
      foto(v) {
        const cabem = OFERTAS.filter((o) => o.ligaEm <= v);
        return {
          texto: `${serve(cabem)}${cabem.length === 1 ? " A mais simples é a que acorda primeiro." : ""}`,
          conta: OFERTAS.map((o) => `${o.nome}: liga em ${o.ligaEm} s, ${o.ligaEm <= v ? "a tempo" : "tarde"}`),
          barras: [barra("Caixas que servem", cabem.length, 3, `${cabem.length} de 3`)],
          grade: porEspera,
        };
      },
    },
  });
})();
