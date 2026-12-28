# A tabela que não cabe: usos práticos

A fonte foi lida em 28/12/2026.

## 1. O banco de dados e as páginas grandes
O PostgreSQL reserva um pedaço grande e seguido de memória, que todos os processos dele dividem. O manual explica que páginas grandes **reduzem o trabalho** nesse caso. Por padrão, ele tenta usá-las e, se o sistema não deixar, segue com as comuns.

É a última linha da tabela deste capítulo: com páginas de 2 MB, poucas traduções alcançam muita memória. O manual também ensina a ligar a opção para valer, de modo que o banco nem comece sem elas.

**Fonte:** [PostgreSQL, recursos do núcleo](https://www.postgresql.org/docs/current/kernel-resources.html), em inglês. A ligação com a tabela é nossa.

## 2. O índice do índice
**Exemplo nosso.** Um arquivo de cartório tinha um índice de 676 folhas, quase todas vazias: uma para cada par de letras. Fizeram uma folha só com as iniciais, e uma segunda folha **apenas** para as que existem. Ficaram 31. Procurar custa abrir duas folhas, em vez de uma.

## 3. O filtro de fotos
**Exemplo nosso.** Um filtro percorria a imagem coluna por coluna e levava 9 segundos. Alguém trocou a ordem dos dois laços. Passou a 1 segundo, com o mesmo resultado. Nenhuma conta ficou de fora: mudou só a ordem da visita.
