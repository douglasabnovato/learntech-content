# Normalizar, e saber parar: exercícios resolvidos

Esta coluna fala da chave, da chave inteira, e só da chave? Os exercícios usam a planilha e as tabelas do festival.

## Achar o defeito

### 1. Dois instrumentos numa célula
**Enunciado.** A tabela diz: Ana, instrumentos "violão, canto". Como deixar isso na 1ª forma normal?

**Resolução.** Uma célula guarda um valor só. Com a lista, quem procura "canto" acharia também "cantoria".

**Resposta:** **uma linha por instrumento**, numa tabela com pessoa e instrumento.

### 2. Notas da escola
**Enunciado.** A tabela `nota` tem aluno, disciplina, nome do aluno, professor e valor. A chave é (aluno, disciplina), e cada disciplina tem um professor. O que sai na 2ª forma?

**Resolução.** Veja o que depende de meia chave. O nome depende só do aluno. O professor depende só da disciplina.

**Resposta:** saem **o nome do aluno e o professor**, cada um para a sua tabela. Em `nota` ficam aluno, disciplina e valor.

### 3. CEP e cidade
**Enunciado.** A tabela `cliente` tem id, nome, cep e cidade. Ela está na 3ª forma normal?

**Resolução.** Sabendo o CEP, sabe-se a cidade, e o CEP não é a chave. Na prática, o endereço é lido inteiro, e o CEP quase não muda.

**Resposta:** **em rigor, não está**. Muita gente mantém assim, como repetição escolhida. Anote o motivo.

### 4. Um mês em cada coluna
**Enunciado.** Uma tabela com as vendas de cada produto, ano a ano, tem as colunas `jan`, `fev`, `mar` e assim por diante. Qual é o problema?

**Resolução.** O mês virou nome de coluna, e não dado. Para somar o ano, é preciso escrever doze nomes.

**Resposta:** **o mês devia ser um dado**: use produto, ano, mês e valor, com uma linha por mês.

## Provar com os dados

### 5. A consulta que não prova
**Enunciado.** A consulta procura títulos com mais de um local e não traz nada. Isso prova que cada título tem um local só?
```sql
SELECT titulo, COUNT(DISTINCT local) FROM planilha
GROUP BY titulo HAVING COUNT(DISTINCT local) > 1;
```

**Resolução.** Ela só diz que estes dados não desmentem a regra. Amanhã pode haver duas oficinas de violão, em lugares diferentes.

**Resposta:** **não prova**. Quem confirma a regra é quem conhece o festival.

### 6. Apagar o Caio
**Enunciado.** Só o Caio se inscreveu na oficina de dança, a `o3`. O que se perde ao apagar a inscrição dele na planilha? E nas tabelas?

**Resolução.** Apague nos dois lugares e procure a oficina.
```sql
DELETE FROM planilha WHERE pessoa = 'p3';
DELETE FROM inscricao WHERE pessoa_id = 'p3';
SELECT (SELECT COUNT(*) FROM planilha WHERE oficina = 'o3') AS na_planilha,
       (SELECT COUNT(*) FROM oficina WHERE id = 'o3') AS nas_tabelas;
```
```tela
0 | 1
```

**Resposta:** na planilha, **a oficina de dança some junto**. Nas tabelas, ela continua lá, sem inscritos.

### 7. Cortar pelo título
**Enunciado.** Alguém corta `oficina` em dois pedaços: um com id e título, outro com título e local. Qual é o risco?

**Resolução.** Se duas oficinas têm o mesmo título, a junção casa cada id com os dois locais, e aparecem linhas que nunca existiram.

**Resposta:** **linhas falsas** na volta. Separe sempre pela chave.

## Repetir de propósito

### 8. O total de inscritos
**Enunciado.** A oficina ganhou uma coluna com o total de inscritos. Alguém inscreveu o Caio no canto, a `o2`, e esqueceu de atualizar o total. Que consulta acha o erro?

**Resolução.** Compare o número guardado com a contagem de verdade.
```sql
ALTER TABLE oficina ADD COLUMN inscritos INTEGER NOT NULL DEFAULT 0;
UPDATE oficina SET inscritos = (SELECT COUNT(*) FROM inscricao i WHERE i.oficina_id = oficina.id);
INSERT INTO inscricao VALUES ('p3', 'o2', '14:10');
SELECT o.id, o.inscritos, COUNT(i.pessoa_id) AS contados
FROM oficina o LEFT JOIN inscricao i ON i.oficina_id = o.id
GROUP BY o.id, o.inscritos HAVING o.inscritos <> COUNT(i.pessoa_id);
```
```tela
o2 | 1 | 2
```

**Resposta:** a que **compara o total com a contagem**. Deixe-a rodando todo dia.

### 9. O registro de acessos
**Enunciado.** Uma tabela guarda cada acesso ao site, com o nome da pessoa escrito em cada linha. Ela precisa estar na 3ª forma normal?

**Resolução.** Essa tabela só cresce, e ninguém altera linhas antigas. O nome como era naquele dia pode ser justamente o que se quer guardar.

**Resposta:** **nem sempre**. A normalização protege dados que mudam.
