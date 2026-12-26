// A parte de rede: lê o pedido, chama a API e escreve a resposta. Só o que já vem com o Node.
import { createServer } from "node:http";
import "./api.js";
import { montarPagina } from "./pagina.mjs";

const LIMITE = 10_000; // bytes

async function lerCorpo(pedido) {
  const pedacos = [];
  let tamanho = 0;
  for await (const pedaco of pedido) {
    tamanho += pedaco.length;
    if (tamanho > LIMITE) return null;
    pedacos.push(pedaco);
  }
  return Buffer.concat(pedacos).toString("utf8");
}

export function criarServidor(api = globalThis.criarApi()) {
  return createServer(async (pedido, resposta) => {
    const { method: metodo, url, headers } = pedido;
    const enviar = (status, cabecalhos, texto) => {
      resposta.writeHead(status, { "x-content-type-options": "nosniff", ...cabecalhos });
      resposta.end(metodo === "HEAD" ? undefined : texto);
    };
    try {
      if (url === "/" && (metodo === "GET" || metodo === "HEAD")) return enviar(200, { "content-type": "text/html; charset=utf-8" }, montarPagina(api.livros()));
      const corpo = await lerCorpo(pedido);
      if (corpo === null) return enviar(413, { "content-type": "application/json; charset=utf-8", connection: "close" }, JSON.stringify({ erro: "o corpo é grande demais" }));
      const r = api.atender({ metodo, url, tipo: headers["content-type"], corpo });
      enviar(r.status, r.cabecalhos, r.corpo === undefined ? undefined : JSON.stringify(r.corpo));
    } catch (erro) {
      // Quem pediu não vê o detalhe: ele vai para o registro do servidor.
      console.error(erro);
      if (!resposta.headersSent) enviar(500, { "content-type": "application/json; charset=utf-8" }, JSON.stringify({ erro: "erro no servidor" }));
    }
  });
}
