# Tries: usos práticos

As fontes foram lidas em 24/12/2026.

## 1. O Linux escolhe a rota pelo maior prefixo
Um endereço de rede é uma sequência de bits, e uma rota vale para todos os endereços que **começam** de um certo jeito. Quando mais de uma serve, vale a de maior prefixo.

O Linux guarda as rotas numa trie de bits com duas economias:
- **caminhos pulados**, como na Patricia: os nós saltam os bits em que não há escolha. Por isso, a folha guarda a chave inteira, e ela é conferida no fim;
- **níveis juntos**: um nó cheio pode olhar vários bits de uma vez, e a árvore fica mais baixa.

O método `maiorPrefixo` do capítulo faz a mesma pergunta, de um jeito bem mais simples.

**Fonte:** documentação do Linux, [fib_trie](https://www.kernel.org/doc/html/latest/networking/fib_trie.html)

## 2. A trie com caminhos juntos, feita para o Redis
O Rax é uma biblioteca em C, escrita para uso no Redis, um banco de dados em memória. Ele é uma *radix tree*: uma trie em que uma sequência de nós com um filho só vira **um nó com várias letras**.

É a mesma ideia da Patricia, de outro jeito: em vez de pular as letras, ele as guarda juntas no nó. As chaves ficam em ordem alfabética, e dá para andar por elas. Quando uma chave sai, os nós podem ser juntados de novo.

**Fonte:** [README do Rax](https://github.com/antirez/rax)

## 3. Sugestões com uma árvore ternária
O Lucene é uma biblioteca de busca em textos. No módulo de sugestões, há uma classe feita com uma árvore ternária, a `TSTLookup`. O programa monta a árvore com as palavras e depois pede as sugestões para o que foi digitado.

A documentação avisa que a montagem pode **reordenar** as palavras. É um aviso geral, que vale para todas as formas de sugestão do Lucene. Numa árvore ternária, o capítulo mostra por que a ordem importa: em ordem alfabética, ela fica torta.

**Fonte:** Lucene, [TSTLookup](https://lucene.apache.org/core/9_11_0/suggest/org/apache/lucene/search/suggest/tst/TSTLookup.html)
