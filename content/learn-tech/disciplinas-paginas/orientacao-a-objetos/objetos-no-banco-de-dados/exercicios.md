# Objetos no banco de dados: exercícios resolvidos

Algumas respostas citam uma classe ou um método pelo nome. O código inteiro deles entra nesta página quando terminar de ser compilado e testado.

## Consultar

### 1. Quem faz o quê?
**Enunciado.** Diga qual objeto do JDBC cuida de cada tarefa: a) confirmar as mudanças b) guardar o valor do primeiro `?` c) dizer se ainda há linhas

**Resolução.** A transação é da conversa inteira, e não de um comando. O valor é do comando. As linhas são da resposta.

**Resposta.** a) `Connection`, com `commit` b) `PreparedStatement`, com `setString` ou outro `set` c) `ResultSet`, com `next`

### 2. Ache os três erros
**Enunciado.**
```java
PreparedStatement c = conexao.prepareStatement("SELECT nome FROM aluno WHERE entrada = ?");
c.setInt(0, 2024);
ResultSet r = c.executeQuery();
System.out.println(r.getString("nome"));
```
**Resolução.** Leio na ordem. O lugar do parâmetro começa em 1. Falta andar até a primeira linha. E nada é fechado.

**Resposta.** `c.setInt(1, 2024)`, um `while (r.next())` em volta da impressão, e os dois objetos num `try` com recurso.

### 3. O que a consulta devolve?
**Enunciado.** A tabela tem Ana, Bia e Caio. O programa monta `"SELECT matricula FROM aluno WHERE nome = '" + nome + "'"`. Quantas linhas voltam com o nome `Ana`? E com `x' OR '1'='1`?

**Resolução.** Escrevo o comando que o banco recebe. No segundo caso: `WHERE nome = 'x' OR '1'='1'`. A segunda parte é verdadeira para qualquer linha.

**Resposta.** 1 e 3. Quem digitou não sabia nenhum nome e recebeu todos.

### 4. O nome com aspa
**Enunciado.** No mesmo programa, uma pessoa procura por D'Ávila. O que acontece? E com `WHERE nome = ?`?

**Resolução.** O banco recebe `nome = 'D'Ávila'`. O texto acaba no D, e sobra um pedaço que não é SQL.

**Resposta.** Um erro de sintaxe, sem que ninguém tenha tentado nada de errado. Com o parâmetro, a busca funciona: como não há esse nome, devolve zero linhas.

## Mudar e organizar

### 5. Quantas mudaram?
**Enunciado.** Ana entrou em 2023, Bia e Caio em 2024. O que o `executeUpdate` devolve? a) `UPDATE aluno SET entrada = entrada + 1 WHERE entrada = 2024` b) depois, `DELETE FROM aluno WHERE entrada = 1990`

**Resolução.** Ele conta as linhas que combinaram com o `WHERE`.

**Resposta.** 2 e 0. O segundo não é um erro para o banco. Se para o seu programa for, quem precisa conferir é você.

### 6. A vaga que apareceu do nada
**Enunciado.** Um aluno sai da turma B e vai para a A. O programa soma uma vaga na B e tira uma da A. A turma A está com 0 vagas, e o banco recusa número negativo. Como ficam as vagas sem transação e com ela, se a B tinha 4?

**Resolução.** Sem transação, a primeira mudança já foi confirmada quando a segunda falha. Com ela, o `rollback` desfaz a primeira.

**Resposta.** Sem: A com 0 e B com 5, uma vaga que não existe. Com: A com 0 e B com 4, como antes.

### 7. Onde vai cada coisa?
**Enunciado.** Um sistema tem `TelaDeAlunos`, `AlunoDao` e `Aluno`. Em qual fica: a) o `SELECT` b) a regra de que o nome não pode ser vazio c) a mensagem "Matrícula não encontrada"

**Resolução.** Pergunto o que faria cada um mudar. O SQL muda com a tabela. A regra vale para qualquer aluno, venha de onde vier. A mensagem muda com a tela.

**Resposta.** a) em quem cumpre o `AlunoDao` b) em `Aluno`, no construtor c) na tela. O DAO devolve um `Optional` vazio, e a tela decide o que dizer.

### 8. Contar as viagens
**Enunciado.** São 100 turmas. O programa lista as turmas e, para cada uma, busca os alunos. Quantas consultas são feitas? Como fazer com uma? O que muda se uma turma não tem alunos?

**Resolução.** Uma para as turmas e mais uma por turma. Com uma junção, o banco devolve as duas coisas de uma vez. O `JOIN` comum deixaria de fora a turma vazia. O `LEFT JOIN` a mantém, com o aluno vazio.

**Resposta.** 101 consultas. Com `SELECT … FROM turma t LEFT JOIN aluno a ON a.turma = t.codigo`, uma só, e a turma vazia aparece.

## Mapear objetos

### 9. O que o JPA grava?
**Enunciado.** O que acontece no banco, depois do `commit`?
```java
em.getTransaction().begin();
Aluno a = em.find(Aluno.class, "A1");
Aluno b = new Aluno("A5", "Eva");
a.setNome("Ana Lima");
b.setNome("Eva Reis");
em.getTransaction().commit();
```
**Resolução.** O `a` veio do `EntityManager`, que o acompanha. O `b` nasceu de um `new`, e ninguém contou ao `EntityManager`.

**Resposta.** O nome de A1 muda. A Eva não entra: faltou `em.persist(b)`.

### 10. Ser o mapeador
**Enunciado.** Escreva o `INSERT` e o `UPDATE` que o `Mapeador` faria para `@Tabela("livro") record Livro(@Chave String isbn, String titulo)`.

**Resolução.** O `INSERT` tem todos os campos, e um `?` para cada. O `UPDATE` troca os que não são chave e procura pela chave.

**Resposta.** `INSERT INTO livro (isbn, titulo) VALUES (?, ?)` e `UPDATE livro SET titulo = ? WHERE isbn = ?`.

### 11. Um record como entidade
**Enunciado.** Alguém pôs `@Entity` num `record`, e a biblioteca recusou. Por quê? O `record` ainda serve para algo num sistema com JPA?

**Resolução.** A especificação pede um construtor sem parâmetros e diz que `record` não pode ser entidade. Os campos dele nunca mudam, e o JPA vive de ver campos mudarem.

**Resposta.** Use uma classe para a entidade. O `record` serve bem para o resultado de uma consulta que ninguém vai alterar, como uma linha de relatório.

### 12. Duas pessoas na mesma ficha
**Enunciado.** Ana e Bia abrem o mesmo curso, com `versao` 7. Ana grava primeiro. Depois, Bia grava. O comando é `UPDATE curso SET nome = ?, versao = versao + 1 WHERE id = ? AND versao = ?`. O que o `executeUpdate` devolve para cada uma?

**Resolução.** Ana acha a versão 7, grava e deixa a 8. Bia ainda procura a 7, que não existe mais.

**Resposta.** 1 para Ana e 0 para Bia. O zero é o aviso: alguém mexeu antes. O programa mostra os dados novos a Bia, em vez de apagar em silêncio o que Ana fez.
