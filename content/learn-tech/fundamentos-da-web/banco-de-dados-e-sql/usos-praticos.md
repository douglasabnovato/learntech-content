# Três usos práticos e as fontes

As páginas foram lidas em 26/12/2026. As do MySQL foram consultadas pela busca, porque o site recusa a leitura automática.

## 1. Um banco num script, sem instalar nada
O Node 22 já traz o SQLite. O módulo ainda é marcado como experimental nessa versão, e mostra um aviso.
```js
import { DatabaseSync } from "node:sqlite";

const banco = new DatabaseSync("gastos.db");
banco.exec("CREATE TABLE IF NOT EXISTS gastos (dia TEXT NOT NULL, o_que TEXT NOT NULL, centavos INTEGER NOT NULL)");
banco.prepare("INSERT INTO gastos VALUES (?, ?, ?)").run("2026-12-26", "pão", 850);
console.log(banco.prepare("SELECT SUM(centavos) AS total FROM gastos").get().total / 100);
```
O dinheiro vai em centavos, num número inteiro. Este cria o arquivo `gastos.db` na pasta.

## 2. Achar dados repetidos
```sql
SELECT nome, COUNT(*) AS vezes
FROM leitores
GROUP BY nome
HAVING COUNT(*) > 1;
```

## 3. Um relatório por mês
```sql
SELECT SUBSTR(saida, 1, 7) AS mes, COUNT(*) AS total
FROM emprestimos
GROUP BY SUBSTR(saida, 1, 7)
ORDER BY mes;
```
Funciona quando a data está no formato `2026-12-26`.

# Fontes
| Assunto | Fonte |
|---|---|
| O que é um banco | Oracle, [O que é um banco de dados?](https://www.oracle.com/br/database/what-is-database/) |
| `SELECT` | SQLite, [SELECT](https://www.sqlite.org/lang_select.html) |
| `NULL` | SQLite, [NULL Handling](https://www.sqlite.org/nulls.html) |
| Chave estrangeira | SQLite, [Foreign Key Support](https://www.sqlite.org/foreignkeys.html) |
| Quando usar o SQLite | [Appropriate Uses](https://www.sqlite.org/whentouse.html) |
| SQLite no Node | [node:sqlite](https://nodejs.org/api/sqlite.html) |
| Transações | PostgreSQL, [Transaction Isolation](https://www.postgresql.org/docs/current/transaction-iso.html) |
| Injeção | OWASP, [SQL Injection Prevention](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html) |
| Tamanhos no MySQL | [Storage Requirements](https://dev.mysql.com/doc/refman/8.0/en/storage-requirements.html) e [DECIMAL](https://dev.mysql.com/doc/refman/8.4/en/precision-math-decimal-characteristics.html) |
| Senha no MySQL | [Native Pluggable Authentication](https://dev.mysql.com/doc/refman/8.4/en/native-pluggable-authentication.html) |
| `FULL JOIN` no MySQL | [JOIN Clause](https://dev.mysql.com/doc/refman/8.4/en/join.html): a lista de junções não tem `FULL` |
| MongoDB | [Replication](https://www.mongodb.com/docs/manual/replication/) |
| Grafos | Neo4j, [What is a graph database](https://neo4j.com/docs/getting-started/graph-database/) |
| Chave e valor | Redis, [Data types](https://redis.io/docs/latest/develop/data-types/) |
