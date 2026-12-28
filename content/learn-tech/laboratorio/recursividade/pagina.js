// Liga os botões da página ao motor em pilha.js.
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

function desenharChamada({ nome, estado }, i) {
  const li = criar("li", "", i === 0 ? "bloco rodando" : "bloco");
  li.append(criar("strong", nome), criar("span", estado, "meta"));
  return li;
}

function desenharSaida({ nome, valor, nota }) {
  const li = criar("li");
  li.append(criar("code", nome));
  if (nota) li.append(criar("span", nota, "meta"));
  li.append(criar("strong", valor));
  return li;
}

function preencher(id, itens, vazio) {
  $(id).replaceChildren(...(itens.length ? itens : [criar("li", vazio, "vazio")]));
}

function desenhar() {
  const foto = cena.fotos[atual];
  [...$("codigo").children].forEach((li, i) => {
    if (i === foto.linha) li.setAttribute("aria-current", "step");
    else li.removeAttribute("aria-current");
  });
  $("texto").textContent = `Passo ${atual + 1} de ${cena.fotos.length}. ${foto.texto}`;
  $("falha").textContent = foto.falha ? `Erro: ${foto.falha}.` : "";
  preencher("dentro", foto.pilha.map(desenharChamada), "Vazia: todas as chamadas terminaram.");
  preencher("fora", foto.saida.map(desenharSaida), "Nada por enquanto.");
  $("anterior").setAttribute("aria-disabled", atual === 0);
  $("inicio").setAttribute("aria-disabled", atual === 0);
  $("proximo").setAttribute("aria-disabled", atual === cena.fotos.length - 1);
}

// As partes do desenho que podem mudar de um passo para o outro.
const partes = () => ["dentro", "fora"].flatMap((id) => [...$(id).querySelectorAll("li, svg, table")]);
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

function abrir(nome) {
  cena = Pilha.rodar(nome);
  atual = 0;
  /* Até 25 letras, o nome cabe na lista fechada a 320 px. */
  $("nome").textContent = cena.titulo;
  $("nome").hidden = cena.titulo.length <= 25;
  $("codigo").replaceChildren(...cena.codigo.map((linha) => linhaDeCodigo(linha)));
  $("t-fora").textContent = cena.tituloDaSaida;
  desenhar();
}

$("cena").append(...Pilha.cenas.map((nome) => new Option(Pilha.rodar(nome).titulo, nome)));
$("cena").addEventListener("change", () => abrir($("cena").value));
$("proximo").addEventListener("click", () => ir(atual + 1));
$("anterior").addEventListener("click", () => ir(atual - 1));
$("inicio").addEventListener("click", () => ir(0));
abrir($("cena").value);
