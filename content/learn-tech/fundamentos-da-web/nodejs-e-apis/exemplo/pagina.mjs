// Uma página dinâmica: o servidor monta o HTML com os dados do momento.
const TROCAS = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
export const escapar = (texto) => String(texto).replace(/[&<>"']/g, (c) => TROCAS[c]);

export function montarPagina(livros) {
  const itens = livros.map((l) => `      <li>${escapar(l.titulo)}, ${escapar(l.paginas)} páginas</li>`).join("\n");
  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Estante</title>
  <style>:root { color-scheme: light dark; } body { max-width: 36rem; margin: 0 auto; padding: 1.5rem 1rem; font: 1.05rem/1.6 system-ui, sans-serif; } li { overflow-wrap: anywhere; }</style>
</head>
<body>
  <main>
    <h1>Estante</h1>
    ${livros.length ? `<ul>\n${itens}\n    </ul>` : "<p>Nenhum livro ainda.</p>"}
    <p>Os mesmos dados, para programas: <a href="/livros">/livros</a></p>
  </main>
</body>
</html>
`;
}
