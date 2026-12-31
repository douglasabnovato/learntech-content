# Da planilha confusa às tabelas: exercícios resolvidos

Cada fato mora num lugar só. Os exercícios usam as tabelas da oficina de bicicletas, quase todos antes de a última corrente ser vendida, no conserto 4. O exercício 8 é depois.

## Olhar a planilha

### 1. Três problemas
**Enunciado.** Na planilha da oficina, cada linha repete cliente, bairro, peça e preço. Que três problemas isso traz?

**Resolução.** Pense em mudar, em cadastrar e em apagar. A Ana está em três linhas. Uma peça só aparece se foi usada. O conserto 2 é o único com corrente.

**Resposta:** **mudar** o bairro da Ana exige três linhas; não dá para **cadastrar** uma peça nunca usada; e **apagar** o conserto 2 leva junto o preço da corrente.

### 2. A chave e as formas normais
**Enunciado.** Na planilha, a chave é o par (conserto, peça). Que formas normais ela fere?

**Resolução.** Procure o que depende só de uma parte da chave: cliente, bairro e dia dependem do conserto, e o preço, da peça. Depois, o que depende de outra coluna que não é chave: o bairro depende do cliente.

**Resposta:** **a 2ª e a 3ª**. A 2ª, porque cliente, bairro, dia e preço dependem de meia chave. A 3ª, porque o bairro depende do cliente.

### 3. O preço repetido
**Enunciado.** A coluna `preco_cobrado` repete o preço que já está em `peca`. É um erro de projeto?

**Resolução.** São dois fatos diferentes: quanto a peça custa hoje e quanto foi cobrado naquele dia. Se o preço subir, a conta antiga não pode mudar.

**Resposta:** **não é erro**. Sem essa coluna, um reajuste mudaria as contas antigas.

## Perguntar às tabelas

### 4. Contar linhas ou consertos
**Enunciado.** No banco antes do conserto 4 do resumo, quantos consertos cada cliente fez? Se já gravou o 4, refaça as tabelas e pare antes dele. Compare `COUNT(*)` com `COUNT(s.id)`.

**Resolução.** O `LEFT JOIN` guarda a linha do Caio, com o conserto vazio.
```sql
SELECT c.nome, COUNT(*), COUNT(s.id)
FROM cliente c LEFT JOIN conserto s ON s.cliente_id = c.id
GROUP BY c.id, c.nome ORDER BY c.id;
```
```tela
Ana | 2 | 2
Beto | 1 | 1
Caio | 1 | 0
```

**Resposta:** o certo é **`COUNT(s.id)`**. O `COUNT(*)` conta a linha do Caio, mesmo com o conserto vazio.

### 5. O cliente que some
**Enunciado.** Antes do conserto 4 do resumo, a consulta deveria listar todos os clientes, com os consertos desde 20 de março. Por que o Caio não aparece?
```sql
SELECT c.nome, s.dia
FROM cliente c LEFT JOIN conserto s ON s.cliente_id = c.id
WHERE s.dia >= '2026-03-20' ORDER BY c.id;
```

**Resolução.** O `WHERE` roda depois da junção, e a data do Caio é vazia. Ponha a condição na junção:
```sql
SELECT c.nome, s.dia
FROM cliente c LEFT JOIN conserto s ON s.cliente_id = c.id AND s.dia >= '2026-03-20'
ORDER BY c.id;
```
```tela
Ana | 2026-03-20
Beto | 2026-03-21
Caio | NULL
```

**Resposta:** porque o `WHERE` tira a linha com data vazia. A condição vai **no `ON`**.

### 6. Quem não informou o bairro
**Enunciado.** A consulta com `WHERE bairro = NULL` não traz ninguém. Como achar quem ainda não informou o bairro?

**Resolução.** `NULL` quer dizer "não sei". Comparar com "não sei" nunca dá verdadeiro, nem com outro `NULL`.
```sql
SELECT nome FROM cliente WHERE bairro IS NULL;
```
```tela
Caio
```

**Resposta:** use **`IS NULL`**. A consulta certa traz o Caio.

### 7. Mais de um conserto
**Enunciado.** Antes do conserto 4 do resumo, quais clientes já fizeram mais de um conserto? Onde vai a condição?

**Resolução.** O `WHERE` filtra linhas, antes de agrupar. Aqui a condição é sobre o grupo já contado.
```sql
SELECT c.nome FROM cliente c JOIN conserto s ON s.cliente_id = c.id
GROUP BY c.id, c.nome HAVING COUNT(*) > 1;
```
```tela
Ana
```

**Resposta:** a condição vai no **`HAVING`**, que filtra grupos. Só a Ana aparece.

## Gravar sem estragar

### 8. A corrente acabou
**Enunciado.** Depois do conserto 4 do resumo, o estoque da corrente está em 0. Alguém grava outro conserto com corrente, numa transação que também baixa o estoque. O que acontece?

**Resolução.** O `UPDATE` levaria o estoque a −1, e o `CHECK (estoque >= 0)` recusa. O programa faz `ROLLBACK`, e o conserto que já tinha entrado sai junto.

**Resposta:** **nada fica gravado**. Sem a transação, sobraria um conserto com uma peça que a oficina não tem.

### 9. A junção sem condição
**Enunciado.** Alguém escreve `SELECT * FROM cliente, conserto`, sem dizer como as tabelas se ligam. Com 3 clientes e 3 consertos, quantas linhas saem?

**Resolução.** Cada cliente aparece com cada conserto: 3 × 3 = 9. Só 3 delas são verdadeiras.

**Resposta:** saem **9 linhas**. Com mil clientes e dez mil consertos, seriam dez milhões.
