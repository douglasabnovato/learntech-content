// Motor das cenas da trilha. Cada cena roda de verdade e tira uma foto por passo.
// O que mudou de uma foto para a outra é calculado aqui, e não marcado à mão.
globalThis.Cenas = (definicoes) => {
  const copiar = (paineis) => Object.entries(paineis).map(([nome, valores]) => ({
    nome,
    itens: Object.entries(valores).map(([chave, valor]) => ({ chave, valor: String(valor) })),
  }));

  function rodar(nome) {
    const { titulo, codigo } = definicoes[nome];
    const m = { paineis: {}, saida: [] };
    const fotos = [];
    let antes = new Map();
    const foto = (linha, texto, { olha = [], falha = "" } = {}) => {
      const paineis = copiar(m.paineis);
      const agora = new Map();
      for (const p of paineis) {
        for (const item of p.itens) {
          const id = `${p.nome}.${item.chave}`;
          agora.set(id, item.valor);
          item.estado = fotos.length > 0 && antes.get(id) !== item.valor ? "mudou" : olha.includes(id) ? "olha" : "";
        }
      }
      const perdidos = olha.filter((id) => !agora.has(id));
      if (perdidos.length) throw new Error(`${nome}: "olha" aponta para o que não existe: ${perdidos}`);
      antes = agora;
      fotos.push({ linha, texto, falha, paineis, saida: [...m.saida] });
    };
    definicoes[nome].rodar(m, foto);
    return { titulo, codigo, fotos };
  }

  return { nomes: Object.keys(definicoes), rodar };
};
