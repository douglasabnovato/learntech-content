# O PostgreSQL de perto

O SQL é uma língua com sotaques. Este capítulo mostra o que muda quando o exemplo sai do SQLite e vai para o PostgreSQL, e como descobrir por que uma consulta demora. Para levar os dados de um banco a outro e provar que tudo chegou, veja [O mesmo banco em três casas](/disciplinas/banco-de-dados-if/o-mesmo-banco-em-tres-casas).

> **O que foi testado.** Os blocos com a tela embaixo rodaram no SQLite. Os que são só do PostgreSQL rodaram à parte, no PostgreSQL 16, com o resultado que o texto descreve. As outras frases sobre ele vêm da documentação oficial.

## A ideia central: escolher o tipo é escolher a regra

| Guardar | No PostgreSQL | Por quê |
|---|---|---|
| dinheiro | `numeric(12, 2)`, ou centavos em `bigint` | [`numeric` é exato](https://www.postgresql.org/docs/current/datatype-numeric.html) e recomendado para dinheiro |
| um momento | `timestamptz` | marca um ponto no tempo, e mostra no fuso de quem lê |
| um dia, como o nascimento | `date` | não tem hora nem fuso |
| texto | `text`, ou `varchar(n)` se o limite for uma regra | [não há diferença de velocidade](https://www.postgresql.org/docs/current/datatype-character.html) |
| sim ou não | `boolean` | aceita também o vazio, se você deixar |
| número da linha | `bigint GENERATED ALWAYS AS IDENTITY` | o banco numera |

A numeração automática [não garante sozinha](https://www.postgresql.org/docs/current/ddl-identity-columns.html) que não haja repetição: por isso vem com `PRIMARY KEY`. E ela pode ter buracos. É identificação, e não contagem.

## Exemplo completo: a mesma tabela, dois bancos
No PostgreSQL:

```sql
CREATE TABLE emprestimo (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  exemplar_id bigint NOT NULL REFERENCES exemplar (id),
  saiu timestamptz NOT NULL DEFAULT now(),
  voltou timestamptz,
  multa numeric(12, 2) NOT NULL DEFAULT 0 CHECK (multa >= 0),
  CHECK (voltou >= saiu)
);
```

No SQLite, o que usamos nos testes:

```sql
CREATE TABLE emprestimo (
  id INTEGER PRIMARY KEY,
  exemplar_id INTEGER NOT NULL,
  saiu TEXT NOT NULL,
  voltou TEXT,
  multa_centavos INTEGER NOT NULL DEFAULT 0 CHECK (multa_centavos >= 0),
  CHECK (voltou >= saiu)
);
INSERT INTO emprestimo (exemplar_id, saiu) VALUES (7, '2026-05-02');
SELECT id, exemplar_id, voltou, multa_centavos FROM emprestimo;
```
```tela
1 | 7 | NULL | 0
```

O `CHECK (voltou >= saiu)` deixou passar o vazio. Comparar com `NULL` dá "não sei", e o `CHECK` só recusa o que é **falso**.

**Uma regra do capítulo 2, enfim no banco:** cada exemplar só pode ter **um** empréstimo sem volta. Um índice único que olha só parte das linhas resolve, nos dois bancos:

```sql
CREATE UNIQUE INDEX um_por_vez ON emprestimo (exemplar_id) WHERE voltou IS NULL;
INSERT INTO emprestimo (exemplar_id, saiu) VALUES (7, '2026-05-03');
```
```tela
ERRO: UNIQUE constraint failed: emprestimo.exemplar_id
```

```sql
UPDATE emprestimo SET voltou = '2026-05-03' WHERE exemplar_id = 7;
INSERT INTO emprestimo (exemplar_id, saiu) VALUES (7, '2026-05-03');
SELECT COUNT(*) FROM emprestimo WHERE exemplar_id = 7;
```
```tela
linhas alteradas: 1
2
```

## Por que demora? Pergunte o plano
Antes de executar, o banco escolhe um caminho. No SQLite, `EXPLAIN QUERY PLAN` mostra qual. `SCAN` lê a tabela inteira; `SEARCH` vai direto a uma parte:

```sql
CREATE TABLE acesso (id INTEGER PRIMARY KEY, pessoa INTEGER, dia TEXT);
EXPLAIN QUERY PLAN SELECT * FROM acesso WHERE pessoa = 42;
CREATE INDEX acesso_pessoa ON acesso (pessoa, dia);
EXPLAIN QUERY PLAN SELECT * FROM acesso WHERE pessoa = 42;
```

A última coluna de cada resposta diz: antes, `SCAN acesso`; depois, `SEARCH acesso USING COVERING INDEX acesso_pessoa (pessoa=?)`. O *covering* diz que o índice já tem todas as colunas pedidas, e a tabela nem é aberta.

No PostgreSQL, `EXPLAIN` mostra o plano e a **estimativa**, e `EXPLAIN ANALYZE` **executa** e mostra o tempo real. `Seq Scan` é a leitura da tabela inteira. Cuidado: `EXPLAIN ANALYZE` de um `DELETE` apaga mesmo. Use dentro de `BEGIN` e `ROLLBACK`.

Ler tudo nem sempre é ruim. Numa tabela pequena, ou quando se quer quase todas as linhas, é o melhor caminho.

## Passo a passo: uma consulta lenta
1. Meça com uma quantidade de dados parecida com a real. Com dez linhas, tudo é rápido.
2. Peça o plano e procure a leitura da tabela inteira onde você queria poucas linhas.
3. Veja se há índice na coluna do `WHERE` ou do `ON`.
4. Veja se a consulta **deixa** usar o índice: uma função em volta da coluna costuma impedir.
5. Crie **um** índice, meça de novo e fique com ele só se melhorou.
6. Anote o antes e o depois.

## Para fazer hoje
- [ ] Pedi o plano de uma consulta minha e achei se ela lê a tabela inteira.
