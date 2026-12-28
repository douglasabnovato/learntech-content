# Introdução à ordenação: exercícios resolvidos

Algumas respostas citam uma função, uma classe ou uma operação pelo nome. O código inteiro delas entra nesta página quando terminar de ser compilado e testado.

Nos exercícios 1 a 3, o vetor é **7 3 9 1 5**.

## Seguir os métodos

### 1. Bolha
**Enunciado.** Mostre o vetor depois de cada passada. Conte comparações e trocas.

**Resolução.**

| Passada | Vetor no fim | Comparações | Trocas |
|---|---|---|---|
| 1 | 3 7 1 5 **9** | 4 | 3 |
| 2 | 3 1 5 **7 9** | 3 | 2 |
| 3 | 1 3 **5 7 9** | 2 | 1 |
| 4 | **1 3 5 7 9** | 1 | 0 |

**Total:** 10 comparações e 6 trocas. Em negrito, os valores no lugar final.

**Resposta:** função `bolha`.

### 2. Seleção
**Enunciado.** Faça o mesmo com a seleção.

**Resolução.**

| Passada | Menor | Vetor no fim | Comparações |
|---|---|---|---|
| 1 | 1, troca com o 7 | **1** 3 9 7 5 | 4 |
| 2 | 3, já no lugar | **1 3** 9 7 5 | 3 |
| 3 | 5, troca com o 9 | **1 3 5** 7 9 | 2 |
| 4 | 7, já no lugar | **1 3 5 7 9** | 1 |

**Total:** 10 comparações e só 2 trocas.

**Resposta:** função `selecao`.

### 3. Inserção
**Enunciado.** Faça o mesmo com a inserção.

**Resolução.**

| Pivô | Quem anda | Vetor | Comparações |
|---|---|---|---|
| 3 | 7 | **3 7** 9 1 5 | 1 |
| 9 | ninguém | **3 7 9** 1 5 | 1 |
| 1 | 9, 7, 3 | **1 3 7 9** 5 | 3 |
| 5 | 9, 7 | **1 3 5 7 9** | 3 |

**Total:** 8 comparações. Aqui o negrito é a parte em ordem, que ainda pode mudar.

**Resposta:** função `insercao`.

### 4. Shell
**Enunciado.** Ordene 12 5 9 1 7 3 8 2 com os passos 4 e 1. Valeu a pena?

**Resolução.** Com h = 4, há quatro pares: (12, 7), (5, 3), (9, 8) e (1, 2). Os três primeiros trocam de lado:

12 5 9 1 7 3 8 2 → **7 3 8 1 12 5 9 2**

Com h = 1, a inserção comum termina: 1 2 3 5 7 8 9 12.

**Valeu a pena?** Conte quantas vezes um valor maior anda para dar lugar ao pivô:

- só com a inserção: **19**;
- com o Shell: 3 no passo 4 e 14 no passo 1, **17** ao todo.

Os 3 saltos pouparam 5 andadas. Com 8 valores, o ganho é pequeno, e a passada a mais tem o seu custo. A diferença aparece com muitos valores: veja a tabela do resumo.

**Resposta:** função `shell`.

### 5. Os passos do Shell
**Enunciado.** Com a regra h = 3h + 1, quais passos o nosso código usa para 100 e para 500 valores?

**Resolução.** O laço cresce enquanto h é menor que n/3, com divisão inteira.

- **100:** n/3 = 33. 1, 4, 13, 40, e para. Passos: 40, 13, 4, 1.
- **500:** n/3 = 166. 1, 4, 13, 40, 121, 364, e para. Passos: 364, 121, 40, 13, 4, 1.

Para voltar, basta h / 3 com divisão inteira: 364 / 3 = 121, 121 / 3 = 40.

**Resposta:** dentro da função `shell`.

### 6. Que método é este?
**Enunciado.** O vetor era 6 2 8 4 1 7. Depois de duas passadas, ficou de três formas, uma para cada método simples. Qual é qual?

- (a) 1 2 8 4 6 7
- (b) 2 4 1 6 7 8
- (c) 2 6 8 4 1 7

**Resolução.**
- **(a) Seleção:** os dois menores estão no começo, já no lugar final.
- **(b) Bolha:** os dois maiores estão no fim, já no lugar final.
- **(c) Inserção:** os três primeiros são os mesmos de antes, agora em ordem, e o resto não foi tocado.

## Contar

### 7. Comparações da seleção
**Enunciado.** Quantas comparações a seleção faz com n valores? E com 2.000?

**Resolução.** A primeira passada faz n − 1, a segunda n − 2, e assim até 1. A soma é **n(n − 1)/2**.

Com 2.000: 2.000 · 1.999 / 2 = **1.999.000**. A ordem inicial não muda nada.

### 8. O melhor e o pior vetor
**Enunciado.** Conte as comparações de cada método com 8 valores já em ordem e com 8 valores em ordem inversa.

**Resolução.**

| \ | Em ordem | Inversa |
|---|---|---|
| Bolha | 7 | 28 |
| Seleção | 28 | 28 |
| Inserção | 7 | 28 |
| Shell | 11 | 20 |

No vetor em ordem, a bolha para na primeira passada, e na inserção nenhum pivô anda. O Shell faz um pouco mais, porque passa duas vezes: com h = 4 e com h = 1.

**Resposta:** as contas foram conferidas com um programa em JavaScript.

### 9. Quantas trocas a bolha faz?
**Enunciado.** Sem rodar o método, diga quantas trocas a bolha faz em 7 3 9 1 5.

**Resolução.** Conte os pares em que o maior vem **antes** do menor, as **inversões**: (7, 3), (7, 1), (7, 5), (3, 1), (9, 1) e (9, 5). São **6**.

Cada troca de vizinhos desfaz exatamente uma inversão. Por isso, o número de trocas é sempre o de inversões. É também o total de casas andadas na inserção.

## Mudar os métodos

### 10. Do maior para o menor
**Enunciado.** Faça os métodos ordenarem em ordem decrescente, sem reescrevê-los.

**Resolução.** Eles recebem uma função `menor(a, b)`, que diz se `a` vem antes de `b`. Basta passar a comparação contrária:

```cpp
selecao(v, std::greater<int>());
```

**Cuidado.** Para valores iguais, a função precisa responder **false**. Com `>=`, a bolha e a inserção deixam de ser estáveis.

**Resposta:** qualquer método deste capítulo.

### 11. Duas chaves
**Enunciado.** Ordene os alunos por turma. Dentro da turma, da maior nota para a menor.

**Resolução.** Ordene duas vezes com um método **estável**: primeiro pela nota, depois pela turma.

| \ | Ordem |
|---|---|
| Início | Ana (2, nota 9), Bia (1, nota 8), Caio (2, nota 10), Davi (1, nota 8), Eva (1, nota 9) |
| Por nota | Caio, Ana, Eva, Bia, Davi |
| Por turma | Eva, Bia, Davi, Caio, Ana |

No início, cada par de parênteses traz a turma e a nota. A segunda ordenação juntou as turmas sem mexer na ordem das notas. Bia e Davi empatam nas duas chaves e ficam na ordem de chegada.

**A armadilha.** Começar pela turma, a chave mais importante, estraga tudo: a ordenação por nota mistura as turmas.

**Outra saída:** uma ordenação só, com uma comparação que olha a turma e, no empate, a nota.

**Resposta:** função `porTurmaENota`.

### 12. Seleção estável
**Enunciado.** Mude a seleção para ela manter a ordem dos iguais.

**Resolução.** O problema é a **troca**, que joga um valor para longe. Em vez dela, guarde o menor, empurre os outros uma casa para a direita e ponha o menor no espaço.

**Exemplo:** 2a 2b 1 → 1 2a 2b.

**O preço:** perde-se a vantagem da seleção. As gravações passam de O(n) para O(n²).

**Resposta:** função `selecaoEstavel`.

## Usar a ordem

### 13. Há repetidos?
**Enunciado.** Descubra se um vetor tem valores repetidos.

**Resolução.** Comparar todos com todos custa O(n²). Com o vetor em ordem, os iguais ficam **lado a lado**, e basta uma passada comparando vizinhos.

**Custo:** o da ordenação, mais O(n). Só há ganho com um método melhor que O(n²).

**Resposta:** função `temRepetidos`.

### 14. Contar e tirar repetidos
**Enunciado.** Dado 4 1 4 2 4, diga quantas vezes cada valor aparece e devolva a lista sem repetidos.

**Resolução.** Ordenado: 1 2 4 4 4. Percorra o vetor: se o valor é igual ao último da saída, some 1. Se não, comece um novo.

**Resultado:** 1 aparece 1 vez, 2 aparece 1 vez, 4 aparece 3 vezes. Sem repetidos: 1 2 4.

**Resposta:** funções `frequencias` e `semRepetidos`.

### 15. O k-ésimo menor
**Enunciado.** Ache o segundo menor valor de 7 3 9 1 5, sem ordenar tudo.

**Resolução.** Use a seleção e pare na passada k. Depois de duas passadas, as duas primeiras casas são 1 e 3. Resposta: **3**.

**Custo:** O(k · n). Com k pequeno, é bem menos que ordenar. Para k grande, a heap do [capítulo 9](/disciplinas/estrutura-de-dados-1/heaps) é melhor.

**Resposta:** função `kesimoMenor`.

### 16. Vale a pena ordenar?
**Enunciado.** Um vetor tem 1.000 valores fora de ordem. Com quantas buscas compensa ordenar por inserção antes?

**Resolução.** Contas aproximadas, supondo que o valor procurado está no vetor:

- busca sequencial: 500 comparações, em média;
- busca binária: até 10;
- ordenar por inserção: perto de 250.000.

Cada busca economiza cerca de 490. Então, 250.000 / 490 ≈ **510 buscas**.

Com o Shell, que fez 14 mil comparações no nosso teste, bastam cerca de 30.

### 17. Escolher o método
**Enunciado.** Escolha um dos quatro métodos para cada caso: (a) uma lista em ordem recebe 2 valores novos no fim; (b) 5.000 valores sorteados; (c) 20 registros enormes, em que gravar é caro; (d) 30 pedidos por prioridade, e quem chegou antes passa na frente no empate.

**Resolução.**
- **(a) Inserção:** só os 2 novos andam. Custo O(n).
- **(b) Shell:** os outros fariam milhões de comparações.
- **(c) Seleção:** no máximo 19 trocas.
- **(d) Inserção:** é estável, e 30 valores são poucos.
