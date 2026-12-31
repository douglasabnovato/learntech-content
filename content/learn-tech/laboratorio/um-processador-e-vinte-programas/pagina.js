// Liga a régua e os botões da página às cenas em contas.js.
const $ = (id) => document.getElementById(id);
let cena = null;
let atual = 0;
let pelaRegua = false;
let espera = 0;

function criar(tag, texto = "", classe = "") {
  const e = document.createElement(tag);
  e.textContent = texto;
  if (classe) e.className = classe;
  return e;
}

function desenharBarra({ rotulo, valor, largura }) {
  const li = criar("li");
  const linha = criar("p");
  linha.append(criar("span", rotulo), criar("strong", valor));
  li.append(linha);
  if (valor === "sim" || valor === "não") {
    li.className = valor === "sim" ? "resposta sim" : "resposta";
    return li;
  }
  const trilho = criar("div", "", "trilho");
  const cheio = criar("div", "", "cheio");
  cheio.style.width = `${100 * largura}%`;
  trilho.append(cheio);
  li.append(trilho);
  return li;
}

function svg(tag, atributos, texto = "") {
  const e = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [nome, valor] of Object.entries(atributos)) e.setAttribute(nome, valor);
  e.textContent = texto;
  return e;
}

// Uma fileira por regra e uma coluna por caso. Casa cheia é 1, vazia é 0, com o número escrito, e a borda grossa marca o caso atual.
function desenharGrade({ regras, separa }) {
  const n = separa.length;
  const largura = Math.min(208 / n, 40);
  const x = (i) => 104 + largura * i;
  const fim = 8 + 28 * regras.length;
  const temSinal = separa.some(Boolean);
  const desenho = svg("svg", { viewBox: `0 0 320 ${fim + (temSinal ? 24 : 8)}`, class: "grafico", "aria-hidden": "true" });
  regras.forEach(({ rotulo, casas }, r) => {
    desenho.append(svg("text", { x: 8, y: 26 + 28 * r, class: "rotulo" }, rotulo));
    casas.forEach((c, i) => {
      desenho.append(svg("rect", { x: x(i) + 3, y: 11 + 28 * r, width: largura - 6, height: 22, class: c ? "casa cheia-casa" : "casa" }));
      desenho.append(svg("text", { x: x(i) + largura / 2, y: 27 + 28 * r, class: c ? "rotulo numero na-cheia" : "rotulo numero" }, String(c)));
    });
  });
  separa.forEach((s, i) => s && desenho.append(svg("text", { x: x(i) + largura / 2, y: fim + 16, class: "rotulo sinal" }, "≠")));
  desenho.append(svg("rect", { x: x(atual) + 0.5, y: 8, width: largura - 1, height: fim - 8, class: "caso-atual" }));
  $("grafico").replaceChildren(desenho);
}

// Uma barra por item, com o nome e o número escritos. O corte é a linha tracejada, e a borda grossa marca o item atual.
function desenharLista({ itens, maximo, corte }) {
  const x = (n) => 142 + (138 * n) / maximo;
  const fim = 8 + 30 * itens.length;
  const desenho = svg("svg", { viewBox: `0 0 320 ${fim + 8}`, class: "grafico", "aria-hidden": "true" });
  itens.forEach(({ rotulo, n }, i) => {
    desenho.append(svg("text", { x: 12, y: 28 + 30 * i, class: "rotulo nome-item" }, rotulo));
    desenho.append(svg("rect", { x: x(0), y: 14 + 30 * i, width: x(n) - x(0), height: 18, class: "casa cheia-casa" }));
    desenho.append(svg("text", { x: 298, y: 28 + 30 * i, class: "rotulo numero" }, String(n)));
  });
  desenho.append(svg("line", { x1: x(corte), x2: x(corte), y1: 8, y2: fim, class: "corte-fundo" }));
  desenho.append(svg("line", { x1: x(corte), x2: x(corte), y1: 8, y2: fim, class: "corte" }));
  desenho.append(svg("rect", { x: 6, y: 9 + 30 * atual, width: 308, height: 28, class: "caso-atual" }));
  $("grafico").replaceChildren(desenho);
}

// O gráfico repete, em desenho, o que o texto e as barras já dizem. Por isso o leitor de tela não passa por ele.
function desenharGrafico() {
  if (cena.fotos[atual].lista) return desenharLista(cena.fotos[atual].lista);
  if (cena.fotos[atual].grade) return desenharGrade(cena.fotos[atual].grade);
  const todos = cena.fotos.flatMap((f) => f.ys).filter((y) => y !== null);
  const alto = Math.max(...todos, 0);
  const baixo = Math.min(...todos, 0);
  const x = (i) => 8 + (304 * i) / (cena.fotos.length - 1);
  const y = (v) => 112 - (104 * (v - baixo)) / (alto - baixo);
  const desenho = svg("svg", { viewBox: "0 0 320 120", class: "grafico", "aria-hidden": "true" });
  desenho.append(svg("line", { x1: 8, x2: 312, y1: y(0), y2: y(0), class: "eixo" }));
  desenho.append(svg("line", { x1: x(atual), x2: x(atual), y1: 8, y2: 112, class: "aqui" }));
  cena.fotos[0].ys.forEach((_, s) => {
    const pontos = cena.fotos.map((f, i) => (f.ys[s] === null ? null : `${x(i).toFixed(1)},${y(f.ys[s]).toFixed(1)}`)).filter(Boolean);
    desenho.append(svg("polyline", { points: pontos.join(" "), class: s ? "curva tracejada" : "curva" }));
    cena.fotos.forEach((f, i) => f.ys[s] !== null && desenho.append(svg("circle", { cx: x(i), cy: y(f.ys[s]), r: 2.5, class: "valor" })));
    const agora = cena.fotos[atual].ys[s];
    if (agora !== null) desenho.append(svg("circle", { cx: x(atual), cy: y(agora), r: 5, class: "ponto" }));
  });
  $("grafico").replaceChildren(desenho);
}

function desenhar() {
  const foto = cena.fotos[atual];
  $("texto").textContent = `${foto.rotulo}. ${foto.texto}`;
  /* O leitor de tela ouve #fala. A régua já diz o valor: por ela, a fala traz só o resto, e depois que a pessoa para. */
  clearTimeout(espera);
  if (pelaRegua) espera = setTimeout(() => ($("fala").textContent = foto.texto), 600);
  else $("fala").textContent = $("texto").textContent;
  $("conta").replaceChildren(...foto.conta.map((linha) => criar("li", linha)));
  $("dentro").replaceChildren(...foto.barras.map(desenharBarra));
  desenharGrafico();
  $("regua").value = atual;
  $("regua").setAttribute("aria-valuetext", foto.rotulo);
  $("anterior").setAttribute("aria-disabled", atual === 0);
  $("inicio").setAttribute("aria-disabled", atual === cena.inicio);
  $("proximo").setAttribute("aria-disabled", atual === cena.fotos.length - 1);
}

// As partes do desenho que podem mudar de um valor para o outro.
const partes = () => ["conta", "grafico", "dentro"].flatMap((id) => [...$(id).querySelectorAll("li, svg")]);
const fotografar = () => partes().map((e) => e.outerHTML);

/* No celular, a régua fica presa embaixo e pode cobrir o que acabou de mudar. A página rola só o que falta. */
function acompanhar(antes) {
  const passo = document.querySelector(".passo");
  if (getComputedStyle(passo).position !== "sticky") return;
  const sobra = innerHeight - passo.getBoundingClientRect().bottom;
  if (sobra > 0) scrollBy({ top: -sobra, behavior: "instant" });
  const mudou = partes().filter((e, i) => e.outerHTML !== antes[i] && e.getClientRects().length);
  if (!mudou.length) return;
  // Em tela baixa não cabe tudo. As barras são o resultado: elas ficam à vista, e a conta espera acima.
  const altura = (lista) => Math.max(...lista.map((c) => c.bottom)) - Math.min(...lista.map((c) => c.top));
  const barras = [...$("dentro").querySelectorAll("li")].filter((e) => e.getClientRects().length).map((e) => e.getBoundingClientRect());
  let caixas = [...mudou.map((e) => e.getBoundingClientRect()), ...barras];
  if (barras.length && altura(caixas) + 16 > passo.getBoundingClientRect().top) caixas = barras;
  const topo = Math.min(...caixas.map((c) => c.top)) - 8;
  const falta = Math.max(...caixas.map((c) => c.bottom)) + 8 - passo.getBoundingClientRect().top;
  if (topo < 0) scrollBy({ top: topo, behavior: "instant" });
  else if (falta > 0) scrollBy({ top: Math.min(falta, topo), behavior: "instant" });
}

/* Pelo teclado, o foco continua no seletor de cena: a página não o leva para fora da tela. */
function segurarSeletor() {
  const acima = $("cena").getBoundingClientRect().top - 8;
  if (acima < 0) scrollBy({ top: acima, behavior: "instant" });
}

function ir(n, daRegua = false) {
  pelaRegua = daRegua;
  const novo = Math.min(Math.max(n, 0), cena.fotos.length - 1);
  if (novo === atual) return;
  atual = novo;
  const antes = fotografar();
  desenhar();
  acompanhar(antes);
}

function abrir(nome) {
  cena = Contas.rodar(nome);
  atual = cena.inicio;
  pelaRegua = false;
  $("r-regua").textContent = cena.controle;
  $("regua").max = cena.fotos.length - 1;
  $("legenda").textContent = cena.legenda;
  desenhar();
}

$("cena").append(...Contas.cenas.map((nome) => new Option(Contas.rodar(nome).titulo, nome)));
// Quem troca de cena no celular também precisa ver o resultado: a página rola até as barras, como nos toques seguintes.
let teclou = false;
$("cena").addEventListener("keydown", () => (teclou = true));
$("cena").addEventListener("pointerdown", () => (teclou = false));
$("cena").addEventListener("change", () => {
  abrir($("cena").value);
  acompanhar([]);
  if (teclou) segurarSeletor();
  teclou = false;
});
$("regua").addEventListener("input", () => ir(Number($("regua").value), true));
$("proximo").addEventListener("click", () => ir(atual + 1));
$("anterior").addEventListener("click", () => ir(atual - 1));
$("inicio").addEventListener("click", () => ir(cena.inicio));
abrir($("cena").value);
