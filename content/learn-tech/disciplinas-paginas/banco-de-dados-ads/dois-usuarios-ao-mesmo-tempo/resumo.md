# Dois usuários ao mesmo tempo

Sozinho, o programa funciona. Com duas pessoas clicando no mesmo segundo, o estoque fica errado. O começo sobre transações está em [Banco de dados e SQL](/fundamentos-da-web/banco-de-dados-e-sql); aqui, o que acontece quando elas se cruzam.

## A ideia central: o que cada um enxerga

| O que pode dar errado | A cena |
|---|---|
| leitura suja | li um valor que o outro ainda não confirmou, e ele desistiu |
| leitura que não se repete | li duas vezes, e o valor mudou no meio |
| linha fantasma | contei duas vezes, e apareceu uma linha nova |
| atualização perdida | os dois leram 10, os dois gravaram 9 |

O **nível de isolamento** diz o que o banco impede. No [PostgreSQL](https://www.postgresql.org/docs/current/transaction-iso.html):

| Nível | Impede | O que pede de você |
|---|---|---|
| Read Committed (o padrão) | leitura suja | cuidado com "ler, decidir e gravar" |
| Repeatable Read | também a leitura que não se repete e a fantasma | repetir a transação quando ela falhar |
| Serializable | qualquer resultado que não sairia de uma ordem, uma por vez | o mesmo, com mais falhas |

A tabela vale para o PostgreSQL. Outros bancos usam os mesmos nomes com outro padrão e outro comportamento: leia a documentação do seu.

Subir o nível não é "ligar a segurança": a transação pode ser recusada, e o programa precisa **tentar de novo**.

## Exemplo completo: o último ingresso
Resta um ingresso. Ana e Beto compram juntos. O programa lê o estoque, decide e grava. Os comandos abaixo rodam em sequência, na ordem ruim:

```sql
CREATE TABLE sessao (id INTEGER PRIMARY KEY, livres INTEGER NOT NULL);
CREATE TABLE compra (sessao_id INTEGER, pessoa VARCHAR(20));
INSERT INTO sessao VALUES (1, 1);
SELECT livres FROM sessao WHERE id = 1; -- Ana vê 1
SELECT livres FROM sessao WHERE id = 1; -- Beto vê 1
UPDATE sessao SET livres = 0 WHERE id = 1; -- Ana grava 1 - 1
INSERT INTO compra VALUES (1, 'Ana');
UPDATE sessao SET livres = 0 WHERE id = 1; -- Beto grava 1 - 1
INSERT INTO compra VALUES (1, 'Beto');
SELECT livres, (SELECT COUNT(*) FROM compra) FROM sessao;
```
```tela
1
1
linhas alteradas: 1
linhas alteradas: 1
0 | 2
```

Dois ingressos vendidos para um lugar, sem erro nenhum na tela.

**Conserto 1: decidir e gravar num comando só.** A condição vai no `WHERE`, e o programa olha **quantas linhas mudaram**:

```sql
DELETE FROM compra;
UPDATE sessao SET livres = 1;
UPDATE sessao SET livres = livres - 1 WHERE id = 1 AND livres >= 1; -- Ana
UPDATE sessao SET livres = livres - 1 WHERE id = 1 AND livres >= 1; -- Beto
```
```tela
linhas alteradas: 2
linhas alteradas: 1
linhas alteradas: 1
linhas alteradas: 0
```

Beto recebeu **zero**: não há mais ingresso, e a compra dele não é gravada. Com os dois de verdade ao mesmo tempo, o PostgreSQL faz o segundo esperar o primeiro e testa a condição de novo, no valor já atualizado.

**Conserto 2: reservar a linha.** Quando a decisão precisa de várias contas, leia já com a trava. Este trecho é do PostgreSQL:

```sql
BEGIN;
SELECT livres FROM sessao WHERE id = 1 FOR UPDATE;
-- o programa decide; quem pedir a mesma linha com FOR UPDATE espera
UPDATE sessao SET livres = livres - 1 WHERE id = 1;
COMMIT;
```

**Conserto 3: conferir a versão.** Para uma tela que fica aberta por minutos, não se segura trava. Guarda-se a versão lida, e só se grava se ela ainda for a mesma:

```sql
CREATE TABLE pagina (id INTEGER PRIMARY KEY, texto VARCHAR(80), versao INTEGER NOT NULL);
INSERT INTO pagina VALUES (1, 'original', 1);
UPDATE pagina SET texto = 'da Ana', versao = versao + 1 WHERE id = 1 AND versao = 1;
UPDATE pagina SET texto = 'do Beto', versao = versao + 1 WHERE id = 1 AND versao = 1;
SELECT texto, versao FROM pagina;
```
```tela
linhas alteradas: 1
linhas alteradas: 0
da Ana | 2
```

Beto recebe zero e vê o aviso: "alguém alterou esta página". O texto da Ana não se perde.

## Passo a passo
1. Procure no código o trio **ler, decidir, gravar**.
2. Cabe num `UPDATE` com condição? Faça assim e confira quantas linhas mudaram.
3. Não cabe? Trave a linha com `FOR UPDATE`, numa transação curta.
4. Há uma pessoa pensando no meio? Use a versão.
5. Ponha também a regra na tabela: `CHECK (livres >= 0)`.
6. Nunca espere rede, e-mail ou pessoa com a transação aberta.
7. Se a transação falhar por conflito, repita **inteira**, algumas vezes, e depois avise.

## Para fazer hoje
- [ ] Achei um "ler, decidir e gravar" e passei a decisão para o `WHERE`.
