/* guias.mjs — monta as páginas dos guias de carreira (career/guias/) a partir de content/career/guias/.
 *
 * Os guias são páginas prontas do site, e não um recurso da API: /v1 e os schemas publicados não mudam.
 * O molde é o detalhe.html do career: CSP, ícones, estilos, cabeçalho e rodapé saem dele, com os caminhos trocados
 * de ./ para ../. Assim, uma mudança no cabeçalho chega aos guias na próxima geração, e `copias:conferir` avisa antes.
 */
import fs from "node:fs";
import path from "node:path";
import { escapar, paraHtml, slugDe, textoDe } from "./markdown-guia.mjs";

export const URL_GUIAS = "https://douglasabnovato.github.io/career/guias/";
const PALAVRAS_POR_MINUTO = 200;
const TITULO_AREA = "Guias de carreira";
const RESUMO_AREA = "Textos curtos para fazer hoje: cada guia tem o passo a passo e exercícios com resposta.";

/* Lê um guia do disco e devolve título, partes em HTML e as seções do índice de busca. */
export function montarGuia(meta, lerParte) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(meta.slug)) throw new Error(`guia com slug inválido: ${meta.slug}`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.atualizadoEm)) throw new Error(`${meta.slug}: atualizadoEm deve ser AAAA-MM-DD`);
  const usados = new Set();
  const unico = (base) => {
    let id = base;
    for (let n = 2; usados.has(id); n++) id = `${base}-${n}`;
    usados.add(id);
    return id;
  };
  let tituloDoGuia = "";
  const secoes = [];

  const arquivos = meta.partes.map((p) => p.arquivo);
  const partes = meta.partes.map(({ arquivo, rotulo }, indice) => {
    const md = lerParte(arquivo);
    const nome = arquivo.replace(/\.md$/, "");
    const idParte = unico(slugDe(rotulo));
    const semCodigo = md.replace(/^```[\s\S]*?^```/gm, "");
    /* Um arquivo com mais de um "#" tem capítulos: eles viram h3 e empurram o resto um nível. */
    const capitulos = (semCodigo.match(/^# /gm) ?? []).length > 1;
    let primeiro = true;
    let noCapitulo = !meta.niveisSeguidos;
    const titulos = [];
    const corpo = paraHtml(md, {
      respostas: nome === "exercicios",
      modelos: idParte === "modelos-para-copiar",
      titulo(nivel, texto) {
        if (primeiro) {
          primeiro = false;
          if (nivel !== 1) throw new Error(`${meta.slug}/${arquivo}: o primeiro título deve ser "# "`);
          if (indice === 0) tituloDoGuia = texto;
          return null;
        }
        /* Com niveisSeguidos, o que vem antes do 1º capítulo fica no nível dele: nenhum título pula de h2 para h4. */
        if (nivel === 1) noCapitulo = true;
        const n = Math.min(nivel + (capitulos && noCapitulo ? 2 : 1), 6);
        const id = unico(`${indice === 0 ? "" : `${nome}-`}${slugDe(texto)}`);
        titulos.push({ id, texto, n });
        return { tag: `h${n}`, id };
      },
    });
    /* Índice de busca: um trecho por título, com o texto que vem até o próximo. */
    const pedacos = corpo.split(/(?=<h[3-6] id=")/);
    for (const p of pedacos) {
      const m = /^<h[3-6] id="([^"]+)">(.*?)<\/h[3-6]>/.exec(p);
      const texto = textoDe(m ? p.slice(m[0].length) : p);
      if (m || texto) secoes.push({ id: m ? m[1] : idParte, titulo: m ? textoDe(m[2]) : rotulo, texto });
    }
    return { arquivo, id: idParte, rotulo, corpo, titulos, respostas: (corpo.match(/<details class="guia-resposta">/g) ?? []).length };
  });

  const palavras = secoes.reduce((t, s) => t + s.texto.split(/\s+/).length, 0);
  return { ...meta, titulo: tituloDoGuia, arquivos, partes, secoes, minutos: Math.max(1, Math.round(palavras / PALAVRAS_POR_MINUTO)) };
}

export function carregarGuias(content) {
  const pasta = path.join(content, "career/guias");
  if (!fs.existsSync(pasta)) return [];
  const lista = JSON.parse(fs.readFileSync(path.join(pasta, "guias.json"), "utf8"));
  if (new Set(lista.map((g) => g.slug)).size !== lista.length) throw new Error("guias.json: slug repetido");
  return lista.map((meta) => {
    const ler = (arquivo) => fs.readFileSync(path.join(pasta, meta.slug, arquivo), "utf8");
    /* Dados para baixar: ficam ao lado das páginas, e por isso o nome não pode se repetir entre guias. */
    const dados = (meta.dados ?? []).map((nome) => {
      if (!/^[a-z0-9-]+\.csv$/.test(nome)) throw new Error(`${meta.slug}: arquivo de dados inválido: ${nome}`);
      return { nome, texto: ler(nome) };
    });
    return { ...montarGuia(meta, ler), dados };
  });
}

/* Troca exatamente uma ocorrência; se o detalhe.html mudou de forma, a geração para em vez de sair errada. */
function trocar(html, de, para, nome) {
  const achados = html.match(new RegExp(de.source, `${de.flags.replace("g", "")}g`)) ?? [];
  if (achados.length !== 1) throw new Error(`molde dos guias: esperava 1 "${nome}" no detalhe.html, achei ${achados.length}`);
  return html.replace(de, () => para);
}

function pagina(molde, { titulo, descricao, url, tipo, main }) {
  let h = molde.replace(/\r\n/g, "\n");
  const t = escapar(titulo);
  const d = escapar(descricao);
  h = trocar(h, /<title>[^<]*<\/title>/, `<title>${t} | Career | learnTECH</title>`, "title");
  h = trocar(h, /<meta\s+name="description"\s+content="[^"]*"\s*\/>/, `<meta name="description" content="${d}" />`, "description");
  h = trocar(h, /(?:<!--(?:(?!-->)[\s\S])*-->\s*)?<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`, "canonical");
  h = trocar(h, /<meta property="og:type"[^>]*>/, `<meta property="og:type" content="${tipo}" />`, "og:type");
  h = trocar(h, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${t} | Career | learnTECH" />`, "og:title");
  h = trocar(
    h,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${d}" />`,
    "og:desc",
  );
  h = trocar(h, /<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`, "og:url");
  /* O pedido adiantado do JSON e os módulos do detalhe não servem aqui. */
  h = trocar(h, /(?:<!--(?:(?!-->)[\s\S])*-->\s*)?<script src="\.\/js\/preload-detalhe\.js"><\/script>\n\s*/, "", "preload-detalhe");
  h = h.replace(/ *<link rel="modulepreload"[^>]*>\n/g, "");
  h = trocar(
    h,
    /<link rel="stylesheet" href="\.\/css\/detalhe\.css" \/>/,
    '<link rel="stylesheet" href="./css/detalhe.css" />\n    <link rel="stylesheet" href="./css/guias.css" />',
    "detalhe.css",
  );
  h = trocar(
    h,
    /<a href="\.\/guias\/" class="nav-link">/,
    `<a href="./guias/" class="nav-link active"${tipo === "website" ? ' aria-current="page"' : ""}>`,
    "menu Guias",
  );
  h = trocar(h, /<main id="main-content"[\s\S]*<\/main>/, main, "main");
  h = trocar(
    h,
    /<script type="module" src="\.\/js\/detalhe\.js"><\/script>/,
    '<script type="module" src="./js/guias.js"></script>',
    "detalhe.js",
  );
  h = h
    .replace(/(href|src)="\.\/guias\/"/g, '$1="./"')
    .replace(/(href|src)="\.\/(?=[^"])/g, '$1="../')
    .replace(/href="\.\/" class="logo"/, 'href="../" class="logo"');
  return h.replace(
    "<!doctype html>\n",
    "<!doctype html>\n<!-- GERADO por learntech-content (npm run copias) a partir de content/career/guias/. Não edite à mão. -->\n",
  );
}

const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
const dataBr = (iso) => iso.split("-").reverse().join("/");

function mainDoGuia(g) {
  const respostas = g.partes.reduce((t, p) => t + p.respostas, 0);
  const sumario = g.partes
    .map(
      (p) => `              <li>
                <a href="#${p.id}">${escapar(p.rotulo)}</a>
                <ul>
${p.titulos
  .filter((t) => t.n <= 4)
  .map((t) => `                  <li class="guia-sumario__n${t.n}"><a href="#${t.id}">${escapar(t.texto.replace(/[`*]/g, ""))}</a></li>`)
  .join("\n")}
                </ul>
              </li>`,
    )
    .join("\n");
  const partes = g.partes
    .map(
      (p) => `          <section class="guia-parte" aria-labelledby="${p.id}">
            <h2 id="${p.id}">${escapar(p.rotulo)}</h2>${p.respostas ? '\n            <div class="guia-acoes"></div>' : ""}
${p.corpo}
          </section>`,
    )
    .join("\n\n");
  return `<main id="main-content" class="detalhe-page">
      <div class="container guia-container" data-guia="${g.slug}">
        <p class="sr-only" id="guia-aviso" role="status"></p>
        <a href="./guias/" class="detalhe-voltar">
          <i class="bx bx-arrow-back" aria-hidden="true"></i>
          <span>Todos os guias</span>
        </a>

        <header class="guia-cabecalho">
          <p class="detalhe-tipo">Guia de carreira</p>
          <h1 class="detalhe-titulo">${escapar(g.titulo)}</h1>
          <p class="guia-resumo">${escapar(g.resumo)}</p>
          <p class="guia-meta"><span class="badge">${escapar(g.categoria)}</span> <span>${g.minutos} min de leitura</span>${respostas ? ` <span>${plural(respostas, "exercício com resposta", "exercícios com resposta")}</span>` : ""}</p>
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
${partes}

          <p class="detalhe-atualizado">Atualizado em <time datetime="${g.atualizadoEm}">${dataBr(g.atualizadoEm)}</time></p>
          </article>
        </div>
      </div>
    </main>`;
}

function mainDaArea(guias) {
  const cards = guias
    .map(
      (g) => `          <li>
            <a class="card guia-card" href="./guias/${g.slug}.html">
              <span class="card-content">
                <span class="badge">${escapar(g.categoria)}</span>
                <strong class="title">${escapar(g.titulo)}</strong>
                <span class="guia-card__resumo">${escapar(g.resumo)}</span>
                <span class="guia-card__meta">${g.minutos} min de leitura</span>
              </span>
            </a>
          </li>`,
    )
    .join("\n");
  return `<main id="main-content" class="detalhe-page">
      <div class="container guia-container" data-guias>
        <header class="guia-cabecalho">
          <h1 class="detalhe-titulo">${TITULO_AREA}</h1>
          <p class="guia-resumo">${RESUMO_AREA}</p>
        </header>

        <form class="guia-busca" role="search">
          <label for="busca-guias">Buscar nos guias</label>
          <input type="search" id="busca-guias" name="q" autocomplete="off" placeholder="Ex.: currículo" />
          <noscript><p>A busca precisa de JavaScript. Os guias estão todos na lista abaixo.</p></noscript>
          <p class="guia-busca__estado" id="busca-estado" role="status"></p>
        </form>

        <ol class="guia-resultados" id="busca-resultados" aria-label="Resultados da busca" hidden></ol>

        <h2 class="sr-only" id="titulo-lista">Todos os guias</h2>
        <ul class="box-projects guia-lista" id="lista-guias" aria-labelledby="titulo-lista">
${cards}
        </ul>
      </div>
    </main>`;
}

/* As saídas para o exportar-copias: a área, uma página por guia e o índice da busca. */
export function paginasDosGuias(guias, molde) {
  if (!guias.length) return [];
  /* O caminho ./guias/ vira ./ na página pronta: os guias moram dentro da pasta. */
  const noLugar = (html) => html.replace(/(href)="\.\.\/guias\/(?=[a-z])/g, '$1="./');
  const dados = guias.flatMap((g) => g.dados ?? []);
  if (new Set(dados.map((d) => d.nome)).size !== dados.length) throw new Error("guias: arquivo de dados com nome repetido");
  const busca = guias.map(({ slug, titulo, secoes }) => ({ slug, titulo, secoes }));
  return [
    {
      arquivo: "guias/index.html",
      texto: noLugar(
        pagina(molde, { titulo: TITULO_AREA, descricao: RESUMO_AREA, url: URL_GUIAS, tipo: "website", main: mainDaArea(guias) }),
      ),
    },
    ...guias.map((g) => ({
      arquivo: `guias/${g.slug}.html`,
      texto: noLugar(
        pagina(molde, { titulo: g.titulo, descricao: g.resumo, url: `${URL_GUIAS}${g.slug}.html`, tipo: "article", main: mainDoGuia(g) }),
      ),
    })),
    ...dados.map((d) => ({ arquivo: `guias/${d.nome}`, texto: d.texto })),
    { arquivo: "guias/busca.json", texto: `${JSON.stringify(busca)}\n` },
  ];
}

/* Fim de guias.mjs */
