# Juntar pela chave inteira

"Quem participou do programa gravado no caminhão?" No banco pequeno deste capítulo, uma consulta que parece certa responde 3 pessoas. A resposta certa é **1**. A consulta não dá erro. Falta uma condição na junção. Num banco grande, ninguém desconfiaria, porque o número errado também parece razoável.

**Antes de começar:** [Banco de dados e SQL](/fundamentos-da-web/banco-de-dados-e-sql) apresenta o `JOIN`, que casa linhas de duas tabelas. O `LEFT JOIN` faz o mesmo e mantém as linhas da primeira que não acharam par. O `EXISTS` pergunta se uma consulta devolve alguma linha. Uma consulta dentro de outra tem capítulo próprio: [Perguntas dentro de perguntas](/disciplinas/banco-de-dados-ads/perguntas-dentro-de-perguntas).

**O banco deste capítulo** está inteiro no fim da página, para copiar. É uma rádio de bairro inventada: 9 exibições, 6 pessoas e 11 participações. É pequeno para você conferir na mão.

## A ideia central: toda junção tem um tamanho esperado
Cada participação é de **uma** exibição. Juntar participações com exibições tem de dar o mesmo número de participações. Se der mais, a condição está incompleta.

```sql
SELECT COUNT(*) FROM participacao;
SELECT COUNT(*) FROM participacao a JOIN exibicao e ON e.programa = a.programa;
SELECT COUNT(*) FROM participacao a JOIN exibicao e ON e.programa = a.programa AND e.dia = a.dia AND e.hora = a.hora;
```
```tela
11
31
11
```

Só pelo programa, cada participação no Café da Rua casou com as quatro exibições dele na semana. Num sistema com 1.000 participações num programa que tem cinco exibições na tabela, seriam **5.000** linhas.

**Diga o tamanho antes de rodar.** Se você não sabe quantas linhas esperar, não tem como desconfiar da resposta.

## Exemplo completo: quem falou no caminhão?
O Café da Rua é gravado na Sede. No dia 6, ele saiu à rua e foi gravado no caminhão da rádio.

**1. A versão que parece certa:**

```sql
SELECT DISTINCT p.id, p.nome FROM pessoa p
JOIN participacao a ON a.pessoa = p.id
JOIN exibicao e ON e.programa = a.programa
JOIN estudio s ON s.codigo = e.gravado
WHERE s.lugar = 'Caminhão' ORDER BY p.id;
```
```tela
1 | Rosa Melo
2 | Tião Prado
4 | Ivo Sá
```

São todos os que participaram do Café da Rua em qualquer dia. O `DISTINCT` piorou as coisas: ele escondeu a repetição que denunciava o erro.

**2. Com a chave inteira:**

```sql
SELECT p.id, p.nome FROM pessoa p
JOIN participacao a ON a.pessoa = p.id
JOIN exibicao e ON e.programa = a.programa AND e.dia = a.dia AND e.hora = a.hora
JOIN estudio s ON s.codigo = e.gravado
WHERE s.lugar = 'Caminhão' ORDER BY p.id;
```
```tela
4 | Ivo Sá
```

Só o Ivo.

> **`DISTINCT` é um sinal de alerta.** Se ele foi posto para "tirar as repetidas", descubra antes de onde elas vieram.

## A mesma tabela, duas vezes
Uma exibição é gravada num estúdio e pode ser transmitida de outro. Junte a tabela de estúdios duas vezes, com um apelido para cada papel:

```sql
SELECT e.dia, e.hora, g.lugar AS gravado, t.lugar AS transmitido FROM exibicao e
JOIN estudio g ON g.codigo = e.gravado
LEFT JOIN estudio t ON t.codigo = e.transmitido
ORDER BY e.dia, e.hora;
```
```tela
2026-05-04 | 07:00 | Sede | Morro da Antena
2026-05-04 | 19:00 | Sede | Morro da Antena
2026-05-04 | 20:00 | Escola | Morro da Antena
2026-05-05 | 07:00 | Sede | Morro da Antena
2026-05-05 | 23:40 | Sede | Morro da Antena
2026-05-06 | 07:00 | Caminhão | Morro da Antena
2026-05-06 | 10:00 | Escola | NULL
2026-05-06 | 20:00 | Escola | Sede
2026-05-07 | 10:00 | Morro da Antena | Escola
```

São nove linhas, uma por exibição. Na do dia 6, às 10h, ninguém anotou de onde ela foi transmitida. O `LEFT JOIN` a mantém na lista; com o `JOIN` comum, ela sumiria.

Use apelidos que digam o papel, como `g` de gravado e `t` de transmitido. `a` e `b` obrigam a pessoa a decorar.

**Uma tabela com ela mesma.** Alguns programas nasceram de outro, e o de origem também é um programa. Com `LEFT JOIN`, quem não nasceu de nenhum continua na lista:

```sql
SELECT p.nome, o.nome AS nasceu_de FROM programa p LEFT JOIN programa o ON o.id = p.nasceu_de ORDER BY p.id;
```
```tela
Café da Rua | NULL
Roda de Choro | NULL
Plantão da Chuva | Café da Rua
Conta Outra | NULL
Horta no Ar | Café da Rua
```

**Ida e volta.** Que estúdios gravam um para o outro? Se A grava para B, e B grava para A, o par sai duas vezes: uma começando por A, outra por B. A condição `ida.gravado < volta.gravado` tira o par invertido:

```sql
SELECT ida.gravado, volta.gravado FROM exibicao ida JOIN exibicao volta ON volta.gravado = ida.transmitido AND volta.transmitido = ida.gravado
WHERE ida.gravado < volta.gravado;
```
```tela
ANT | ESC
```

Aqui saiu uma linha porque houve uma exibição em cada sentido. Com mais exibições, o par se repetiria. Aí o `DISTINCT` é justo: você sabe de onde vem a repetição.

## Agrupar pela pessoa, e não pelo nome
Há duas pessoas chamadas Rosa Melo. Agrupando pelo nome, elas viram uma:

```sql
SELECT p.nome, COUNT(*) FROM pessoa p JOIN participacao a ON a.pessoa = p.id GROUP BY p.nome ORDER BY p.nome;
SELECT p.id, p.nome, COUNT(*) FROM pessoa p JOIN participacao a ON a.pessoa = p.id GROUP BY p.id, p.nome ORDER BY p.id;
```
```tela
Ivo Sá | 2
Nair Cruz | 2
Rosa Melo | 4
Tião Prado | 3
1 | Rosa Melo | 2
2 | Tião Prado | 3
3 | Rosa Melo | 2
4 | Ivo Sá | 2
5 | Nair Cruz | 2
```

As quatro primeiras linhas são da consulta pelo nome: "Rosa Melo, 4". Não existe ninguém com 4 participações: são duas pessoas, com 2 cada uma.

## Somar depois de juntar
Quantos ouvintes teve cada exibição do dia 4, e quantas pessoas participaram? `ouvintes` é da exibição. Depois da junção, ele se repete em cada participação:

```sql
SELECT e.programa, e.hora, SUM(e.ouvintes) AS errado, MAX(e.ouvintes) AS ouvintes, COUNT(a.pessoa) AS participantes
FROM exibicao e LEFT JOIN participacao a ON a.programa = e.programa AND a.dia = e.dia AND a.hora = e.hora
WHERE e.dia = '2026-05-04' GROUP BY e.programa, e.dia, e.hora ORDER BY e.programa, e.hora;
```
```tela
1 | 07:00 | 240 | 120 | 2
1 | 19:00 | 80 | 80 | 1
2 | 20:00 | 120 | 60 | 2
```

O Café das 7h teve 120 ouvintes, e a soma disse 240: duas participações vezes 120. Às 19h, com uma participação só, a soma acertou por sorte. **Depois de juntar, some só colunas da tabela que não se repetiu**, aqui a de participações.

## Passo a passo
1. Escreva a pergunta e diga **uma linha por quê**: por pessoa? por participação?
2. Comece pela tabela que já tem esse tamanho e conte.
3. Junte uma tabela por vez, pela chave inteira, e conte de novo.
4. O número só pode crescer se você souber explicar.
5. Agrupe pelo identificador. O nome vai junto só para mostrar.

## O banco inteiro, para copiar
A rádio, as pessoas e as lojas são inventadas. Rode este bloco uma vez, num banco vazio do SQLite, e as consultas dos capítulos 2, 3 e 4 respondem como aqui. O programa `sqlite3` mostra o vazio em branco, onde escrevemos `NULL`, e `45.0` onde escrevemos `45`.

```sql
-- Uma rádio de bairro inventada, pequena o bastante para conferir na mão.
CREATE TABLE estudio (codigo TEXT PRIMARY KEY, lugar TEXT NOT NULL, ramal INTEGER); -- ramal vazio: não tem telefone interno
CREATE TABLE programa (id INTEGER PRIMARY KEY, nome TEXT NOT NULL, minutos INTEGER NOT NULL CHECK (minutos > 0), nasceu_de INTEGER REFERENCES programa (id));
CREATE TABLE exibicao (
  programa INTEGER NOT NULL REFERENCES programa (id), dia TEXT NOT NULL, hora TEXT NOT NULL,
  gravado TEXT NOT NULL REFERENCES estudio (codigo),
  transmitido TEXT REFERENCES estudio (codigo), -- vazio: ninguém anotou de onde
  ouvintes INTEGER, -- vazio: ninguém mediu
  PRIMARY KEY (programa, dia, hora)
);
CREATE TABLE pessoa (id INTEGER PRIMARY KEY, nome TEXT NOT NULL, nascimento TEXT);
CREATE TABLE participacao (
  pessoa INTEGER NOT NULL REFERENCES pessoa (id), programa INTEGER NOT NULL, dia TEXT NOT NULL, hora TEXT NOT NULL,
  minutos INTEGER, -- quanto a pessoa falou, e vazio quando ninguém anotou
  PRIMARY KEY (pessoa, programa, dia, hora),
  FOREIGN KEY (programa, dia, hora) REFERENCES exibicao (programa, dia, hora)
);
CREATE TABLE anuncio (
  numero INTEGER PRIMARY KEY, programa INTEGER NOT NULL, dia TEXT NOT NULL, hora TEXT NOT NULL,
  loja TEXT NOT NULL, valor INTEGER, -- em reais, e vazio quando ainda falta combinar
  FOREIGN KEY (programa, dia, hora) REFERENCES exibicao (programa, dia, hora)
);
INSERT INTO estudio VALUES ('SED', 'Sede', 10), ('ESC', 'Escola', NULL), ('CAM', 'Caminhão', NULL), ('ANT', 'Morro da Antena', 14);
INSERT INTO programa VALUES (1, 'Café da Rua', 60, NULL), (2, 'Roda de Choro', 90, NULL), (3, 'Plantão da Chuva', 45, 1), (4, 'Conta Outra', 30, NULL), (5, 'Horta no Ar', 20, 1);
INSERT INTO exibicao VALUES
  (1, '2026-05-04', '07:00', 'SED', 'ANT', 120), (1, '2026-05-04', '19:00', 'SED', 'ANT', 80), (1, '2026-05-05', '07:00', 'SED', 'ANT', 130), (1, '2026-05-06', '07:00', 'CAM', 'ANT', 200),
  (2, '2026-05-04', '20:00', 'ESC', 'ANT', 60), (2, '2026-05-06', '20:00', 'ESC', 'SED', 70), (3, '2026-05-05', '23:40', 'SED', 'ANT', NULL),
  (4, '2026-05-06', '10:00', 'ESC', NULL, NULL), (4, '2026-05-07', '10:00', 'ANT', 'ESC', 40);
INSERT INTO pessoa VALUES (1, 'Rosa Melo', '1961-09-12'), (2, 'Tião Prado', '1984-02-03'), (3, 'Rosa Melo', '2009-05-05'), (4, 'Ivo Sá', '1999-11-30'), (5, 'Nair Cruz', '2008-05-04'), (6, 'Davi Luz', '1973-06-21');
INSERT INTO participacao VALUES
  (1, 1, '2026-05-04', '07:00', 25), (2, 1, '2026-05-04', '07:00', 15), (2, 1, '2026-05-04', '19:00', NULL), (1, 1, '2026-05-05', '07:00', 30), (4, 1, '2026-05-06', '07:00', 20),
  (3, 2, '2026-05-04', '20:00', 40), (4, 2, '2026-05-04', '20:00', 10), (5, 2, '2026-05-06', '20:00', NULL), (2, 3, '2026-05-05', '23:40', 40), (3, 4, '2026-05-06', '10:00', 0), (5, 4, '2026-05-07', '10:00', 20);
INSERT INTO anuncio VALUES (1, 1, '2026-05-04', '07:00', 'Padaria', 50), (2, 1, '2026-05-04', '07:00', 'Farmácia', 80), (3, 1, '2026-05-06', '07:00', 'Feira', NULL), (4, 2, '2026-05-04', '20:00', 'Padaria', 30);
```

## Para fazer hoje
Pegue uma consulta sua com `DISTINCT`. Tire a palavra, conte as linhas e explique de onde vieram as repetidas.
