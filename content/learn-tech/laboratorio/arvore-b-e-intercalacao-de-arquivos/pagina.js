// Liga os botões da página ao motor em oficina.js.
const $ = (id) => document.getElementById(id);
let cena = null;
let atual = 0;

function criar(tag, texto = "", classe = "") {
  const e = document.createElement(tag);
  e.textContent = texto;
  if (classe) e.className = classe;
  return e;
}

function svg(tag, atributos, texto = "") {
  const e = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [nome, valor] of Object.entries(atributos)) e.setAttribute(nome, valor);
  e.textContent = texto;
  return e;
}

const CASA = 34;
const ALTO = 34;
function desenharArvore({ nome, nos, linhas, descricao }) {
  const meia = (n) => (Math.max(1, n.casas.length) * CASA) / 2;
  const topo = (n) => 2 + n.nivel * (ALTO + 30);
  // Ao lado de um nó pode haver uma palavra, como "vencedor".
  const largura = Math.max(...nos.map((n) => n.x + meia(n) + (n.lado ? 72 : 0))) + 4;
  const altura = Math.max(...nos.map((n) => topo(n) + ALTO + (n.rotulo ? 20 : 0))) + 2;
  const arvore = svg("svg", { viewBox: `-2 0 ${largura} ${altura}`, role: "img", "aria-label": descricao, class: "arvore", style: `width:${largura}px;max-width:100%` });
  // Cada linha sai de entre duas chaves do pai. Com um filho só, sai do meio.
  for (const [pai, filho, i] of linhas) {
    const x1 = linhas.filter(([p]) => p === pai).length === 1 ? pai.x : pai.x - meia(pai) + i * CASA;
    arvore.append(svg("line", { x1, y1: topo(pai) + ALTO, x2: filho.x, y2: topo(filho) }));
  }
  for (const n of nos) {
    const casas = n.casas.length ? n.casas : [{ valor: "", estado: "" }];
    // As casas com destaque vêm depois, para a borda delas ficar inteira.
    for (const [i, c] of [...casas.entries()].sort(([, a], [, b]) => (a.estado ? 1 : 0) - (b.estado ? 1 : 0))) {
      const x = n.x - meia(n) + i * CASA;
      arvore.append(svg("rect", { x, y: topo(n), width: CASA, height: ALTO, rx: 4, class: c.estado }), svg("text", { x: x + CASA / 2, y: topo(n) + ALTO / 2 + 1, class: c.estado }, c.valor));
    }
    if (n.lado) arvore.append(svg("text", { x: n.x + meia(n) + 7, y: topo(n) + ALTO / 2 + 1, class: "rotulo lado" }, n.lado));
    if (n.rotulo) arvore.append(svg("text", { x: n.x, y: topo(n) + ALTO + 11, class: "rotulo" }, n.rotulo));
  }
  const grupo = criar("div");
  grupo.append(criar("p", nome, "fileira"), arvore);
  return grupo;
}

function desenharFaixa({ nome, casas }) {
  const lista = criar("ul", "", "casas");
  lista.setAttribute("aria-label", nome);
  for (const { valor, estado } of casas) {
    const li = criar("li", "", estado);
    li.append(criar("b", valor));
    lista.append(li);
  }
  const grupo = criar("div");
  grupo.append(criar("p", nome, "fileira"), casas.length ? lista : criar("p", "vazia", "meta"));
  return grupo;
}

function desenharSaida({ nome, valor }) {
  const li = criar("li");
  li.append(criar("span", nome), criar("strong", valor));
  return li;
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

function desenhar() {
  const foto = cena.fotos[atual];
  [...$("codigo").children].forEach((li, i) => {
    if (i === foto.linha) li.setAttribute("aria-current", "step");
    else li.removeAttribute("aria-current");
  });
  $("texto").textContent = `Passo ${atual + 1} de ${cena.fotos.length}. ${foto.texto}`;
  $("falha").textContent = foto.falha ? `Erro: ${foto.falha}.` : "";
  $("dentro").replaceChildren(...foto.desenhos.map((d) => (d.tipo === "arvore" ? desenharArvore(d) : desenharFaixa(d))));
  $("fora").replaceChildren(...foto.saida.map(desenharSaida));
  $("fora").parentElement.hidden = foto.saida.length === 0;
  $("anterior").setAttribute("aria-disabled", atual === 0);
  $("inicio").setAttribute("aria-disabled", atual === 0);
  $("proximo").setAttribute("aria-disabled", atual === cena.fotos.length - 1);
}

// As partes do desenho que podem mudar de um passo para o outro.
const partes = () => ["dentro", "fora"].flatMap((id) => [...$(id).querySelectorAll("li, svg")]);
const fotografar = () => partes().map((e) => e.outerHTML);

/* O passo fica preso embaixo e pode cobrir o que acabou de mudar. A página rola só o que falta.
   Se não couber tudo, quem sai da tela é o código: o texto do passo diz o que a linha fez. */
function acompanhar(antes) {
  const passo = document.querySelector(".passo");
  if (getComputedStyle(passo).position !== "sticky") return;
  // Quando o desenho encolhe, a página volta o bastante para o passo continuar no pé da tela.
  const sobra = innerHeight - passo.getBoundingClientRect().bottom;
  if (sobra > 0) scrollBy({ top: -sobra, behavior: "instant" });
  const pe = passo.getBoundingClientRect().top - 8;
  const caixas = partes().filter((e, i) => e.outerHTML !== antes[i] && e.getClientRects().length).map((e) => e.getBoundingClientRect());
  const topo = Math.min(...caixas.map((c) => c.top)) - 8;
  const falta = Math.max(...caixas.map((c) => c.bottom)) - pe;
  if (topo < 0) scrollBy({ top: topo, behavior: "instant" });
  else if (falta > 0) scrollBy({ top: Math.min(falta, topo), behavior: "instant" });
  // No computador, o código fica ao lado: a linha dele aparece, sem tirar da tela o que mudou.
  else if (matchMedia("(min-width:56rem)").matches) {
    const linha = $("codigo").querySelector("[aria-current]")?.getBoundingClientRect();
    if (linha && linha.bottom > pe) scrollBy({ top: Math.min(linha.bottom - pe, topo), behavior: "instant" });
    else if (linha && linha.top < 8) scrollBy({ top: Math.max(linha.top - 8, falta), behavior: "instant" });
  }
}

function ir(n) {
  const novo = Math.min(Math.max(n, 0), cena.fotos.length - 1);
  if (novo === atual) return;
  atual = novo;
  const antes = fotografar();
  desenhar();
  acompanhar(antes);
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
  cena = Oficina.rodar(nome);
  atual = 0;
  /* Até 25 letras, o nome cabe na lista fechada a 320 px. */
  $("nome").textContent = cena.titulo;
  $("nome").hidden = cena.titulo.length <= 25;
  $("codigo").replaceChildren(...cena.codigo.map((linha) => linhaDeCodigo(linha)));
  desenhar();
}

$("cena").append(...Oficina.cenas.map((nome) => new Option(Oficina.rodar(nome).titulo, nome)));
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
