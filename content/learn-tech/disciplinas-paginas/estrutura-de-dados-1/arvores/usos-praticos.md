# Árvores: usos práticos

As fontes foram lidas em 24/12/2026.

## 1. A página que você está lendo
O navegador transforma uma página da internet numa árvore, chamada **DOM**. A raiz é o documento. Um título, uma lista e cada item dela são nós. Um nó pode ter quantos filhos quiser, então ela não é binária.

Os filhos têm ordem, e a documentação define a "ordem da árvore": primeiro o nó, depois cada filho, um de cada vez. É a nossa **pré-ordem**.

**Fonte:** [MDN, Anatomy of the DOM](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Anatomy_of_the_DOM)

## 2. Um dicionário em ordem, em Java
A classe `TreeMap` guarda pares de chave e valor numa árvore **rubro-negra**, que é uma árvore de busca que se equilibra. Por isso, ela garante O(log n) para buscar, inserir e remover, mesmo quando as chaves chegam em ordem.

Como as chaves ficam em ordem, ela também responde a perguntas da nossa árvore:
- a próxima chave maior que esta (`higherKey`), que é o nosso **sucessor**;
- as chaves entre duas outras (`subMap`), que é o nosso **intervalo**.

**Fonte:** [Oracle, TreeMap, Java 21](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/TreeMap.html)

## 3. O índice de um banco de dados
O PostgreSQL guarda índices numa árvore **B**. Ela não é binária: cada nó é uma página, com muitas chaves e muitos filhos. As páginas de cima levam às de baixo, e as folhas apontam para as linhas da tabela. Em geral, mais de 99% das páginas são folhas.

Quando uma página enche, ela se divide em duas, e o pai recebe mais um filho. Se a divisão chega à raiz, nasce uma raiz nova **em cima**. É o contrário da nossa árvore, que cresce por baixo.

Na nossa explicação: com muitos filhos por nó, a árvore fica muito baixa, e poucas páginas precisam ser lidas do disco para achar uma linha.

**Fonte:** [PostgreSQL, B-Tree Indexes](https://www.postgresql.org/docs/current/btree.html)
