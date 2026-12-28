# Árvores: mudar, medir, achar: exercícios resolvidos

Algumas respostas citam uma função, uma classe ou uma operação pelo nome. O código inteiro delas entra nesta página quando terminar de ser compilado e testado.

Contar os nós de cada nível, o caminho mais pesado, comparar uma árvore com o espelho de outra e juntar duas árvores já estão nos [exercícios do capítulo 8 de Estrutura de Dados I](/disciplinas/estrutura-de-dados-1/arvores#exercicios-resolvidos).

A **árvore A**, usada em vários exercícios:

```
       7
     /   \
    2     4
   / \     \
  5   9     1
```

## Árvore binária

### 1. Espelhar
**Enunciado.** Espelhe a árvore A: em cada nó, o filho da esquerda e o da direita trocam de lugar.

**Resolução.** O 7 troca 2 e 4 de lado. O 4 passa o 1 para a esquerda. O 2 troca 5 e 9.

**Resposta:**
```
       7
     /   \
    4     2
   /     / \
  1     9   5
```
Função `espelhar`.

### 2. Só os valores?
**Enunciado.** Alguém espelhou trocando os **valores** dos filhos, e não os ponteiros. O que dá errado na árvore A?

**Resolução.** No 7, o 2 e o 4 trocam de lugar. Mas o 5 e o 9 continuam à esquerda, agora abaixo do 4.

**Resposta:** os netos não mudam de lado. Além disso, o 1 é filho único, e não há com quem trocar o valor.

### 3. Média por nível
**Enunciado.** Calcule a média de cada nível da árvore A.

**Resolução.**

| Fila no começo da volta | Quantos | Soma | Média |
|---|---|---|---|
| 7 | 1 | 7 | 7 |
| 2, 4 | 2 | 6 | 3 |
| 5, 9, 1 | 3 | 15 | 5 |

**Resposta:** 7, 3 e 5. Função `mediasPorNivel`.

### 4. Somar as folhas
**Enunciado.** Some só os valores das folhas.

**Resolução.** São três casos:

```cpp
int somaDasFolhas(const No* p) {
    if (p == nullptr) return 0;
    if (!p->esq && !p->dir) return p->valor;
    return somaDasFolhas(p->esq.get()) + somaDasFolhas(p->dir.get());
}
```

O primeiro caso é necessário: o 4 tem um filho só, e o outro lado é vazio.

**Resposta:** na árvore A, 5 + 9 + 1 = **15**.

### 5. O caminho e os pares
**Enunciado.** Ache o caminho até o 1 na árvore A. Quantos valores dele são pares?

**Resolução.** O programa anota 7, 2, 5; apaga o 5; anota e apaga o 9; apaga o 2; anota 4 e 1.

**Resposta:** 7, 4, 1. Só o 4 é par: **1**. Funções `caminho` e `paresNoCaminho`.

### 6. O ancestral comum
**Enunciado.** Na árvore A, ache o ancestral comum: a) do 5 e do 9; b) do 9 e do 1; c) do 2 e do 5.

**Resposta.**

| Par | Caminhos | Último igual |
|---|---|---|
| 5 e 9 | 7, 2, 5 e 7, 2, 9 | **2** |
| 9 e 1 | 7, 2, 9 e 7, 4, 1 | **7** |
| 2 e 5 | 7, 2 e 7, 2, 5 | **2** |

Função `ancestralComum`.

### 7. A distância entre dois nós
**Enunciado.** Quantas ligações há entre o 5 e o 1?

**Resolução.** Suba do 5 até o ancestral comum, que é o 7, e desça até o 1. São 2 ligações de cada lado.

Com os caminhos: some os tamanhos e tire duas vezes o tamanho do caminho até o ancestral. 3 + 3 - 2 × 1 = 4.

**Resposta:** **4**.

## Árvore binária de busca

A **árvore B**:

```
        50
      /    \
    30      70
   /  \
  20   40
    \
     25
```

### 8. Tirar o menor
**Enunciado.** Tire o menor da árvore B. Quem fica à esquerda do 30?

**Resolução.** Desça: 50, 30, 20. O 20 não tem filho à esquerda. O filho dele à direita, o 25, sobe.

**Resposta:** o **25**. Função `tirarMenor`.

### 9. Tirar o menor até acabar
**Enunciado.** O que acontece se `tirarMenor` for chamada até a árvore esvaziar?

**Resposta:** os valores saem **em ordem crescente**: 20, 25, 30, 40, 50, 70. No fim, ela devolve `std::nullopt`, que avisa que não há mais ninguém. Cada chamada custa O(altura).

### 10. Tirar a raiz
**Enunciado.** Tire o 50 da árvore B, trocando-o pelo maior da esquerda.

**Resolução.** À esquerda estão 20, 25, 30 e 40. O maior é o 40, que é folha. Ele sai de lá, e o valor dele vai para a raiz.

**Resposta:**
```
        40
      /    \
    30      70
   /
  20
    \
     25
```
Função `tirarRaiz`. Se não há ninguém à esquerda, o filho da direita sobe.

### 11. Preencher de p a q
**Enunciado.** Monte a árvore de busca mais baixa com os números de 10 a 15.

**Resolução.** O meio é 10 + (15 - 10) / 2, que dá 12, porque a divisão entre inteiros corta as casas decimais.
- À esquerda, de 10 a 11: o meio é 10, e o 11 fica à direita dele.
- À direita, de 13 a 15: o meio é 14, com 13 e 15 dos lados.

**Resposta:**
```
        12
      /    \
    10      14
      \    /  \
      11  13   15
```
Função `preencher`.

**Por que não (p + q) / 2?** Com números muito grandes, a soma p + q pode passar do limite do `int`. A conta com a diferença evita isso quando p e q têm o mesmo sinal.

**E nos extremos?** O nosso código calcula a diferença em `long long`, que serve para quaisquer dois `int`. Ele também só chama um lado quando há números nele. Se p fosse o menor `int`, a conta meio - 1 passaria do limite.

### 12. A árvore é igual ao seu espelho?
**Enunciado.** Diga se uma árvore é simétrica, sem mudá-la.

**Resolução.** Compare os dois lados da raiz, **cruzando** os filhos:

```cpp
bool espelhos(const No* a, const No* b) {
    if (a == nullptr || b == nullptr) return a == b;
    return a->valor == b->valor
        && espelhos(a->esq.get(), b->dir.get())
        && espelhos(a->dir.get(), b->esq.get());
}
```

A primeira linha diz sim quando os dois lados são vazios, e não quando só um é.

**Resposta:** `espelhos(raiz, raiz)`.
