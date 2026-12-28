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
**Enunciado.** São 8 voos, e cada um tem uma rota e uma aeronave. Quantas linhas dá juntar as três tabelas?

**Resolução.** **8**. Cada voo tem uma só rota e uma só aeronave, e nada se multiplica.
```sql
SELECT COUNT(*) FROM voo v JOIN rota t ON t.id = v.rota JOIN aeronave a ON a.prefixo = v.aeronave;
```
```tela
8
```

### 2. Companhias paradas
**Enunciado.** Quais companhias da nossa tabela não têm nenhum voo?

**Resolução.** Fique com as companhias para as quais não existe avião com voo:
```sql
SELECT c.nome FROM companhia c WHERE NOT EXISTS (
  SELECT 1 FROM aeronave a JOIN voo v ON v.aeronave = a.prefixo WHERE a.companhia = c.codigo);
```
```tela
Nuvem Branca
```

### 3. Uma linha por cidade
**Enunciado.** Quantos voos chegam a cada cidade? O Rio tem dois aeroportos.

**Resolução.** Agrupe pela cidade, e não pelo código. Aqui, agrupar pelo nome está certo, porque a pergunta é sobre a cidade. Em geral, junte o estado: há cidades com o mesmo nome.
```sql
SELECT d.cidade, COUNT(*) FROM voo v JOIN rota t ON t.id = v.rota JOIN aeroporto d ON d.codigo = t.destino
GROUP BY d.cidade, d.uf ORDER BY d.cidade;
```
```tela
Belo Horizonte | 1
Juiz de Fora | 1
Lisboa | 1
Rio de Janeiro | 4
Teresina | 1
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

### 5. O filtro no lugar errado
**Enunciado.** Você quer todas as companhias e o número de aviões com mais de 90 lugares. Com `WHERE a.lugares > 90`, a Nuvem Branca some. Por quê?

**Resolução.** O `WHERE` corta depois da junção, e a linha dela não passa. Ponha a condição no `ON`:
```sql
SELECT c.nome, COUNT(a.prefixo) FROM companhia c LEFT JOIN aeronave a ON a.companhia = c.codigo AND a.lugares > 90
GROUP BY c.codigo, c.nome ORDER BY c.nome;
```
```tela
Asa Sul | 1
Nuvem Branca | 0
Voa Minas | 1
```

## A tabela com ela mesma

### 6. Viajaram juntos
**Enunciado.** Liste os pares de passageiros do mesmo voo, sem repetir.

**Resolução.** Junte a reserva com ela mesma, pela chave inteira do voo, e use `<`:
```sql
SELECT p.nome, q.nome, a.dia, a.hora FROM reserva a
JOIN reserva b ON b.numero = a.numero AND b.dia = a.dia AND b.hora = a.hora AND a.passageiro < b.passageiro
JOIN passageiro p ON p.id = a.passageiro JOIN passageiro q ON q.id = b.passageiro
ORDER BY a.dia, a.hora, a.passageiro, b.passageiro;
```
```tela
Ana Lima | Caio Lima | 2026-03-01 | 08:00
Ana Lima | Eva Lima | 2026-03-01 | 08:00
Caio Lima | Eva Lima | 2026-03-01 | 08:00
Ana Lima | Beto Reis | 2026-03-02 | 21:00
```

### 7. Quantos pares?
**Enunciado.** Um voo tem 20 passageiros. Quantas linhas a consulta anterior devolve para ele? E sem o `<`?

**Resolução.** Com `<`: 20 × 19 ÷ 2 = **190**. Sem ele: 20 × 20 = 400, contando cada pessoa com ela mesma.

## Desconfiar do relatório

### 8. A resposta desconfiada
**Enunciado.** Um relatório diz que a companhia transportou 5.000 pessoas na semana, e há 1.000 reservas. O que você olha primeiro?

**Resolução.** A condição de cada junção, comparada com a chave da tabela. Falta uma coluna em alguma.
