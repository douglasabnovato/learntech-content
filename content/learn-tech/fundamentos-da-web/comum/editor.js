// Um editor que roda JavaScript à parte (num worker): se o código não acabar nunca, a página continua viva.
// Uso: criarEditor(raiz, { "Nome do exemplo": "código" }). Precisa de pagina.js.
globalThis.mostrarValor = function mostrarValor(v, dentro = false, pais = []) {
  if (typeof v === "string") return dentro ? JSON.stringify(v) : v;
  if (Object.is(v, -0)) return "-0";
  if (typeof v === "bigint") return `${v}n`;
  if (typeof v === "function") return `[${/^class\b/.test(Function.prototype.toString.call(v)) ? "classe" : "função"} ${v.name || "sem nome"}]`;
  if (v === null || typeof v !== "object") return String(v);
  if (v instanceof Error) return `${v.name}: ${v.message}`;
  if (pais.includes(v)) return "[ele mesmo]";
  const abaixo = (x) => mostrarValor(x, true, [...pais, v]);
  if (Array.isArray(v)) return `[${Array.from(v, abaixo).join(", ")}]`;
  if (v instanceof Promise) return "[promessa]";
  if (v instanceof Date) return Number.isNaN(v.getTime()) ? "data inválida" : v.toISOString();
  if (v instanceof Map) return `Map {${[...v].map(([k, x]) => `${abaixo(k)} => ${abaixo(x)}`).join(", ")}}`;
  if (v instanceof Set) return `Set {${[...v].map(abaixo).join(", ")}}`;
  const classe = Object.getPrototypeOf(v)?.constructor?.name;
  const itens = Object.entries(v).map(([k, x]) => `${/^[\p{L}_$][\p{L}\p{N}_$]*$/u.test(k) ? k : JSON.stringify(k)}: ${abaixo(x)}`);
  return `${classe && classe !== "Object" ? `${classe} ` : ""}${itens.length ? `{ ${itens.join(", ")} }` : "{}"}`;
};

globalThis.criarEditor = (raiz, exemplos) => {
  const LIMITE = 3000;
  const LINHAS = 200;
  const DENTRO = `const mostrarValor = ${mostrarValor};
for (const nome of ["log", "info", "warn", "error", "debug"]) console[nome] = (...v) => postMessage({ linha: v.map((x) => mostrarValor(x)).join(" ") });
onmessage = async ({ data }) => {
  try {
    await new (Object.getPrototypeOf(async () => {}).constructor)(data)();
    postMessage({ fim: "Rodou até o fim." });
  } catch (e) {
    postMessage({ fim: "Parou com erro.", linha: mostrarValor(e) });
  }
};`;
  raiz.innerHTML = `<form style="display:grid; gap:1rem; margin-top:1rem">
  <label>Começar de um exemplo <select></select></label>
  <label>Código <textarea rows="12" spellcheck="false" autocapitalize="off"></textarea></label>
  <div class="botoes"><button class="principal">Rodar</button></div>
</form>
<p role="status" style="font-weight:600; min-height:1.5em"></p>
<h3>Console</h3>
<pre class="saida" role="region" aria-label="Console"></pre>`;
  const [form, escolha, codigo, aviso, saida] = ["form", "select", "textarea", "[role=status]", "pre"].map((s) => raiz.querySelector(s));
  let operario = null;
  let relogio = 0;

  function rodar() {
    operario?.terminate();
    clearTimeout(relogio);
    const linhas = [];
    saida.textContent = "";
    aviso.textContent = "Rodando…";
    const url = URL.createObjectURL(new Blob([DENTRO], { type: "text/javascript" }));
    const RECUSOU = "O navegador não deixou o editor rodar. Tente em outro navegador, ou rode o código com o Node.";
    let novo;
    try {
      novo = operario = new Worker(url);
    } catch {
      // Alguns navegadores recusam já aqui, e outros só avisam pelo onerror.
      operario = null;
      aviso.textContent = RECUSOU;
      return;
    } finally {
      URL.revokeObjectURL(url);
    }
    let acabou = false;
    novo.onerror = () => {
      if (novo !== operario) return;
      acabou = true;
      aviso.textContent = RECUSOU;
    };
    novo.onmessage = ({ data }) => {
      if (novo !== operario) return;
      if (data.linha !== undefined && linhas.length <= LINHAS) {
        linhas.push(linhas.length === LINHAS ? "… e mais linhas" : data.linha);
        saida.textContent = linhas.join("\n");
      }
      if (data.fim) {
        acabou = true;
        aviso.textContent = data.fim;
      }
    };
    relogio = setTimeout(() => {
      novo.terminate();
      if (!acabou) aviso.textContent = "Parei depois de 3 segundos. Há uma repetição sem fim?";
    }, LIMITE);
    novo.postMessage(codigo.value);
  }
  function carregar() {
    operario?.terminate();
    operario = null;
    clearTimeout(relogio);
    codigo.value = exemplos[escolha.value];
    saida.textContent = "";
    aviso.textContent = "Pronto para rodar.";
  }
  for (const nome of Object.keys(exemplos)) escolha.add(new Option(nome));
  escolha.addEventListener("change", carregar);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    rodar();
  });
  carregar();
};
