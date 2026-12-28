# Árvore B e intercalação de arquivos: usos práticos

As fontes foram lidas em 24/12/2026. A árvore B dos índices do PostgreSQL está nos [usos do capítulo 8 de Estrutura de Dados I](/disciplinas/estrutura-de-dados-1/arvores#usos-praticos-e-fontes).

## 1. O arquivo do SQLite é feito de árvores B
O SQLite guarda um banco de dados inteiro num arquivo só. A documentação descreve esse arquivo byte por byte:
- ele é dividido em **páginas** do mesmo tamanho, de 512 a 65.536 bytes;
- cada nó de uma árvore B é uma página;
- um nó que não é folha tem K chaves e K + 1 endereços de filhos.

Há dois tipos de árvore. Nas **tabelas**, a chave é um número inteiro, e os dados ficam só nas folhas. Nos **índices**, a chave pode ser qualquer valor, e não há outros dados. A árvore deste capítulo parece mais com a dos índices.

**Fonte:** SQLite, [Database File Format](https://www.sqlite.org/fileformat2.html)

## 2. A árvore B do Rust fica na memória
A linguagem Rust traz na biblioteca um mapa em ordem, o `BTreeMap`. Ele é uma árvore B, embora não use o disco.

A documentação explica o motivo. Numa árvore binária, cada chave fica num lugar separado da memória, e cada passo pode precisar esperar por ela. Num nó de árvore B, as chaves ficam **lado a lado**, e o processador as lê juntas. Também são menos pedidos de memória.

É a ideia deste capítulo em outra escala: a memória também entrega um bloco de cada vez, só que bem menor.

**Fonte:** Rust, [BTreeMap](https://doc.rust-lang.org/std/collections/struct.BTreeMap.html)

## 3. O PostgreSQL ordena o que não cabe na memória
Quando uma consulta pede dados em ordem, o PostgreSQL tenta ordenar na memória. Se passar do limite permitido, ele faz o que está no resumo:
1. ordena um pedaço por vez e grava cada um num arquivo temporário;
2. junta vários pedaços de uma vez, sempre pelo menor dos topos.

Duas escolhas dele:
- para achar o menor topo, ele usa um **heap**, e não uma árvore de perdedores;
- de cada pedaço, ele lê um bloco grande por vez, para o disco trabalhar em sequência.

Quem quiser ver uma árvore de perdedores num programa publicado pode olhar a biblioteca [go-loser](https://github.com/bboreham/go-loser), para a linguagem Go.

**Fonte:** o comentário no começo de [tuplesort.c](https://github.com/postgres/postgres/blob/master/src/backend/utils/sort/tuplesort.c), no código do PostgreSQL
