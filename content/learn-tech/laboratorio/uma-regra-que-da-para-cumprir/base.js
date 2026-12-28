// Monta as cenas em que a pessoa move uma régua e vê a conta mudar. Sem tela.
// Script comum, e não módulo, para a página abrir com dois cliques, sem servidor.
globalThis.Regua = (() => {
  const numero = (n, casas = 0) => {
    const s = Math.abs(n).toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas });
    return n < 0 && /[1-9]/.test(s) ? `−${s}` : s;
  };
  const faixa = (de, ate, passo) => Array.from({ length: Math.round((ate - de) / passo) + 1 }, (_, i) => Number((de + i * passo).toFixed(6)));
  // Sem corte em cima: valor maior que o máximo sai do trilho, e o teste acusa. Abaixo de zero, a barra fica vazia.
  const barra = (rotulo, n, maximo, valor) => ({ rotulo, valor, largura: Math.max(n / maximo, 0) });

  // Cada valor da régua vira uma foto: o texto, a conta, as barras e os pontos do gráfico.
  function motor(cenas) {
    return {
      cenas: Object.keys(cenas),
      rodar(nome) {
        const c = cenas[nome];
        const fotos = c.valores.map((v) => ({ valor: v, rotulo: c.mostrar(v), ...c.foto(v) }));
        return { titulo: c.titulo, controle: c.controle, legenda: c.legenda, inicio: c.valores.indexOf(c.inicio), fotos };
      },
    };
  }
  return { numero, faixa, barra, motor };
})();
