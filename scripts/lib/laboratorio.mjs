/* laboratorio.mjs — monta as páginas do Laboratório (learn-tech/public/laboratorio/) a partir de content/learn-tech/laboratorio/.
 *
 * São páginas prontas do site, como a trilha e a Biblioteca, e não um recurso da API: /v1 e os schemas não mudam.
 * Cada demonstração em content/ abre com dois cliques, sem servidor. Aqui ela ganha o cabeçalho, o rodapé e os endereços
 * do site. Uma por página: assim os nomes globais dos motores não se encontram.
 * O pagina.css vem depois do estilo da demonstração, para o cabeçalho e o rodapé ficarem iguais aos das outras páginas.
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { escapar, slugDe } from "./markdown-guia.mjs";
import { avisoDeGerado, pagina, plural } from "./pagina-learntech.mjs";
import { um } from "./trilha-web.mjs";

export const BASE = "/laboratorio";
const ORIGEM = "content/learn-tech/laboratorio/";

/* Roda o motor fora da página, só para saber as cenas. O limite pega o laço sem fim, e conta tempo de relógio: um motor
   que carrega em 0,2 s levou 2,9 s com a máquina ocupada, e 5 s ficavam perto demais. */
function cenasDe(codigos, motor, slug) {
  const contexto = vm.createContext({});
  for (const c of codigos) vm.runInContext(c, contexto, { timeout: 30_000 });
  const m = contexto[motor];
  if (!m?.cenas?.length) throw new Error(`${slug}: o motor "${motor}" não tem cenas`);
  return m.cenas.map((nome) => {
    const { titulo, fotos } = m.rodar(nome);
    return { nome, titulo, passos: fotos.length };
  });
}

/* O que uma demonstração pode carregar: só arquivo da própria pasta, na forma exata, depois do </main>. Vale para a página
   inteira, e antes de rodar qualquer código. Devolve os nomes, na ordem. */
export function scriptsDe(html, slug, arquivos) {
  const recusar = (o) => {
    throw new Error(`${slug}: ${o}`);
  };
  const nomes = [];
  for (const { index } of html.matchAll(/<\s*script/gi)) {
    const nome = /^<script src="([a-z0-9-]+\.js)"><\/script>/.exec(html.slice(index))?.[1];
    if (!nome) recusar(`script fora da forma aceita: ${html.slice(index, index + 60)}`);
    if (index < html.indexOf("</main>")) recusar(`script antes do fim do <main>: ${nome}`);
    if (!arquivos.includes(nome)) recusar(`script fora da pasta: ${nome}`);
    nomes.push(nome);
  }
  const etiquetas = html.match(/<[a-z][^>]*>/gi) ?? [];
  for (const e of etiquetas) {
    if (/[\s"'/]on[a-z]+\s*=/i.test(e)) recusar(`evento escrito na etiqueta: ${e}`);
    if (/^<(iframe|object|embed|base|link|form)\b/i.test(e)) recusar(`etiqueta que não entra: ${e}`);
    /* Uma letra escrita como código (&#115;) esconderia um endereço javascript: da conferência abaixo. */
    if (/&(#|tab;|newline;|colon;)/i.test(e)) recusar(`letra escrita como código na etiqueta: ${e}`);
    if (/^<meta[^>]*http-equiv/i.test(e)) recusar(`etiqueta que não entra: ${e}`);
  }
  /* O navegador apaga o tab e a quebra de linha de dentro do endereço, e a conferência também. */
  if (/javascript\s*:/i.test(html.replace(/[\t\n\r]/g, ""))) recusar("endereço javascript:");
  if (nomes.length !== arquivos.length || new Set(nomes).size !== nomes.length) recusar("cada arquivo da pasta entra uma vez na página");
  return nomes;
}

export function lerPagina(html, slug, arquivos) {
  const nomes = scriptsDe(html, slug, arquivos);
  const corpo = um(html, /<body>\n([\s\S]*?)<\/body>/, "<body>");
  return {
    titulo: um(html, /<h1>([^<]+)<\/h1>/, "<h1>"),
    descricao: um(html, /<meta name="description" content="([^"]+)">/, "description"),
    estilos: `<style>${um(html, /<style>([\s\S]*?)<\/style>/, "<style>")}</style>\n`,
    main: um(corpo, /<main>\n([\s\S]*?)<\/main>/, "<main>"),
    scripts: nomes.map((nome) => `<script src="${BASE}/${slug}/${nome}"></script>\n`).join(""),
    /* pagina.js liga os botões e precisa da tela. O resto é o motor. */
    motores: nomes.filter((nome) => nome !== "pagina.js"),
  };
}

export function carregarLaboratorio(content) {
  const pasta = path.join(content, "learn-tech/laboratorio");
  if (!fs.existsSync(pasta)) return null;
  const lista = JSON.parse(fs.readFileSync(path.join(pasta, "laboratorio.json"), "utf8"));
  const temas = lista.temas.map((t) => ({
    nome: t.nome,
    id: slugDe(t.nome),
    demonstracoes: t.demonstracoes.map((meta) => {
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(meta.slug)) throw new Error(`demonstração com slug inválido: ${meta.slug}`);
      const ler = (nome) => fs.readFileSync(path.join(pasta, meta.slug, nome), "utf8").replace(/\r\n/g, "\n");
      const nomes = fs.readdirSync(path.join(pasta, meta.slug)).filter((n) => n !== "index.html");
      const estranho = nomes.find((n) => !/^[a-z0-9-]+\.js$/.test(n));
      if (estranho) throw new Error(`${meta.slug}: arquivo que não vai para o site: ${estranho}`);
      const html = ler("index.html");
      const pronta = lerPagina(html, meta.slug, nomes);
      const arquivos = nomes.map((nome) => ({ nome, texto: ler(nome) }));
      return {
        ...meta,
        tema: t.nome,
        pagina: pronta,
        arquivos,
        cenas: cenasDe(pronta.motores.map(ler), meta.motor, meta.slug),
      };
    }),
  }));
  const demonstracoes = temas.flatMap((t) => t.demonstracoes);
  const slugs = demonstracoes.map((d) => d.slug);
  if (new Set(slugs).size !== slugs.length) throw new Error("laboratorio.json: slug repetido");
  return { ...lista, temas, demonstracoes };
}

const migalhas = (d) => `        <nav class="migalhas" aria-label="Você está em">
          <ol>
            <li><a href="/aprender">Aprender</a></li>
            <li>${d ? `<a href="${BASE}">Laboratório</a>` : '<span aria-current="page">Laboratório</span>'}</li>${d ? `\n            <li><span aria-current="page">${escapar(d.nome)}</span></li>` : ""}
          </ol>
        </nav>`;

/* A demonstração de um capítulo leva de volta ao texto dele. */
const lerOTexto = ({ texto }) =>
  texto
    ? `\n        <p class="ler-o-texto"><a class="botao-forte" href="${texto.caminho}">Ler o capítulo: ${escapar(texto.nome)}</a></p>`
    : "";

function mainDaDemonstracao(todas, i) {
  const [antes, depois] = [todas[i - 1], todas[i + 1]];
  const link = (d, classe, rotulo) => `<a class="${classe}" href="${BASE}/${d.slug}"><span>${rotulo}</span> ${escapar(d.nome)}</a>`;
  return `    <main id="conteudo" class="demonstracao">
${migalhas(todas[i])}
${todas[i].pagina.main}${lerOTexto(todas[i])}
        <nav class="passar" aria-label="Outras demonstrações">
          ${antes ? link(antes, "passar__antes", "Anterior:") : ""}
          ${depois ? link(depois, "passar__depois", "Próxima:") : `<a class="passar__depois" href="${BASE}"><span>Voltar:</span> todas as demonstrações</a>`}
        </nav>
    </main>`;
}

function mainDaLista(l) {
  const temas = l.temas
    .map(
      (t) => `      <section class="tema" aria-labelledby="${t.id}">
        <h2 id="${t.id}">${escapar(t.nome)}</h2>
        <ul class="cartoes">
${t.demonstracoes
  .map(
    (d) => `          <li class="cartao" data-busca="${escapar(d.cenas.map((c) => c.titulo).join(" · "))}">
            <div>
              <h3><a href="${BASE}/${d.slug}">${escapar(d.nome)}</a></h3>
              <p>${escapar(d.resumo)}</p>
              <p class="cartao__meta"><span>${plural(d.cenas.length, "cena", "cenas")}</span></p>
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
        <h1>${escapar(l.titulo)}</h1>
        <p class="faixa__resumo">${escapar(l.resumo)}</p>
        <p class="faixa__meta"><span>${plural(l.demonstracoes.length, "demonstração", "demonstrações")}</span></p>
      </header>
      <form class="busca" role="search">
        <label for="busca">Buscar no Laboratório</label>
        <input type="search" id="busca" name="q" autocomplete="off" />
        <p id="busca-estado" role="status" data-nada="Nenhuma demonstração encontrada" data-um="demonstração encontrada" data-varios="demonstrações encontradas"></p>
        <noscript><p>A busca e as demonstrações precisam de JavaScript.</p></noscript>
      </form>
      <nav class="temas" aria-label="Grupos">
        <ul>
${l.temas.map((t) => `          <li><a href="#${t.id}">${escapar(t.nome)}</a></li>`).join("\n")}
        </ul>
      </nav>
${temas}
    </main>`;
}

/* As saídas para o exportar-copias. `menu` são os itens de paginas/navegacao.json. */
export function paginasDoLaboratorio(l, menu) {
  if (!l) return [];
  const comum = { origem: ORIGEM, atual: "/aprender", menu };
  return [
    {
      arquivo: "index.html",
      texto: pagina({
        ...comum,
        titulo: l.titulo,
        descricao: l.resumo,
        caminho: BASE,
        tipo: "website",
        estilos: '    <link rel="stylesheet" href="/trilha/biblioteca.css" />\n',
        main: mainDaLista(l),
        scripts: '    <script src="/trilha/biblioteca.js" defer></script>\n',
      }),
    },
    ...l.demonstracoes.flatMap((d, i) => [
      {
        arquivo: `${d.slug}/index.html`,
        texto: pagina({
          ...comum,
          titulo: d.pagina.titulo,
          descricao: d.pagina.descricao,
          caminho: `${BASE}/${d.slug}`,
          tipo: "article",
          /* A tela só aparece com a cena já desenhada, como na trilha. */
          estilos: `<link rel="expect" href="#cena-pronta" blocking="render" />\n${d.pagina.estilos}`,
          main: mainDaDemonstracao(l.demonstracoes, i),
          scripts: `${d.pagina.scripts}<div id="cena-pronta" hidden></div>\n`,
        }),
      },
      ...d.arquivos.map((a) => ({ arquivo: `${d.slug}/${a.nome}`, texto: `/* ${avisoDeGerado(ORIGEM)} */\n${a.texto}` })),
    ]),
  ];
}

/* O convite na página /aprender do site. */
export const resumoDoLaboratorio = (l) => ({ titulo: l.titulo, resumo: l.resumo, caminho: BASE, total: l.demonstracoes.length });

export const enderecosDoLaboratorio = (l) => [BASE, ...l.demonstracoes.map((d) => `${BASE}/${d.slug}`)];

/* Fim de laboratorio.mjs */
