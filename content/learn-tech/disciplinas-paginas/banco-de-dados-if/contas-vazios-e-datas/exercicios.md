# Contas, vazios e datas: exercícios resolvidos

As consultas usam o banco de estudo, que está inteiro no fim do [capítulo 2](/disciplinas/banco-de-dados-if/juntar-pela-chave-inteira). Três delas usam outras tabelas:
- os exercícios 2 e 7, a tabela `ferramenta`, do começo dos exercícios do [capítulo 2](/disciplinas/banco-de-dados-if/juntar-pela-chave-inteira#exercicios-resolvidos);
- o exercício 3, esta, com o preço do quilo em cada banca de uma feira:

```sql
CREATE TABLE preco (banca TEXT, fruta TEXT, quilo INTEGER);
INSERT INTO preco VALUES ('Lua', 'banana', 6), ('Lua', 'uva', 14), ('Mar', 'banana', 5), ('Mar', 'manga', 8), ('Sol', 'uva', NULL);
```

## Contar o que falta

### 1. Feche a conta
**Enunciado.** De 500 clientes, 45 são de Minas Gerais e 390 são de outros estados. Quantos têm o estado vazio?

**Resolução.** São os que não entraram em nenhuma das duas listas: 500 − 45 − 390 = **65**.

### 2. No armário ou emprestada?
**Enunciado.** Um grupo de vizinhos divide ferramentas. `com_quem` fica vazio quando a ferramenta está no armário. Sem usar `WHERE`, conte as que estão no armário e as emprestadas.

**Resolução.**
```sql
SELECT COUNT(*) - COUNT(com_quem), COUNT(com_quem) FROM ferramenta;
```
```tela
3 | 2
```
`COUNT(*)` conta as cinco linhas, e `COUNT(com_quem)` pula os vazios. A diferença são os vazios: três.

## Vazio e zero

### 3. A fruta mais barata de cada banca
**Enunciado.** Cada banca da feira tem o preço do quilo de suas frutas. A banca Sol ainda não pôs preço. O que acontece com ela na lista do menor preço de cada banca?

**Resolução.** Ela aparece, vazia. `MIN` também pula os vazios, e não sobrou nenhum.
```sql
SELECT banca, MIN(quilo) FROM preco GROUP BY banca ORDER BY banca;
```
```tela
Lua | 6
Mar | 5
Sol | NULL
```

### 4. Zero de verdade
**Enunciado.** Na tabela de participações, qual a diferença entre `WHERE minutos = 0` e `WHERE COALESCE(minutos, 0) = 0`?

**Resolução.** A primeira acha quem foi e não falou: 1 linha. A segunda inclui aquelas em que ninguém anotou o tempo: 3.
```sql
SELECT SUM(CASE WHEN minutos = 0 THEN 1 ELSE 0 END), SUM(CASE WHEN COALESCE(minutos, 0) = 0 THEN 1 ELSE 0 END) FROM participacao;
```
```tela
1 | 3
```

### 5. Nota média
**Enunciado.** Notas 8, 6, vazio e 4. Qual é a média? E se o vazio for uma falta que vale zero?

**Resolução.** 18 ÷ 3 = **6**. Valendo zero, 18 ÷ 4 = **4,5**.

## Datas e ordem

### 6. O mês de março
**Enunciado.** Escreva a condição para "março de 2026" que funcione com hora. A coluna `quando` guarda dia e hora.

**Resolução.** `quando >= '2026-03-01' AND quando < '2026-04-01'`. Não é preciso lembrar que março tem 31 dias.

### 7. Ainda na garantia
**Enunciado.** A garantia vale 2 anos e acaba no dia em que eles se completam. Que ferramentas ainda tinham garantia em 1º de março de 2026?

**Resolução.** Não calcule a idade de cada uma: a compra foi **depois** de 1º de março de 2024.
```sql
SELECT nome FROM ferramenta WHERE compra > '2024-03-01' ORDER BY id;
```
```tela
Furadeira
Trena
```
A Escada, comprada exatamente em 1º de março de 2024, completou 2 anos nesse dia, e fica de fora.

### 8. Ordem estranha
**Enunciado.** Uma lista de valores formatados como texto saiu assim: 1000, 220, 300. O que houve?

**Resolução.** Texto ordena letra por letra, e "1" vem antes de "2". Ordene pelo número e formate só para mostrar. O nome `lista`, depois dos parênteses, é um apelido: o MySQL recusa a subconsulta sem ele.
```sql
SELECT x FROM (SELECT '220' AS x UNION SELECT '1000' UNION SELECT '300') lista ORDER BY x;
SELECT x FROM (SELECT '220' AS x UNION SELECT '1000' UNION SELECT '300') lista ORDER BY CAST(x AS INTEGER);
```
```tela
1000
220
300
220
300
1000
```
