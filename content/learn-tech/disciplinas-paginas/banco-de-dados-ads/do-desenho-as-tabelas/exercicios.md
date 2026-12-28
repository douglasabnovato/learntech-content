# Do desenho às tabelas: exercícios resolvidos

Entidade vira tabela, e ligação vira chave. Os exercícios usam as tabelas da biblioteca de ferramentas do bairro.

## Que chave usar

### 1. O número do empréstimo
**Enunciado.** Por que `emprestimo` tem um `id` próprio, em vez da chave (morador, ferramenta, número)?

**Resolução.** A Ana pode levar a furadeira 1 em maio e outra vez em junho. A combinação das três colunas seria a mesma.

**Resposta:** porque **a combinação se repete** quando a mesma pessoa leva o mesmo exemplar de novo.

### 2. Curtidas
**Enunciado.** Uma tabela de curtidas tem a pessoa e a foto. Ela precisa de um `id`?

**Resolução.** Cada pessoa curte uma foto uma vez só. O par já identifica a linha, e ainda barra a curtida dupla:
```sql
CREATE TABLE curtida (pessoa_id INTEGER, foto_id INTEGER, PRIMARY KEY (pessoa_id, foto_id));
INSERT INTO curtida VALUES (1, 10);
INSERT INTO curtida VALUES (1, 10);
```
```tela
ERRO: UNIQUE constraint failed: curtida.pessoa_id, curtida.foto_id
```

**Resposta:** **não precisa**. A chave é o par (pessoa, foto).

### 3. Código de barras
**Enunciado.** A chave deve ser um dado de verdade, como o código de barras, ou um `id` inventado?

**Resolução.** Um código digitado errado será corrigido um dia. Se ele é a chave, a correção se espalha por todas as tabelas que o usam.

**Resposta:** use o **`id` nas ligações** e ponha `UNIQUE` no código de barras. A correção fica num lugar só, e a repetição continua proibida.

## Ligar as tabelas

### 4. Um armário para cada um
**Enunciado.** Cada morador tem no máximo um armário, e cada armário é de no máximo um morador. Como criar a tabela?

**Resolução.** A chave do morador vai para o armário, sem poder se repetir. Os vazios não contam como repetidos: há dois armários livres.
```sql
CREATE TABLE armario (id INTEGER PRIMARY KEY, morador_id INTEGER UNIQUE REFERENCES morador (id));
INSERT INTO armario VALUES (1, 1), (2, NULL), (3, NULL);
INSERT INTO armario VALUES (4, 1);
```
```tela
ERRO: UNIQUE constraint failed: armario.morador_id
```

**Resposta:** com **`UNIQUE` na chave estrangeira**. É ele que faz o 1 para 1.

### 5. Chefe de quem
**Enunciado.** Onde fica a ligação "chefe de", se chefe e chefiado são da mesma tabela?

**Resolução.** A coluna aponta para a própria tabela. Na consulta, a tabela entra duas vezes, com dois apelidos.
```sql
CREATE TABLE pessoa (id INTEGER PRIMARY KEY, nome VARCHAR(80) NOT NULL, chefe_id INTEGER REFERENCES pessoa (id));
INSERT INTO pessoa VALUES (1, 'Lia', NULL), (2, 'Ravi', 1), (3, 'Noa', 1);
SELECT p.nome, c.nome AS chefe FROM pessoa p LEFT JOIN pessoa c ON c.id = p.chefe_id ORDER BY p.id;
```
```tela
Lia | NULL
Ravi | Lia
Noa | Lia
```

**Resposta:** **na própria tabela**, numa coluna `chefe_id`, que fica vazia para quem não tem chefe.

### 6. Voltar ao desenho
**Enunciado.** A tabela `aula` tem dia, sala (só o número), `morador_id` e `ferramenta_id`. Que entidades ela liga?

**Resolução.** Procure as chaves estrangeiras: há duas. A sala é um número solto, sem tabela para onde apontar.

**Resposta:** **morador e ferramenta**. Se a sala ganhar dados próprios, como o número de lugares, crie a tabela e a ligação.

## As regras no banco

### 7. Duas aulas ao mesmo tempo
**Enunciado.** Uma sala só recebe uma aula por dia, e uma pessoa só ensina uma aula por dia. Que chaves garantem as duas regras?

**Resolução.** São dois pares que não podem se repetir. Um vira a chave primária, e o outro, um `UNIQUE`.
```sql
CREATE TABLE aula (dia DATE, sala INTEGER, morador_id INTEGER, PRIMARY KEY (dia, sala), UNIQUE (dia, morador_id));
INSERT INTO aula VALUES ('2026-06-06', 1, 1);
INSERT INTO aula VALUES ('2026-06-06', 2, 1);
```
```tela
ERRO: UNIQUE constraint failed: aula.dia, aula.morador_id
```

**Resposta:** **`PRIMARY KEY (dia, sala)` e `UNIQUE (dia, morador_id)`**. Escolher a chave é escolher a regra.

### 8. Voltagem só na elétrica
**Enunciado.** Numa tabela só, com `tipo` e `voltagem`, garanta que a ferramenta manual não tenha voltagem e que a elétrica tenha.

**Resolução.** As duas perguntas precisam ter a mesma resposta: é elétrica? tem voltagem?
```sql
CREATE TABLE item (id INTEGER PRIMARY KEY, tipo VARCHAR(10) NOT NULL, voltagem INTEGER,
  CHECK ((tipo = 'eletrica') = (voltagem IS NOT NULL)));
INSERT INTO item VALUES (1, 'manual', NULL), (2, 'eletrica', 220);
INSERT INTO item VALUES (3, 'manual', 127);
```
```tela
ERRO: CHECK constraint failed: (tipo = 'eletrica') = (voltagem IS NOT NULL)
```

**Resposta:** com um **`CHECK` que compara as duas perguntas**. Ele recusa a manual com voltagem e a elétrica sem.

### 9. Apagar um morador
**Enunciado.** Alguém tenta apagar a Ana, que já levou ferramentas. O que o banco deve fazer?

**Resolução.** O empréstimo aponta para ela e ficaria sem dono. No SQLite, rode antes `PRAGMA foreign_keys = ON;`, porque muitos programas deixam essa conferência desligada.
```sql
DELETE FROM morador WHERE id = 1;
```
```tela
ERRO: FOREIGN KEY constraint failed
```

**Resposta:** **recusar**, porque o histórico importa. Se a pessoa pedir para sair, troque o nome por algo neutro, depois de conferir o que a lei manda guardar.
