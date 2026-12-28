# A chave que deixou 81 voos de fora: exercícios resolvidos

As consultas rodaram no SQLite. Tente responder antes de abrir a resolução.

## Escolher a chave

### 1. Qual é a chave?
**Enunciado.** Uma escola guarda notas: aluno, matéria, bimestre, nota.

**Resolução.** Aluno, matéria e bimestre. Tire um e pergunte: sem o bimestre, a mesma pessoa só teria uma nota de matemática no ano.

### 2. Ligação ou coisa?
**Enunciado.** Alunos fazem cursos. Cada matrícula tem uma data e recebe várias parcelas. A que a parcela aponta?

**Resolução.** À **matrícula**. Apontando ao aluno, não se saberia de qual curso é. A matrícula é a entidade associativa, e `UNIQUE (aluno, curso)` guarda a promessa. Se a pessoa puder repetir o curso, entra o semestre.

### 3. A quadra
**Enunciado.** Reservas têm quadra, dia, hora de início e hora de fim. A chave (quadra, dia, início) impede duas reservas ao mesmo tempo?

**Resolução.** Não. Das 8h às 10h e das 9h às 11h têm inícios diferentes e se cruzam. A chave só barra valores **iguais**. O cruzamento pede outra conferência: uma começa antes de a outra acabar, e acaba depois de a outra começar.

## Ler o que o banco recusou

### 4. Leia a recusa
**Enunciado.** Numa carga, aparece `UNIQUE constraint failed: aluno.nome`. Dado errado ou chave errada?

**Resolução.** Chave errada, quase sempre: duas pessoas podem ter o mesmo nome. Se as duas linhas forem **a mesma** pessoa, aí é dado repetido. Olhe as duas antes de decidir.

### 5. Conte os órfãos
**Enunciado.** Escreva a consulta que acha rotas com um destino que não está na tabela de aeroportos.

**Resolução.**
```sql
CREATE TABLE aeroporto (codigo TEXT PRIMARY KEY);
CREATE TABLE rota (id INTEGER PRIMARY KEY, destino TEXT);
INSERT INTO aeroporto VALUES ('GIG'), ('JDF');
INSERT INTO rota VALUES (1, 'GIG'), (2, 'XXX'), (3, 'JDF');
SELECT id, destino FROM rota r WHERE NOT EXISTS (SELECT 1 FROM aeroporto a WHERE a.codigo = r.destino);
```
```tela
2 | XXX
```

### 6. A conta fecha?
**Enunciado.** O arquivo tem 2.312 voos, e a tabela ficou com 2.231. Quantos faltam, e qual o próximo passo?

**Resolução.** Faltam **81**. Separe as linhas recusadas num arquivo e procure o que têm em comum. Aqui, todas repetiam número e dia.

## Quando o negócio muda

### 7. Mudou o horário
**Enunciado.** O voo das 8h passou para as 9h. O que muda em cada desenho?

**Resolução.** Com a chave longa, muda o voo e também todas as reservas dele, juntos, numa transação. Com o número inventado, muda uma linha.

### 8. Sobra alguma?
**Enunciado.** Numa tabela de dependentes, a chave proposta é (funcionário, número do dependente, nome do dependente). O número recomeça em 1 para cada funcionário.

**Resolução.** Sobra o nome. Funcionário e número já não repetem. Com o nome na chave, corrigir um acento mudaria a chave, e o mesmo dependente 1 poderia entrar duas vezes, com nomes diferentes.

### 9. Duas companhias
**Enunciado.** O sistema vai receber outra companhia, que também tem um voo 10 às 8h. E agora?

**Resolução.** A companhia entra na promessa: `UNIQUE (companhia, numero, dia, hora)`. Toda vez que o negócio cresce, releia as chaves.
