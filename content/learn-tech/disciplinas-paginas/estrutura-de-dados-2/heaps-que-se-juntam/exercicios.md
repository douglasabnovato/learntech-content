# Heaps que se juntam: exercícios resolvidos

Algumas respostas citam uma função, uma classe ou uma operação pelo nome. O código inteiro delas entra nesta página quando terminar de ser compilado e testado.

Uma árvore binária é escrita assim: a raiz e, entre parênteses, a esquerda e a direita. `2(7 4)` tem o 2 na raiz, o 7 à esquerda e o 4 à direita. Um lado vazio é `-`.

## Heap esquerdista

### 1. Calcular o dist
**Enunciado.** Qual é o dist de cada nó de `1(5(9 -) 3(8 6))`?

**Resolução.** O 9, o 8 e o 6 não têm filhos: dist 1. O 5 tem um lado vazio: 1 + 0 = 1. O 3 tem dois filhos com dist 1: 1 + 1 = 2. O 1 tem o 5, com dist 1, e o 3, com dist 2: 1 + 1 = 2.

**Resposta:** 1: 2. 5: 1. 3: 2. 9, 8 e 6: 1.

### 2. Consertar
**Enunciado.** A árvore do exercício 1 é esquerdista? Se não for, conserte.

**Resolução.** Na raiz, a esquerda tem dist 1, e a direita, 2. A regra pede o contrário. Nos outros nós, ela vale.

**Resposta:** não. Basta trocar os lados da raiz: `1(3(8 6) 5(9 -))`.

### 3. Inserir
**Enunciado.** Insira 5, 9, 3, 8 e 4, nessa ordem, num heap vazio.

**Resolução.**

| Chave | O que acontece | Heap |
|---|---|---|
| 5 | é a raiz | `5` |
| 9 | vai para a direita do 5, e os lados trocam | `5(9 -)` |
| 3 | é menor que o 5: vira a raiz, e o resto vai para a esquerda | `3(5(9 -) -)` |
| 8 | vai para a direita do 3, que estava vazia | `3(5(9 -) 8)` |
| 4 | desce para a direita; é menor que o 8 e fica em cima dele | `3(5(9 -) 4(8 -))` |

**Resposta:** `3(5(9 -) 4(8 -))`.

### 4. Unir
**Enunciado.** Una os heaps esquerdistas `1(6 3)` e `2(5 8)`. Como fica o resultado?

**Resolução.**
1. O 1 é menor que o 2. Falta unir o 3 com `2(5 8)`.
2. O 2 é menor que o 3. Falta unir o 8 com o 3.
3. O 3 é menor que o 8. A direita dele está vazia e recebe o 8. Os lados trocam: `3(8 -)`.
4. De volta ao 2: dist 1 dos dois lados. Fica `2(5 3(8 -))`, com dist 2.
5. De volta ao 1: dist 1 na esquerda e 2 na direita. Os lados trocam.

**Resposta:** `1(2(5 3(8 -)) 6)`.

### 5. Remover o menor
**Enunciado.** Remova o menor do heap do exercício 4.

**Resolução.** O 1 sai. Falta unir `2(5 3(8 -))` com o 6.
1. O 2 fica em cima. Falta unir `3(8 -)` com o 6.
2. O 3 fica em cima, e o 6 entra no lado vazio: `3(8 6)`, com dist 2.
3. De volta ao 2: dist 1 na esquerda e 2 na direita. Os lados trocam.

**Resposta:** `2(3(8 6) 5)`.

### 6. O menor heap possível
**Enunciado.** O caminho pela direita de um heap esquerdista tem 4 nós. Quantos nós ele tem, no mínimo?

**Resolução.** O dist da raiz é 4. Nenhum lugar livre está a menos de 4 nós de distância, então os 4 primeiros níveis estão completos: 1 + 2 + 4 + 8.

**Resposta:** 15 nós.

## Heap binomial

### 7. Que árvores existem
**Enunciado.** Que árvores tem um heap binomial com 13 nós? E com 7, 20 e 8?

**Resolução.**

| Nós | Em binário | Árvores |
|---|---|---|
| 13 | 1101 | B3, B2 e B0 |
| 7 | 111 | B2, B1 e B0 |
| 20 | 10100 | B4 e B2 |
| 8 | 1000 | B3 |

### 8. Inserir
**Enunciado.** Insira 6, 2, 9, 4 e 1 num heap binomial vazio.

**Resolução.**

| Chave | Árvores depois |
|---|---|
| 6 | B0 com o 6 |
| 2 | B1: 2 em cima do 6 |
| 9 | B0 com o 9, e a B1 |
| 4 | 4 em cima do 9 faz outra B1. As duas B1 se ligam: B2 com o 2 na raiz |
| 1 | B0 com o 1, e a B2 |

**Resposta:** uma B0 com o 1 e uma B2, em que o 2 tem os filhos 4 e 6, e o 9 está embaixo do 4.

### 9. Remover o menor
**Enunciado.** Um heap tem só a B2 do exercício 8, sem o 1. Remova o menor.

**Resolução.** O 2 sai. Os filhos são o 6, que é uma B0, e o 4 com o 9 embaixo, que é uma B1. Não sobrou outra árvore para unir.

**Resposta:** uma B0 com o 6 e uma B1 com o 4 na raiz. São 3 nós: 11 em binário.

### 10. Contar as ligações
**Enunciado.** Quantas ligações faz a união de um heap de 5 nós com um de 7? E a de um de 8 com um de 7?

**Resolução.** 5 é 101, e 7 é 111.

| Ordem | Árvores | Ligação? |
|---|---|---|
| 0 | duas | sim |
| 1 | uma, mais a que veio | sim |
| 2 | duas, mais a que veio | sim |

8 é 1000, e 7 é 0111. Nenhuma ordem se repete.

**Resposta:** 3 ligações e nenhuma. Conferindo: 5 + 7 = 12, que é 1100, uma B3 e uma B2.

### 11. Achar o erro
**Enunciado.** Um programa liga duas árvores assim, e cada uma tem ao menos um nó. O que falta?
```cpp
Ponteiro ligar(Ponteiro a, Ponteiro b) {
    a->filhos.push_back(std::move(b));
    return a;
}
```

**Resposta:** falta comparar as raízes. Se a do `b` for menor, ela fica embaixo de uma maior, e o heap perde a regra. Antes de ligar: `if (b->chave < a->chave) std::swap(a, b);`.

## Escolher

### 12. Qual heap
**Enunciado.** Que heap serve melhor em cada caso?
- a) uma fila de tarefas de um programa só;
- b) vários servidores com uma fila cada um; quando um para, a fila dele passa inteira para outro.

**Resposta.**
- **a)** O heap num vetor: não há união, e ele é mais simples.
- **b)** O esquerdista ou o binomial: a união acontece com as filas cheias e precisa ser rápida.
