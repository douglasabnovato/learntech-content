// A biblioteca num SQLite de verdade, só com o que já vem com o Node.
// O banco fica na memória: nada é gravado no disco.
import { DatabaseSync } from "node:sqlite";
import { pathToFileURL } from "node:url";
import "./biblioteca.js";

export function abrir() {
  const banco = new DatabaseSync(":memory:"); // troque por "biblioteca.db" para gravar num arquivo
  banco.exec(globalThis.BIBLIOTECA);
  return banco;
}

// Tudo ou nada: se algo falhar no meio, nenhuma mudança fica.
export function emTransacao(banco, acao) {
  banco.exec("BEGIN");
  try {
    const r = acao();
    banco.exec("COMMIT");
    return r;
  } catch (erro) {
    banco.exec("ROLLBACK");
    throw erro;
  }
}

// Os valores vão nos ?, nunca colados no texto do comando.
export function emprestar(banco, { livro, leitor, dia }) {
  return emTransacao(banco, () => {
    const livre = banco.prepare(`
      SELECT l.copias - COUNT(e.id) AS livres
      FROM livros l
      LEFT JOIN emprestimos e ON e.livro_id = l.id AND e.volta IS NULL
      WHERE l.id = ?
      GROUP BY l.id, l.copias`).get(livro);
    if (!livre) throw new Error("não existe esse livro");
    if (livre.livres < 1) throw new Error("todas as cópias estão fora");
    const { lastInsertRowid } = banco.prepare("INSERT INTO emprestimos (livro_id, leitor_id, saida) VALUES (?, ?, ?)").run(livro, leitor, dia);
    return Number(lastInsertRowid);
  });
}

export const procurar = (banco, trecho) => banco.prepare("SELECT id, titulo FROM livros WHERE titulo LIKE '%' || ? || '%' ORDER BY titulo").all(trecho).map((l) => ({ ...l }));

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const banco = abrir();
  console.log("Livros com 'de':", procurar(banco, "de"));
  console.log("Novo empréstimo, número", emprestar(banco, { livro: 1, leitor: 2, dia: "2026-12-26" }));
  try {
    emprestar(banco, { livro: 2, leitor: 3, dia: "2026-12-26" });
  } catch (erro) {
    console.log("Recusado:", erro.message);
  }
  banco.close();
}
