# O PostgreSQL de perto: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. Uma lista de "não faça"
A comunidade do PostgreSQL reúne enganos comuns numa página só: usar `BETWEEN` com data e hora, usar `timestamp` sem fuso, usar o tipo `money`. Cada item diz por que evitar, o que pôr no lugar e quando a regra não vale.

**O que fazer:** use a página como roteiro de revisão. Escolha três itens e procure por eles no seu banco.

**Fonte:** [PostgreSQL, "não faça isso"](https://wiki.postgresql.org/wiki/Don%27t_Do_This)
## 2. A regra que mora num índice
O manual do PostgreSQL mostra um índice único que olha só parte das linhas. Ele garante a regra onde ela vale e deixa o resto em paz.

Assim, cada exemplar de ferramenta tem um só empréstimo sem volta, e quantos empréstimos antigos quiser.

**O que fazer:** procure no seu sistema regras com "só um de cada vez": um endereço principal, um caixa aberto, uma assinatura ativa. Cada uma cabe num índice assim.

**Fonte:** [PostgreSQL, índices parciais](https://www.postgresql.org/docs/current/indexes-partial.html)
## 3. O plano que executa de verdade
O `EXPLAIN` mostra o caminho que o banco pretende seguir. Com `ANALYZE`, ele executa o comando e mostra o tempo real. O manual mostra um `UPDATE` analisado dentro de uma transação que termina em `ROLLBACK`, para nada ficar gravado.

**O que fazer:** para medir um comando que muda dados, escreva primeiro `BEGIN` e `ROLLBACK`. Só depois ponha o `EXPLAIN ANALYZE` no meio.

**Fonte:** [PostgreSQL, usar o EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html)
