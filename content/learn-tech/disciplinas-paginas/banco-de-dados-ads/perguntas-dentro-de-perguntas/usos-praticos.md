# Perguntas dentro de perguntas: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. Uma armadilha com página própria
A comunidade do PostgreSQL mantém uma lista de enganos comuns, e o `NOT IN` está nela. Se a subconsulta traz um vazio, a resposta vem sem nenhuma linha, mesmo quando deveria ter várias.

**O que fazer:** procure `NOT IN (SELECT` nos relatórios que já existem. Em cada um, veja se a coluna de dentro aceita vazio. Se aceita, troque por `NOT EXISTS`.

**Fonte:** [PostgreSQL, "não faça isso"](https://wiki.postgresql.org/wiki/Don%27t_Do_This)
## 2. As fotos sem dono
**Exemplo nosso:** um site tinha uma pasta cheia de fotos, e muitas eram de contas já encerradas. A equipe pôs os nomes dos arquivos numa tabela e perguntou quais não existiam na tabela de contas.

A primeira lista trouxe também as fotos do próprio site, como o logotipo, que nunca tiveram dono.

**O que fazer:** rode como consulta, leia a lista com calma e só depois pense em apagar. Guarde uma cópia antes.
## 3. O teste pequeno que não quer dizer nada
A pergunta de dentro que muda a cada linha pode pesar numa tabela grande. Para saber, é preciso medir, e o manual do PostgreSQL avisa que tabelas de teste muito pequenas enganam: nelas, o banco escolhe outro caminho.

**O que fazer:** compare a forma com subconsulta e a forma com junção numa tabela do tamanho da real. Se der no mesmo, fique com a mais fácil de ler.

**Fonte:** [PostgreSQL, examinar o uso de índices](https://www.postgresql.org/docs/current/indexes-examine.html)
