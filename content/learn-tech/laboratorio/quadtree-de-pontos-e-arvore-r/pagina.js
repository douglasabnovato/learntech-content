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
const NIVEL = 74;
function desenharArvore({ nome, nos, linhas, descricao }) {
  const meia = (n) => (n.casas.length * CASA) / 2;
  const topo = (n) => 2 + n.nivel * NIVEL;
  const esquerda = Math.min(...nos.map((n) => n.x - meia(n))) - 2;
  const largura = Math.max(...nos.map((n) => n.x + meia(n))) + 2 - esquerda;
  const altura = Math.max(...nos.map(topo)) + CASA + 2;
  const arvore = svg("svg", { viewBox: `${esquerda} 0 ${largura} ${altura}`, role: "img", "aria-label": descricao, class: "arvore", style: `width:${largura}px;max-width:100%` });
  for (const { pai, filho, x } of linhas) arvore.append(svg("line", { x1: x, y1: topo(pai) + CASA, x2: filho.x, y2: topo(filho) }));
  // O nome do quadrante fica no meio da linha.
  for (const { pai, filho, x, rotulo } of linhas) if (rotulo) arvore.append(svg("text", { x: (x + filho.x) / 2, y: (topo(pai) + CASA + topo(filho)) / 2, class: "rotulo" }, rotulo));
  for (const n of nos) {
    // As casas com destaque vêm depois, para a borda delas ficar inteira.
    for (const [i, c] of [...n.casas.entries()].sort(([, a], [, b]) => (a.estado ? 1 : 0) - (b.estado ? 1 : 0))) {
      const x = n.x - meia(n) + i * CASA;
      arvore.append(svg("rect", { x, y: topo(n), width: CASA, height: CASA, rx: 4, class: c.estado }), svg("text", { x: x + CASA / 2, y: topo(n) + CASA / 2 + 1, class: c.estado }, c.nome));
    }
  }
  const grupo = criar("div");
  grupo.append(criar("p", nome, "fileira"), arvore);
  return grupo;
}

// O mapa vai de 0 a 100, com o y para cima. Na tela, cada unidade tem 3 pontos.
function desenharMapa({ nome, linhas, formas, caixas, pontos, janela, descricao }) {
  const X = (x) => x * 3;
  const Y = (y) => 300 - y * 3;
  const mapa = svg("svg", { viewBox: "-2 -2 304 304", role: "img", "aria-label": descricao, class: "mapa", style: "width:304px;max-width:100%" });
  const retangulo = ([x1, y1, x2, y2], classe) => svg("rect", { x: X(x1), y: Y(y2), width: X(x2 - x1), height: X(y2 - y1), class: classe });
  mapa.append(retangulo([0, 0, 100, 100], "borda"));
  for (const [x1, y1, x2, y2] of linhas) mapa.append(svg("line", { x1: X(x1), y1: Y(y1), x2: X(x2), y2: Y(y2) }));
  for (const { pontos: p } of formas) mapa.append(svg("polygon", { points: p.map(([x, y]) => `${X(x)},${Y(y)}`).join(" ") }));
  for (const c of caixas.filter((c) => !c.deNo)) mapa.append(retangulo(c.caixa, `objeto ${c.estado}`));
  for (const c of caixas.filter((c) => c.deNo)) mapa.append(retangulo(c.caixa, `no ${c.estado}`));
  if (janela) mapa.append(retangulo(janela, "janela"));
  for (const { x, y, estado } of pontos) mapa.append(svg("circle", { cx: X(x), cy: Y(y), r: 6, class: estado }));
  // Os nomes vêm por último, para nada passar por cima.
  for (const { x, y, estado, nome: n } of pontos) mapa.append(svg("text", { x: X(x) + 15, y: Y(y) - 13, class: estado === "errado" ? "falhou" : "" }, n));
  for (const { nome: n, pontos: p } of formas) mapa.append(svg("text", { x: X(p.reduce((s, q) => s + q[0], 0) / p.length), y: Y(p.reduce((s, q) => s + q[1], 0) / p.length), class: "dentro" }, n));
  for (const { nome: n, caixa: [x1, y1, x2, y2], deNo, direita, muda, estado } of caixas) {
    if (deNo && !muda) mapa.append(svg("text", { x: direita ? X(x2) - 14 : X(x1) + 14, y: Y(y2) + 13 }, n));
    else if (!deNo) mapa.append(svg("text", { x: X((x1 + x2) / 2), y: Y((y1 + y2) / 2), class: `dentro ${estado === "errado" ? "falhou" : estado}` }, n));
  }
  const grupo = criar("div");
  grupo.append(criar("p", nome, "fileira"), mapa);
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
  // O número da linha vai na frase: no celular, o mapa pode empurrar o código para fora da tela.
  const linha = foto.linha >= 0 ? `, linha ${foto.linha + 1}` : "";
  $("texto").textContent = `Passo ${atual + 1} de ${cena.fotos.length}${linha}. ${foto.texto}`;
  $("falha").textContent = foto.falha ? `Erro: ${foto.falha}.` : "";
  $("dentro").replaceChildren(...foto.desenhos.map((d) => (d.tipo === "arvore" ? desenharArvore(d) : desenharMapa(d))));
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

/* O último passo tira a conclusão. Se a frase cita o número de uma conta e o painel cobre essa conta, a página rola até ela. */
function mostrarCitadas() {
  const passo = document.querySelector(".passo");
  if (atual !== cena.fotos.length - 1 || getComputedStyle(passo).position !== "sticky") return;
  const numeros = (texto) => texto.match(/\d+(?:[.,]\d+)*/g) ?? [];
  const ditos = numeros(cena.fotos[atual].texto);
  const contas = [...$("fora").querySelectorAll("li")].filter((li) => li.getClientRects().length && numeros(li.lastElementChild?.textContent ?? "").some((v) => ditos.includes(v)));
  const falta = Math.max(...contas.map((li) => li.getBoundingClientRect().bottom)) + 8 - passo.getBoundingClientRect().top;
  if (falta > 0) scrollBy({ top: falta, behavior: "instant" });
}

function ir(n) {
  const novo = Math.min(Math.max(n, 0), cena.fotos.length - 1);
  if (novo === atual) return;
  atual = novo;
  const antes = fotografar();
  desenhar();
  acompanhar(antes);
  mostrarCitadas();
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
