// Liga os botões da página ao motor em memoria.js.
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

const nomeDoBloco = (b) => (b.emVetor ? `${b.tipo}[${b.n}]` : b.tipo);

function mostrarValor(bloco, valor, blocos) {
  if (!bloco.tipo.endsWith("*")) return valor === null ? "sem valor" : valor.toLocaleString("pt-BR", { useGrouping: false });
  if (valor === null) return "nullptr";
  const alvo = blocos.find((b) => b.base === valor);
  return `${valor} → ${alvo?.nome ?? `bloco ${nomeDoBloco(alvo)}`}`;
}

function desenharBloco(b, blocos) {
  const li = criar("li", "", ["bloco", !b.vivo && "solto", b.perdido && "perdido"].filter(Boolean).join(" "));
  const donos = blocos
    .filter((o) => o.vivo && o.tipo.endsWith("*") && o.valores.includes(b.base))
    .map((o) => o.nome);
  const titulo = criar("p");
  titulo.append(criar("strong", b.nome ?? nomeDoBloco(b)));
  titulo.append(criar("span", b.area === "pilha" ? ` ${b.tipo}, em ${b.quadro}` : "", "meta"));
  li.append(titulo);
  const posicoes = criar("ul", "", "posicoes");
  b.valores.forEach((v, i) => {
    const p = criar("li");
    p.append(criar("b", mostrarValor(b, v, blocos), v === null ? "vazio" : ""));
    p.append(criar("span", b.n > 1 ? `[${i}] ${b.base + i * b.tamanho}` : b.base, "meta"));
    posicoes.append(p);
  });
  li.append(posicoes);
  if (donos.length) li.append(criar("p", `Apontado por: ${donos.join(", ")}`, "meta"));
  if (!b.vivo) li.append(criar("p", "Devolvido", "aviso"));
  if (b.perdido) li.append(criar("p", "Perdido: ninguém aponta para cá", "aviso"));
  return li;
}

function desenhar() {
  const foto = cena.fotos[atual];
  $("codigo").replaceChildren(...cena.fotos.map((f, i) => {
    const li = linhaDeCodigo(f.codigo);
    if (i === atual) li.setAttribute("aria-current", "step");
    return li;
  }));
  $("texto").textContent = `Passo ${atual + 1} de ${cena.fotos.length}. ${foto.texto}`;
  $("falha").textContent = foto.falha ? `Erro: ${foto.falha}.` : "";
  for (const area of ["pilha", "heap"]) {
    const itens = foto.blocos.filter((b) => b.area === area).map((b) => desenharBloco(b, foto.blocos));
    $(area).replaceChildren(...(itens.length ? itens : [criar("li", "Nada por enquanto.", "vazio")]));
  }
  $("anterior").setAttribute("aria-disabled", atual === 0);
  $("inicio").setAttribute("aria-disabled", atual === 0);
  $("proximo").setAttribute("aria-disabled", atual === cena.fotos.length - 1);
}

// As partes do desenho que podem mudar de um passo para o outro.
const partes = () => ["pilha", "heap"].flatMap((id) => [...$(id).querySelectorAll("li, svg, table")]);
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
  cena = Memoria.rodar(nome);
  atual = 0;
  /* Até 25 letras, o nome cabe na lista fechada a 320 px. */
  $("nome").textContent = cena.titulo;
  $("nome").hidden = cena.titulo.length <= 25;
  desenhar();
}

$("cena").append(...Memoria.cenas.map((nome) => new Option(Memoria.rodar(nome).titulo, nome)));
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
