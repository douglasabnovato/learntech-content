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

function linhas(valores) {
  return valores.map(({ nome, valor, estado }) => {
    const li = criar("li", "", estado);
    li.append(criar("span", nome), criar("b", valor));
    return li;
  });
}

function desenharObjeto({ id, classe, campos, estado }) {
  const caixa = criar("section", "", `objeto ${estado}`.trim());
  caixa.id = `objeto-${id}`;
  const lista = criar("ul", "", "valores");
  lista.append(...linhas(campos));
  caixa.append(criar("h3", `objeto ${id} · ${classe}`), campos.length ? lista : criar("p", "vazio", "vazio"));
  return caixa;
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
  $("texto").textContent = `Passo ${atual + 1} de ${cena.fotos.length}, linha ${foto.linha + 1}. ${foto.texto}`;
  $("falha").textContent = foto.falha ? `Erro: ${foto.falha}.` : "";
  $("variaveis").replaceChildren(...linhas(foto.variaveis));
  $("objetos").replaceChildren(...(foto.objetos.length ? foto.objetos.map(desenharObjeto) : [criar("p", "Nenhum ainda.", "vazio")]));
  $("bloco-objetos").hidden = !cena.fotos.some((f) => f.objetos.length);
  $("tela").textContent = foto.tela.join("\n");
  $("bloco-tela").hidden = !cena.fotos.some((f) => f.tela.length);
  $("t-variaveis").hidden = $("variaveis").hidden = !cena.fotos.some((f) => f.variaveis.length);
  $("fora").hidden = $("bloco-tela").hidden && $("t-variaveis").hidden;
  $("anterior").setAttribute("aria-disabled", atual === 0);
  $("inicio").setAttribute("aria-disabled", atual === 0);
  $("proximo").setAttribute("aria-disabled", atual === cena.fotos.length - 1);
}

// O que pode mudar de um passo para o outro: cada valor, o nome de cada objeto e a tela. O destaque que se apaga não conta.
const partes = () => [...document.querySelectorAll("#variaveis li, #objetos h3, #objetos li, #tela")];
const chave = (e) => (e.closest(".objeto")?.id ?? "") + (e.querySelector("span")?.textContent ?? e.tagName);
const valor = (e) => e.textContent + (e.matches("h3") ? e.parentElement : e).className;
const fotografar = () => new Map(partes().map((e) => [chave(e), [e.textContent, valor(e)]]));
const mudou = (antes, e) => {
  const [texto, tudo] = antes.get(chave(e)) ?? [];
  return texto !== e.textContent || (tudo !== valor(e) && /atual|marcado|errado/.test(valor(e)));
};

/* O passo fica preso embaixo e pode cobrir o que acabou de mudar. A página rola só o que falta.
   Se não couber tudo, quem sai da tela é o código: o texto do passo diz o que a linha fez. */
function acompanhar(antes) {
  const passo = document.querySelector(".passo");
  if (getComputedStyle(passo).position !== "sticky") return;
  // Quando o desenho encolhe, a página volta o bastante para o passo continuar no pé da tela.
  const sobra = innerHeight - passo.getBoundingClientRect().bottom;
  if (sobra > 0) scrollBy({ top: -sobra, behavior: "instant" });
  const pe = passo.getBoundingClientRect().top - 8;
  const caixas = partes().filter((e) => mudou(antes, e) && e.getClientRects().length).map((e) => e.getBoundingClientRect());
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
