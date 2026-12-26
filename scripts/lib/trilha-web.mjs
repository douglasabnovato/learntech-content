/* trilha-web.mjs — monta as páginas da trilha "Fundamentos da web" (learn-tech/public/fundamentos-da-web/) a partir de
 * content/learn-tech/fundamentos-da-web/.
 *
 * São páginas prontas do site, como os guias do career, e não um recurso da API: /v1 e os schemas não mudam.
 * Cada aula tem duas páginas: o texto (Markdown convertido por markdown-guia.mjs) e a demonstração, que em content/
 * abre com dois cliques e aqui ganha o cabeçalho, o rodapé e os endereços do site. comum/ e exemplo/ vão como estão.
 * Os endereços saem todos a partir da raiz: assim a página funciona com e sem a barra no fim.
 * O estilo (public/trilha/pagina.css) e os botões (public/trilha/pagina.js) são do learn-tech, e não gerados.
 */
import fs from "node:fs";
import path from "node:path";
import { montarGuia } from "./guias.mjs";
import { escapar } from "./markdown-guia.mjs";

export const BASE = "/fundamentos-da-web";
const SITE = "https://learn-tech-pied.vercel.app";
const PASTA = "learn-tech/fundamentos-da-web";
const GERADO = "GERADO por learntech-content (npm run copias) a partir de content/learn-tech/fundamentos-da-web/. Não edite à mão.";
const PARTES = [
  { arquivo: "resumo.md", rotulo: "A aula" },
  { arquivo: "exemplo.md", rotulo: "Exemplo" },
  { arquivo: "usos-praticos.md", rotulo: "Usos práticos e fontes" },
  { arquivo: "exercicios.md", rotulo: "Exercícios resolvidos" },
];

const arquivosDe = (pasta) =>
  fs.existsSync(pasta)
    ? fs.readdirSync(pasta, { recursive: true, withFileTypes: true }).flatMap((e) => {
        if (!e.isFile()) return [];
        const inteiro = path.join(e.parentPath, e.name);
        return [
          { nome: path.relative(pasta, inteiro).replaceAll("\\", "/"), texto: fs.readFileSync(inteiro, "utf8").replace(/\r\n/g, "\n") },
        ];
      })
    : [];

function um(html, padrao, nome) {
  const achados = [...html.matchAll(new RegExp(padrao.source, "g"))];
  if (achados.length !== 1) throw new Error(`demonstração: esperava 1 ${nome}, achei ${achados.length}`);
  return achados[0][1];
}

/* As peças de uma demonstração escrita para abrir sem servidor. */
export function lerDemonstracao(html, slug) {
  const onde = new URL(`${SITE}${BASE}/${slug}/demonstracao/index.html`);
  /* Só dentro de etiquetas de verdade: o HTML de exemplo (<textarea>, <template>) e o código dos scripts ficam como estão. */
  const noSite = (trecho) =>
    trecho.replace(/<(textarea|template)[\s\S]*?<\/\1>|(<script>)([\s\S]*?)(?=<\/script>)|<[a-z][^>]*>/g, (tudo, _t, script, codigo) => {
      if (script) return script + codigo.replaceAll("`../../${", `\`${BASE}/\${`).replaceAll("/demonstracao/index.html`", "/demonstracao`");
      if (tudo.includes("\n") || /^<(textarea|template)/.test(tudo)) return tudo;
      return tudo.replace(/\b(href|src)="([^"#][^"]*)"/g, (igual, atributo, alvo) => {
        if (/^[a-z]+:/i.test(alvo)) return igual;
        return `${atributo}="${new URL(alvo, onde).pathname.replace(/\/demonstracao\/index\.html$/, "/demonstracao")}"`;
      });
    });
  const corpo = um(html, /<body>\n([\s\S]*?)<\/body>/, "<body>");
  const main = um(corpo, /<main>\n([\s\S]*?)<\/main>/, "<main>");
  const aulas = um(main, /( *<nav class="aulas"[\s\S]*?<\/nav>\n)/, 'nav "aulas"');
  return {
    titulo: um(main, /<h1>([^<]+)<\/h1>/, "<h1>"),
    descricao: um(html, /<meta name="description" content="([^"]+)">/, "description"),
    estilos: noSite(
      um(html, /((?:<link rel="stylesheet"[^>]*>\n)+)/, "bloco de estilos") + (html.match(/<style>[\s\S]*?<\/style>\n/)?.[0] ?? ""),
    ),
    main: noSite(main.replace(aulas, "")),
    scripts: noSite(corpo.slice(corpo.indexOf("</main>") + "</main>".length).trimStart()),
  };
}

export function carregarTrilha(content) {
  const pasta = path.join(content, PASTA);
  if (!fs.existsSync(pasta)) return null;
  const trilha = JSON.parse(fs.readFileSync(path.join(pasta, "trilha.json"), "utf8"));
  const slugs = trilha.aulas.map((a) => a.slug);
  if (new Set(slugs).size !== slugs.length) throw new Error("trilha.json: slug repetido");
  const aulas = trilha.aulas.map((meta) => {
    const ler = (arquivo) => fs.readFileSync(path.join(pasta, meta.slug, arquivo), "utf8");
    const partes = PARTES.filter((p) => p.arquivo !== "exemplo.md" || fs.existsSync(path.join(pasta, meta.slug, p.arquivo)));
    const aula = montarGuia({ ...meta, partes, atualizadoEm: trilha.atualizadoEm, niveisSeguidos: true }, ler);
    return {
      ...aula,
      demonstracao: lerDemonstracao(ler("demonstracao/index.html").replace(/\r\n/g, "\n"), meta.slug),
      arquivos: arquivosDe(path.join(pasta, meta.slug)).filter(
        (a) => /^(demonstracao|exemplo)\//.test(a.nome) && a.nome !== "demonstracao/index.html",
      ),
    };
  });
  const minutos = aulas.reduce((t, a) => t + a.minutos, 0);
  return { ...trilha, aulas, minutos, comum: arquivosDe(path.join(pasta, "comum")) };
}

const RODAPE = [
  ["/programs", "Programas"],
  ["/trilhas", "Trilhas"],
  ["/conheca", "Conheça o learnTECH"],
  ["/terms", "Termos de uso"],
  ["/privacy", "Política de Privacidade"],
];

function pagina({ titulo, descricao, caminho, tipo, menu, estilos = "", main, scripts = "" }) {
  const t = `${escapar(titulo)} | learnTECH`;
  const d = escapar(descricao);
  const itens = menu
    .map(
      ({ path: destino, name }) =>
        `<li><a href="${destino}"${destino === "/trilhas" ? ' aria-current="true"' : ""}>${escapar(name)}</a></li>`,
    )
    .join("\n          ");
  return `<!doctype html>
<!-- ${GERADO} -->
<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${t}</title>
    <meta name="description" content="${d}" />
    <link rel="canonical" href="${SITE}${caminho}" />
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
    <meta name="theme-color" content="#075985" />
    <meta property="og:type" content="${tipo}" />
    <meta property="og:site_name" content="learnTECH" />
    <meta property="og:title" content="${t}" />
    <meta property="og:description" content="${d}" />
    <meta property="og:url" content="${SITE}${caminho}" />
    <meta property="og:image" content="${SITE}/og-image.png" />
    <meta property="og:locale" content="pt_BR" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="preload" href="/trilha/inter-latin.woff2" as="font" type="font/woff2" crossorigin />
${estilos}<link rel="stylesheet" href="/trilha/pagina.css" />
  </head>
  <body>
    <a class="pular-conteudo" href="#conteudo">Pular para o conteúdo</a>
    <header class="topo">
      <a class="marca" href="/"><img src="/trilha/logo.svg" alt="" width="32" height="32" /><span>Learn TECH</span></a>
      <nav class="menu-largo" aria-label="Principal">
        <ul>
          ${itens}
        </ul>
      </nav>
      <details class="menu-curto">
        <summary>Menu</summary>
        <nav aria-label="Principal">
        <ul>
          ${itens}
        </ul>
        </nav>
      </details>
    </header>
${main}
    <footer class="rodape">
      <nav aria-label="Rodapé">
        <ul>
          ${RODAPE.map(([destino, nome]) => `<li><a href="${destino}">${nome}</a></li>`).join("\n          ")}
        </ul>
      </nav>
      <p>Learn TECH. Todos os direitos reservados.</p>
    </footer>
${scripts}    <script src="/trilha/pagina.js" defer></script>
  </body>
</html>
`;
}

const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
const dataBr = (iso) => iso.split("-").reverse().join("/");
const tempo = (min) => (min < 60 ? `${min} min` : `${Math.floor(min / 60)} h${min % 60 ? ` ${min % 60} min` : ""}`);

const migalhas = (trilha, aula) => `        <nav class="migalhas" aria-label="Você está em">
          <ol>
            <li><a href="/trilhas">Trilhas</a></li>
            <li>${aula ? `<a href="${BASE}">${escapar(trilha.titulo)}</a>` : `<span aria-current="page">${escapar(trilha.titulo)}</span>`}</li>${aula ? `\n            <li>${aula}</li>` : ""}
          </ol>
        </nav>`;

/* Anterior e próxima, na ordem da trilha. */
function passar(trilha, i, fim) {
  const [antes, depois] = [trilha.aulas[i - 1], trilha.aulas[i + 1]];
  const link = (a, classe, rotulo) => `<a class="${classe}" href="${BASE}/${a.slug}${fim}"><span>${rotulo}</span> ${escapar(a.nome)}</a>`;
  return `<nav class="passar" aria-label="Outras aulas">
          ${antes ? link(antes, "passar__antes", "Anterior:") : ""}
          ${depois ? link(depois, "passar__depois", "Próxima:") : `<a class="passar__depois" href="${BASE}"><span>Fim da trilha:</span> ver todas as aulas</a>`}
        </nav>`;
}

/* O botão de baixar só no arquivo que o texto manda baixar: o nome dele é o texto do link. */
const comDownload = (html) => html.replace(/<a href="(\/[^"]+\/exemplo\/([\w.-]+))">(?=\2<)/g, '<a href="$1" download>');

function mainDaAula(trilha, a, i) {
  const respostas = a.partes.reduce((t, p) => t + (p.arquivo === "exercicios.md" ? p.respostas : 0), 0);
  const sumario = a.partes
    .map(
      (p) => `              <li>
                <a href="#${p.id}">${escapar(p.rotulo)}</a>${
                  p.titulos.length
                    ? `
                <ul>
${p.titulos
  .filter((t) => t.n <= 3 || p.arquivo === "exercicios.md")
  .map((t) => `                  <li class="guia-sumario__n${t.n}"><a href="#${t.id}">${escapar(t.texto.replace(/[`*]/g, ""))}</a></li>`)
  .join("\n")}
                </ul>`
                    : ""
                }
              </li>`,
    )
    .join("\n");
  const partes = a.partes
    .map(
      (p) => `          <section class="guia-parte" aria-labelledby="${p.id}">
            <h2 id="${p.id}">${escapar(p.rotulo)}</h2>${p.arquivo === "exercicios.md" ? '\n            <div class="guia-acoes"></div>' : ""}
${p.arquivo === "exemplo.md" ? comDownload(p.corpo) : p.corpo}
          </section>`,
    )
    .join("\n\n");
  return `    <main id="conteudo" class="aula">
      <p class="so-leitor" id="aviso-copiar" role="status"></p>
      <header class="faixa">
${migalhas(trilha, `<span aria-current="page">${escapar(a.nome)}</span>`)}
        <p class="faixa__numero">Aula ${i + 1} de ${trilha.aulas.length}</p>
        <h1>${escapar(a.titulo)}</h1>
        <p class="faixa__resumo">${escapar(a.resumo)}</p>
        <p class="faixa__meta"><span>${tempo(a.minutos)} de leitura</span> <span>${plural(respostas, "exercício com resposta", "exercícios com resposta")}</span></p>
        <p><a class="botao-forte" href="${BASE}/${a.slug}/demonstracao">Abrir a demonstração</a></p>
        <p class="faixa__dica">${a.demonstracao.descricao}</p>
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

          <p class="atualizado">Atualizado em <time datetime="${a.atualizadoEm}">${dataBr(a.atualizadoEm)}</time></p>
        ${passar(trilha, i, "")}
        </article>
      </div>
    </main>`;
}

function mainDaDemonstracao(trilha, a, i) {
  return `    <main id="conteudo" class="demonstracao">
${migalhas(trilha, `<a href="${BASE}/${a.slug}">${escapar(a.nome)}</a>`)}
${a.demonstracao.main}
        <p><a class="botao-forte" href="${BASE}/${a.slug}">Ler a aula: ${escapar(a.nome)}</a></p>
        ${passar(trilha, i, "/demonstracao")}
    </main>`;
}

function mainDaTrilha(trilha) {
  const cards = trilha.aulas
    .map(
      (a, i) => `          <li class="cartao">
            <span class="cartao__numero" aria-hidden="true">${i + 1}</span>
            <div>
              <h2><a href="${BASE}/${a.slug}">${escapar(a.nome)}</a></h2>
              <p>${escapar(a.resumo)}</p>
              <p class="cartao__meta"><span>${tempo(a.minutos)} de leitura</span> <a href="${BASE}/${a.slug}/demonstracao">Demonstração: ${a.demonstracao.titulo}</a></p>
            </div>
          </li>`,
    )
    .join("\n");
  return `    <main id="conteudo">
      <header class="faixa">
${migalhas(trilha)}
        <h1>${escapar(trilha.titulo)}</h1>
        <p class="faixa__resumo">${escapar(trilha.resumo)}</p>
        <p class="faixa__meta"><span>${trilha.aulas.length} aulas</span> <span>${tempo(trilha.minutos)} de leitura</span></p>
        <p><a class="botao-forte" href="${BASE}/${trilha.aulas[0].slug}">Começar pela primeira aula</a></p>
      </header>
      <ol class="cartoes">
${cards}
      </ol>
    </main>`;
}

/* As saídas para o exportar-copias. `menu` são os itens de paginas/navegacao.json. */
export function paginasDaTrilha(trilha, menu) {
  if (!trilha) return [];
  const comAviso = (nome, texto) => (nome.endsWith(".js") || nome.endsWith(".css") ? `/* ${GERADO} */\n${texto}` : texto);
  return [
    {
      arquivo: "index.html",
      texto: pagina({ titulo: trilha.titulo, descricao: trilha.resumo, caminho: BASE, tipo: "website", menu, main: mainDaTrilha(trilha) }),
    },
    ...trilha.comum.map((a) => ({ arquivo: `comum/${a.nome}`, texto: comAviso(a.nome, a.texto) })),
    ...trilha.aulas.flatMap((a, i) => [
      {
        arquivo: `${a.slug}/index.html`,
        texto: pagina({
          titulo: a.titulo,
          descricao: a.resumo,
          caminho: `${BASE}/${a.slug}`,
          tipo: "article",
          menu,
          main: mainDaAula(trilha, a, i),
        }),
      },
      {
        arquivo: `${a.slug}/demonstracao/index.html`,
        texto: pagina({
          titulo: a.demonstracao.titulo,
          descricao: a.demonstracao.descricao,
          caminho: `${BASE}/${a.slug}/demonstracao`,
          tipo: "article",
          menu,
          /* A tela só aparece com a cena já desenhada. Onde o navegador não conhece "expect", ela aparece antes, como sempre. */
          estilos: `<link rel="expect" href="#cena-pronta" blocking="render" />\n${a.demonstracao.estilos}`,
          main: mainDaDemonstracao(trilha, a, i),
          scripts: `${a.demonstracao.scripts}<div id="cena-pronta" hidden></div>\n`,
        }),
      },
      /* O exemplo é código para a pessoa ler e baixar: vai sem aviso no topo. */
      ...a.arquivos.map((x) => ({
        arquivo: `${a.slug}/${x.nome}`,
        texto: x.nome.startsWith("exemplo/") ? x.texto : comAviso(x.nome, x.texto),
      })),
    ]),
  ];
}

/* O cartão da trilha na página /trilhas do site. */
export const resumoDaTrilha = (trilha) => ({
  titulo: trilha.titulo,
  resumo: trilha.resumo,
  tempo: tempo(trilha.minutos),
  caminho: BASE,
  aulas: trilha.aulas.map((a) => ({ nome: a.nome, caminho: `${BASE}/${a.slug}` })),
});

export const enderecosDaTrilha = (trilha) => [
  BASE,
  ...trilha.aulas.flatMap((a) => [`${BASE}/${a.slug}`, `${BASE}/${a.slug}/demonstracao`]),
];

/* Fim de trilha-web.mjs */
