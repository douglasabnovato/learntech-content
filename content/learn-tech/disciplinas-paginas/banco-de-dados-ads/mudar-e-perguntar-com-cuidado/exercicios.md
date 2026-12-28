# Mudar e perguntar com cuidado: exercícios resolvidos

Olhar, mudar, conferir. Os exercícios usam as tabelas da escola de música, antes de qualquer mudança.

## O vazio na pergunta

### 1. Quem não está ativo
**Enunciado.** A consulta procura matrículas com situação diferente de "ativa" e traz só a Ana, a aluna 1. O Caio, aluno 3, também não está ativo. Por que ele falta?
```sql
SELECT aluno_id FROM matricula WHERE situacao <> 'ativa';
```

**Resolução.** A situação do Caio é vazia. "Vazio é diferente de ativa?" O banco responde "não sei", e a linha não entra.
```sql
SELECT aluno_id FROM matricula WHERE situacao <> 'ativa' OR situacao IS NULL ORDER BY aluno_id;
```
```tela
1
3
```

**Resposta:** porque **a situação dele é vazia**. Acrescente `OR situacao IS NULL`.

### 2. Alunos e telefones
**Enunciado.** Num comando só, conte quantos alunos há e quantos informaram o telefone.

**Resolução.** `COUNT(*)` conta linhas. `COUNT` de uma coluna pula os vazios.
```sql
SELECT COUNT(*) AS alunos, COUNT(telefone) AS com_telefone FROM aluno;
```
```tela
4 | 2
```

**Resposta:** com **`COUNT(*)` e `COUNT(telefone)`**: são 4 alunos, e 2 informaram.

### 3. Duas contas na mesma linha
**Enunciado.** Conte as matrículas ativas e todas as outras, numa linha só. Como saber se nada ficou de fora?

**Resolução.** O `CASE` vira 1 ou 0, e a soma conta. O vazio cai no `ELSE`.
```sql
SELECT SUM(CASE WHEN situacao = 'ativa' THEN 1 ELSE 0 END) AS ativas,
       SUM(CASE WHEN situacao = 'ativa' THEN 0 ELSE 1 END) AS outras
FROM matricula;
```
```tela
2 | 2
```

**Resposta:** são **2 ativas e 2 outras**. As duas partes somam 4, o total de matrículas: confira sempre essa soma.

## Juntar sem perder ninguém

### 4. Todos os alunos
**Enunciado.** Liste todos os alunos com o curso ativo, inclusive quem não tem nenhum. Que cuidado tomar na segunda e na terceira junção?

**Resolução.** Depois do primeiro `LEFT JOIN`, um `JOIN` comum tiraria de novo quem ficou com vazio.
```sql
SELECT a.nome AS aluno, c.nome AS curso
FROM aluno a
LEFT JOIN matricula m ON m.aluno_id = a.id AND m.situacao = 'ativa'
LEFT JOIN turma t ON t.id = m.turma_id
LEFT JOIN curso c ON c.id = t.curso_id
ORDER BY a.id;
```
```tela
Ana Lima | Violão
Beto Reis | Violão
Caio Lima | NULL
Dora Luz | NULL
```

**Resposta:** todas precisam ser **`LEFT JOIN`**, até o fim da corrente.

### 5. O sinal de porcento
**Enunciado.** Procure os cursos que têm o sinal "%" no nome. Por que `LIKE '%%%'` traz todos?

**Resolução.** O `%` é curinga: casa com qualquer texto. O `ESCAPE` escolhe um sinal que tira esse poder.
```sql
SELECT nome FROM curso WHERE nome LIKE '%\%%' ESCAPE '\';
```
```tela
Piano 100% prático
```

**Resposta:** porque **o `%` sozinho casa com tudo**. Com `ESCAPE`, `\%` quer dizer o sinal de verdade.

### 6. Do maior para o menor
**Enunciado.** Alguém procura cursos com `BETWEEN 13200 AND 9000` e não acha nenhum. O que houve?

**Resolução.** O primeiro número tem de ser o menor. Ao contrário, nenhuma linha serve, e o banco não avisa.
```sql
SELECT COUNT(*) FROM curso WHERE mensalidade BETWEEN 13200 AND 9000;
SELECT COUNT(*) FROM curso WHERE mensalidade BETWEEN 9000 AND 13200;
```
```tela
0
2
```

**Resposta:** **os limites estão trocados**. Na ordem certa, aparecem 2 cursos.

## Mudar com o banco cheio

### 7. Trocar dois valores
**Enunciado.** Troque "ativa" por "trancada" e "trancada" por "ativa". Dois comandos `UPDATE` seguidos servem?

**Resolução.** O primeiro deixaria todas iguais, e o segundo levaria todas para o outro valor. O `CASE` olha o valor antigo de cada linha.
```sql
UPDATE matricula
SET situacao = CASE situacao WHEN 'ativa' THEN 'trancada' ELSE 'ativa' END
WHERE situacao IN ('ativa', 'trancada');
SELECT aluno_id, turma_id, situacao FROM matricula ORDER BY aluno_id, turma_id;
```
```tela
1 | 1 | trancada
1 | 2 | ativa
2 | 1 | trancada
3 | 2 | NULL
```

**Resposta:** **não servem**. Faça tudo num `UPDATE` só, com `CASE`.

### 8. O curso que não sai
**Enunciado.** O curso de piano não tem matrícula, e mesmo assim o banco recusa apagá-lo. Por quê, e em que ordem apagar?

**Resolução.** Existe uma turma que aponta para o curso. No SQLite, a conferência precisa estar ligada, com `PRAGMA foreign_keys = ON;`.
```sql
DELETE FROM curso WHERE id = 3;
```
```tela
ERRO: FOREIGN KEY constraint failed
```
Apague primeiro quem aponta, dentro de uma transação:
```sql
BEGIN;
DELETE FROM turma WHERE id = 3;
DELETE FROM curso WHERE id = 3;
COMMIT;
SELECT COUNT(*) FROM curso;
```
```tela
2
```

**Resposta:** porque **uma turma ainda aponta para ele**. Primeiro a turma, depois o curso.

### 9. Trocar o nome de uma coluna
**Enunciado.** O sistema está no ar, e alguém quer trocar o nome da coluna `telefone` para `celular`. O que pode quebrar, e como evitar?

**Resolução.** O programa que está rodando ainda pede `telefone`. Crie `celular`, grave nas duas, copie o que já existe, passe a ler da nova e só então retire a velha.

**Resposta:** **quebra o programa que usa o nome antigo**. Faça em etapas, com as duas colunas vivas por um tempo.
