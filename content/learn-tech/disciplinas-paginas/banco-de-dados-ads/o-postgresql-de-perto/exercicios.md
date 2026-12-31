# O PostgreSQL de perto: exercícios resolvidos

O SQL é uma língua com sotaques. Os exercícios tratam de tipos, de índices e do que muda entre o SQLite e o PostgreSQL.

## Índices

### 1. Procurar só pelo dia
**Enunciado.** Um índice foi criado em (pessoa, dia). Ele ajuda uma consulta que procura só pelo dia?

**Resolução.** Pense numa lista telefônica, em ordem de sobrenome e depois de nome. Quem só sabe o nome precisa ler quase tudo.

**Resposta:** **ajuda pouco**. Ponha primeiro a coluna que as consultas sempre informam.

### 2. Maiúsculas no e-mail
**Enunciado.** Há um índice em `email`, mas a consulta usa `lower(email)` e não o aproveita. O que fazer?

**Resolução.** O índice guarda o e-mail como foi escrito, e a consulta procura outra coisa. Crie o índice sobre a mesma conta:
```sql
CREATE TABLE conta (id INTEGER PRIMARY KEY, email TEXT NOT NULL);
CREATE UNIQUE INDEX conta_email ON conta (lower(email));
INSERT INTO conta (email) VALUES ('Ana@example.org');
INSERT INTO conta (email) VALUES ('ana@example.org');
```
```tela
ERRO: UNIQUE constraint failed: index 'conta_email'
```

**Resposta:** crie **um índice sobre `lower(email)`**. Sendo único, ele ainda barra dois cadastros que só diferem na maiúscula.

### 3. Dez índices
**Enunciado.** Uma tabela tem um índice em cada uma das dez colunas. As buscas não melhoraram, e gravar ficou mais lento. Por quê?

**Resolução.** Cada gravação atualiza a tabela e também os índices. Um índice que nenhuma busca usa só cobra.

**Resposta:** porque **toda gravação paga por todos eles**. Fique com os que servem a buscas que existem.

## Tipos e contas

### 4. As inscrições de junho
**Enunciado.** As inscrições guardam dia e hora. Alguém procura as de junho com `BETWEEN '2026-06-01' AND '2026-06-30'`. O que se perde?

**Resolução.** "2026-06-30", sem hora, é o começo do dia 30. Tudo o que vem depois da meia-noite fica fora.
```sql
CREATE TABLE inscricao (quando TEXT);
INSERT INTO inscricao VALUES ('2026-06-01 09:00'), ('2026-06-30 18:20');
SELECT COUNT(*) FROM inscricao WHERE quando BETWEEN '2026-06-01' AND '2026-06-30';
SELECT COUNT(*) FROM inscricao WHERE quando >= '2026-06-01' AND quando < '2026-07-01';
```
```tela
1
2
```

**Resposta:** perde-se **quase todo o dia 30**. Use do começo do mês até antes do começo do seguinte.

### 5. Sete dividido por dois
**Enunciado.** No PostgreSQL e no SQLite, que resultado dá `7 / 2`? E `7 / 2.0`?

**Resolução.** Nesses dois bancos, inteiro dividido por inteiro dá inteiro. Em outro, teste antes. Com casa decimal em um dos lados, a conta sai completa.
```sql
SELECT 7 / 2 AS inteiro, 7 / 2.0 AS completo;
```
```tela
3 | 3.5
```

**Resposta:** **3 e 3,5**. Numa média ou porcentagem, ponha casa decimal em um dos lados.

### 6. Um evento, dois fusos
**Enunciado.** Um evento é às 19h em São Paulo, e alguém vai assistir de Lisboa. O que guardar no banco?

**Resolução.** O `timestamptz` guarda um ponto no tempo e mostra a hora no fuso de quem lê. Ele não guarda de que fuso o dado veio.

**Resposta:** guarde **o momento, em `timestamptz`**. Guarde também o fuso do evento, para a tela poder dizer "19h em São Paulo" e para refazer a conta se a regra do fuso mudar.

## De um banco para o outro

### 7. Ontem não é data
**Enunciado.** O SQLite aceitou o texto `'ontem'` numa coluna `DATE`. O que faria o PostgreSQL?

**Resolução.** No SQLite, `DATE` é quase um enfeite. O PostgreSQL confere se o texto é uma data.

**Resposta:** **recusaria**. Teste a gravação no banco que você vai usar de verdade.

### 8. O número que pulou
**Enunciado.** O último `id` era 9, e o seguinte foi 12. Alguém apagou linhas?

**Resolução.** Uma transação desfeita também gasta números, e eles não voltam.

**Resposta:** **não dá para concluir**. O `id` identifica, e não conta. Se a lei pede numeração sem buracos, use outro dado, com regra própria.

### 9. Trocar de banco
**Enunciado.** O sistema vai sair do SQLite e ir para o PostgreSQL. O que conferir primeiro?

**Resolução.** Procure o que o SQLite deixava passar: data em texto, texto em coluna de número, dinheiro e maiúsculas nas buscas. A numeração precisa continuar do último valor.

**Resposta:** **os tipos e a numeração**. Depois, compare as tabelas nas duas direções: o que está em uma e não na outra.
