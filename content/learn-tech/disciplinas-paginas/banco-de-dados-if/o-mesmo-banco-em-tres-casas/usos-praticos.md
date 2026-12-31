# O mesmo banco em três casas: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. O arquivo CSV que perdeu os vazios
O manual do PostgreSQL avisa que o CSV não tem um jeito padrão de separar o vazio do texto vazio. O `COPY` usa as aspas: sem nada é `NULL`, e `""` é um texto vazio.

Se o arquivo for aberto e salvo num editor de planilhas no meio do caminho, essa diferença pode sumir. Depois da carga, conte os vazios de cada coluna nos dois lados. Se a origem tinha 40 e o destino tem 0, você já sabe onde procurar.

**Fonte:** [PostgreSQL, COPY, em inglês](https://www.postgresql.org/docs/current/sql-copy.html)

## 2. Qual banco para este projeto?
Uma turma faz um aplicativo que guarda receitas no próprio celular. Outra faz o sistema de pedidos de um restaurante, com quatro garçons anotando ao mesmo tempo.

A página do SQLite ajuda a separar os dois casos. Ele foi feito para guardar dados de um programa ou de um aparelho, aceita muita gente lendo e só um escritor de cada vez, em fila. Para as receitas, é uma boa escolha. No restaurante, a fila costuma ser curta, mas os quatro aparelhos precisam chegar ao mesmo banco, e isso pede um servidor.

**Fonte:** [SQLite, quando usar, em inglês](https://www.sqlite.org/whentouse.html)

## 3. O teste passou, e o cliente reclamou
**Exemplo nosso.** Os testes rodam em SQLite, e o sistema de verdade, em MySQL. Um relatório monta o nome completo com `nome || ' ' || sobrenome`. Nos testes, aparece "Rosa Melo". No MySQL, com a configuração comum, `||` quer dizer "ou", e a coluna mostra números.

Rode ao menos uma parte dos testes no mesmo banco que o cliente usa. Para juntar textos no MySQL, existe a função `CONCAT`. Confira também o vazio: [no MySQL](https://docs.oracle.com/cd/E17952_01/mysql-8.0-en/string-functions.html), um só `NULL` torna `NULL` o resultado inteiro; [no SQLite](https://www.sqlite.org/lang_corefunc.html), a função `concat` pula os vazios. As duas páginas são em inglês.
