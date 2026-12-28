# Procurar descendo: usos práticos

A fonte foi lida em 26/12/2026.

## 1. O índice do banco de dados
Achar um cliente entre milhões sem ler a tabela toda é descer por uma árvore. No banco de dados, cada nó guarda **muitas** chaves, e não uma só. Assim, a árvore fica baixa, e o disco é lido poucas vezes.

A documentação do PostgreSQL descreve a árvore dele: equilibrada e com vários filhos por nó.

**A conta que mostra por quê:** com 2 filhos por nó, 20 níveis cobrem 1 milhão de chaves. Com 100 filhos por nó, bastam 3, porque 100 × 100 × 100 = 1 milhão.

**Fonte:** [PostgreSQL, índices B-tree](https://www.postgresql.org/docs/current/btree.html)

## 2. Comentários com respostas
**Exemplo nosso.** Uma conversa em que cada comentário pode ter respostas é uma árvore. Mas não é uma árvore **de busca**: nenhum lado é o dos menores.

Os percursos servem do mesmo jeito:

- **antes**, para mostrar a conversa na tela: o comentário e, abaixo dele, as respostas;
- **depois**, para contar as respostas de cada um: primeiro as de dentro.

O que não funciona é procurar descartando um lado. Sem a regra da ordem, a busca visita todos.

## 3. O cadastro importado
**Exemplo nosso**, com números inventados. Um programa guardava os clientes numa árvore simples e ia bem. Numa loja nova, com o cadastro ainda vazio, importaram uma planilha com mil nomes **em ordem alfabética**. Cada busca passou a olhar até mil nomes, em vez de uns poucos.

| Ordem de chegada | Altura com mil nomes |
|---|---|
| a melhor possível | 10 |
| alfabética | 1.000 |

O código era o mesmo. A ordem de chegada, não. O conserto está no capítulo seguinte, [A árvore que não entorta](/disciplinas/algoritmos-e-complexidade/a-arvore-que-nao-entorta).
