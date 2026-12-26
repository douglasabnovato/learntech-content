/* pagina-learntech.mjs — a casca das páginas prontas do learn-tech (public/): cabeçalho, menu, rodapé e metadados.
 *
 * Usada pela trilha "Fundamentos da web" e pela Biblioteca. O estilo (public/trilha/pagina.css) e os botões
 * (public/trilha/pagina.js) são do learn-tech, e não gerados. `atual` é o item do menu a que a página pertence.
 */
import { escapar } from "./markdown-guia.mjs";

export const SITE = "https://learn-tech-pied.vercel.app";
export const avisoDeGerado = (origem) => `GERADO por learntech-content (npm run copias) a partir de ${origem}. Não edite à mão.`;

const RODAPE = [
  ["/programs", "Programas"],
  ["/trilhas", "Trilhas"],
  ["/conheca", "Conheça o learnTECH"],
  ["/terms", "Termos de uso"],
  ["/privacy", "Política de Privacidade"],
];

export function pagina({ origem, atual, titulo, descricao, caminho, tipo, menu, estilos = "", main, scripts = "" }) {
  const t = `${escapar(titulo)} | learnTECH`;
  const d = escapar(descricao);
  const itens = menu
    .map(
      ({ path: destino, name }) => `<li><a href="${destino}"${destino === atual ? ' aria-current="true"' : ""}>${escapar(name)}</a></li>`,
    )
    .join("\n          ");
  return `<!doctype html>
<!-- ${avisoDeGerado(origem)} -->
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

export const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
export const dataBr = (iso) => iso.split("-").reverse().join("/");
export const tempo = (min) => (min < 60 ? `${min} min` : `${Math.floor(min / 60)} h${min % 60 ? ` ${min % 60} min` : ""}`);

/* Fim de pagina-learntech.mjs */
