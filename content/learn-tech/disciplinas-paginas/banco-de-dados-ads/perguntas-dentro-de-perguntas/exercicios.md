# Perguntas dentro de perguntas: exercícios resolvidos

Quando uma resposta depende de outra, entra a subconsulta. Os exercícios usam os livros, os clientes e as vendas do sebo.

## Um valor de dentro

### 1. O livro mais caro
**Enunciado.** Para achar o livro mais caro, há quem ordene pelo preço e fique com a primeira linha. O que essa forma esconde?

**Resolução.** Com um livro só no topo, as duas formas dão o mesmo. Se dois empatam, a primeira linha mostra um e cala sobre o outro.
```sql
SELECT titulo FROM livro WHERE preco = (SELECT MAX(preco) FROM livro);
```
```tela
Trilhas
```

**Resposta:** **esconde os empates**. Comparar com o maior preço traz todos os que empatam.

### 2. O mais caro de cada estante
**Enunciado.** Mostre o livro mais caro de cada estante. O que a pergunta de dentro precisa saber?

**Resolução.** Ela depende da estante da linha de fora, e por isso muda a cada livro.
```sql
SELECT estante, titulo FROM livro AS l
WHERE preco = (SELECT MAX(preco) FROM livro WHERE estante = l.estante)
ORDER BY estante;
```
```tela
cozinha | Pães
viagem | Trilhas
```

**Resposta:** precisa saber **a estante do livro que está sendo olhado**. Isso é uma subconsulta correlata.

### 3. A média dos meses
**Enunciado.** Em janeiro houve 2 vendas, em fevereiro, 1, e em março, nenhuma. A consulta conta por mês e depois tira a média. Ela dá 1 ou 1,5?

**Resolução.** Março não tem linha em `venda`, e por isso não aparece na conta de dentro.
```sql
SELECT AVG(total) FROM (
  SELECT COUNT(*) AS total FROM venda GROUP BY SUBSTR(CAST(dia AS TEXT), 1, 7)
) AS por_mes;
```
```tela
1.5
```

**Resposta:** dá **1,5**, a média só dos meses com venda. Para contar março, é preciso uma lista de meses.

## Existe ou não existe

### 4. A lista com um vazio
**Enunciado.** Quem nunca indicou ninguém? A consulta com `NOT IN` não traz nenhuma linha. Por quê?
```sql
SELECT nome FROM cliente WHERE id NOT IN (SELECT indicado_por FROM cliente);
```

**Resolução.** A Ana não foi indicada, e por isso a lista de dentro tem um vazio. "2 é diferente do vazio?" O banco não sabe, e a linha não passa.
```sql
SELECT nome FROM cliente AS c
WHERE NOT EXISTS (SELECT 1 FROM cliente WHERE indicado_por = c.id)
ORDER BY id;
```
```tela
Beto
Caio
```

**Resposta:** porque **há um vazio na lista**. Use `NOT EXISTS`, que não tropeça nele.

### 5. Uma vez cada um
**Enunciado.** Quem já comprou? Com a junção, a Ana aparece duas vezes. Como listar cada pessoa uma vez só?

**Resolução.** A junção devolve uma linha por venda, e a Ana tem duas. O `EXISTS` devolve uma linha por cliente.
```sql
SELECT nome FROM cliente AS c
WHERE EXISTS (SELECT 1 FROM venda WHERE cliente_id = c.id)
ORDER BY id;
```
```tela
Ana
Beto
```

**Resposta:** com **`EXISTS`**, que pergunta só se há venda, e não quantas.

## Juntar respostas

### 6. Viagem e também cozinha
**Enunciado.** Quem comprou livro de viagem e também de cozinha? Por que `estante = 'viagem' AND estante = 'cozinha'` não acha ninguém?

**Resolução.** O `WHERE` olha uma linha por vez, e a mesma linha não tem duas estantes. São duas perguntas, e vale quem está nas duas respostas.
```sql
SELECT v.cliente_id FROM venda v JOIN livro l ON l.id = v.livro_id WHERE l.estante = 'viagem'
INTERSECT
SELECT v.cliente_id FROM venda v JOIN livro l ON l.id = v.livro_id WHERE l.estante = 'cozinha';
```
```tela
1
```

**Resposta:** só a cliente 1, a Ana. Use **`INTERSECT`**, que fica com quem está nas duas.

### 7. Duas lojas
**Enunciado.** Você vai juntar as vendas de duas lojas para somar o total do dia. É `UNION` ou `UNION ALL`?

**Resolução.** O `UNION` tira linhas repetidas. Duas vendas iguais, no mesmo dia, são duas vendas de verdade.

**Resposta:** **`UNION ALL`**. O `UNION` ficaria com uma só, e o total sairia menor.

### 8. Dar nome aos passos
**Enunciado.** Em que mês houve mais vendas? Escreva a consulta com `WITH`, sem repetir a contagem.

**Resolução.** O `WITH` dá um nome à primeira conta. Esse nome vale só nesta consulta e pode ser usado mais de uma vez.
```sql
WITH por_mes AS (
  SELECT SUBSTR(CAST(dia AS TEXT), 1, 7) AS mes, COUNT(*) AS total FROM venda GROUP BY SUBSTR(CAST(dia AS TEXT), 1, 7)
)
SELECT mes, total FROM por_mes WHERE total = (SELECT MAX(total) FROM por_mes);
```
```tela
2026-01 | 2
```

**Resposta:** **janeiro de 2026, com 2 vendas**. Lê-se de cima para baixo, como uma receita.

### 9. Desconto nos encalhados
**Enunciado.** Baixe em 10% o preço dos livros nunca vendidos. Que cuidado tomar antes e depois?

**Resolução.** Primeiro, a consulta com a mesma condição, para ver as linhas. Só depois, a mudança, dentro de uma transação.
```sql
SELECT id, preco, preco * 90 / 100 AS novo FROM livro AS l
WHERE NOT EXISTS (SELECT 1 FROM venda WHERE livro_id = l.id) ORDER BY id;
```
```tela
2 | 5000 | 4500
5 | 1500 | 1350
```
São 2 linhas. A mudança tem de alterar as mesmas 2:
```sql
BEGIN;
UPDATE livro SET preco = preco * 90 / 100
WHERE NOT EXISTS (SELECT 1 FROM venda WHERE livro_id = livro.id);
SELECT id, preco FROM livro WHERE id IN (2, 5) ORDER BY id;
COMMIT;
```
```tela
2 | 4500
5 | 1350
```

**Resposta:** **olhe as 2 linhas antes e confira os preços depois**, ainda antes do `COMMIT`. E não rode a mudança duas vezes: o segundo desconto seria sobre o preço já baixado.
