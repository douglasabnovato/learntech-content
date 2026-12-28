# Juntar pela chave inteira: usos práticos

A fonte foi lida em 26/12/2026.

## 1. A cidade que sumiu do relatório
O manual do PostgreSQL tem um exemplo curto com medições do tempo e uma tabela de cidades. A cidade de Hayward tem medição, mas não está na tabela de cidades. Com `JOIN`, ela some do resultado, sem erro. Com `LEFT OUTER JOIN`, ela volta, com o lado das cidades vazio.

Num relatório seu, o teste é o mesmo deste capítulo: conte antes e depois. Se o número **caiu**, há linhas sem par, e o `LEFT JOIN` mostra quais são. Se **subiu**, ou falta uma parte da chave, ou você juntou duas listas sem relação entre si, como no caso seguinte.

**Fonte:** [PostgreSQL, junção de tabelas, em inglês](https://www.postgresql.org/docs/current/tutorial-join.html)

## 2. O pedido que vale o dobro
**Exemplo nosso.** Um pedido de R$ 300 tem 3 itens e foi pago em 2 vezes. Quem junta pedido, itens e pagamentos na mesma consulta recebe 3 × 2 = 6 linhas. Somando os pagamentos, que são 2 de R$ 150, o total dá R$ 900.

Nenhuma das chaves está errada. O problema é juntar duas listas que não têm relação entre si. Some os pagamentos numa consulta, some os itens em outra, e só então junte os dois resultados, cada um com uma linha por pedido.

## 3. Uma carta para duas pessoas
**Exemplo nosso.** Uma escola agrupa os responsáveis pelo nome, para mandar um boleto só a cada família. Há duas pessoas chamadas José da Silva. Uma recebe os boletos das duas famílias, e a outra não recebe nada.

Agrupe pelo identificador e mostre o nome ao lado. Em toda tela que lista pessoas, ponha algo que as diferencie, como a turma do aluno.
