// Desenha o passo a passo dentro do elemento recebido.
globalThis.criar = (tag, texto = "", classe = "") => {
  const e = document.createElement(tag);
  e.textContent = texto;
  if (classe) e.className = classe;
  return e;
};

globalThis.mostrarCenas = (raiz, laboratorio) => {
  let cena;
  let atual = 0;
  const seletor = criar("select");
  seletor.append(...laboratorio.nomes.map((nome) => new Option(laboratorio.rodar(nome).titulo, nome)));
  const rotulo = criar("label", "Cena");
  rotulo.append(seletor);

  const codigo = criar("ol", "", "codigo");
  const texto = criar("p", "", "texto");
  const falha = criar("p", "", "falha");
  texto.setAttribute("role", "status");
  falha.setAttribute("role", "status");
  const botao = (nome, acao, classe) => {
    const b = criar("button", nome, classe);
    b.type = "button";
    b.addEventListener("click", acao);
    return b;
  };
  const anterior = botao("Anterior", () => ir(atual - 1));
  const proximo = botao("Próximo", () => ir(atual + 1), "principal");
  const inicio = botao("Recomeçar", () => ir(0));
  const botoes = criar("div", "", "botoes");
  botoes.append(anterior, proximo, inicio);
  const passo = criar("div", "", "passo");
  passo.append(texto, botoes, falha);
  const esquerda = criar("div");
  esquerda.append(codigo, passo);

  const paineis = criar("div", "", "paineis");
  const saida = criar("pre", "", "saida");
  const blocoSaida = criar("div");
  blocoSaida.append(criar("h2", "Na tela"), saida);
  const direita = criar("div");
  direita.append(paineis, blocoSaida);
  const lado = criar("div", "", "lado");
  lado.append(esquerda, direita);
  raiz.append(rotulo, lado, criar("p", "Fundo azul: o que o passo mudou. Borda azul: o que o passo usou.", "meta"));

  function desenharPainel({ nome, itens }) {
    const caixa = criar("section", "", "painel");
    const lista = criar("ul", "", "valores");
    lista.append(...itens.map(({ chave, valor, estado }) => {
      const li = criar("li", "", estado);
      li.append(criar("span", chave), criar("b", valor));
      return li;
    }));
    caixa.append(criar("h2", nome), itens.length ? lista : criar("p", "vazio", "vazio"));
    return caixa;
  }

  function desenhar() {
    const foto = cena.fotos[atual];
    const fim = cena.fotos.length - 1;
    [...codigo.children].forEach((li, i) => (i === foto.linha ? li.setAttribute("aria-current", "step") : li.removeAttribute("aria-current")));
    texto.textContent = `Passo ${atual + 1} de ${fim + 1}. ${foto.texto}`;
    falha.textContent = foto.falha ? `Erro: ${foto.falha}.` : "";
    paineis.replaceChildren(...foto.paineis.map(desenharPainel));
    saida.textContent = foto.saida.join("\n");
    blocoSaida.hidden = !cena.fotos.some((f) => f.saida.length);
    anterior.setAttribute("aria-disabled", atual === 0);
    inicio.setAttribute("aria-disabled", atual === 0);
    proximo.setAttribute("aria-disabled", atual === fim);
  }

  function ir(n) {
    const novo = Math.min(Math.max(n, 0), cena.fotos.length - 1);
    if (novo === atual) return;
    atual = novo;
    desenhar();
  }

  function abrir() {
    cena = laboratorio.rodar(seletor.value);
    atual = 0;
    codigo.replaceChildren(...cena.codigo.map((linha) => criar("li", linha)));
    desenhar();
  }
  seletor.addEventListener("change", abrir);
  abrir();
};
