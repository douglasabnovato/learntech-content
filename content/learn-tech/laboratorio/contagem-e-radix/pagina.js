// Liga os botões da página ao motor em laboratorio.js.
const $ = (id) => document.getElementById(id);
let cena = null;
let atual = 0;

function criar(tag, texto = "", classe = "") {
  const e = document.createElement(tag);
  e.textContent = texto;
  if (classe) e.className = classe;
  return e;
}

// Uma linha de código que, na tela estreita, não quebra no meio de um sinal como -> ou &&. O texto copiado sai igual.
function linhaDeCodigo(texto) {
  const li = criar("li");
  for (const parte of texto.split(/(->|--|\+\+|&&|\|\||[<>=!]=|<<|>>|::|\.(?=[a-z]))/i)) {
    if (parte === "->" || parte === ".") li.append(document.createElement("wbr"));
    li.append(/^\W\W$/.test(parte) ? criar("span", parte, "junto") : parte);
  }
  return li;
}

// O que está entre crases é código, e não quebra no meio.
function comCodigo(texto) {
  return texto.split("`").map((parte, i) => (i % 2 ? criar("code", parte) : parte));
}

const SEM_VALOR = { "–": "não existe", "?": "valor desconhecido" };

function desenharMesa({ mesa }) {
  $("mesa").replaceChildren(...mesa.map(({ linha, volta, valores, teste, novas, erradas }, i) => {
    const tr = criar("tr");
    const ultima = i === mesa.length - 1;
    if (ultima) tr.setAttribute("aria-current", "step");
    const th = criar("th", linha);
    if (volta) th.append(criar("small", " volta"));
    th.scope = "row";
    tr.append(th, ...valores.map((valor, k) => {
      const td = criar("td", valor, erradas[k] ? "errado" : novas[k] && ultima ? "novo" : "");
      if (valor in SEM_VALOR) td.setAttribute("aria-label", SEM_VALOR[valor]);
      return td;
    }));
    if (cena.temTeste) tr.append(criar("td", teste === null ? "" : teste ? "sim" : "não", "teste"));
    return tr;
  }));
}

// Um vetor vira uma fila de caixas. Uma matriz e uma estrutura viram uma tabela.
const DITO = { novo: "mudou", lido: "lido", errado: "erro" };
const CLASSE = { novo: "atual", lido: "marcado", errado: "errado" };
function rotular(e, { valor, estado }, lugar) {
  const dito = valor === "fora" ? "fora do vetor" : valor === "\\0" ? "fim do texto" : SEM_VALOR[valor] ?? valor;
  e.setAttribute("aria-label", `${lugar}: ${dito}${estado ? `, ${DITO[estado]}` : ""}`);
}
function desenharObjeto({ nome: inteiro, casas, colunas, linhas }) {
  // "adiar.h" é a variável h da função adiar. Na tela, sem o ponto, que quer dizer campo.
  const [variavel, funcao] = inteiro.split(".").reverse();
  const nome = funcao ? `${variavel}, em ${funcao}` : variavel;
  const titulo = funcao ? `${variavel} (em ${funcao})` : variavel;
  if (casas) {
    const ul = criar("ul", "", "casas");
    ul.setAttribute("aria-label", nome);
    ul.append(...casas.map((casa) => {
      const li = criar("li", "", `${CLASSE[casa.estado] ?? ""}${casa.valor === "\\0" ? " fim" : ""}`.trim());
      const b = criar("b", casa.valor);
      b.setAttribute("role", "img");
      rotular(b, casa, `${nome}[${casa.indice}]`);
      const pe = criar("small", casa.indice);
      pe.setAttribute("aria-hidden", "true");
      li.append(b, pe);
      return li;
    }));
    return [criar("h3", titulo), ul];
  }
  const tabela = criar("table", "", "mesa");
  tabela.setAttribute("aria-label", nome);
  const temRotulo = linhas.some((l) => l.rotulo !== null);
  const th = (texto, escopo) => {
    const e = criar("th", texto);
    e.scope = escopo;
    return e;
  };
  const cima = criar("tr");
  cima.append(...(temRotulo ? [criar("td")] : []), ...colunas.map((c) => th(c, "col")));
  tabela.append(cima, ...linhas.map((l) => {
    const tr = criar("tr");
    if (temRotulo) tr.append(th(l.rotulo, "row"));
    tr.append(...l.casas.map((casa) => {
      const td = criar("td", casa.valor, casa.estado);
      if (casa.estado || casa.valor in SEM_VALOR) td.setAttribute("aria-label", `${SEM_VALOR[casa.valor] ?? casa.valor}${casa.estado ? `, ${DITO[casa.estado]}` : ""}`);
      return td;
    }));
    return tr;
  }));
  return [criar("h3", titulo), tabela];
}

function desenharTecla({ valor, estado }) {
  const li = criar("li", "", estado);
  li.append(criar("b", valor));
  return li;
}

// A tabela mostra o cabeçalho e as últimas linhas, e rola por dentro: poucas no celular, e as que cabem acima do passo no computador.
function rolarMesa() {
  const rolo = $("rolo");
  const linha = $("mesa").lastElementChild;
  if (!linha) return;
  const minimo = rolo.querySelector("thead").offsetHeight + (innerHeight < 700 ? 2 : 3) * linha.offsetHeight + 2;
  const acima = rolo.getBoundingClientRect().top - document.querySelector(".lado").getBoundingClientRect().top;
  const cabe = matchMedia("(min-width:56rem)").matches ? innerHeight - document.querySelector(".passo").offsetHeight - acima - 24 : 0;
  rolo.style.setProperty("--rolo", `${Math.max(minimo, cabe)}px`);
  rolo.scrollTop = rolo.scrollHeight;
  // Quem usa o teclado só para na tabela quando há linhas escondidas.
  if (rolo.scrollHeight > rolo.clientHeight + 1) rolo.tabIndex = 0;
  else rolo.removeAttribute("tabindex");
}

function desenhar() {
  const foto = cena.fotos[atual];
  [...$("codigo").children].forEach((li, i) => {
    if (i === foto.linha - 1) li.setAttribute("aria-current", "step");
    else li.removeAttribute("aria-current");
  });
  $("texto").replaceChildren(`Passo ${atual + 1} de ${cena.fotos.length}${cena.funcoes > 1 ? `, em ${foto.funcao}` : ""}. `, ...comCodigo(foto.texto));
  $("falha").textContent = foto.falha ? `Erro: ${foto.falha}.` : "";
  desenharMesa(foto);
  $("memoria").replaceChildren(...foto.memoria.map((objeto) => {
    const caixa = criar("div");
    caixa.append(...desenharObjeto(objeto));
    return caixa;
  }));
  rolarMesa();
  $("teclas").replaceChildren(...foto.teclas.map(desenharTecla));
  $("tela").textContent = foto.tela;
  $("tela").classList.toggle("errado", foto.telaErrada);
  $("anterior").setAttribute("aria-disabled", atual === 0);
  $("inicio").setAttribute("aria-disabled", atual === 0);
  $("proximo").setAttribute("aria-disabled", atual === cena.fotos.length - 1);
}

/* O passo fica preso embaixo e pode cobrir o que acabou de mudar. A página rola
   só o que falta. Se não couber tudo, quem sai da tela é o código: o texto do passo diz o que a linha fez. */
function acompanhar(telaMudou) {
  const passo = document.querySelector(".passo");
  if (getComputedStyle(passo).position !== "sticky") return;
  // Quando a memória encolhe, a página volta o bastante para o passo continuar no pé da tela.
  const sobra = innerHeight - passo.getBoundingClientRect().bottom;
  if (sobra > 0) scrollBy({ top: -sobra, behavior: "instant" });
  const mudou = document.querySelectorAll("#memoria :is(.atual, .novo, .errado), #mesa tr[aria-current]");
  const alvos = [...mudou, ...(telaMudou ? [$("tela")] : [])].filter((e) => e.offsetParent).map((e) => e.getBoundingClientRect());
  const linha = $("codigo").querySelector("[aria-current]").getBoundingClientRect();
  const pe = passo.getBoundingClientRect().top - 8;
  const falta = Math.max(...alvos.map((a) => a.bottom)) - pe;
  const topo = Math.min(...alvos.map((a) => a.top)) - 8;
  if (falta > 0) scrollBy({ top: falta, behavior: "instant" });
  else if (Math.min(topo, linha.top - 8) < 0) scrollBy({ top: Math.max(Math.min(topo, linha.top - 8), falta), behavior: "instant" });
  // No computador, o código fica ao lado: desce até a linha dele, sem tirar da tela o que mudou.
  else if (linha.bottom > pe) scrollBy({ top: Math.min(linha.bottom - pe, topo), behavior: "instant" });
}

function ir(n) {
  const novo = Math.min(Math.max(n, 0), cena.fotos.length - 1);
  if (novo === atual) return;
  atual = novo;
  const antes = $("tela").textContent;
  desenhar();
  acompanhar($("tela").textContent !== antes);
}

/* Trocar de cena também conta: no celular, a página rola até os quadros com o resultado, que abririam atrás do painel.
   Pelo teclado, o foco continua no seletor de cena, e a página não o leva para fora da tela. */
function mostrarCena(peloTeclado) {
  const passo = document.querySelector(".passo");
  if (!matchMedia("(max-width:40rem)").matches || getComputedStyle(passo).position !== "sticky") return;
  const sobra = innerHeight - passo.getBoundingClientRect().bottom;
  if (sobra > 0) scrollBy({ top: -sobra, behavior: "instant" });
  const quadros = [...document.querySelectorAll(".area > :not(.principal), .lado > :not(.area, .principal, .meio, .saida, .passo), .meio > *, .saida > *")].filter((e) => e.getClientRects().length && e.querySelector("li, td, svg, #tela:not(:empty)"));
  if (quadros.length) {
    const caixas = quadros.map((e) => e.getBoundingClientRect());
    const topo = Math.min(...caixas.map((c) => c.top)) - 8;
    // Com um cabeçalho alto, o painel ainda está abaixo do pé da tela: vale o lugar em que ele vai se prender.
    const painel = passo.getBoundingClientRect();
    const falta = Math.max(...caixas.map((c) => c.bottom)) + 8 - (painel.top - Math.max(painel.bottom - innerHeight, 0));
    if (falta > 0 && topo > 0) scrollBy({ top: Math.min(falta, topo), behavior: "instant" });
  }
  const acima = $("cena").getBoundingClientRect().top - 8;
  if (peloTeclado && acima < 0) scrollBy({ top: acima, behavior: "instant" });
}

function abrir(nome) {
  cena = Laboratorio.rodar(nome);
  atual = 0;
  /* Até 25 letras, o nome cabe na lista fechada a 320 px. */
  $("nome").textContent = cena.titulo;
  $("nome").hidden = cena.titulo.length <= 25;
  const cabeca = ["linha", ...cena.variaveis, ...(cena.temTeste ? ["teste"] : [])].map((nome) => {
    // "dobrar.n" é a variável n da função dobrar.
    const [funcao, variavel] = nome.split(".");
    const th = criar("th", variavel ? "" : nome);
    if (variavel) th.append(criar("small", funcao), criar("br"), variavel);
    return th;
  });
  for (const th of cabeca) th.scope = "col";
  $("cabeca").replaceChildren(...cabeca);
  $("lado-mesa").hidden = cena.variaveis.length === 0;
  $("lado-memoria").hidden = !cena.temMemoria;
  $("lado-teclas").hidden = !cena.temTeclas;
  $("lado-tela").hidden = !cena.temTela;
  const casas = (o) => o.casas ?? o.linhas.flatMap((l) => l.casas);
  const usa = (sinal) => cena.fotos.some((f) => f.mesa.some((m) => m.valores.includes(sinal)) || f.memoria.some((o) => casas(o).some((c) => c.valor === sinal)));
  $("legenda").textContent = [
    (cena.variaveis.length > 0 || cena.temMemoria) && `Azul cheio: o que mudou neste passo${cena.temTeclas ? ", ou a tecla lida agora" : ""}.`,
    (cena.temTeclas || cena.temMemoria) && "Borda azul: o que foi lido.",
    cena.fotos.some((f) => f.falha) && "Tracejado: onde está o erro.",
    cena.temTeste && "Teste: a resposta da pergunta entre parênteses.",
    cena.fotos.some((f) => f.mesa.some((m) => m.volta)) && "Volta: a função chamada terminou, e o programa voltou a esta linha.",
    usa("–") && "Traço (–): a variável não existe agora.",
    usa("?") && "Interrogação (?): existe, mas o valor é desconhecido.",
  ].filter(Boolean).join(" ");
  $("codigo").replaceChildren(...cena.codigo.map((linha) => linhaDeCodigo(linha || " ")));
  desenhar();
}

$("cena").append(...Laboratorio.cenas.map((nome) => new Option(Laboratorio.rodar(nome).titulo, nome)));
let teclou = false;
$("cena").addEventListener("keydown", () => (teclou = true));
$("cena").addEventListener("pointerdown", () => (teclou = false));
$("cena").addEventListener("change", () => {
  abrir($("cena").value);
  mostrarCena(teclou);
  teclou = false;
});
$("proximo").addEventListener("click", () => ir(atual + 1));
$("anterior").addEventListener("click", () => ir(atual - 1));
$("inicio").addEventListener("click", () => ir(0));
abrir($("cena").value);
