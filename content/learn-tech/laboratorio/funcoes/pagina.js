// Liga os botões da página ao motor em laboratorio.js.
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

// O que está entre crases é código, e não quebra no meio.
function comCodigo(texto) {
  return texto.split("`").map((parte, i) => (i % 2 ? criar("code", parte) : parte));
}

// Cada célula aponta para a função e para a variável dela: há nomes repetidos em funções diferentes.
function desenharMesa({ mesa }) {
  $("mesa").replaceChildren(...mesa.map(({ linha, volta, valores, novas, erradas }, i) => {
    const tr = criar("tr");
    const ultima = i === mesa.length - 1;
    if (ultima) tr.setAttribute("aria-current", "step");
    const th = criar("th", linha);
    if (volta) th.append(criar("small", " volta"));
    th.scope = "row";
    th.id = `linha-${i}`;
    tr.append(th);
    for (const [funcao, lista] of Object.entries(cena.variaveis)) {
      if (lista.length === 0) {
        const vazia = criar("td");
        vazia.headers = `linha-${i} f-${funcao}`;
        tr.append(vazia);
      }
      for (const nome of lista) {
        const k = cena.nomes.indexOf(`${funcao}.${nome}`);
        const td = criar("td", valores[k], erradas[k] ? "errado" : novas[k] && ultima ? "novo" : "");
        td.headers = `linha-${i} f-${funcao} v-${funcao}-${nome}`;
        if (valores[k] === "–") td.setAttribute("aria-label", "não existe");
        tr.append(td);
      }
    }
    return tr;
  }));
}

// A tabela mostra o cabeçalho e as últimas linhas, e rola por dentro: poucas no celular, e as que cabem acima do passo no computador.
function rolarMesa() {
  const rolo = $("rolo");
  const linha = $("mesa").lastElementChild;
  if (!linha) return;
  const minimo = rolo.querySelector("thead").offsetHeight + (innerHeight < 700 ? 2 : 3) * linha.offsetHeight + 2;
  const acima = rolo.getBoundingClientRect().top - document.querySelector(".lado").getBoundingClientRect().top;
  const cabe = matchMedia("(min-width:56rem)").matches ? innerHeight - document.querySelector(".passo").offsetHeight - acima - 24 : 0;
  rolo.style.setProperty("--rolo", `${Math.max(minimo, cabe)}px`);
  rolo.scrollTop = rolo.scrollHeight;
  // Quem usa o teclado só para na tabela quando há linhas escondidas.
  if (rolo.scrollHeight > rolo.clientHeight + 1) rolo.tabIndex = 0;
  else rolo.removeAttribute("tabindex");
}

function desenhar() {
  const foto = cena.fotos[atual];
  [...$("codigo").children].forEach((li, i) => {
    if (i === foto.linha - 1) li.setAttribute("aria-current", "step");
    else li.removeAttribute("aria-current");
  });
  $("texto").replaceChildren(`Passo ${atual + 1} de ${cena.fotos.length}, em ${foto.funcao}. `, ...comCodigo(foto.texto));
  $("falha").textContent = foto.falha ? `Erro: ${foto.falha}.` : "";
  desenharMesa(foto);
  rolarMesa();
  for (const th of document.querySelectorAll("#cabeca [data-funcao]")) {
    if (th.dataset.funcao === foto.funcao) th.setAttribute("aria-current", "true");
    else th.removeAttribute("aria-current");
  }
  $("tela").textContent = foto.tela;
  $("anterior").setAttribute("aria-disabled", atual === 0);
  $("inicio").setAttribute("aria-disabled", atual === 0);
  $("proximo").setAttribute("aria-disabled", atual === cena.fotos.length - 1);
}

/* O passo fica preso embaixo e pode cobrir o que acabou de mudar. A página rola
   só o que falta. Se não couber tudo, quem sai da tela é o código: o texto do passo diz o que a linha fez. */
function acompanhar(telaMudou) {
  const passo = document.querySelector(".passo");
  if (getComputedStyle(passo).position !== "sticky") return;
  // Quando a memória encolhe, a página volta o bastante para o passo continuar no pé da tela.
  const sobra = innerHeight - passo.getBoundingClientRect().bottom;
  if (sobra > 0) scrollBy({ top: -sobra, behavior: "instant" });
  const mudou = document.querySelectorAll("#memoria :is(.atual, .novo, .errado), #mesa tr[aria-current]");
  const alvos = [...mudou, ...(telaMudou ? [$("tela")] : [])].filter((e) => e.offsetParent).map((e) => e.getBoundingClientRect());
  const linha = $("codigo").querySelector("[aria-current]").getBoundingClientRect();
  const pe = passo.getBoundingClientRect().top - 8;
  const falta = Math.max(...alvos.map((a) => a.bottom)) - pe;
  const topo = Math.min(...alvos.map((a) => a.top)) - 8;
  if (falta > 0) scrollBy({ top: falta, behavior: "instant" });
  else if (Math.min(topo, linha.top - 8) < 0) scrollBy({ top: Math.max(Math.min(topo, linha.top - 8), falta), behavior: "instant" });
  // No computador, o código fica ao lado: desce até a linha dele, sem tirar da tela o que mudou.
  else if (linha.bottom > pe) scrollBy({ top: Math.min(linha.bottom - pe, topo), behavior: "instant" });
}

function ir(n) {
  const novo = Math.min(Math.max(n, 0), cena.fotos.length - 1);
  if (novo === atual) return;
  atual = novo;
  const antes = $("tela").textContent;
  desenhar();
  acompanhar($("tela").textContent !== antes);
}

// Duas linhas: em cima, a função; embaixo, as variáveis dela.
function desenharCabeca() {
  const cima = criar("tr");
  const baixo = criar("tr");
  const linha = criar("th", "linha");
  linha.rowSpan = 2;
  linha.scope = "col";
  cima.append(linha);
  for (const [funcao, lista] of Object.entries(cena.variaveis)) {
    // Uma função sem variáveis também aparece, para mostrar quando é a vez dela.
    const th = criar("th", funcao);
    if (lista.length === 0) th.rowSpan = 2;
    else th.colSpan = lista.length;
    th.scope = lista.length === 0 ? "col" : "colgroup";
    th.id = `f-${funcao}`;
    th.dataset.funcao = funcao;
    cima.append(th);
    for (const nome of lista) {
      const v = criar("th", nome);
      v.scope = "col";
      v.id = `v-${funcao}-${nome}`;
      v.headers = `f-${funcao}`;
      baixo.append(v);
    }
  }
  $("cabeca").replaceChildren(cima, baixo);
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
  cena = Laboratorio.rodar(nome);
  atual = 0;
  /* Até 25 letras, o nome cabe na lista fechada a 320 px. */
  $("nome").textContent = cena.titulo;
  $("nome").hidden = cena.titulo.length <= 25;
  desenharCabeca();
  $("lado-tela").hidden = !cena.temTela;
  $("legenda").textContent = [
    "Nome em azul cheio: a função que está rodando.",
    "Valor em azul cheio: o que mudou neste passo.",
    cena.fotos.some((f) => f.falha) && "Tracejado: onde está o erro.",
    "Traço (–): a variável não existe agora.",
    "Volta: a função chamada terminou, e o programa voltou a esta linha.",
  ].filter(Boolean).join(" ");
  $("codigo").replaceChildren(...cena.codigo.map((linha) => linhaDeCodigo(linha || " ")));
  desenhar();
}

$("cena").append(...Laboratorio.cenas.map((nome) => new Option(Laboratorio.rodar(nome).titulo, nome)));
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
