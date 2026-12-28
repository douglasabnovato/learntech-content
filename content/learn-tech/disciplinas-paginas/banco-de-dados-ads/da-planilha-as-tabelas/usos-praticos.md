# Da planilha confusa às tabelas: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. O álbum que tem as suas próprias ligações
O MusicBrainz é um banco aberto sobre música, e publica o desenho das suas tabelas. Artista, gravação e álbum são tabelas próprias. Para ligar uma coisa a outra, há tabelas que só servem para isso, com o nome começado em `l_`.

É o N para N da oficina: a peça e o conserto também precisaram de uma tabela no meio.

**O que fazer:** abra o desenho e procure três coisas que você já conhece: uma chave, uma chave estrangeira e uma tabela só de ligação.

**Fonte:** [MusicBrainz, o desenho do banco](https://musicbrainz.org/doc/MusicBrainz_Database/Schema)
## 2. Vender sem ter
**Exemplo nosso:** uma loja grava a venda e, depois, baixa o estoque. Um dia, o programa cai entre os dois passos. A venda ficou, o estoque não mudou, e a loja oferece um produto que já saiu.

**O que fazer:** junte numa transação tudo o que só faz sentido junto. Depois, teste do jeito difícil: provoque um erro no meio e veja se não sobrou nada gravado.
## 3. A conta da Alice
O manual do PostgreSQL explica a transação com uma transferência entre contas. Se, no meio, alguém percebe que o saldo da Alice ficou negativo, dá para usar `ROLLBACK` no lugar de `COMMIT`, e tudo o que mudou até ali é cancelado.

O mesmo texto conta que um comando sozinho já roda dentro de uma transação, mesmo sem `BEGIN`.

**O que fazer:** liste as tarefas do seu sistema que mexem em mais de uma tabela. Cada uma delas pede um `BEGIN` e um `COMMIT`.

**Fonte:** [PostgreSQL, transações](https://www.postgresql.org/docs/current/tutorial-transactions.html)
