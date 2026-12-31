# Juntar pela chave inteira: exercícios resolvidos

As consultas usam o banco de estudo, que está inteiro no fim do [capítulo](/disciplinas/banco-de-dados-if/juntar-pela-chave-inteira). O exercício 4 usa outras duas tabelas, as de um grupo de vizinhos que divide ferramentas:

```sql
CREATE TABLE ferramenta (id INTEGER PRIMARY KEY, nome TEXT, com_quem TEXT, compra TEXT);
INSERT INTO ferramenta VALUES
  (1, 'Furadeira', 'Rui', '2024-08-10'),
  (2, 'Serrote', NULL, '2023-05-02'),
  (3, 'Escada', 'Bia', '2024-03-01'),
  (4, 'Trena', NULL, '2025-01-15'),
  (5, 'Lixadeira', NULL, '2022-11-20');
CREATE TABLE emprestimo (ferramenta INTEGER, pessoa TEXT);
INSERT INTO emprestimo VALUES (1, 'Rui'), (1, 'Bia'), (3, 'Bia'), (4, 'Rui');
```

## Quantas linhas eu espero

### 1. Diga o tamanho
**Enunciado.** São 9 exibições, e cada uma tem um programa e um estúdio de gravação. Quantas linhas dá juntar as três tabelas?

**Resolução.** **9**. Cada exibição tem um só programa e um só estúdio de gravação, e nada se multiplica.
```sql
SELECT COUNT(*) FROM exibicao e JOIN programa p ON p.id = e.programa JOIN estudio s ON s.codigo = e.gravado;
```
```tela
9
```

### 2. Programa sem estreia
**Enunciado.** Quais programas da nossa tabela não têm nenhuma exibição?

**Resolução.** Fique com os programas para os quais não existe exibição:
```sql
SELECT p.nome FROM programa p WHERE NOT EXISTS (SELECT 1 FROM exibicao e WHERE e.programa = p.id);
```
```tela
Horta no Ar
```

### 3. Uma linha por loja
**Enunciado.** Quantos anúncios cada loja pôs na rádio, e em quantos programas diferentes?

**Resolução.** Agrupe pela loja, e não pelo número do anúncio. Aqui, agrupar pelo nome serve, porque a tabela só guarda o nome. Se o bairro tiver duas padarias, falta uma tabela de lojas, com um código para cada uma.
```sql
SELECT loja, COUNT(*), COUNT(DISTINCT programa) FROM anuncio GROUP BY loja ORDER BY loja;
```
```tela
Farmácia | 1 | 1
Feira | 1 | 1
Padaria | 2 | 2
```

## Quem ficou de fora

### 4. O que nunca saiu do armário?
**Enunciado.** Liste as ferramentas que nunca foram emprestadas.

**Resolução.** Com `LEFT JOIN`, a ferramenta que não achou par sai com o lado do empréstimo vazio:
```sql
SELECT f.nome FROM ferramenta f LEFT JOIN emprestimo e ON e.ferramenta = f.id WHERE e.ferramenta IS NULL ORDER BY f.id;
```
```tela
Serrote
Lixadeira
```
A Trena está no armário, mas já foi emprestada: não entra na lista.

### 5. Três programas sumiram
**Enunciado.** Você quer todos os programas e, em cada um, o número de exibições com mais de 65 ouvintes. Com `WHERE e.ouvintes > 65`, só aparecem dois programas dos cinco. Por quê?

**Resolução.** O `WHERE` corta depois da junção, e as linhas dos outros não passam. Ponha a condição no `ON`:
```sql
SELECT p.nome, COUNT(e.programa) FROM programa p LEFT JOIN exibicao e ON e.programa = p.id AND e.ouvintes > 65
GROUP BY p.id, p.nome ORDER BY p.nome;
```
```tela
Café da Rua | 4
Conta Outra | 0
Horta no Ar | 0
Plantão da Chuva | 0
Roda de Choro | 1
```

## A tabela com ela mesma

### 6. Falaram juntos
**Enunciado.** Liste os pares de pessoas que participaram da mesma exibição, sem repetir.

**Resolução.** Junte a participação com ela mesma, pela chave inteira da exibição, e use `<`:
```sql
SELECT p.id, p.nome, q.id, q.nome, a.dia, a.hora FROM participacao a
JOIN participacao b ON b.programa = a.programa AND b.dia = a.dia AND b.hora = a.hora AND a.pessoa < b.pessoa
JOIN pessoa p ON p.id = a.pessoa JOIN pessoa q ON q.id = b.pessoa
ORDER BY a.dia, a.hora, a.pessoa, b.pessoa;
```
```tela
1 | Rosa Melo | 2 | Tião Prado | 2026-05-04 | 07:00
3 | Rosa Melo | 4 | Ivo Sá | 2026-05-04 | 20:00
```

São duas Rosas diferentes, a 1 e a 3. Por isso o número vai junto do nome.

### 7. Quantos pares?
**Enunciado.** Uma exibição especial tem 15 participantes. Quantas linhas a consulta anterior devolve para ela? E sem a condição com `<`?

**Resolução.** Com ela: 15 × 14 ÷ 2 = **105**. Sem ela: 15 × 15 = 225, com cada par duas vezes e cada pessoa com ela mesma.

## Desconfiar do relatório

### 8. A resposta desconfiada
**Enunciado.** Um relatório diz que a rádio teve 4.200 participações no mês, e a tabela de participações tem 700 linhas. O que você olha primeiro?

**Resolução.** A condição de cada junção, comparada com a chave da tabela. O mais provável é faltar uma coluna em alguma.
