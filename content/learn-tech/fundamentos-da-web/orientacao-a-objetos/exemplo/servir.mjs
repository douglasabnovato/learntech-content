// Um servidor só para esta pasta e só para este computador. Pare com Ctrl+C.
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";

const ARQUIVOS = { "/": "index.html" };
for (const nome of ["principal", "carrinho", "cupom", "livro", "produto"]) ARQUIVOS[`/${nome}.mjs`] = `${nome}.mjs`;

const servidor = createServer(async (pedido, resposta) => {
  const arquivo = ARQUIVOS[pedido.url];
  if (!arquivo) return resposta.writeHead(404, { "content-type": "text/plain; charset=utf-8" }).end("Não encontrado");
  const tipo = arquivo.endsWith(".mjs") ? "text/javascript" : "text/html";
  resposta.writeHead(200, { "content-type": `${tipo}; charset=utf-8` }).end(await readFile(new URL(arquivo, import.meta.url)));
});
servidor.listen(Number(process.env.PORT ?? 8080), "127.0.0.1", () => console.log(`Abra http://127.0.0.1:${servidor.address().port}`));
