# Mudar e perguntar com cuidado

Nos exemplos, a tabela nasce vazia e certa. No trabalho, ela já tem dez mil linhas, e alguém pede mais uma coluna. Este capítulo trata do que se faz com um banco **que já tem gente dentro**: mudar sem estragar e perguntar sem perder linhas. O que o vazio faz com médias e totais está em [Contas, vazios e datas](/disciplinas/banco-de-dados-if/contas-vazios-e-datas).

## A ideia central: olhar, mudar, conferir

| Vou… | Antes | Depois |
|---|---|---|
| alterar ou apagar linhas | um `SELECT` com o mesmo `WHERE` | conferir quantas linhas mudaram, e só então confirmar |
| acrescentar uma coluna obrigatória | criar a coluna vazia e preencher | exigir |
| comparar com algo que pode faltar | perguntar: e se for `NULL`? | contar as linhas que ficaram de fora |

## Exemplo completo: a escola de música
```sql
CREATE TABLE aluno (id INTEGER PRIMARY KEY, nome VARCHAR(40) NOT NULL, telefone VARCHAR(20));
CREATE TABLE curso (id INTEGER PRIMARY KEY, nome VARCHAR(40) NOT NULL, mensalidade INTEGER NOT NULL);
CREATE TABLE turma (id INTEGER PRIMARY KEY, curso_id INTEGER NOT NULL REFERENCES curso (id), dia VARCHAR(10));
CREATE TABLE matricula (
  aluno_id INTEGER REFERENCES aluno (id),
  turma_id INTEGER REFERENCES turma (id),
  situacao VARCHAR(10),
  PRIMARY KEY (aluno_id, turma_id)
);
INSERT INTO aluno VALUES (1, 'Ana Lima', '1111'), (2, 'Beto Reis', NULL), (3, 'Caio Lima', '3333'), (4, 'Dora Luz', NULL);
INSERT INTO curso VALUES (1, 'Violão', 12000), (2, 'Canto', 9000), (3, 'Piano 100% prático', 20000);
INSERT INTO turma VALUES (1, 1, 'sábado'), (2, 2, 'terça'), (3, 3, NULL);
INSERT INTO matricula VALUES (1, 1, 'ativa'), (1, 2, 'trancada'), (2, 1, 'ativa'), (3, 2, NULL);
```

**1. Uma coluna obrigatória, com a tabela cheia.** "Todo curso precisa ter um nível." O caminho direto falha: que nível teriam os cursos que já existem?

```sql
ALTER TABLE curso ADD COLUMN nivel VARCHAR(10) NOT NULL;
```
```tela
ERRO: Cannot add a NOT NULL column with default value NULL
```

O caminho é em três passos: criar aceitando vazio, preencher e conferir que não sobrou nenhum.

```sql
ALTER TABLE curso ADD COLUMN nivel VARCHAR(10);
UPDATE curso SET nivel = 'iniciante' WHERE id IN (1, 2);
UPDATE curso SET nivel = 'avançado' WHERE id = 3;
SELECT COUNT(*) FROM curso WHERE nivel IS NULL;
```
```tela
linhas alteradas: 2
linhas alteradas: 1
0
```

Com zero vazios, já dá para exigir. No PostgreSQL:

```sql
ALTER TABLE curso ALTER COLUMN nivel SET NOT NULL;
```

Um `DEFAULT 'iniciante'` resolveria num passo só. Mas marcaria o piano como iniciante, sem aviso. O valor padrão serve quando ele é **verdade** para as linhas antigas.

**2. Alterar com rede de segurança.** "Reajuste o violão em 10%."

```sql
SELECT id, nome, mensalidade FROM curso WHERE nome = 'Violão';
BEGIN;
UPDATE curso SET mensalidade = mensalidade * 110 / 100 WHERE nome = 'Violão';
SELECT nome, mensalidade FROM curso ORDER BY id;
COMMIT;
```
```tela
1 | Violão | 12000
linhas alteradas: 1
Violão | 13200
Canto | 9000
Piano 100% prático | 20000
```

Uma linha na consulta, uma linha alterada. Se os números não batem, o fim é `ROLLBACK`:

```sql
BEGIN;
UPDATE curso SET mensalidade = 0;
ROLLBACK;
SELECT MIN(mensalidade) FROM curso;
```
```tela
linhas alteradas: 3
9000
```

Faltou o `WHERE`, e os três cursos ficaram de graça. O número 3 denunciou, e nada se perdeu.

**3. Quatro tabelas numa pergunta.** "Quem faz o quê, em que dia?" Siga as chaves, uma ligação por linha:

```sql
SELECT a.nome, c.nome, COALESCE(t.dia, 'a combinar')
FROM matricula m
JOIN aluno a ON a.id = m.aluno_id
JOIN turma t ON t.id = m.turma_id
JOIN curso c ON c.id = t.curso_id
WHERE m.situacao = 'ativa'
ORDER BY a.nome;
```
```tela
Ana Lima | Violão | sábado
Beto Reis | Violão | sábado
```

O `COALESCE` devolve o primeiro valor que não é vazio. Comece pela tabela que é o **assunto** da pergunta: aqui, a matrícula.

**4. `CASE`: escolher dentro da consulta.**

```sql
SELECT nome,
  CASE
    WHEN mensalidade < 10000 THEN 'até 100'
    WHEN mensalidade < 15000 THEN 'até 150'
    ELSE 'acima de 150'
  END
FROM curso ORDER BY id;
```
```tela
Violão | até 150
Canto | até 100
Piano 100% prático | acima de 150
```

Vale a **primeira** condição verdadeira. Sem `ELSE`, o que sobra vira `NULL`.

## `LIKE` e `BETWEEN`, sem susto

| Escrevo | Quer dizer |
|---|---|
| `LIKE 'Ana%'` | começa com Ana |
| `LIKE '%Lima'` | termina com Lima |
| `LIKE '_a%'` | a segunda letra é "a" |
| `BETWEEN 9000 AND 13200` | de 9.000 a 13.200, **com as pontas** |

O `LIKE` muda de um banco para outro. No PostgreSQL, ele separa maiúsculas de minúsculas, e o [`ILIKE`](https://www.postgresql.org/docs/current/functions-matching.html) não separa. No [SQLite](https://www.sqlite.org/lang_expr.html), o `LIKE` já ignora essa diferença, mas só nas letras sem acento.

## Passo a passo: mudar dados de verdade
1. Tenha uma cópia de segurança **que você já testou restaurar**.
2. Escreva o `SELECT` e olhe as linhas. Anote quantas são.
3. Abra a transação. Sem isso, muitos programas confirmam cada comando sozinhos, e não há `ROLLBACK` que ajude.
4. Troque o `SELECT` por `UPDATE` ou `DELETE`, com o mesmo `WHERE`.
5. O número bateu? Olhe o resultado e dê `COMMIT`. Não bateu? `ROLLBACK`.
6. Guarde o comando num arquivo, com a data e o motivo.

## Para fazer hoje
- [ ] Antes de um `UPDATE`, rodei o `SELECT` com o mesmo `WHERE` e anotei quantas linhas vieram.
