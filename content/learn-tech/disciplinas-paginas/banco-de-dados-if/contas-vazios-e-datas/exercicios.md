# Contas, vazios e datas: exercícios resolvidos

As consultas usam o banco de estudo, que está inteiro no fim do [capítulo 2](/disciplinas/banco-de-dados-if/juntar-pela-chave-inteira).

## Contar o que falta

### 1. Feche a conta
**Enunciado.** De 500 clientes, 45 são de Minas Gerais e 390 são de outros estados. Quantos têm o estado vazio?

**Resolução.** São os que não entraram em nenhuma das duas listas: 500 − 45 − 390 = **65**.

### 2. Quem viaja por conta própria?
**Enunciado.** Sem usar `WHERE`, conte os passageiros que não têm responsável e os que têm.

**Resolução.**
```sql
SELECT COUNT(*) - COUNT(responsavel), COUNT(responsavel) FROM passageiro;
```
```tela
5 | 2
```
`COUNT(*)` conta as sete linhas, e `COUNT(responsavel)` pula os vazios. A diferença são os vazios: cinco.

## Vazio e zero

### 3. A menor passagem de cada origem
**Enunciado.** O que acontece com Lisboa, que não tem preço?

**Resolução.** Ela aparece, vazia. `MIN` também pula os vazios, e não sobrou nenhum.
```sql
SELECT origem, MIN(preco) FROM rota GROUP BY origem ORDER BY origem;
```
```tela
CNF | 800
GIG | 220
JDF | 200
LIS | NULL
SDU | 300
```

### 4. Desconto de verdade
**Enunciado.** Qual a diferença entre `WHERE desconto = 0` e `WHERE COALESCE(desconto, 0) = 0`?

**Resolução.** A segunda inclui quem não informou: 3 e 5.
```sql
SELECT SUM(desconto = 0), SUM(COALESCE(desconto, 0) = 0) FROM reserva;
```
```tela
3 | 5
```

### 5. Nota média
**Enunciado.** Notas 8, 6, vazio e 4. Qual é a média? E se o vazio for uma falta que vale zero?

**Resolução.** 18 ÷ 3 = **6**. Valendo zero, 18 ÷ 4 = **4,5**.

## Datas e ordem

### 6. O mês de março
**Enunciado.** Escreva a condição para "março de 2026" que funcione com hora.

**Resolução.** `quando >= '2026-03-01' AND quando < '2026-04-01'`. Não é preciso lembrar que março tem 31 dias.

### 7. Menores de idade
**Enunciado.** Quem tinha menos de 18 anos em 1º de março de 2026?

**Resolução.** Não calcule a idade: nasceu **depois** de 1º de março de 2008.
```sql
SELECT nome FROM passageiro WHERE nascimento > '2008-03-01' ORDER BY id;
```
```tela
Caio Lima
Eva Lima
```
Quem nasceu exatamente em 1º de março de 2008 fez 18 nesse dia, e fica de fora.

### 8. Ordem estranha
**Enunciado.** Uma lista de valores formatados como texto saiu assim: 1000, 220, 300. O que houve?

**Resolução.** Texto ordena letra por letra, e "1" vem antes de "2". Ordene pelo número e formate só para mostrar.
```sql
SELECT x FROM (SELECT '220' AS x UNION SELECT '1000' UNION SELECT '300') ORDER BY x;
SELECT x FROM (SELECT '220' AS x UNION SELECT '1000' UNION SELECT '300') ORDER BY CAST(x AS INTEGER);
```
```tela
1000
220
300
220
300
1000
```
