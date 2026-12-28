# Quem pode mexer na minha caixa?: usos práticos

A fonte foi lida em 26/12/2026.

## 1. O `sort` avisa, e quase ninguém lê
A documentação diz, na primeira frase, que o `sort` ordena a própria lista e devolve a mesma referência. Quem escreve `const nova = lista.sort()` não ganha uma lista nova: ganha outro nome para a antiga. Para não mexer na original, a página indica o `toSorted`.

Ela traz outro aviso: sem uma função de comparação, os números são comparados como texto. No exemplo de lá, `[1, 30, 4, 21, 100000]` vira `[1, 100000, 21, 30, 4]`.

**Fonte:** [MDN, Array.prototype.sort](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort), em inglês

## 2. A tela que muda sozinha
**Exemplo nosso.** Um relatório ordena os pedidos por valor, e a lista da outra aba também muda. Era a mesma lista.

## 3. O dado dos outros
**Exemplo nosso.** Quem recebe um objeto e o altera sem avisar cria um defeito longe dali. É difícil de achar, porque a linha errada parece inocente.
