// A tela: ouve os eventos, chama as regras e desenha de novo.
const CHAVE = "trilha-web-tarefas";
const pegar = (id) => document.getElementById(id);

// Contador
let conta = 0;
function mudarConta(quanto) {
  conta += quanto;
  pegar("conta").textContent = conta;
}
pegar("menos").addEventListener("click", () => mudarConta(-1));
pegar("mais").addEventListener("click", () => mudarConta(1));

// O navegador pode proibir o armazenamento. A lista funciona do mesmo jeito, sem guardar.
function lerGuardado() {
  try {
    return localStorage.getItem(CHAVE);
  } catch {
    return null;
  }
}
function guardar(lista) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(lista));
  } catch {
    pegar("aviso").textContent = "Este navegador não deixou guardar. A lista some ao fechar.";
  }
}

// Tarefas
let tarefas = Tarefas.abrir(lerGuardado());
let filtro = "todas";

function criarItem({ id, texto, feita }) {
  const item = document.createElement("li");
  const rotulo = document.createElement("label");
  const caixa = document.createElement("input");
  caixa.type = "checkbox";
  caixa.checked = feita;
  caixa.dataset.id = id;
  const nome = document.createElement("span");
  nome.textContent = texto; // textContent, e não innerHTML: o texto da pessoa nunca vira código
  rotulo.append(caixa, nome);
  const apagar = document.createElement("button");
  apagar.type = "button";
  apagar.dataset.apagar = id;
  apagar.textContent = "Apagar";
  apagar.setAttribute("aria-label", `Apagar ${texto}`);
  item.append(rotulo, apagar);
  return item;
}

function desenhar() {
  pegar("lista").replaceChildren(...Tarefas.filtrar(tarefas, filtro).map(criarItem));
  pegar("resumo").textContent = Tarefas.resumir(tarefas);
  pegar("limpar").disabled = !tarefas.some((t) => t.feita);
}
function mudar(novas) {
  tarefas = novas;
  guardar(tarefas);
  desenhar();
}

pegar("nova").addEventListener("submit", (evento) => {
  evento.preventDefault(); // sem isto, a página recarregaria
  const campo = pegar("texto");
  mudar(Tarefas.adicionar(tarefas, campo.value));
  campo.value = "";
  campo.focus();
});

// Um ouvinte na lista inteira serve para todos os itens, mesmo os que ainda não existem.
pegar("lista").addEventListener("change", ({ target }) => {
  const id = Number(target.dataset.id);
  mudar(Tarefas.alternar(tarefas, id));
  (pegar("lista").querySelector(`[data-id="${id}"]`) ?? pegar("texto")).focus();
});
pegar("lista").addEventListener("click", ({ target }) => {
  if (!target.dataset.apagar) return;
  mudar(Tarefas.remover(tarefas, Number(target.dataset.apagar)));
  pegar("texto").focus();
});
pegar("filtros").addEventListener("change", ({ target }) => {
  filtro = target.value;
  desenhar();
});
pegar("limpar").addEventListener("click", () => {
  mudar(Tarefas.limparFeitas(tarefas));
  pegar("texto").focus();
});
desenhar();
