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

function desenharArvore({ nome, nos, linhas, descricao }) {
  const x = (n) => 22 + n.coluna * 46;
  const y = (n) => 26 + n.nivel * 58;
  const maior = (campo) => Math.max(...nos.map((n) => n[campo]));
  const largura = 52 + maior("coluna") * 46;
  const altura = 50 + maior("nivel") * 58;
  const arvore = svg("svg", { viewBox: `0 0 ${largura} ${altura}`, role: "img", "aria-label": descricao, class: "arvore", style: `width:${largura}px;max-width:100%` });
  arvore.append(...linhas.map(([pai, filho]) => svg("line", { x1: x(pai), y1: y(pai), x2: x(filho), y2: y(filho) })));
  for (const n of nos) {
    arvore.append(svg("circle", { cx: x(n), cy: y(n), r: 18, class: n.estado }), svg("text", { x: x(n), y: y(n), class: n.estado }, n.valor));
    if (n.nota) arvore.append(svg("text", { x: x(n) + 22, y: y(n) - 17, class: "nota" }, n.nota));
  }
  const grupo = criar("div");
  grupo.append(criar("p", nome, "fileira"), arvore);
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
  $("dentro").replaceChildren(...foto.desenhos.flatMap((d) => (d.novaLinha ? [criar("div", "", "quebra"), desenharArvore(d)] : [desenharArvore(d)])));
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
