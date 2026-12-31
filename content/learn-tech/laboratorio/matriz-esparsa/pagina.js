// Liga os botões da página ao motor em esparsa.js.
const $ = (id) => document.getElementById(id);
const INTERVALO = 2800; // tempo para ler um passo

let cena = null;
let matriz = null;
let passos = [];
let atual = 0;
let alvo = null;
let relogio = null;

function celula(tag, texto, classes = "", escopo) {
  const c = document.createElement(tag);
  c.textContent = texto;
  c.className = classes;
  if (escopo) c.scope = escopo;
  return c;
}
function linhaDe(titulo, celulas) {
  const tr = document.createElement("tr");
  tr.append(typeof titulo === "string" ? celula("th", titulo, "", "row") : titulo, ...celulas);
  return tr;
}
function canto() {
  const c = celula("td", "", "canto");
  c.append("coluna →", document.createElement("br"), "linha ↓");
  return c;
}
function montar(tabela, cabecalho, linhas) {
  const thead = document.createElement("thead");
  const tbody = document.createElement("tbody");
  thead.append(cabecalho);
  tbody.append(...linhas);
  tabela.replaceChildren(thead, tbody);
}

function desenhar() {
  const { triplas, foco, faixa, texto } = passos[atual];
  const { linhas, colunas } = matriz;
  $("texto").textContent = passos.length > 1 ? `Passo ${atual + 1} de ${passos.length}. ${texto}` : texto;

  const valores = new Map(triplas.filter(Boolean).map(([l, c, v]) => [`${l},${c}`, v]));
  const focado = foco === null ? null : triplas[foco];
  montar(
    $("cheia"),
    linhaDe(canto(), Array.from({ length: colunas }, (_, c) => celula("th", c, "", "col"))),
    Array.from({ length: linhas }, (_, l) =>
      linhaDe(String(l), Array.from({ length: colunas }, (_, c) => {
        const v = valores.get(`${l},${c}`);
        const classes = [v === undefined ? "zero" : "cheio"];
        if (focado && focado[0] === l && focado[1] === c) classes.push("foco");
        if (alvo && alvo[0] === l && alvo[1] === c) classes.push("alvo");
        return celula("td", Esparsa.formatar(v ?? 0), classes.join(" "));
      })),
    ),
  );

  const marca = (k) => (k === foco ? "foco" : faixa && k >= faixa[0] && k < faixa[1] ? "trecho" : "");
  montar(
    $("esparsa"),
    linhaDe("k", triplas.map((_, k) => celula("th", k, marca(k), "col"))),
    ["linha", "coluna", "valor"].map((nome, i) =>
      linhaDe(nome, triplas.map((t, k) => celula("td", t ? Esparsa.formatar(t[i]) : "vaga", marca(k)))),
    ),
  );

  const m = Esparsa.memoria({ ...matriz, triplas: triplas.filter(Boolean) });
  $("m-cheia").textContent = `${linhas * colunas} valores de 4 bytes: ${m.cheia} bytes.`;
  $("m-esparsa").textContent = `${valores.size} triplas de 12 bytes: ${m.esparsa} bytes. ` +
    (m.esparsa < m.cheia ? "Aqui a esparsa ocupa menos." : "Aqui a esparsa não compensa.");

  $("anterior").setAttribute("aria-disabled", atual === 0);
  $("proximo").setAttribute("aria-disabled", atual === passos.length - 1);
  $("tocar").setAttribute("aria-disabled", passos.length === 1);
  $("tocar").textContent = relogio ? "Pausar" : "Tocar";
  mostrar($("esparsa").querySelector(".foco"));
  mostrar($("cheia").querySelector(".foco, .alvo"));
}

// A tabela pode ser mais larga que a tela: leva a célula à vista, sem mover a página.
function mostrar(c) {
  if (!c) return;
  const caixa = c.closest(".rolagem");
  caixa.scrollLeft = c.offsetLeft - caixa.clientWidth / 2;
}

function pausar() {
  clearInterval(relogio);
  relogio = null;
}

const partes = () => [...document.querySelectorAll("#esparsa tr, #cheia tr")];
const fotografar = () => partes().map((e) => e.outerHTML);

/* No celular, o passo fica preso embaixo e pode cobrir o que acabou de mudar. A página rola só o que falta. */
function acompanhar(antes) {
  const passo = document.querySelector(".passo");
  if (getComputedStyle(passo).position !== "sticky") return;
  const sobra = innerHeight - passo.getBoundingClientRect().bottom;
  if (sobra > 0) scrollBy({ top: -sobra, behavior: "instant" });
  const caixas = partes().filter((e, i) => e.outerHTML !== antes[i]).map((e) => e.getBoundingClientRect());
  if (!caixas.length) return;
  const topo = Math.min(...caixas.map((c) => c.top)) - 8;
  const falta = Math.max(...caixas.map((c) => c.bottom)) + 8 - passo.getBoundingClientRect().top;
  if (topo < 0) scrollBy({ top: topo, behavior: "instant" });
  else if (falta > 0) scrollBy({ top: Math.min(falta, topo), behavior: "instant" });
}

function ir(n) {
  atual = Math.min(Math.max(n, 0), passos.length - 1);
  if (atual === passos.length - 1) pausar();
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
  pausar();
  cena = Esparsa.rodar(nome);
  matriz = cena.matriz;
  passos = cena.fotos;
  alvo = cena.alvo;
  atual = 0;
  $("sua").hidden = true;
  /* Até 25 letras, o nome cabe na lista fechada a 320 px. */
  $("nome").textContent = cena.titulo;
  $("nome").hidden = cena.titulo.length <= 25;
  desenhar();
}
function tocar() {
  if (relogio) { pausar(); desenhar(); return; }
  if (passos.length === 1) return;
  if (atual === passos.length - 1) atual = 0;
  relogio = setInterval(() => ir(atual + 1), INTERVALO);
  desenhar();
}

const NOMES = {
  consultar: (l, c) => `consultar (${l}, ${c})`,
  atribuir: (l, c, v) => `atribuir (${l}, ${c}) = ${Esparsa.formatar(v)}`,
  excluir: (l, c) => `excluir a posição (${l}, ${c})`,
  excluirValor: (l, c, v) => `excluir o valor ${Esparsa.formatar(v)}`,
};

function executar(acao) {
  pausar();
  const [l, c, v] = ["linha", "coluna", "valor"].map((id) => $(id).valueAsNumber);
  try {
    const r = acao === "excluirValor" ? Esparsa.excluirValor(matriz, v)
      : acao === "atribuir" ? Esparsa.atribuir(matriz, l, c, v)
      : Esparsa[acao](matriz, l, c);
    matriz = r.matriz;
    passos = r.passos;
    atual = 0;
    alvo = acao === "excluirValor" ? null : [l, c];
    $("qual").textContent = `Sua operação: ${NOMES[acao](l, c, v)}.`;
    $("sua").hidden = false;
    desenhar();
    // O resultado está mais abaixo. No celular, a página vai até as tabelas; na tela larga, até o texto do passo.
    const passo = document.querySelector(".passo");
    if (getComputedStyle(passo).position === "sticky") $("sua").scrollIntoView();
    else passo.scrollIntoView({ block: "nearest" });
  } catch (erro) {
    if (!(erro instanceof RangeError)) throw erro;
    desenhar();
    $("texto").textContent = erro.message;
  }
}

$("controles").addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.target.tagName === "INPUT") executar("consultar");
});
$("controles").addEventListener("click", (e) => {
  const acao = e.target.dataset?.acao;
  if (acao) executar(acao);
});
$("cena").append(...Esparsa.cenas.map((nome) => new Option(Esparsa.rodar(nome).titulo, nome)));
let teclou = false;
$("cena").addEventListener("keydown", () => (teclou = true));
$("cena").addEventListener("pointerdown", () => (teclou = false));
$("cena").addEventListener("change", () => {
  abrir($("cena").value);
  mostrarCena(teclou);
  teclou = false;
});
$("anterior").addEventListener("click", () => { pausar(); ir(atual - 1); });
$("proximo").addEventListener("click", () => { pausar(); ir(atual + 1); });
$("tocar").addEventListener("click", tocar);
// O botão some depois do clique: o foco vai para o "Próximo", que está à vista.
$("voltar").addEventListener("click", () => { abrir($("cena").value); $("proximo").focus({ preventScroll: true }); });
abrir($("cena").value);
