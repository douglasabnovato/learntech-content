# O que o desenho não diz: usos práticos

A fonte foi lida em 28/12/2026.

## 1. A regra ao lado, dentro do banco
O PostgreSQL tem um tipo de índice que vale só para **parte** das linhas. O manual dá um exemplo: uma tabela de testes pode ter quantos fracassos quiser, mas só **um** sucesso para cada par de assunto e alvo.

É a primeira regra deste capítulo, com outra roupa. Um índice único em bicicleta, só nas linhas sem hora de volta, deixa no máximo um aluguel aberto. E o banco confere e grava num passo só, mesmo com dois cliques ao mesmo tempo.

**Fonte:** [PostgreSQL, índices parciais](https://www.postgresql.org/docs/current/indexes-partial.html), em inglês. A ligação com a loja é nossa.

## 2. A sala com duas aulas
**Exemplo nosso.** Um sistema de salas tinha as quantidades certas: cada aula, uma sala. Na segunda-feira, duas turmas chegaram à mesma porta. O desenho aceitava. Escreveram a regra "duas aulas na mesma sala não se cruzam", e guardaram aquela segunda-feira como teste.

## 3. "Isso nunca acontece"
**Exemplo nosso.** O dono de uma clínica garantiu que ninguém tinha alta antes de entrar. Procuraram no banco: havia nove casos, todos de quem digitou a data de ontem. Nove fotos absurdas, prontas para virar teste.
