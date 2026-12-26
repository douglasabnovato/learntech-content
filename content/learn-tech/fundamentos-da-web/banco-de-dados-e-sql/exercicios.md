# Exercícios resolvidos

O banco é o de [biblioteca.js](/fundamentos-da-web/banco-de-dados-e-sql/exemplo/biblioteca.js), o mesmo da demonstração.

> O SQL das respostas 4 a 11 é lido desta página e executado em testes automáticos, no SQLite e no banco da página. As outras foram conferidas à mão.

# Desenho

## 1. Qual é a ligação?
**Enunciado.** Diga se é 1 para 1, 1 para muitos ou muitos para muitos: a) país e capital; b) pedido e itens; c) alunos e disciplinas; d) pessoa e a pessoa que a gerencia.

**Resposta.** a) 1 para 1; b) 1 para muitos; c) muitos para muitos; d) 1 para muitos, na mesma tabela.

## 2. Do desenho às tabelas
**Enunciado.** Alunos cursam disciplinas, com nota, ano e semestre. Uma pessoa pode repetir a disciplina. Quais são as tabelas e as chaves?

**Resposta.**
- `alunos (id, nome)`
- `disciplinas (id, nome)`
- `matriculas (aluno_id, disciplina_id, ano, semestre, nota)`

A chave de `matriculas` são as quatro primeiras colunas. Só com aluno e disciplina, ninguém poderia repetir. A nota fica ali porque é da ligação.

## 3. Qual chave?
**Enunciado.** Em `alunos (ra, cpf, nome, nascimento)`, quais são as candidatas? `(ra, nome)` é uma chave?

**Resposta.** `ra` e `cpf` são candidatas. `(ra, nome)` identifica, mas tem uma coluna sobrando: é só uma superchave.

# Tabelas e dados

## 4. Criar com regras
**Enunciado.** Crie `avaliacoes`: cada uma tem número, livro, nota inteira de 1 a 5 e um comentário opcional. Ao apagar o livro, elas saem junto.

**Resposta.**
```sql
CREATE TABLE avaliacoes (
  id INTEGER PRIMARY KEY,
  livro_id INTEGER NOT NULL,
  nota INTEGER NOT NULL CHECK (nota BETWEEN 1 AND 5),
  comentario TEXT,
  FOREIGN KEY (livro_id) REFERENCES livros (id) ON DELETE CASCADE
);
```

## 5. Registrar a devolução
**Enunciado.** O empréstimo 2 voltou em 26/12/2026.

**Resposta.**
```sql
UPDATE emprestimos SET volta = '2026-12-26' WHERE id = 2;
```

## 6. Apagar com cuidado
**Enunciado.** Apague os leitores que nunca pegaram um livro.

**Resposta.** Primeiro veja quem são. Depois troque `SELECT *` por `DELETE`.
```sql
SELECT * FROM leitores WHERE NOT EXISTS (SELECT 1 FROM emprestimos e WHERE e.leitor_id = leitores.id);
DELETE FROM leitores WHERE NOT EXISTS (SELECT 1 FROM emprestimos e WHERE e.leitor_id = leitores.id);
```

# Consultas

## 7. Filtrar e ordenar
**Enunciado.** Liste título e ano dos livros de 2000 em diante, ou sem ano, do mais novo para o mais antigo. Nos empates, por título.

**Resposta.**
```sql
SELECT titulo, ano FROM livros WHERE ano >= 2000 OR ano IS NULL ORDER BY ano DESC, titulo;
```

## 8. Três tabelas
**Enunciado.** Mostre cada livro com o nome de quem escreveu. Livros sem autoria também aparecem.

**Resposta.**
```sql
SELECT l.titulo, a.nome
FROM livros l
LEFT JOIN livro_autor la ON la.livro_id = l.id
LEFT JOIN autores a ON a.id = la.autor_id
ORDER BY l.titulo, a.nome;
```
Com `JOIN` no lugar do segundo `LEFT JOIN`, "Sem data" sumiria.

## 9. Contar por grupo
**Enunciado.** Quantos empréstimos cada livro teve? Mostre também os que tiveram zero.

**Resposta.**
```sql
SELECT l.titulo, COUNT(e.id) AS total
FROM livros l
LEFT JOIN emprestimos e ON e.livro_id = l.id
GROUP BY l.id, l.titulo
ORDER BY total DESC, l.titulo;
```
`COUNT(*)` daria 1 para quem não teve nenhum: a linha existe, só que vazia.

## 10. Filtrar o grupo
**Enunciado.** Que leitores pegaram mais de um livro, contando só as saídas a partir de outubro de 2026?

**Resposta.**
```sql
SELECT p.nome, COUNT(*) AS total
FROM leitores p
JOIN emprestimos e ON e.leitor_id = p.id
WHERE e.saida >= '2026-10-01'
GROUP BY p.id, p.nome
HAVING COUNT(*) > 1;
```

## 11. FULL JOIN sem FULL JOIN
**Enunciado.** No MySQL, mostre todos os leitores e todos os livros emprestados, com ou sem par. Ligue por `emprestimos`.

**Resposta.** Um `LEFT JOIN`, mais o que sobrou do outro lado:
```sql
SELECT p.nome, e.livro_id FROM leitores p LEFT JOIN emprestimos e ON e.leitor_id = p.id
UNION ALL
SELECT p.nome, e.livro_id FROM leitores p RIGHT JOIN emprestimos e ON e.leitor_id = p.id WHERE p.id IS NULL;
```
Aqui a segunda parte vem vazia: todo empréstimo tem leitor. Com `UNION`, linhas iguais de verdade se perderiam.

# Programa

## 12. Emprestar sem errar
**Enunciado.** Escreva a função que registra um empréstimo só se houver cópia livre.

**Resposta.** Está em [principal.mjs](/fundamentos-da-web/banco-de-dados-e-sql/exemplo/principal.mjs). Três cuidados:
1. conferir e gravar ficam na mesma transação;
2. os valores vão nos `?`;
3. se algo falhar, `ROLLBACK`.

Num servidor com muita gente ao mesmo tempo, veja também como o seu banco trava linhas: no MySQL e no PostgreSQL, `SELECT ... FOR UPDATE`.
