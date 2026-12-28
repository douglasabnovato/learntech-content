# Recursividade: usos práticos

As fontes foram lidas em 24/12/2026.

## 1. Pastas dentro de pastas no Git
O Git guarda cada pasta do projeto num objeto chamado **tree**. Cada linha dele aponta para um arquivo ou para **outra tree**, que é uma subpasta. A definição usa a si mesma.

Para listar um projeto inteiro, a função mais natural é recursiva: mostre os arquivos desta pasta e faça o mesmo com cada subpasta. O caso base é a pasta sem subpastas.

**Fonte:** [Pro Git, Git Objects](https://git-scm.com/book/en/v2/Git-Internals-Git-Objects)

## 2. JSON dentro de JSON
O JSON é o formato de texto que muitos sites usam para trocar dados. Pela norma, um **valor** pode ser um número, um texto, uma lista ou um objeto. As listas e os objetos, por sua vez, têm valores. É uma definição recursiva, e os programas que leem JSON costumam seguir essa forma.

Um arquivo com milhares de listas, uma dentro da outra, pode então estourar a pilha de quem lê. A norma permite que cada programa **limite a profundidade**. É um caso base a mais, para se defender.

**Fonte:** [RFC 8259, The JSON Data Interchange Format](https://www.rfc-editor.org/rfc/rfc8259)

## 3. O erro "too much recursion" do navegador
Quando uma página chama funções demais, uma dentro da outra, o navegador interrompe o código. O Firefox avisa "too much recursion", e o Chrome, "Maximum call stack size exceeded".

A documentação da MDN dá duas causas:
- faltou o caso base;
- o caso base existe, mas está longe demais. O exemplo dela só pararia depois de um trilhão de chamadas.

É a última cena da [demonstração](/laboratorio/recursividade), com uma pilha bem maior.

**Fonte:** [MDN, Too much recursion](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Too_much_recursion)
