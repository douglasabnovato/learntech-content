# Tries: exercícios resolvidos

Algumas respostas citam uma função, uma classe ou uma operação pelo nome. O código inteiro delas entra nesta página quando terminar de ser compilado e testado.

## Trie

### 1. Contar os nós
**Enunciado.** Quantos nós tem a trie de `casa`, `casaco` e `caso`, sem contar a raiz?

**Resolução.** `casa` cria 4 nós. `casaco` aproveita os 4 e cria 2. `caso` aproveita `cas` e cria 1.

**Resposta:** 7 nós, para 14 letras.

### 2. A palavra que não está
**Enunciado.** Nessa trie, o que responde a busca por `cas`?

**Resolução.** Os três nós existem, porque `cas` é o começo das três palavras. Mas o nó do `s` não tem a marca de fim.

**Resposta:** não está. Chegar a um nó não basta.

### 3. Remover com nós a apagar
**Enunciado.** Da trie do exercício 1, tire `casaco`. Que nós são apagados?

**Resolução.** O último `o` perde a marca. Ele não tem filhos: sai. O `c` acima dele ficou sem filhos e não tem marca: sai. O `a` de `casa` tem a marca, e a subida para.

**Resposta:** 2 nós, o `c` e o `o`. Sobram 5.

### 4. Remover sem nós a apagar
**Enunciado.** Volte às três palavras e tire `casa`. Que nós são apagados?

**Resolução.** O `a` perde a marca, mas ainda tem um filho, o `c` de `casaco`.

**Resposta:** nenhum. Continuam 7 nós, e só a marca mudou.

### 5. Completar
**Enunciado.** Com as três palavras, o que aparece para quem digita `cas`, e em que ordem?

**Resolução.** Embaixo do `s` há o `a` e o `o`. O `a` vem primeiro. Nele termina `casa`, e embaixo dele está `casaco`. Depois vem o `o`, de `caso`.

**Resposta:** `casa`, `casaco`, `caso`. Um nó é visitado antes dos filhos, e por isso a palavra mais curta sai primeiro.

### 6. O maior prefixo
**Enunciado.** A trie guarda `10`, `1011` e `110`. Qual é a maior chave que é o começo de `1010`?

**Resolução.** Desça: `1`, `0`. Aqui há uma marca: anote `10`. O próximo é `1`, sem marca. Depois, `0`, mas esse nó só tem o filho `1`. A busca para e devolve o que foi anotado.

**Resposta:** `10`.

## Árvore ternária

### 7. Montar
**Enunciado.** Insira `gato`, `galo`, `rato` e `foca`, nessa ordem. Onde fica o `l` de `galo`? Quantos nós há?

**Resolução.** `gato` cria 4 nós. Em `galo`, o `g` e o `a` são iguais. O `l` é menor que o `t` e sai pela esquerda dele: são 2 nós novos. O `r` é maior que o `g`, e o `f` é menor: cada palavra cria 4 nós, dos dois lados da raiz.

**Resposta:** à esquerda do `t`. São 4 + 2 + 4 + 4 = 14 nós. A busca por `galo` visita 5: `g`, `a`, `t`, `l`, `o`.

### 8. A ordem de chegada
**Enunciado.** Compare os nós visitados na busca por `eco`: primeiro com a entrada `ano, boi, cor, dia, eco`; depois com `cor, ano, boi, dia, eco`.

**Resolução.** Na primeira, as letras iniciais formam uma lista: `a`, `b`, `c`, `d`, `e`. Depois vêm o `c` e o `o` de `eco`. Na segunda, a raiz é o `c`, e o caminho é `c`, `d`, `e`, `c`, `o`.

**Resposta:** 7 e 5.

### 9. Os ponteiros
**Enunciado.** Uma árvore tem 1.000 nós. Quantos ponteiros há se cada nó tem um vetor de 26? E na ternária? Quantos não são nulos, sem contar o que aponta para a raiz?

**Resolução.** São 1.000 · 26 e 1.000 · 3. Cada nó, menos a raiz, é apontado por um só ponteiro.

**Resposta:** 26.000 e 3.000. Nos dois casos, 999 não são nulos.

## Árvore Patricia

### 10. Montar
**Enunciado.** Insira `00110`, `01011`, `10100` e `00101`, nessa ordem. Conte os bits do zero.

**Resolução.**

| Chave | Chega à folha | Primeiro bit diferente | Onde entra |
|---|---|---|---|
| `00110` | nenhuma | | é a raiz |
| `01011` | `00110` | 1 | vira a raiz, com as duas chaves embaixo |
| `10100` | `00110` | 0 | acima do nó do bit 1, porque 0 é menor que 1 |
| `00101` | `00110` | 3 | abaixo do nó do bit 1, do lado do 0 |

**Resposta:** a raiz olha o bit 0. À direita está `10100`. À esquerda, um nó olha o bit 1: à direita dele está `01011`, e à esquerda, um nó olha o bit 3 e separa `00101` de `00110`.

### 11. Uma chave que não está
**Enunciado.** Nessa árvore, procure `00001`. A que folha a busca chega? O que ela responde?

**Resolução.** O bit 0 é 0: esquerda. O bit 1 é 0: esquerda. O bit 3 é 0: esquerda. A folha é `00101`. O bit 2 é diferente, e nenhum nó olhou para ele.

**Resposta:** chega a `00101`, compara a chave inteira e responde que não está.

### 12. Contar os nós
**Enunciado.** Quantos nós tem uma Patricia com 4 chaves? E com 1.000?

**Resolução.** A primeira chave cria uma folha. Cada chave nova cria duas coisas: a folha dela e um nó que olha um bit.

**Resposta:** 1 + 2 · 3 = 7, e 1 + 2 · 999 = 1.999. O tamanho das chaves não muda a conta.
