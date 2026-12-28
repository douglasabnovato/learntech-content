# Perguntas dentro de perguntas

"Quais livros custam mais que a média?" Antes de responder, é preciso saber a média. Quando uma pergunta depende da resposta de outra, entra a **subconsulta**. As junções estão em [Banco de dados e SQL](/fundamentos-da-web/banco-de-dados-e-sql); aqui, o que vem depois delas.

## A ideia central: o que a pergunta de dentro devolve?

| Devolve | Usa-se com | Exemplo |
|---|---|---|
| um valor | `=`, `>`, `<` | mais caro que a média |
| uma lista | `IN` | livros dos autores da cidade |
| existe ou não | `EXISTS`, `NOT EXISTS` | clientes sem nenhuma compra |
| uma tabela | `FROM (...) AS t` | total por mês, e depois a média dos meses |

Se a pergunta de dentro usa uma coluna da de fora, ela é **correlata**: a resposta muda a cada linha.

## Exemplo completo: o sebo
```sql
CREATE TABLE livro (id INTEGER PRIMARY KEY, titulo VARCHAR(40), estante VARCHAR(20), preco INTEGER);
CREATE TABLE cliente (id INTEGER PRIMARY KEY, nome VARCHAR(40), indicado_por INTEGER);
CREATE TABLE venda (livro_id INTEGER REFERENCES livro (id), cliente_id INTEGER REFERENCES cliente (id), dia DATE);
INSERT INTO livro VALUES
  (1, 'Mapas', 'viagem', 3000), (2, 'Trilhas', 'viagem', 5000),
  (3, 'Sopas', 'cozinha', 1000), (4, 'Pães', 'cozinha', 2000), (5, 'Doces', 'cozinha', 1500);
INSERT INTO cliente VALUES (1, 'Ana', NULL), (2, 'Beto', 1), (3, 'Caio', 1);
INSERT INTO venda VALUES (1, 1, '2026-01-10'), (3, 1, '2026-01-10'), (4, 2, '2026-02-03');
```

**Mais caros que a média de todos.** A de dentro roda uma vez e devolve 2.500:

```sql
SELECT titulo, preco FROM livro WHERE preco > (SELECT AVG(preco) FROM livro) ORDER BY id;
```
```tela
Mapas | 3000
Trilhas | 5000
```

**Mais caros que a média da própria estante.** Agora a de dentro depende da linha de fora:

```sql
SELECT titulo, estante, preco
FROM livro AS l
WHERE preco > (SELECT AVG(preco) FROM livro WHERE estante = l.estante)
ORDER BY id;
```
```tela
Trilhas | viagem | 5000
Pães | cozinha | 2000
```

"Pães" apareceu, e "Mapas" saiu. As duas perguntas parecem iguais em português, e não são.

**Quem nunca comprou:**

```sql
SELECT nome FROM cliente AS c
WHERE NOT EXISTS (SELECT 1 FROM venda WHERE cliente_id = c.id);
```
```tela
Caio
```

O `EXISTS` não quer saber **o que** a de dentro devolve, só **se** devolve. Por isso basta `SELECT 1`.

**Conjuntos.** Quando duas perguntas devolvem colunas do mesmo tipo:

| Operação | Traz |
|---|---|
| `UNION` | o que está em uma ou na outra, sem repetir |
| `INTERSECT` | o que está nas duas |
| `EXCEPT` | o que está na primeira e não na segunda |

```sql
SELECT id FROM livro EXCEPT SELECT livro_id FROM venda ORDER BY 1;
```
```tela
2
5
```

São os livros nunca vendidos.

## Passo a passo
1. Escreva a pergunta em português e sublinhe a parte que depende de outra resposta.
2. Resolva a de dentro sozinha e olhe o que ela devolve: um valor, uma lista ou nada?
3. Escolha o encaixe pela primeira tabela.
4. Trate o caso em que a de dentro não devolve nada.
5. Confira à mão com cinco linhas.
6. Está lenta? Tente escrever como junção e compare o plano ([capítulo 8](/disciplinas/banco-de-dados-ads/o-postgresql-de-perto)).

## Para fazer hoje
- [ ] Achei um `NOT IN` com subconsulta e troquei por `NOT EXISTS`.
