# Juntar pela chave inteira

"Quem foi a Teresina?" No banco pequeno deste capítulo, uma consulta que parece certa responde 6 pessoas. A resposta certa é **1**. A consulta não dá erro. Falta uma condição na junção. Num banco grande, ninguém desconfiaria, porque o número errado também parece razoável.

**Antes de começar:** [Banco de dados e SQL](/fundamentos-da-web/banco-de-dados-e-sql) apresenta o `JOIN`, que casa linhas de duas tabelas. O `LEFT JOIN` faz o mesmo e mantém as linhas da primeira que não acharam par. O `EXISTS` pergunta se uma consulta devolve alguma linha. Uma consulta dentro de outra tem capítulo próprio: [Perguntas dentro de perguntas](/disciplinas/banco-de-dados-ads/perguntas-dentro-de-perguntas).

**O banco deste capítulo** está inteiro no fim da página, para copiar: 8 voos, 7 passageiros e 10 reservas. É pequeno para você conferir na mão.

## A ideia central: toda junção tem um tamanho esperado
Cada reserva é de **um** voo. Juntar reservas com voos tem de dar o mesmo número de reservas. Se der mais, a condição está incompleta.

```sql
SELECT COUNT(*) FROM reserva;
SELECT COUNT(*) FROM reserva r JOIN voo v ON v.numero = r.numero;
SELECT COUNT(*) FROM reserva r JOIN voo v ON v.numero = r.numero AND v.dia = r.dia AND v.hora = r.hora;
```
```tela
10
28
10
```

Só pelo número, cada reserva do voo 10 casou com os quatro voos 10 da semana. Num sistema com 1.000 reservas de um voo que sai cinco vezes por semana, seriam **5.000** linhas.

**Diga o tamanho antes de rodar.** Se você não sabe quantas linhas esperar, não tem como desconfiar da resposta.

## Exemplo completo: quem foi a Teresina?
O voo 10 vai ao Rio, mas no dia 3 ele fez outra rota, para Teresina.

**1. A versão que parece certa:**

```sql
SELECT DISTINCT p.id, p.nome FROM passageiro p
JOIN reserva r ON r.passageiro = p.id
JOIN voo v ON v.numero = r.numero
JOIN rota t ON t.id = v.rota
WHERE t.destino = 'THE' ORDER BY p.id;
```
```tela
1 | Ana Lima
2 | Beto Reis
3 | Caio Lima
4 | Dora Luz
5 | Ana Lima
6 | Eva Lima
```

Todos os que voaram num voo 10 qualquer. O `DISTINCT` piorou as coisas: ele escondeu a repetição que denunciava o erro.

**2. Com a chave inteira:**

```sql
SELECT p.id, p.nome FROM passageiro p
JOIN reserva r ON r.passageiro = p.id
JOIN voo v ON v.numero = r.numero AND v.dia = r.dia AND v.hora = r.hora
JOIN rota t ON t.id = v.rota
WHERE t.destino = 'THE' ORDER BY p.id;
```
```tela
4 | Dora Luz
```

Só a Dora.

> **`DISTINCT` é um sinal de alerta.** Se ele foi posto para "tirar as repetidas", descubra antes de onde elas vieram.

## A mesma tabela, duas vezes
Uma rota tem origem e destino, e os dois são aeroportos. Junte a tabela de aeroportos duas vezes, com um apelido para cada papel:

```sql
SELECT t.id, o.cidade, d.cidade FROM rota t
JOIN aeroporto o ON o.codigo = t.origem
JOIN aeroporto d ON d.codigo = t.destino
ORDER BY t.id;
```
```tela
1 | Juiz de Fora | Rio de Janeiro
2 | Rio de Janeiro | Juiz de Fora
3 | Rio de Janeiro | Lisboa
4 | Lisboa | Rio de Janeiro
5 | Belo Horizonte | Teresina
6 | Rio de Janeiro | Belo Horizonte
```

Use apelidos que digam o papel. `a` e `b` obrigam a pessoa a decorar.

**Uma tabela com ela mesma.** O responsável por um passageiro também é um passageiro. Com `LEFT JOIN`, quem não tem responsável continua na lista:

```sql
SELECT p.nome, r.nome FROM passageiro p LEFT JOIN passageiro r ON r.id = p.responsavel ORDER BY p.id;
```
```tela
Ana Lima | NULL
Beto Reis | NULL
Caio Lima | Ana Lima
Dora Luz | NULL
Ana Lima | NULL
Eva Lima | Ana Lima
Fábio Nunes | NULL
```

**Ida e volta.** Quais rotas têm a volta? A rota 1 combina com a 2, e a 2 com a 1. Sem cuidado, cada par sai duas vezes. `ida.id < volta.id` fica com um:

```sql
SELECT ida.id, volta.id FROM rota ida JOIN rota volta ON volta.origem = ida.destino AND volta.destino = ida.origem
WHERE ida.id < volta.id ORDER BY ida.id;
```
```tela
1 | 2
3 | 4
```

## Agrupar pela pessoa, e não pelo nome
Há duas pessoas chamadas Ana Lima. Agrupando pelo nome, elas viram uma:

```sql
SELECT p.nome, COUNT(*) FROM passageiro p JOIN reserva r ON r.passageiro = p.id GROUP BY p.nome ORDER BY p.nome;
SELECT p.id, p.nome, COUNT(*) FROM passageiro p JOIN reserva r ON r.passageiro = p.id GROUP BY p.id, p.nome ORDER BY p.id;
```
```tela
Ana Lima | 4
Beto Reis | 3
Caio Lima | 1
Dora Luz | 1
Eva Lima | 1
1 | Ana Lima | 2
2 | Beto Reis | 3
3 | Caio Lima | 1
4 | Dora Luz | 1
5 | Ana Lima | 2
6 | Eva Lima | 1
```

As cinco primeiras linhas são da consulta pelo nome: "Ana Lima, 4". Não existe ninguém com 4 viagens. No banco da aula, 14 nomes se repetem, e vários exercícios agrupavam pelo nome.

## Somar depois de juntar
Quantos lugares tem cada voo do dia 1º, e quantos foram reservados? `lugares` é do avião. Depois da junção, ele se repete em cada reserva:

```sql
SELECT v.numero, v.hora, SUM(a.lugares) AS errado, MAX(a.lugares) AS lugares, COUNT(r.passageiro) AS reservas
FROM voo v JOIN aeronave a ON a.prefixo = v.aeronave
LEFT JOIN reserva r ON r.numero = v.numero AND r.dia = v.dia AND r.hora = v.hora
WHERE v.dia = '2026-03-01' GROUP BY v.numero, v.dia, v.hora ORDER BY v.numero, v.hora;
```
```tela
10 | 08:00 | 12 | 4 | 3
10 | 18:00 | 100 | 100 | 1
20 | 10:00 | 4 | 4 | 1
```

O avião das 8h tem 4 lugares, e a soma disse 12: três reservas vezes 4. **Some só colunas da tabela que tem uma linha por item.**

## Passo a passo
1. Escreva a pergunta e diga **uma linha por quê**: por passageiro? por reserva?
2. Comece pela tabela que já tem esse tamanho e conte.
3. Junte uma tabela por vez, pela chave inteira, e conte de novo.
4. O número só pode crescer se você souber explicar.
5. Agrupe pelo identificador. O nome vai junto só para mostrar.

## O banco inteiro, para copiar
A companhia é inventada. Rode este bloco uma vez, num banco vazio do SQLite, e as consultas dos capítulos 2, 3 e 4 respondem como aqui.

```sql
-- Uma companhia aérea inventada, pequena o bastante para conferir na mão.
CREATE TABLE aeroporto (codigo TEXT PRIMARY KEY, cidade TEXT NOT NULL, uf TEXT); -- uf vazia: fica fora do Brasil
CREATE TABLE companhia (codigo TEXT PRIMARY KEY, nome TEXT NOT NULL);
CREATE TABLE aeronave (prefixo TEXT PRIMARY KEY, companhia TEXT NOT NULL REFERENCES companhia (codigo), lugares INTEGER NOT NULL CHECK (lugares > 0));
CREATE TABLE rota (id INTEGER PRIMARY KEY, origem TEXT NOT NULL REFERENCES aeroporto (codigo), destino TEXT NOT NULL REFERENCES aeroporto (codigo), preco INTEGER, CHECK (origem <> destino));
CREATE TABLE voo (
  numero INTEGER, dia TEXT, hora TEXT,
  rota INTEGER NOT NULL REFERENCES rota (id),
  aeronave TEXT NOT NULL REFERENCES aeronave (prefixo),
  PRIMARY KEY (numero, dia, hora)
);
CREATE TABLE passageiro (id INTEGER PRIMARY KEY, nome TEXT NOT NULL, nascimento TEXT, responsavel INTEGER REFERENCES passageiro (id));
CREATE TABLE reserva (
  passageiro INTEGER REFERENCES passageiro (id), numero INTEGER, dia TEXT, hora TEXT,
  desconto INTEGER, -- em %, e vazio quando ninguém informou
  PRIMARY KEY (passageiro, numero, dia, hora),
  FOREIGN KEY (numero, dia, hora) REFERENCES voo (numero, dia, hora)
);
INSERT INTO aeroporto VALUES ('JDF', 'Juiz de Fora', 'MG'), ('CNF', 'Belo Horizonte', 'MG'), ('GIG', 'Rio de Janeiro', 'RJ'), ('SDU', 'Rio de Janeiro', 'RJ'), ('THE', 'Teresina', 'PI'), ('LIS', 'Lisboa', NULL), ('EZE', 'Buenos Aires', NULL);
INSERT INTO companhia VALUES ('VM', 'Voa Minas'), ('AS', 'Asa Sul'), ('NB', 'Nuvem Branca');
INSERT INTO aeronave VALUES ('A01', 'VM', 4), ('A02', 'VM', 100), ('B01', 'AS', 180), ('C01', 'NB', 50);
INSERT INTO rota VALUES (1, 'JDF', 'GIG', 200), (2, 'GIG', 'JDF', 220), (3, 'GIG', 'LIS', 3000), (4, 'LIS', 'GIG', NULL), (5, 'CNF', 'THE', 800), (6, 'SDU', 'CNF', 300);
INSERT INTO voo VALUES
  (10, '2026-03-01', '08:00', 1, 'A01'), (10, '2026-03-01', '18:00', 1, 'A02'), (10, '2026-03-02', '08:00', 1, 'A01'), (10, '2026-03-03', '08:00', 5, 'A02'),
  (20, '2026-03-01', '10:00', 2, 'A01'), (30, '2026-03-02', '21:00', 3, 'B01'), (40, '2026-03-05', '09:00', 4, 'B01'), (50, '2026-03-04', '23:30', 6, 'A02');
INSERT INTO passageiro VALUES (1, 'Ana Lima', '1990-05-10', NULL), (2, 'Beto Reis', '1976-08-20', NULL), (3, 'Caio Lima', '2014-03-03', 1), (4, 'Dora Luz', '1976-12-01', NULL), (5, 'Ana Lima', '2001-01-15', NULL), (6, 'Eva Lima', '2017-07-07', 1), (7, 'Fábio Nunes', '1958-02-28', NULL);
INSERT INTO reserva VALUES
  (1, 10, '2026-03-01', '08:00', 0), (3, 10, '2026-03-01', '08:00', 50), (6, 10, '2026-03-01', '08:00', 50), (2, 10, '2026-03-01', '18:00', NULL),
  (5, 10, '2026-03-02', '08:00', 10), (4, 10, '2026-03-03', '08:00', 0), (5, 20, '2026-03-01', '10:00', 0),
  (1, 30, '2026-03-02', '21:00', 10), (2, 30, '2026-03-02', '21:00', NULL), (2, 40, '2026-03-05', '09:00', 20);
```

## Para fazer hoje
Pegue uma consulta sua com `DISTINCT`. Tire a palavra, conte as linhas e explique de onde vieram as repetidas.
