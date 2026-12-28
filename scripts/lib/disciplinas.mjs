/* disciplinas.mjs — monta as páginas das disciplinas (learn-tech/public/disciplinas/) a partir de
 * content/learn-tech/disciplinas-paginas/.
 *
 * São páginas prontas do site, como a trilha, a Biblioteca e o Laboratório, e não o recurso "disciplina" da API (ADR 14),
 * que lê content/learn-tech/disciplinas/. Cada disciplina tem uma página com os capítulos na ordem, e cada capítulo, uma
 * página com o resumo, os exercícios e os usos práticos. A demonstração do capítulo é a do Laboratório com o mesmo slug.
 *
 * Os programas inteiros entram pela pasta programas/ do capítulo, e só depois de compilados e testados na CI do repositório
 * deles. Sem a pasta, a página avisa que eles ainda vêm.
 */
import fs from "node:fs";
import path from "node:path";
import { montarGuia } from "./guias.mjs";
import { escapar, linha } from "./markdown-guia.mjs";
import { dataBr, pagina, plural, tempo } from "./pagina-learntech.mjs";

export const BASE = "/disciplinas";
const ORIGEM = "content/learn-tech/disciplinas-paginas/";
const PARTES = [
  { arquivo: "resumo.md", rotulo: "Resumo" },
  { arquivo: "exercicios.md", rotulo: "Exercícios resolvidos" },
  { arquivo: "usos-praticos.md", rotulo: "Usos práticos e fontes" },
];
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const PROGRAMA = /^[a-z0-9-]+\.(c|h|cpp|java|mjs|sql)$/;
const CITADO = /<code>([a-z0-9-]+\.(?:c|cpp|java|mjs|sql))<\/code>/g;
const semMarca = (s) => s.replace(/[`*]/g, "");
const idDoPrograma = (nome) => `programa-${nome.replace(".", "-")}`;

/* Os programas que um texto cita pelo nome, na ordem. */
const citados = (html) => [...new Set([...html.matchAll(CITADO)].map((m) => m[1]))];

/* Monta um capítulo. `ler(arquivo)` devolve o Markdown, e `programas` são os arquivos { nome, texto }. */
export function montarCapitulo(meta, atualizadoEm, ler, programas = []) {
  const c = montarGuia({ ...meta, partes: PARTES, atualizadoEm: meta.atualizadoEm ?? atualizadoEm }, ler);
  if (c.titulo !== meta.nome) throw new Error(`${meta.slug}: o título do resumo.md é "${c.titulo}", e o da lista, "${meta.nome}"`);
  // `aviso` são de 1 a 3 linhas de Markdown no alto da página, para o que não pode esperar a leitura (ligar para o 192, por
  // exemplo). Um assunto por linha: quem lê com pressa não pode ligar a pergunta de um serviço ao número do outro.
  const linhaBoa = (a) => typeof a === "string" && a.trim() && !a.includes("\n") && a.length <= 160;
  if (
    meta.aviso !== undefined &&
    !(Array.isArray(meta.aviso) && meta.aviso.length >= 1 && meta.aviso.length <= 3 && meta.aviso.every(linhaBoa))
  )
    throw new Error(`${meta.slug}: o aviso deve ser uma lista de 1 a 3 linhas, com até 160 letras cada`);
  const exercicios = c.partes.find((p) => p.arquivo === "exercicios.md");
  // `exemplos` são arquivos que só existem no enunciado, como o main.cpp de um exercício sobre ligação.
  const citadosEm = (p) => citados(p.corpo).filter((n) => !meta.exemplos?.includes(n));
  // Todas as partes ganham os links. O aviso fica onde o leitor encontra um nome: nos exercícios ou, se só outra parte cita, nela.
  const citante = [exercicios, ...c.partes].find((p) => citadosEm(p).length);
  const nomes = [...new Set([exercicios, ...c.partes].flatMap(citadosEm))];
  if (programas.length) {
    const estranho = programas.find((p) => !PROGRAMA.test(p.nome));
    if (estranho) throw new Error(`${meta.slug}: programa com nome inválido: ${estranho.nome}`);
    const falta = nomes.find((n) => !programas.some((p) => p.nome === n));
    if (falta) throw new Error(`${meta.slug}: falta o programa ${falta}, citado no texto`);
    const solto = programas.find((p) => !p.nome.endsWith(".h") && !nomes.includes(p.nome));
    if (solto) throw new Error(`${meta.slug}: nenhum texto cita o programa ${solto.nome}`);
    for (const p of c.partes)
      p.corpo = p.corpo.replace(CITADO, (tudo, nome) => (nomes.includes(nome) ? `<a href="#${idDoPrograma(nome)}">${tudo}</a>` : tudo));
  }
  return { ...c, citados: nomes, citadosEm: citante?.arquivo, programas, respostas: exercicios.respostas };
}

export function carregarDisciplinas(content) {
  const pasta = path.join(content, "learn-tech/disciplinas-paginas");
  if (!fs.existsSync(pasta)) return null;
  const lista = JSON.parse(fs.readFileSync(path.join(pasta, "disciplinas.json"), "utf8"));
  const disciplinas = lista.disciplinas.map((d) => {
    if (!SLUG.test(d.slug)) throw new Error(`disciplina com slug inválido: ${d.slug}`);
    const raiz = path.join(pasta, d.slug);
    const slugs = d.capitulos.map((c) => c.slug);
    const ruim = slugs.find((s) => !SLUG.test(s));
    if (ruim !== undefined) throw new Error(`${d.slug}: capítulo com slug inválido: ${ruim}`);
    if (new Set(slugs).size !== slugs.length) throw new Error(`${d.slug}: capítulo repetido`);
    const sobra = fs.readdirSync(raiz).filter((n) => !slugs.includes(n));
    if (sobra.length) throw new Error(`${d.slug}: pasta fora da lista: ${sobra.join(", ")}`);
    const capitulos = d.capitulos.map((meta) => {
      const ler = (nome) => fs.readFileSync(path.join(raiz, meta.slug, nome), "utf8").replace(/\r\n/g, "\n");
      const dosProgramas = path.join(raiz, meta.slug, "programas");
      const programas = fs.existsSync(dosProgramas)
        ? fs
            .readdirSync(dosProgramas)
            .sort()
            .map((nome) => ({ nome, texto: ler(`programas/${nome}`) }))
        : [];
      return montarCapitulo(meta, lista.atualizadoEm, ler, programas);
    });
    const soma = (f) => capitulos.reduce((t, c) => t + f(c), 0);
    return { ...d, capitulos, minutos: soma((c) => c.minutos), respostas: soma((c) => c.respostas) };
  });
  if (new Set(disciplinas.map((d) => d.slug)).size !== disciplinas.length) throw new Error("disciplinas.json: slug repetido");
  return { ...lista, disciplinas };
}

const enderecoDe = (d, c) => `${BASE}/${d.slug}${c ? `/${c.slug}` : ""}`;
const demonstracaoDe = (c) => `/laboratorio/${c.slug}`;
const exercicios = (n) => plural(n, "exercício com resposta", "exercícios com resposta");

function migalhas(d, c) {
  const niveis = [["Trilhas", "/trilhas"], ["Disciplinas", BASE], ...(d ? [[d.nome, enderecoDe(d)]] : []), ...(c ? [[c.nome]] : [])];
  return `        <nav class="migalhas" aria-label="Você está em">
          <ol>
${niveis
  .map(([nome, caminho], i) =>
    i === niveis.length - 1
      ? `            <li><span aria-current="page">${escapar(nome)}</span></li>`
      : `            <li><a href="${caminho}">${escapar(nome)}</a></li>`,
  )
  .join("\n")}
          </ol>
        </nav>`;
}

function passar(d, i) {
  const link = (c, classe, rotulo) => `<a class="${classe}" href="${enderecoDe(d, c)}"><span>${rotulo}</span> ${escapar(c.nome)}</a>`;
  const [antes, depois] = [d.capitulos[i - 1], d.capitulos[i + 1]];
  return `<nav class="passar" aria-label="Outros capítulos">
          ${antes ? link(antes, "passar__antes", "Anterior:") : ""}
          ${depois ? link(depois, "passar__depois", "Próximo:") : `<a class="passar__depois" href="${enderecoDe(d)}"><span>Fim da disciplina:</span> ver todos os capítulos</a>`}
        </nav>`;
}

/* O que a página diz sobre os programas inteiros: a lista deles ou o aviso de que ainda vêm. */
function avisoDosProgramas(c) {
  if (!c.citados.length) return "";
  return c.programas.length
    ? "<p>O nome de cada programa leva ao código inteiro, no fim desta página.</p>\n"
    : `<p class="guia-aviso">${c.citadosEm === "exercicios.md" ? "Algumas respostas citam" : "Este capítulo cita"} um programa pelo nome, como <code>${c.citados[0]}</code>. O código inteiro deles entra aqui depois de conferido e testado.</p>\n`;
}

const secaoDosProgramas = (c) =>
  c.programas.length
    ? `

          <section class="guia-parte" aria-labelledby="programas">
            <h2 id="programas">Programas</h2>
${c.programas
  .map(
    (p) =>
      `<h3 id="${idDoPrograma(p.nome)}">${p.nome}</h3>\n<div class="guia-copiavel"><pre tabindex="0"><code>${escapar(p.texto.trimEnd())}</code></pre></div>`,
  )
  .join("\n")}
          </section>`
    : "";

function mainDoCapitulo(d, i) {
  const c = d.capitulos[i];
  const item = (t) => `                  <li class="guia-sumario__n${t.n}"><a href="#${t.id}">${escapar(semMarca(t.texto))}</a></li>`;
  const sumario = c.partes
    .map(
      (p) => `              <li>
                <a href="#${p.id}">${escapar(p.rotulo)}</a>
                <ul>
${p.titulos
  .filter((t) => t.n <= 3 || p.arquivo === "exercicios.md")
  .map(item)
  .join("\n")}
                </ul>
              </li>`,
    )
    .concat(c.programas.length ? '              <li><a href="#programas">Programas</a></li>' : [])
    .join("\n");
  const partes = c.partes
    .map(
      (p) => `          <section class="guia-parte" aria-labelledby="${p.id}">
            <h2 id="${p.id}">${escapar(p.rotulo)}</h2>
${p.arquivo === c.citadosEm ? avisoDosProgramas(c) : ""}${p.arquivo === "exercicios.md" ? '<div class="guia-acoes"></div>\n' : ""}${p.corpo}
          </section>`,
    )
    .join("\n\n");
  return `    <main id="conteudo" class="aula">
      <p class="so-leitor" id="aviso-copiar" role="status"></p>
      <header class="faixa">
${migalhas(d, c)}
        <p class="faixa__numero">${escapar(d.nome)}: capítulo ${i + 1} de ${d.capitulos.length}</p>
        <h1>${escapar(c.nome)}</h1>
        <p class="faixa__resumo">${escapar(c.resumo)}</p>${c.aviso ? `\n        <div class="faixa__aviso">${c.aviso.map((a) => `<p>${linha(a)}</p>`).join("")}</div>` : ""}
        <p class="faixa__meta"><span>${tempo(c.minutos)} de leitura</span> <span>${exercicios(c.respostas)}</span></p>
        <p><a class="botao-forte" href="${demonstracaoDe(c)}">Abrir a demonstração</a></p>
      </header>

      <div class="guia-colunas">
        <nav class="guia-sumario" aria-label="Nesta página">
          <details>
            <summary>Nesta página</summary>
            <ul>
${sumario}
            </ul>
          </details>
        </nav>

        <article class="guia-corpo">
${partes}${secaoDosProgramas(c)}

          <p class="atualizado">${escapar(d.origem)}<br />Atualizado em <time datetime="${c.atualizadoEm}">${dataBr(c.atualizadoEm)}</time></p>
        ${passar(d, i)}
        </article>
      </div>
    </main>`;
}

function mainDaDisciplina(d) {
  return `    <main id="conteudo">
      <header class="faixa">
${migalhas(d)}
        <h1>${escapar(d.nome)}</h1>
        <p class="faixa__resumo">${escapar(d.resumo)}</p>
        <p class="faixa__meta"><span>${plural(d.capitulos.length, "capítulo", "capítulos")}</span> <span>${tempo(d.minutos)} de leitura</span> <span>${exercicios(d.respostas)}</span></p>
        <p><a class="botao-forte" href="${enderecoDe(d, d.capitulos[0])}">Começar pelo capítulo 1</a></p>
      </header>
      <ol class="cartoes">
${d.capitulos
  .map(
    (c, i) => `        <li class="cartao">
          <span class="cartao__numero" aria-hidden="true">${i + 1}</span>
          <div>
            <h2><a href="${enderecoDe(d, c)}">${escapar(c.nome)}</a></h2>
            <p>${escapar(c.resumo)}</p>
            <p class="cartao__meta"><span>${tempo(c.minutos)} de leitura</span> <span>${plural(c.respostas, "exercício", "exercícios")}</span> <a href="${demonstracaoDe(c)}">Demonstração<span class="sr-only"> de ${escapar(c.nome)}</span></a></p>
          </div>
        </li>`,
  )
  .join("\n")}
      </ol>
      <p class="origem">${escapar(d.origem)}</p>
    </main>`;
}

function mainDaLista(l) {
  return `    <main id="conteudo">
      <header class="faixa">
${migalhas()}
        <h1>${escapar(l.titulo)}</h1>
        <p class="faixa__resumo">${escapar(l.resumo)}</p>
      </header>
      <ul class="cartoes">
${l.disciplinas
  .map(
    (d) => `        <li class="cartao">
          <div>
            <h2><a href="${enderecoDe(d)}">${escapar(d.nome)}</a></h2>
            <p>${escapar(d.resumo)}</p>
            <p class="cartao__meta"><span>${plural(d.capitulos.length, "capítulo", "capítulos")}</span> <span>${tempo(d.minutos)} de leitura</span> <span>${plural(d.respostas, "exercício", "exercícios")}</span></p>
          </div>
        </li>`,
  )
  .join("\n")}
      </ul>
    </main>`;
}

/* As saídas para o exportar-copias. `menu` são os itens de paginas/navegacao.json. */
export function paginasDasDisciplinas(l, menu) {
  if (!l) return [];
  const comum = { origem: ORIGEM, atual: "/trilhas", menu };
  return [
    {
      arquivo: "index.html",
      texto: pagina({ ...comum, titulo: l.titulo, descricao: l.resumo, caminho: BASE, tipo: "website", main: mainDaLista(l) }),
    },
    ...l.disciplinas.flatMap((d) => [
      {
        arquivo: `${d.slug}/index.html`,
        texto: pagina({
          ...comum,
          titulo: d.nome,
          descricao: d.resumo,
          caminho: enderecoDe(d),
          tipo: "website",
          main: mainDaDisciplina(d),
        }),
      },
      ...d.capitulos.map((c, i) => ({
        arquivo: `${d.slug}/${c.slug}/index.html`,
        texto: pagina({
          ...comum,
          titulo: `${c.nome} | ${d.nome}`,
          descricao: c.resumo,
          caminho: enderecoDe(d, c),
          tipo: "article",
          main: mainDoCapitulo(d, i),
        }),
      })),
    ]),
  ];
}

/* O convite na página /trilhas do site. */
export const resumoDasDisciplinas = (l) => ({
  titulo: l.titulo,
  resumo: l.resumo,
  caminho: BASE,
  disciplinas: l.disciplinas.map((d) => ({
    nome: d.nome,
    resumo: d.resumo,
    caminho: enderecoDe(d),
    capitulos: d.capitulos.length,
    exercicios: d.respostas,
  })),
});

export const enderecosDasDisciplinas = (l) => [
  BASE,
  ...l.disciplinas.flatMap((d) => [enderecoDe(d), ...d.capitulos.map((c) => enderecoDe(d, c))]),
];

/* Fim de disciplinas.mjs */
