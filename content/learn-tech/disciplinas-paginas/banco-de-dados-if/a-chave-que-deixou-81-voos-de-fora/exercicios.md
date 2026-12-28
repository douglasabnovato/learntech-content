# A chave que deixou 81 voos de fora: exercícios resolvidos

As consultas rodaram no SQLite. Tente responder antes de abrir a resolução.

## Escolher a chave

### 1. Qual é a chave?
**Enunciado.** Uma escola guarda notas: aluno, matéria, bimestre, nota. Que colunas formam a chave?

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
**Enunciado.** Cada gravação guarda o código do estúdio. Escreva a consulta que acha gravações com um código que não está na tabela de estúdios.

**Resolução.**
```sql
CREATE TABLE estudio (codigo TEXT PRIMARY KEY);
CREATE TABLE gravacao (id INTEGER PRIMARY KEY, estudio TEXT);
INSERT INTO estudio VALUES ('SED'), ('ESC');
INSERT INTO gravacao VALUES (1, 'SED'), (2, 'XXX'), (3, 'ESC');
SELECT id, estudio FROM gravacao g WHERE NOT EXISTS (SELECT 1 FROM estudio e WHERE e.codigo = g.estudio);
```
```tela
2 | XXX
```

### 6. A conta fecha?
**Enunciado.** O arquivo de uma rádio tem 640 exibições, e a tabela ficou com 611. Quantas faltam, e qual o próximo passo?

**Resolução.** Faltam 640 − 611 = **29**. Separe as linhas recusadas num arquivo e procure o que têm em comum. Se todas repetirem programa e dia, com horas diferentes, o problema é a chave, e não os dados.

## Quando o negócio muda

### 7. Mudou o horário
**Enunciado.** A exibição das 20h passou para as 21h, e já há participações marcadas nela. O que muda em cada desenho?

**Resolução.** Com a chave longa, muda a exibição e também todas as participações dela. Por padrão, o banco recusa mudar só um dos lados. Nos bancos que aceitam, um caminho é criar a chave estrangeira com `ON UPDATE CASCADE`, que leva a mudança às participações. O Oracle não tem essa opção. Com o número inventado, muda uma linha.

### 8. Sobra alguma?
**Enunciado.** Numa tabela de dependentes, a chave proposta é (funcionário, número do dependente, nome do dependente). O número recomeça em 1 para cada funcionário. Sobra alguma coluna?

**Resolução.** Sobra o nome. Funcionário e número já não repetem. Com o nome na chave, corrigir um acento mudaria a chave, e o mesmo dependente 1 poderia entrar duas vezes, com nomes diferentes.

### 9. Duas rádios
**Enunciado.** O sistema vai receber outra rádio, que numera os programas do mesmo jeito e também tem um programa 1 às 7h. E agora?

**Resolução.** A rádio entra na promessa: `UNIQUE (radio, programa, dia, hora)`. O mesmo vale na tabela de programas, já que cada rádio tem o seu programa 1. Toda vez que o negócio cresce, releia as chaves.
