# A mesma resposta, com menos contas: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. Um pedido lento segura os outros
Um programa em Node.js atende muita gente com uma fila só. Enquanto uma conta longa roda, os outros pedidos esperam, mesmo os mais simples.

O guia oficial compara três exemplos: um que dá sempre os mesmos passos, um que dá n e um que dá n². Com n pequeno, todos respondem depressa. A diferença aparece quando a entrada cresce.

**O que fazer:** antes de publicar, pergunte quantos passos cada pedido dá e o que acontece com a maior entrada que alguém pode mandar.

**Fonte:** [Node.js, Don't Block the Event Loop](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop)

## 2. O banco de dados que ordena à toa
Você pede uma lista em ordem, e o banco de dados precisa entregá-la assim. Se não houver nada pronto nessa ordem, ele monta uma estrutura temporária só para ordenar, a cada consulta.

O SQLite conta quando faz isso. Escreva `EXPLAIN QUERY PLAN` antes da consulta e procure a linha `USE TEMP B-TREE`. É o jeito de ele dizer "fiz trabalho a mais". Um índice na mesma ordem é a versão do banco para "guardar a resposta uma vez".

**Fonte:** [SQLite, EXPLAIN QUERY PLAN](https://www.sqlite.org/eqp.html)

## 3. O relatório do mês
**Exemplo nosso**, com números inventados. Uma tela mostrava, para cada um dos 31 dias de dezembro, quanto a loja tinha vendido desde o começo do ano. Para cada linha, o programa somava tudo de novo.

| Jeito | Trabalho para as 31 linhas |
|---|---|
| somar de novo | perto de 350 por linha: mais de 10 mil |
| lista acumulada | cerca de 365, uma vez, e 1 leitura por linha |

A tela ficou igual. O que mudou foi o trabalho escondido atrás dela.
