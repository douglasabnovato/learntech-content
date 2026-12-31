// Liga os botões da página ao motor em grafos.js.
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

function svg(tag, atributos, texto = "") {
  const e = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [nome, valor] of Object.entries(atributos)) e.setAttribute(nome, valor);
  e.textContent = texto;
  return e;
}

// As linhas param na borda dos círculos, para a ponta da seta aparecer.
function desenharGrafo({ rotulo, orientado, nos, arestas, descricao }) {
  const x = (n) => 26 + n.x * 88;
  const topo = rotulo ? 46 : 26;
  const y = (n) => topo + n.y * 78;
  const largura = 52 + Math.max(...nos.map((n) => n.x)) * 88;
  const desenho = svg("svg", { viewBox: `0 0 ${largura} ${topo + 26 + Math.max(...nos.map((n) => n.y)) * 78}`, role: "img", "aria-label": descricao, class: "arvore", style: `max-width:${largura * 1.15}px` });
  for (const { de, para, usada } of arestas) {
    const [a, b] = [nos[de], nos[para]];
    const tamanho = Math.hypot(x(b) - x(a), y(b) - y(a));
    const [dx, dy] = [(x(b) - x(a)) / tamanho, (y(b) - y(a)) / tamanho];
    const classe = usada ? "usada" : "";
    const [px, py] = [x(b) - dx * 23, y(b) - dy * 23];
    const recuo = orientado ? 10 : 0;
    desenho.append(svg("line", { x1: x(a) + dx * 20, y1: y(a) + dy * 20, x2: px - dx * recuo, y2: py - dy * recuo, class: classe }));
    if (orientado) {
      const ponto = (atras, lado) => `${px - dx * atras - dy * lado},${py - dy * atras + dx * lado}`;
      desenho.append(svg("polygon", { points: `${ponto(0, 0)} ${ponto(12, 7)} ${ponto(12, -7)}`, class: classe }));
    }
  }
  for (const n of nos) {
    desenho.append(svg("circle", { cx: x(n), cy: y(n), r: 20, class: n.estado }), svg("text", { x: x(n), y: y(n), class: n.estado }, String(n.v)));
    if (n.nota) desenho.append(svg("text", { x: x(n), y: y(n) - 32, class: "nota" }, n.nota));
  }
  return desenho;
}

function desenharTabelas({ matriz, listas }) {
  if (!matriz) return [];
  const tabela = criar("table", "", "matriz");
  const cabeca = criar("tr");
  cabeca.append(criar("td"), ...matriz.map((_, v) => coluna(v, "col")));
  tabela.append(criar("caption", "Matriz"), cabeca);
  matriz.forEach((linha, u) => {
    const tr = criar("tr");
    tr.append(coluna(u, "row"), ...linha.map((c) => criar("td", String(c), c ? "um" : "")));
    tabela.append(tr);
  });
  const ul = criar("ul", "", "respostas");
  ul.setAttribute("aria-label", "Listas de adjacência");
  ul.append(...listas.map((l, u) => desenharSaida({ nome: `${u}:`, valor: l.join(", ") || "vazia" })));
  const parte = criar("div");
  parte.append(criar("h2", "Listas"), ul);
  return [tabela, parte];
}

function coluna(numero, escopo) {
  const th = criar("th", String(numero));
  th.scope = escopo;
  return th;
}

function desenharSaida({ nome, valor }) {
  const li = criar("li");
  li.append(criar("span", nome), criar("strong", valor));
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
  $("rotulo").textContent = foto.grafo.rotulo;
  $("dentro").replaceChildren(desenharGrafo(foto.grafo));
  $("tabelas").replaceChildren(...desenharTabelas(foto.grafo));
  $("fora").replaceChildren(...foto.saida.map(desenharSaida));
  $("resultado").hidden = foto.saida.length === 0;
  $("anterior").setAttribute("aria-disabled", atual === 0);
  $("inicio").setAttribute("aria-disabled", atual === 0);
  $("proximo").setAttribute("aria-disabled", atual === cena.fotos.length - 1);
}

// As partes do desenho que podem mudar de um passo para o outro.
const partes = () => ["dentro", "tabelas", "fora"].flatMap((id) => [...$(id).querySelectorAll("li, svg, table")]);
const fotografar = () => partes().map((e) => e.outerHTML);

/* No celular, o passo fica preso embaixo e pode cobrir o que acabou de mudar. A página rola só o que falta.
   Se não couber tudo, quem sai da tela é o código: o texto do passo diz o que a linha fez. */
function acompanhar(antes) {
  const passo = document.querySelector(".passo");
  if (getComputedStyle(passo).position !== "sticky") return;
  // Quando o desenho encolhe, a página volta o bastante para o passo continuar no pé da tela.
  const sobra = innerHeight - passo.getBoundingClientRect().bottom;
  if (sobra > 0) scrollBy({ top: -sobra, behavior: "instant" });
  const mudou = partes().filter((e, i) => e.outerHTML !== antes[i] && e.getClientRects().length);
  if (!mudou.length) return;
  const caixas = mudou.map((e) => e.getBoundingClientRect());
  const topo = Math.min(...caixas.map((c) => c.top)) - 8;
  const falta = Math.max(...caixas.map((c) => c.bottom)) + 8 - passo.getBoundingClientRect().top;
  if (topo < 0) scrollBy({ top: topo, behavior: "instant" });
  else if (falta > 0) scrollBy({ top: Math.min(falta, topo), behavior: "instant" });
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
  cena = Grafos.rodar(nome);
  atual = 0;
  /* Até 25 letras, o nome cabe na lista fechada a 320 px. */
  $("nome").textContent = cena.titulo;
  $("nome").hidden = cena.titulo.length <= 25;
  $("codigo").replaceChildren(...cena.codigo.map((linha) => linhaDeCodigo(linha)));
  desenhar();
}

$("cena").append(...Grafos.cenas.map((nome) => new Option(Grafos.rodar(nome).titulo, nome)));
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
