# Listas: partir e ordenar: exercícios resolvidos

Algumas respostas citam uma função, uma classe ou uma operação pelo nome. O código inteiro delas entra nesta página quando terminar de ser compilado e testado.

O maior degrau, os valores em comum, trocar de dois em dois e o empate na inserção em ordem já estão nos [exercícios do capítulo 6 de Estrutura de Dados I](/disciplinas/estrutura-de-dados-1/listas#exercicios-resolvidos).

## Partir

### 1. Achar o meio
**Enunciado.** Siga `acharMeio` com 5 nós: 4, 8, 1, 9, 3.

**Resolução.**

| Momento | `lento` | `rapido` |
|---|---|---|
| saída | 4 | 8 |
| volta 1 | 8 | 9 |
| volta 2 | 1 | passou do fim |

**Resposta:** para no 1. A primeira metade tem 3 nós, e a segunda, 2.

### 2. Partir num valor
**Enunciado.** Parta 4, 8, 9, 3, 7 no valor 9. Diga os três campos de cada lista.

**Resposta.**

| Lista | `primeiro` | `ultimo` | Quantidade |
|---|---|---|---|
| antiga | 4 | 8 | 2 |
| nova | 9 | 7 | 3 |

Função `partirEm`. O último da nova é o **antigo** último. Por isso, ele precisa ser lido antes de ser mudado.

### 3. O primeiro e o que não existe
**Enunciado.** O que acontece ao partir 4, 8: a) no 4; b) no 5?

**Resolução.**
- **a)** Não há nó antes do 4. A lista antiga fica vazia, com `primeiro` e `ultimo` iguais a `nullptr`, e a nova leva tudo.
- **b)** O ponteiro chega ao fim sem achar. A antiga não muda, e a nova é vazia.

Fazer `anterior->prox = nullptr` sem conferir `anterior` derrubaria o programa no caso a.

### 4. Faltou uma linha
**Enunciado.** Um programa parte a lista e mostra as duas. A antiga aparece inteira, com 5 valores, e a quantidade diz 2. O que faltou?

**Resolução.** A quantidade está certa, mas quem percorre segue as **setas**. A seta do 8 ainda leva ao 9.

**Resposta:** `anterior->prox = nullptr;`. Se nada for corrigido, o programa ainda vai devolver três nós duas vezes no fim.

## Ordenar

### 5. Intercalar
**Enunciado.** Intercale 2, 7 com 3, 5, 9. Quantas comparações?

**Resolução.**

| Compara | Sai | Pronta |
|---|---|---|
| 2 e 3 | 2 | 2 |
| 7 e 3 | 3 | 2, 3 |
| 7 e 5 | 5 | 2, 3, 5 |
| 7 e 9 | 7 | 2, 3, 5, 7 |
| a primeira acabou | 9 | 2, 3, 5, 7, 9 |

**Resposta:** **4** comparações. O que sobra entra sem comparar. Função `intercalar`.

### 6. Ordenar quatro valores
**Enunciado.** Ordene 6, 2, 9, 4 partindo no meio.

**Resolução.**
1. Partir: 6, 2 e 9, 4.
2. Partir de novo: 6; 2; 9; 4.
3. Intercalar: 2, 6 e 4, 9. São 2 comparações.
4. Intercalar: 2, 4, 6, 9. São 3 comparações: 2 com 4, 6 com 4 e 6 com 9.

**Resposta:** 5 comparações. A bolha, sem parar cedo, faria 6. A diferença parece pequena, mas cresce depressa. Função `ordenar`.

### 7. Quantas comparações, no máximo?
**Enunciado.** Para 8 valores, qual é o maior número de comparações?

**Resolução.** Intercalar duas partes com m valores ao todo custa, no máximo, m − 1.

| Nível | Intercalações | Comparações |
|---|---|---|
| de 1 para 2 | 4, com 2 valores | 4 × 1 = 4 |
| de 2 para 4 | 2, com 4 valores | 2 × 3 = 6 |
| de 4 para 8 | 1, com 8 valores | 7 |

**Resposta:** 4 + 6 + 7 = **17**. A bolha faria 28.

### 8. A seleção nas duas listas
**Enunciado.** Ordene 6, 2, 9, 4 pela seleção, numa lista contígua e numa encadeada, trocando só os **valores** de lugar. Quantas trocas são?

**Resolução.** Em cada passada, ache o menor do que falta e troque-o com o primeiro do que falta:

| Passada | Menor | Troca com | Lista |
|---|---|---|---|
| 1 | 2 | 6 | 2, 6, 9, 4 |
| 2 | 4 | 6 | 2, 4, 9, 6 |
| 3 | 6 | 9 | 2, 4, 6, 9 |

As duas listas fazem as mesmas comparações e as mesmas trocas. Muda o jeito de andar:

| \ | Contígua | Encadeada |
|---|---|---|
| Seguinte | `v[j + 1]` | `p->prox` |
| Onde está o menor | um índice | um ponteiro para o nó |

```cpp
for (No* i = primeiro; i != nullptr; i = i->prox) {
    No* menor = i;
    for (No* p = i->prox; p != nullptr; p = p->prox) {
        if (p->valor < menor->valor) menor = p;
    }
    if (menor != i) std::swap(i->valor, menor->valor);
}
```

Numa lista vazia, o primeiro `for` nem começa.

**Resposta:** **3** trocas. As comparações são 6, seja qual for a ordem de chegada.

A seleção num vetor está no [capítulo 11 de Estrutura de Dados I](/disciplinas/estrutura-de-dados-1/introducao-a-ordenacao).

### 9. Trocar valores ou mudar setas?
**Enunciado.** Cada nó guarda a ficha inteira de um aluno. Qual das duas formas de ordenar é melhor?

**Resolução.** Trocar valores move a ficha inteira a cada troca. Mudar setas move só um endereço, seja a ficha grande ou pequena. Além disso, quem guardava o endereço de um nó continua com o **mesmo aluno**.

**Resposta:** mudar as setas, como faz `ordenar`.

## Repetidos e círculos

### 10. Tirar os repetidos
**Enunciado.** Tire os repetidos de 2, 2, 5, 8, 8, 8.

**Resolução.** O segundo 2 sai. O 5 é diferente, e o ponteiro anda. O primeiro 8 é diferente do 5, e o ponteiro anda. O segundo e o terceiro 8 saem.

**Resposta:** 2, 5, 8, com **3** nós a menos. Função `tirarRepetidos`.

**Cuidado:** se o último nó sai, `ultimo` precisa voltar para o ponteiro parado.

### 11. Sem mudar a ordem
**Enunciado.** Tire os repetidos de 3, 5, 3, 1, 5 sem ordenar. Fica a primeira aparição de cada um.

**Resolução.** Para cada nó, percorra o **resto** da lista e tire os iguais a ele. São dois laços, e o custo cresce com o quadrado da quantidade.

**Resposta:** 3, 5, 1. Com um `std::unordered_set` para lembrar os valores já vistos, uma passada basta, ao preço de memória extra.

### 12. O terceiro a partir do fim
**Enunciado.** Ache o terceiro nó contando do fim, numa passada só e sem usar a quantidade.

**Resolução.** Dois ponteiros na **mesma** velocidade, com distância fixa:
1. o primeiro anda 3 nós sozinho;
2. os dois andam juntos;
3. quando o da frente chega a `nullptr`, o de trás está no terceiro a partir do fim.

**Exemplo.** Em 4, 8, 1, 9, 3, o resultado é o 1.

Se o da frente acabar antes de andar os 3, a lista é curta demais.

### 13. Um círculo
**Enunciado.** Na lista 4, 8, 1, 9, 3, a seta do 3 volta para o 1. Onde `lento` e `rapido` se encontram?

**Resolução.** Os dois saem do 4.

| Volta | `lento` | `rapido` |
|---|---|---|
| 1 | 8 | 1 |
| 2 | 1 | 3 |
| 3 | 9 | 9 |

**Resposta:** no **9**, na terceira volta. O lugar do encontro não é, necessariamente, onde o círculo começa. Função `temCiclo`.
