/* biblioteca.mjs — monta as páginas da Biblioteca (learn-tech/public/biblioteca/) a partir de content/learn-tech/biblioteca/.
 *
 * São páginas prontas do site, como a trilha "Fundamentos da web", e não um recurso da API: /v1 e os schemas não mudam.
 * biblioteca.json traz os temas na ordem, e cada texto é um arquivo <slug>.md. O estilo e a busca da lista
 * (public/trilha/biblioteca.css e biblioteca.js) são do learn-tech, e não gerados.
 */
import fs from "node:fs";
import path from "node:path";
import { escapar, paraHtml, slugDe, textoDe } from "./markdown-guia.mjs";
import { dataBr, pagina, plural, tempo } from "./pagina-learntech.mjs";

export const BASE = "/biblioteca";
const ORIGEM = "content/learn-tech/biblioteca/";
const PALAVRAS_POR_MINUTO = 200;
const EXERCICIO = /^\d+\. /;
const ESTILO = '    <link rel="stylesheet" href="/trilha/biblioteca.css" />\n';
const semMarca = (s) => s.replace(/[`*]/g, "");

/* Lê um texto: o "# " vira o título da página, "## " vira h2 e "### ", h3. */
export function montarTexto(meta, md) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(meta.slug)) throw new Error(`texto com slug inválido: ${meta.slug}`);
  const usados = new Set(["conteudo", "aviso-copiar"]);
  const titulos = [];
  let titulo = "";
  const corpo = paraHtml(md, {
    titulo(nivel, texto) {
      if (!titulo) {
        if (nivel !== 1) throw new Error(`${meta.slug}: o primeiro título deve ser "# "`);
        titulo = texto;
        return null;
      }
      if (nivel === 1) throw new Error(`${meta.slug}: só um título "# " por texto`);
      const base = slugDe(texto);
      let id = base;
      for (let n = 2; usados.has(id); n++) id = `${base}-${n}`;
      usados.add(id);
      titulos.push({ id, texto: semMarca(texto), n: nivel });
      return { tag: `h${nivel}`, id };
    },
  });
  if (!titulo) throw new Error(`${meta.slug}: texto sem título`);
  const respostas = (corpo.match(/<details class="guia-resposta">/g) ?? []).length;
  const palavras = textoDe(corpo).split(" ").length;
  return { ...meta, titulo, corpo, titulos, respostas, minutos: Math.max(1, Math.round(palavras / PALAVRAS_POR_MINUTO)) };
}

export function carregarBiblioteca(content) {
  const pasta = path.join(content, "learn-tech/biblioteca");
  if (!fs.existsSync(pasta)) return null;
  const lista = JSON.parse(fs.readFileSync(path.join(pasta, "biblioteca.json"), "utf8"));
  if (!/^\d{4}-\d{2}-\d{2}$/.test(lista.atualizadoEm)) throw new Error("biblioteca.json: atualizadoEm deve ser AAAA-MM-DD");
  const temas = lista.temas.map((t) => ({
    nome: t.nome,
    id: slugDe(t.nome),
    textos: t.textos.map((meta) => ({
      ...montarTexto(meta, fs.readFileSync(path.join(pasta, `${meta.slug}.md`), "utf8")),
      tema: t.nome,
      atualizadoEm: meta.atualizadoEm ?? lista.atualizadoEm,
    })),
  }));
  const textos = temas.flatMap((t) => t.textos);
  const slugs = textos.map((t) => t.slug);
  if (new Set(slugs).size !== slugs.length) throw new Error("biblioteca.json: slug repetido");
  const sobrando = fs.readdirSync(pasta).filter((f) => f.endsWith(".md") && !slugs.includes(f.slice(0, -3)));
  if (sobrando.length) throw new Error(`biblioteca: arquivo fora da lista: ${sobrando.join(", ")}`);
  return { ...lista, temas, textos };
}

const migalhas = (texto) => `        <nav class="migalhas" aria-label="Você está em">
          <ol>
            <li><a href="/resources">Recursos</a></li>
            <li>${texto ? `<a href="${BASE}">Biblioteca</a>` : '<span aria-current="page">Biblioteca</span>'}</li>${texto ? `\n            <li><span aria-current="page">${escapar(texto.nome)}</span></li>` : ""}
          </ol>
        </nav>`;

const exercicios = (n) => plural(n, "exercício com resposta", "exercícios com resposta");

/* Anterior e próximo, na ordem da lista. */
function passar(textos, i) {
  const link = (t, classe, rotulo) => `<a class="${classe}" href="${BASE}/${t.slug}"><span>${rotulo}</span> ${escapar(t.nome)}</a>`;
  return `<nav class="passar" aria-label="Outros textos">
          ${i ? link(textos[i - 1], "passar__antes", "Anterior:") : ""}
          ${textos[i + 1] ? link(textos[i + 1], "passar__depois", "Próximo:") : `<a class="passar__depois" href="${BASE}"><span>Fim da lista:</span> ver todos os textos</a>`}
        </nav>`;
}

/* O botão "Abrir todas as respostas" entra logo antes do título que abre os exercícios. */
function comAcoes(t) {
  const primeiro = t.titulos.findIndex((x) => EXERCICIO.test(x.texto));
  if (!t.respostas || primeiro < 0) return t.corpo;
  const secao = t.titulos.slice(0, primeiro).findLast((x) => x.n === 2);
  const marca = `<h2 id="${secao.id}">`;
  return t.corpo.replace(marca, () => `<div class="guia-acoes"></div>\n${marca}`);
}

function mainDoTexto(textos, i) {
  const t = textos[i];
  const sumario = t.titulos
    .filter((x) => x.n === 2)
    .map((x) => `              <li><a href="#${x.id}">${escapar(x.texto)}</a></li>`)
    .join("\n");
  return `    <main id="conteudo" class="aula">
      <p class="so-leitor" id="aviso-copiar" role="status"></p>
      <header class="faixa">
${migalhas(t)}
        <p class="faixa__numero">${escapar(t.tema)}</p>
        <h1>${escapar(t.titulo)}</h1>
        <p class="faixa__resumo">${escapar(t.resumo)}</p>
        <p class="faixa__meta"><span>${tempo(t.minutos)} de leitura</span> <span>${exercicios(t.respostas)}</span></p>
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

        <article class="guia-corpo texto">
${comAcoes(t)}

          <p class="atualizado">Atualizado em <time datetime="${t.atualizadoEm}">${dataBr(t.atualizadoEm)}</time></p>
        ${passar(textos, i)}
        </article>
      </div>
    </main>`;
}

/* O que a busca da lista procura além do que o cartão mostra: o título inteiro e os assuntos do texto. */
const assuntos = (t) =>
  [
    t.titulo,
    ...t.titulos
      .filter((x) => !EXERCICIO.test(x.texto) && !["exercicios-resolvidos", "para-fazer-hoje", "onde-encontrar"].includes(x.id))
      .map((x) => x.texto),
  ].join(" · ");

function mainDaLista(b) {
  const temas = b.temas
    .map(
      (t) => `      <section class="tema" aria-labelledby="${t.id}">
        <h2 id="${t.id}">${escapar(t.nome)}</h2>
        <ul class="cartoes">
${t.textos
  .map(
    (x) => `          <li class="cartao" data-busca="${escapar(assuntos(x))}">
            <div>
              <h3><a href="${BASE}/${x.slug}">${escapar(x.nome)}</a></h3>
              <p>${escapar(x.resumo)}</p>
              <p class="cartao__meta"><span>${tempo(x.minutos)} de leitura</span> <span>${plural(x.respostas, "exercício", "exercícios")}</span></p>
            </div>
          </li>`,
  )
  .join("\n")}
        </ul>
      </section>`,
    )
    .join("\n");
  return `    <main id="conteudo">
      <header class="faixa">
${migalhas()}
        <h1>${escapar(b.titulo)}</h1>
        <p class="faixa__resumo">${escapar(b.resumo)}</p>
        <p class="faixa__meta"><span>${b.textos.length} textos</span> <span>${exercicios(b.textos.reduce((s, t) => s + t.respostas, 0))}</span></p>
      </header>
      <form class="busca" role="search">
        <label for="busca">Buscar na Biblioteca</label>
        <input type="search" id="busca" name="q" autocomplete="off" />
        <p id="busca-estado" role="status"></p>
        <noscript><p>A busca precisa de JavaScript. Todos os textos estão na lista abaixo.</p></noscript>
      </form>
      <nav class="temas" aria-label="Temas">
        <ul>
${b.temas.map((t) => `          <li><a href="#${t.id}">${escapar(t.nome)}</a></li>`).join("\n")}
        </ul>
      </nav>
${temas}
    </main>`;
}

/* As saídas para o exportar-copias. `menu` são os itens de paginas/navegacao.json. */
export function paginasDaBiblioteca(b, menu) {
  if (!b) return [];
  const comum = { origem: ORIGEM, atual: "/resources", menu, estilos: ESTILO };
  return [
    {
      arquivo: "index.html",
      texto: pagina({
        ...comum,
        titulo: b.titulo,
        descricao: b.resumo,
        caminho: BASE,
        tipo: "website",
        main: mainDaLista(b),
        scripts: '    <script src="/trilha/biblioteca.js" defer></script>\n',
      }),
    },
    ...b.textos.map((t, i) => ({
      arquivo: `${t.slug}/index.html`,
      texto: pagina({
        ...comum,
        titulo: t.titulo,
        descricao: t.resumo,
        caminho: `${BASE}/${t.slug}`,
        tipo: "article",
        main: mainDoTexto(b.textos, i),
      }),
    })),
  ];
}

/* O convite na página /resources do site. */
export const resumoDaBiblioteca = (b) => ({
  titulo: b.titulo,
  resumo: b.resumo,
  caminho: BASE,
  total: b.textos.length,
  temas: b.temas.map((t) => ({ nome: t.nome, caminho: `${BASE}#${t.id}` })),
});

export const enderecosDaBiblioteca = (b) => [BASE, ...b.textos.map((t) => `${BASE}/${t.slug}`)];

/* Fim de biblioteca.mjs */
