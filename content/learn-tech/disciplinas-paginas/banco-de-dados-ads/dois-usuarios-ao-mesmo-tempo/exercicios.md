# Dois usuários ao mesmo tempo: exercícios resolvidos

Sozinho, o programa funciona. Os exercícios tratam do que acontece quando duas transações se cruzam.

## Dar nome ao problema

### 1. Que nome tem cada cena?
**Enunciado.** (a) O relatório soma os pedidos, e a contagem no rodapé não bate, porque entrou um pedido no meio. (b) Vi o preço novo, e o outro desistiu da mudança.

**Resolução.** Na primeira, apareceu uma linha que não estava lá. Na segunda, li um valor que nunca foi confirmado.

**Resposta:** (a) é **linha fantasma**; (b) é **leitura suja**, que o PostgreSQL não permite em nenhum nível.

### 2. O impasse
**Enunciado.** Ana trava a linha 1 e pede a 2. Beto trava a 2 e pede a 1. O que o banco faz, e como evitar?

**Resolução.** Cada um espera pelo outro, para sempre. O PostgreSQL percebe e cancela uma das duas transações, sem prometer qual.

**Resposta:** **cancela uma delas**. Para evitar, todos travam na mesma ordem, por exemplo, do menor `id` para o maior.

### 3. A mensagem de conflito
**Enunciado.** O programa usa Repeatable Read e recebeu "could not serialize access". Isso é um defeito do banco?

**Resolução.** Outra transação mudou a mesma linha, e o banco se recusa a gravar por cima de uma leitura velha.

**Resposta:** **não é defeito**, é o combinado desse nível. Repita a transação desde o começo, com leituras novas.

## Escolher o conserto

### 4. O CHECK teria salvado?
**Enunciado.** Os dois programas leram 1 e gravaram o valor 0. Uma regra `CHECK (livres >= 0)` teria evitado a venda dupla?

**Resolução.** O valor 0 passa na regra, nas duas vezes. Ela só ajuda se a conta for feita no banco, com `livres - 1`: aí o segundo tentaria −1.

**Resposta:** **não teria**. O `CHECK` vê o valor gravado, e não o que o programa leu antes.

### 5. O contador que perde a conta
**Enunciado.** O programa lê quantas vezes um arquivo foi baixado, soma 1 e grava. Com muita gente, alguns downloads somem da conta. Como consertar?

**Resolução.** Entre a leitura e a gravação, outra pessoa baixou o arquivo. Deixe a conta dentro do banco:
```sql
CREATE TABLE arquivo (id INTEGER PRIMARY KEY, baixados INTEGER NOT NULL);
INSERT INTO arquivo VALUES (1, 0);
UPDATE arquivo SET baixados = baixados + 1 WHERE id = 1;
UPDATE arquivo SET baixados = baixados + 1 WHERE id = 1;
SELECT baixados FROM arquivo;
```
```tela
2
```

**Resposta:** some **dentro do próprio `UPDATE`**, com `baixados = baixados + 1`.

### 6. Dois cliques em pagar
**Enunciado.** A pessoa clicou duas vezes em "pagar", e chegaram dois pedidos completos. A transação impede a cobrança dupla?

**Resolução.** Cada pedido é uma transação correta. O banco não sabe que são o mesmo, até você contar. Crie um código no início da compra:
```sql
CREATE TABLE pagamento (codigo VARCHAR(40) PRIMARY KEY, valor INTEGER);
INSERT INTO pagamento VALUES ('compra-77', 5000);
INSERT INTO pagamento VALUES ('compra-77', 5000);
```
```tela
ERRO: UNIQUE constraint failed: pagamento.codigo
```

**Resposta:** **não impede**. Quem impede é um código único por compra.

## O tamanho da transação

### 7. Voltar só um pedaço
**Enunciado.** Numa transação, o pedido foi gravado, mas o brinde deu errado. Como desfazer o brinde e manter o pedido?

**Resolução.** O `SAVEPOINT` marca um ponto de volta no meio da transação.
```sql
CREATE TABLE pedido (id INTEGER PRIMARY KEY, situacao VARCHAR(20));
BEGIN;
INSERT INTO pedido VALUES (1, 'aberto');
SAVEPOINT brinde;
INSERT INTO pedido VALUES (2, 'brinde');
ROLLBACK TO brinde;
COMMIT;
SELECT id, situacao FROM pedido;
```
```tela
1 | aberto
```

**Resposta:** com **`SAVEPOINT` antes do brinde** e `ROLLBACK TO` se ele falhar.

### 8. Esperar outro site
**Enunciado.** O programa abre a transação, chama o site do cartão e espera a resposta para gravar. Qual é o risco?

**Resolução.** As travas ficam presas durante a espera. Se o outro site demora, todo mundo que precisa da mesma linha espera junto.

**Resposta:** **travar os outros usuários**. Grave "pendente", feche, chame o site e abra outra transação para o resultado.

### 9. Um comando só
**Enunciado.** Vou alterar os preços com um único `UPDATE`. Preciso abrir uma transação para ele valer inteiro?

**Resolução.** Um comando sozinho já vale inteiro ou não vale. O `BEGIN` serve para juntar dois ou mais, ou para olhar o resultado antes de confirmar.

**Resposta:** **não precisa**, se for só para valer inteiro. Abra se quiser conferir antes do `COMMIT`.
