# Quadtree de pontos e árvore R: usos práticos

As fontes foram lidas em 24/12/2026.

## 1. O SQLite tem uma árvore R
O SQLite traz um módulo de árvore R, na variante chamada **R\***. Ele guarda, para cada item, o menor e o maior valor em cada eixo, de 1 a 5 eixos. As consultas são as deste capítulo: o que está dentro de um retângulo e o que o toca.

Dois avisos da documentação ligam direto com o resumo:
- o índice, em geral, **não dá a resposta final**. Ele diminui a lista de candidatos, e um segundo teste confere cada um;
- os números são guardados com menos precisão. O arredondamento é sempre para **fora**: a caixa pode crescer um pouco, e nunca encolher. Assim, a busca do que toca a janela não perde ninguém.

**Fonte:** SQLite, [The SQLite R\*Tree Module](https://www.sqlite.org/rtree.html)

## 2. O PostGIS filtra pela caixa
O PostGIS põe dados de mapas no PostgreSQL. O curso oficial explica que o índice não guarda o contorno dos objetos, e sim a caixa de cada um.

A consulta tem duas partes. Primeiro, o índice acha as caixas que tocam a da pergunta. Depois, a conta exata é feita só com esses candidatos.

O curso mostra a diferença com a mesma consulta, feita só com as caixas e depois com a conta exata. A primeira dá um total de 49.821, e a segunda, de 26.718. Quem para na caixa conta gente demais.

**Fonte:** PostGIS, [Spatial Indexing](https://postgis.net/workshops/postgis-intro/indexing.html)

## 3. Mapas e gráficos no navegador
Duas bibliotecas de JavaScript mostram as duas ideias do capítulo:
- a **RBush** é uma árvore R para pontos e retângulos, com até 9 entradas por nó, se ninguém pedir outro número. Ela também monta a árvore com todos os itens de uma vez. A página dela diz que isso costuma ser de 2 a 3 vezes mais rápido que inserir um por um;
- a **d3-quadtree** divide um quadrado em quatro partes iguais, e de novo, com cada ponto numa folha. Os pontos repetidos ficam juntos, numa lista. É o **outro tipo** de quadtree citado no resumo. Ela serve para detectar colisões e para calcular forças entre muitos pontos.

**Fontes:** [RBush](https://github.com/mourner/rbush) e [d3-quadtree](https://github.com/d3/d3-quadtree)
