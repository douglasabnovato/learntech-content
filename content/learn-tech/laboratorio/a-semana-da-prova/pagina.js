// Liga os botões da página ao motor em contas.js.
const $ = (id) => document.getElementById(id);
let cena = null;
let atual = 0;

function criar(tag, texto = "", classe = "") {
  const e = document.createElement(tag);
  e.textContent = texto;
  if (classe) e.className = classe;
  return e;
}

// Texto em outro idioma leva a marca, para o leitor de tela trocar de voz.
function noIdioma(e, lang) {
  if (lang) e.lang = lang;
  return e;
}

function desenharFileira({ nome, itens }) {
  const bloco = criar("div", "", "fileira");
  const titulo = criar("p", nome);
  const lista = criar("ul");
  lista.setAttribute("aria-label", nome);
  for (const { nome: texto, detalhe, estado, lang } of itens) {
    const li = criar("li", "", estado);
    li.append(noIdioma(criar("b", texto), lang));
    if (detalhe) li.append(criar("small", detalhe));
    lista.append(li);
  }
  if (!itens.length) lista.append(criar("li", "vazio", "nada"));
  bloco.append(titulo, lista);
  return bloco;
}

function desenharSaida({ nome, valor, lang }) {
  const li = criar("li");
  li.append(criar("span", nome), noIdioma(criar("strong", valor), lang));
  return li;
}

// Pontos e linhas. O leitor de tela ouve a descrição, que diz quem está ligado a quem.
function desenharPontos({ alto, nos, ligacoes, descricao }) {
  const svg = (tag, atributos, texto = "") => {
    const e = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [nome, valor] of Object.entries(atributos)) e.setAttribute(nome, valor);
    e.textContent = texto;
    return e;
  };
  const desenho = svg("svg", { viewBox: `0 0 320 ${alto}`, class: "pontos", role: "img", "aria-label": descricao });
  for (const { x1, y1, x2, y2, estado, peso, seta } of ligacoes) {
    desenho.append(svg("line", { x1, y1, x2, y2, class: `linha ${estado}` }));
    if (seta) {
      const graus = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
      desenho.append(svg("path", { d: "M-8 -7 L6 0 L-8 7 Z", transform: `translate(${x1 + 0.74 * (x2 - x1)} ${y1 + 0.74 * (y2 - y1)}) rotate(${graus})`, class: "seta" }));
    }
    if (peso) desenho.append(svg("text", { x: (x1 + x2) / 2, y: (y1 + y2) / 2 + 5, class: "peso" }, peso));
  }
  for (const { nome, detalhe, x, y, estado } of nos) {
    const largura = Math.max(30, 8.4 * Math.max(nome.length, 0.85 * detalhe.length) + 10);
    const altura = detalhe ? 34 : 26;
    // Já resolvido: a segunda borda, por fora, diz isso sem depender da cor.
    if (estado === "pronto") desenho.append(svg("rect", { x: x - largura / 2 - 4, y: y - altura / 2 - 4, width: largura + 8, height: altura + 8, rx: 9, class: "volta" }));
    desenho.append(svg("rect", { x: x - largura / 2, y: y - altura / 2, width: largura, height: altura, rx: 6, class: `no ${estado}` }));
    desenho.append(svg("text", { x, y: y + (detalhe ? -1 : 5), class: `nome ${estado}` }, nome));
    if (detalhe) desenho.append(svg("text", { x, y: y + 13, class: `detalhe ${estado}` }, detalhe));
  }
  return desenho;
}

const frase = (i) => `Passo ${i + 1} de ${cena.fotos.length}. ${cena.fotos[i].texto}`;

function desenhar() {
  const foto = cena.fotos[atual];
  [...$("conta").children].forEach((li, i) => {
    if (i === foto.linha) li.setAttribute("aria-current", "step");
    else li.removeAttribute("aria-current");
  });
  $("texto").textContent = frase(atual);
  $("dentro").replaceChildren(...(foto.desenho ? [desenharPontos(foto.desenho)] : []), ...foto.fileiras.map(desenharFileira));
  $("fora").replaceChildren(...foto.saida.map(desenharSaida));
  // Cena sem conta nenhuma: o quadro sai inteiro, e não fica só o título. Vale para a cena toda, e nada se mexe entre os passos.
  $("fora").parentElement.hidden = cena.fotos.every((f) => f.saida.length === 0);
  $("anterior").setAttribute("aria-disabled", atual === 0);
  $("inicio").setAttribute("aria-disabled", atual === 0);
  $("proximo").setAttribute("aria-disabled", atual === cena.fotos.length - 1);
}

// O texto guarda a altura da frase mais comprida da cena, para os botões não saírem do lugar.
function reservar() {
  const medida = criar("p");
  medida.style.cssText = "margin:0; visibility:hidden";
  medida.setAttribute("aria-hidden", "true");
  $("texto").before(medida);
  let altura = 0;
  for (let i = 0; i < cena.fotos.length; i++) {
    medida.textContent = frase(i);
    altura = Math.max(altura, medida.getBoundingClientRect().height);
  }
  medida.remove();
  $("texto").style.minHeight = `${Math.ceil(altura)}px`;
}

// As partes do desenho que podem mudar de um passo para o outro.
const partes = () => ["dentro", "fora"].flatMap((id) => [...$(id).querySelectorAll("li, svg")]);
const fotografar = () => partes().map((e) => e.outerHTML);

/* No celular, o passo fica preso embaixo e pode cobrir o que acabou de mudar. A página rola só o que falta. */
function acompanhar(antes) {
  const passo = document.querySelector(".passo");
  if (getComputedStyle(passo).position !== "sticky") return;
  const sobra = innerHeight - passo.getBoundingClientRect().bottom;
  if (sobra > 0) scrollBy({ top: -sobra, behavior: "instant" });
  // O passo de fecho não tem linha do método: ele fala do resultado, que está nas contas.
  const fecho = cena.fotos[atual].linha === undefined;
  const mudou = fecho ? [...$("fora").querySelectorAll("li")] : partes().filter((e, i) => e.outerHTML !== antes[i] && e.getClientRects().length);
  if (!mudou.length) return;
  const caixas = mudou.map((e) => e.getBoundingClientRect());
  const topo = Math.min(...caixas.map((c) => c.top)) - 8;
  const falta = Math.max(...caixas.map((c) => c.bottom)) + 8 - passo.getBoundingClientRect().top;
  if (topo < 0) scrollBy({ top: topo, behavior: "instant" });
  else if (falta > 0) scrollBy({ top: Math.min(falta, topo), behavior: "instant" });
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
  cena = Contas.rodar(nome);
  atual = 0;
  $("conta").replaceChildren(...cena.codigo.map((linha) => criar("li", linha)));
  reservar();
  desenhar();
}

$("cena").append(...Contas.cenas.map((nome) => new Option(Contas.rodar(nome).titulo, nome)));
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
addEventListener("resize", reservar);
abrir($("cena").value);
