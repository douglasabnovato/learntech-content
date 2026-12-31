# É, ou está sendo?: usos práticos

A fonte foi lida em 28/12/2026.

## 1. O que some junto
O manual do PostgreSQL usa esta mesma pergunta para ensinar chave estrangeira. Quando a linha é um **pedaço** de outra e não existe sozinha, apagar em cascata faz sentido. Quando as duas são coisas independentes, o melhor é impedir.

O exemplo de lá é um pedido com itens. Apagou o pedido, somem os itens. Mas um produto que está em algum pedido não pode ser apagado: o banco recusa.

**Fonte:** [PostgreSQL, restrições](https://www.postgresql.org/docs/current/ddl-constraints.html), em inglês

## 2. O fornecedor que também compra
**Exemplo nosso.** Um mercado tinha a tabela de clientes e a de fornecedores. Uma padaria estava nas duas, com endereços diferentes, e a cobrança foi para o velho. Fizeram uma tabela de empresas, com os papéis ao lado. O endereço passou a ser um.

## 3. Vinte classes de produto
**Exemplo nosso.** Uma loja virtual tinha uma classe por tipo de produto: Camiseta, Caneca, Boné. Todas iguais por dentro. Cada produto novo pedia uma versão nova do programa. Viraram um campo, e cadastrar um boné passou a ser trabalho de quem vende.
