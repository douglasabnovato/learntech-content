# Árvores: exercícios resolvidos

Algumas respostas citam uma função, uma classe ou uma operação pelo nome. O código inteiro delas entra nesta página quando terminar de ser compilado e testado.

Os exercícios 1, 2 e 4 a 8 usam a **árvore M**, que não é de busca:

```
           12
         /    \
        7      20
       / \       \
      9   2       5
         /
        15
```

## Árvore binária

### 1. Verdadeiro ou falso
**Enunciado.** Sobre a árvore M: (a) o 2 é folha; (b) o 20 tem grau 1; (c) o 15 está no nível 3; (d) a subárvore do 7 tem 4 nós; (e) o 20 tem altura 2.

**Resolução.**
- **(a) Falso.** O 2 tem um filho, o 15. As folhas são 9, 15 e 5.
- **(b) Verdadeiro.** O único filho é o 5.
- **(c) Verdadeiro.** São três setas: 12 → 7 → 2 → 15.
- **(d) Verdadeiro.** São o 7, o 9, o 2 e o 15.
- **(e) Falso.** Do 20 até a folha mais distante abaixo dele há uma seta. A altura é 1.

**Não confunda:** o nível se conta da raiz para baixo, e a altura, do nó até a folha mais distante.

### 2. Que percurso é este?
**Enunciado.** Três programas percorreram a árvore M. Diga qual percurso cada um usou.

- (a) 9, 7, 15, 2, 12, 20, 5
- (b) 12, 7, 20, 9, 2, 5, 15
- (c) 9, 15, 2, 7, 5, 20, 12

**Resolução.** Procure a raiz, o 12:
- **(c)** Ela está no fim: é **pós-ordem**.
- **(b)** Ela está no começo. Pode ser pré-ordem ou em largura. O segundo é o 7, nos dois casos. O terceiro decide: na pré-ordem viria o 9, filho do 7. Veio o 20, do mesmo nível: é **em largura**.
- **(a)** Ela está no meio, com 9, 7, 15 e 2 antes e 20 e 5 depois. São exatamente os dois lados dela: é **em ordem**.

**Resposta:** em ordem, em largura e pós-ordem.

### 3. Quanto falta para encher
**Enunciado.** Uma árvore **completa** tem 25 nós. Qual é a altura? Quantos nós faltam para ela ficar cheia? Quantas folhas ela tem?

**Resolução.**
- **Altura.** Com altura 3 cabem 15 nós, e com altura 4, 31. Então a altura é **4**.
- **Faltam** 31 − 25 = **6**.
- **Folhas.** O último nível tem 25 − 15 = 10 nós, todos folhas. Eles têm 5 pais entre os 8 nós do nível 3. Os outros 3 desse nível também são folhas: 10 + 3 = **13**.

**Cuidado.** As folhas de uma árvore completa podem estar em dois níveis, e não só no último.

### 4. Quantos nós há em cada nível
**Enunciado.** Conte os nós do nível k, sem descer abaixo dele.

**Resolução.** Em vez de levar o nível do nó, leve **quanto falta** para chegar:
- árvore vazia: 0;
- falta 0: este nó é do nível pedido, conte 1 e não desça;
- senão, some os dois lados, com um a menos.

| k | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Árvore M | 1 | 2 | 3 | 1 | 0 |

A soma da linha é 7, o total de nós.

**Resposta:** função `quantosNoNivel`.

### 5. O caminho mais pesado
**Enunciado.** Some os valores no caminho da raiz até cada folha. Qual é a maior soma?

**Resolução.** Na árvore M há três caminhos:

| Folha | Caminho | Soma |
|---|---|---|
| 9 | 12, 7, 9 | 28 |
| 15 | 12, 7, 2, 15 | 36 |
| 5 | 12, 20, 5 | 37 |

A resposta é **37**. O caminho mais longo não é o mais pesado.

**A armadilha.** O molde do resumo pede "o maior dos dois lados", com 0 para o lado vazio. Mas o caminho precisa terminar numa **folha**. Se o 5 valesse −5, a conta do 20 escolheria o lado vazio e daria 20, a soma de um caminho que para no meio. O certo é 15. Com um filho só, siga por ele, sem comparar.

**Árvore vazia:** não há caminho, e a função recusa.

**Resposta:** função `caminhoMaisPesado`.

### 6. Uma é o espelho da outra?
**Enunciado.** Diga se uma árvore é a imagem da outra num espelho: o que está à esquerda numa está à direita na outra.

**Resolução.** Desça nas duas ao mesmo tempo, em sentidos contrários:
- as duas vazias: sim;
- só uma vazia: não;
- senão, os valores precisam ser iguais, a **esquerda** de uma precisa ser espelho da **direita** da outra, e vice-versa.

**Exemplo.** Na árvore M, em ordem, sai 9, 7, 15, 2, 12, 20, 5. No espelho dela, sai 5, 20, 12, 2, 15, 7, 9: a lista ao contrário.

**Basta comparar as duas listas?** Não. Árvores de formas diferentes podem dar a mesma lista em ordem.

**Custo:** O(n). Ela para no primeiro lugar diferente.

**Resposta:** função `saoEspelho`.

### 7. Descobrir o que a função devolve
**Enunciado.** Um colega escreveu esta função e chamou de `altura`. O que ela devolve para a árvore M? O nome está certo?

```cpp
int altura(const No* p) {
    if (p == nullptr) return 0;
    int e = altura(p->esq.get());
    int d = altura(p->dir.get());
    return e > d ? e + 1 : d + 1;
}
```

**Resolução.** Das folhas para cima: 9 e 15 devolvem 1; o 2 devolve 2; o 7, 3; o 5, 1; o 20, 2. A raiz devolve **4**.

A altura da árvore M é 3. A função conta **níveis**, e não setas: dá sempre 1 a mais que a nossa altura.

**Está errada?** Depende da convenção. Há livros que contam assim. O erro é misturar as duas no mesmo programa. O conserto é devolver −1 para a árvore vazia, ou trocar o nome para `niveis`.

### 8. Trocar a fila por uma pilha
**Enunciado.** No percurso em largura, alguém usou uma pilha no lugar da fila, sem mudar mais nada: tira um nó, visita, coloca o filho da esquerda e depois o da direita. Em que ordem a árvore M é visitada?

**Resolução.**

| Sai | Pilha depois (topo à direita) |
|---|---|
| 12 | 7, 20 |
| 20 | 7, 5 |
| 5 | 7 |
| 7 | 9, 2 |
| 2 | 9, 15 |
| 15 | 9 |
| 9 | vazia |

**Resposta:** 12, 20, 5, 7, 2, 15, 9. Não é mais nível por nível: a pilha vai fundo antes de ir para o lado. É a pré-ordem com os lados trocados, porque o último que entrou, o da direita, sai primeiro.

**Para ter a pré-ordem comum**, coloque a direita antes da esquerda. É o que faz `preOrdemComPilha`.

### 9. Ler uma árvore guardada num vetor
**Enunciado.** Cada casa guarda o valor e as posições dos filhos, com −1 para "não tem". Descubra a raiz e desenhe a árvore.

| Casa | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Valor | 5 | 8 | 1 | 4 |
| Esquerda | −1 | 3 | −1 | 2 |
| Direita | −1 | 0 | −1 | −1 |

**Resolução.** A raiz é o nó que não é filho de ninguém. As casas 3, 0 e 2 aparecem como filhos. Falta a casa **1**: a raiz é o 8.

```
      8
     / \
    4   5
   /
  1
```

**Um jeito rápido de achar a raiz:** some as posições de todas as casas (0 + 1 + 2 + 3 = 6) e desconte as que aparecem como filhos (3 + 0 + 2 = 5). Sobra 1, a casa da raiz.

**Na prática,** guarda-se a posição da raiz à parte, para não procurar.

## Árvore binária de busca

### 10. Ordens que dão a mesma árvore
**Enunciado.** Quais destas ordens de inserção montam a mesma árvore de busca?

- (a) 40, 20, 60, 10, 30
- (b) 40, 60, 20, 30, 10
- (c) 20, 40, 10, 60, 30

**Resolução.** O primeiro valor é sempre a raiz. Só isso já separa a (c), com raiz 20.

```
(a) e (b)            (c)

      40               20
     /  \             /  \
   20    60         10    40
  /  \                   /  \
10    30               30    60
```

Na (a) e na (b), o 20 entra antes do 10 e do 30, que são os filhos dele. A ordem entre lados diferentes não importa.

**Resposta:** (a) e (b). A regra: a árvore é a mesma quando cada pai entra antes dos filhos.

### 11. A busca impossível
**Enunciado.** Um programa anotou os nós visitados ao procurar o 45. Uma das anotações não pode ter vindo de uma árvore de busca. Qual?

- (a) 80, 20, 60, 45
- (b) 30, 70, 25, 45
- (c) 10, 50, 40, 45

**Resolução.** Cada passo aperta os limites do que ainda pode aparecer:

| Anotação | Limites, passo a passo | Possível? |
|---|---|---|
| (a) | menor que 80; maior que 20; menor que 60 | sim |
| (b) | maior que 30; menor que 70; e aparece o **25** | **não** |
| (c) | maior que 10; menor que 50; maior que 40 | sim |

Na (b), a busca foi para a direita do 30. Ali todos são maiores que 30, e o 25 não poderia estar.

**Resposta:** a (b). É a mesma ideia de `ehDeBusca`: os limites vêm de todos os nós de cima, e não só do pai.

### 12. O valor que desequilibra
**Enunciado.** A árvore recebeu 40, 20, 60 e 10, nessa ordem. Entre 5, 30 e 70, qual valor, inserido sozinho, faz ela deixar de ser AVL?

**Resolução.** Antes da inserção, o 20 tem altura 0 à esquerda e −1 à direita: diferença 1, no limite.

| Insere | Onde entra | No nó 20 | Na raiz | AVL? |
|---|---|---|---|---|
| 5 | abaixo do 10 | 1 e −1: diferença **2** | 2 e 0: diferença **2** | não |
| 30 | à direita do 20 | 0 e 0 | 1 e 0 | sim |
| 70 | à direita do 60 | 0 e −1 | 1 e 1 | sim |

**Resposta:** o 5. O 30 até melhora a árvore. Função `ehAVL`.

### 13. Dois jeitos de remover a raiz
**Enunciado.** A árvore recebeu 40, 20, 60, 10, 30, 50 e 70, nessa ordem. Remova o 40 (a) pondo no lugar o menor da direita e (b) o maior da esquerda. Mostre que as duas respostas servem.

**Resolução.**

```
(a) menor da direita     (b) maior da esquerda

        50                      30
       /  \                    /  \
     20    60                20    60
    /  \     \              /     /  \
  10    30    70          10    50    70
```

Em ordem, as duas dão 10, 20, 30, 50, 60, 70. A regra continua valendo porque o substituto é **vizinho** do 40 na lista em ordem: não há ninguém entre eles.

**Para que alternar entre os dois jeitos?** Remover sempre do mesmo lado, muitas vezes, tende a deixar esse lado mais vazio.

**Resposta:** a operação `remover` usa o jeito (a).

### 14. Quantos são menores?
**Enunciado.** Diga quantos valores da árvore são menores que x, sem visitar os que com certeza não são.

**Resolução.**
- O nó é maior ou igual a x? Ele não conta, nem ninguém à direita. Siga só para a **esquerda**.
- O nó é menor? Conte 1 e olhe os **dois** lados: à direita também pode haver menores.

**Exemplo.** Na árvore do exercício 13, antes de remover, com x = 55: contam 40, 20, 10, 30 e 50. Resposta: **5**. O 60 é visitado e não conta, e o 70 nem é visitado.

**Custo:** O(n) no pior caso, porque visita todos os que contam. Se cada nó guardasse o tamanho da sua subárvore, bastaria descer um caminho: O(altura).

**Resposta:** operação `quantosMenores`.

### 15. O preço mais perto
**Enunciado.** Uma loja guarda preços numa árvore de busca. Alguém quer gastar 47. Que preço está mais perto? No empate, fique com o mais barato.

**Resolução.** Faça a busca do 47, guardando o melhor até agora. Na árvore do exercício 13:

| Visita | Distância | Melhor |
|---|---|---|
| 40 | 7 | 40 |
| 60 | 13 | 40 |
| 50 | 3 | **50** |

**Por que basta um caminho?** No 40, vamos para a direita. À esquerda dele todos são menores que 40 e, portanto, estão mais longe do 47.

**No empate.** Com 45, o 40 e o 50 estão a 5. A resposta é 40.

**Custo:** O(altura).

**Resposta:** operação `maisPerto`. Numa árvore vazia, ela devolve "nada".

### 16. Juntar duas árvores
**Enunciado.** Junte duas árvores de busca numa só, com a menor altura possível.

**Resolução.** Inserir os valores de uma na outra funciona, mas pode deixar a árvore alta. Um caminho melhor:
1. percorra cada árvore em ordem: saem duas listas crescentes;
2. intercale as duas, sem repetir valores;
3. monte a árvore a partir do **meio** da lista, e faça o mesmo com cada metade.

**Exemplo.** {10, 30, 50} e {20, 30, 60} dão 10, 20, 30, 50, 60. O meio é o 30:

```
      30
     /  \
   10    50
     \     \
     20    60
```

**Custo:** O(n + m). Cada passo olha cada valor uma vez.

**Resposta:** percurso `emOrdem`, a intercalação e a função `deOrdenado`.

### 17. Quando há valores repetidos
**Enunciado.** Uma turma tirou 7, 7, 8, 5 e 7. A nossa árvore recusa repetidos. Como guardar as notas sem perder nenhuma?

**Resolução.** Há três caminhos:

| Ideia | Problema |
|---|---|
| aceitar iguais à direita | três notas 7 formam uma fila: a árvore cresce à toa |
| guardar uma **quantidade** em cada nó | nenhum, se só a nota interessa |
| guardar em cada nó a **lista** de alunos | gasta mais memória, mas não perde os nomes |

Com a quantidade, bastam 3 nós: 7 (3 vezes), 8 (1 vez) e 5 (1 vez). Ao remover um 7, desconte 1. O nó só some quando a quantidade chega a zero.

**Resposta:** a quantidade, para contar notas; a lista, para saber de quem são.

### 18. Árvore ou vetor em ordem?
**Enunciado.** Um programa carrega um milhão de códigos. Compare uma árvore de busca equilibrada e um vetor em ordem em dois usos: (a) os códigos nunca mudam, e só há buscas; (b) entram e saem códigos o dia todo.

**Resolução.**

| | Vetor em ordem | Árvore equilibrada |
|---|---|---|
| Buscar | até 20 comparações | O(log n) |
| Inserir ou remover | O(n): empurra os outros | O(log n) |
| Memória por código | só o código | o código e dois ponteiros |

- **(a) Vetor.** A pesquisa binária é tão boa quanto a árvore, e ele gasta menos memória.
- **(b) Árvore.** Uma inserção no começo do vetor empurraria um milhão de valores.

**De onde vem o 20?** Cada comparação corta a metade, e 2²⁰ = 1.048.576 já passa de um milhão.

## Árvores gerais e de expressão

### 19. Ida e volta
**Enunciado.** (a) Guarde esta árvore geral com primeiro filho e próximo irmão, e desenhe a binária: o 1 tem os filhos 2, 3 e 4; o 3 tem os filhos 5 e 6. (b) Uma binária guarda uma árvore geral. A raiz é o 7, com o 8 à esquerda. O 8 tem o 9 à esquerda e o 10 à direita. Desenhe a árvore geral.

**Resolução.**

(a) O primeiro filho vai para a esquerda, e o próximo irmão, para a direita:

```
      1
     /
    2
     \
      3
     / \
    5   4
     \
      6
```

(b) À esquerda do 7 está o primeiro filho dele, o 8. À direita do 8 está o irmão, o 10. À esquerda do 8 está o filho dele, o 9:

```
7
├── 8
│   └── 9
└── 10
```

**Confira pela pré-ordem**, que tem de ser igual nas duas: 1, 2, 3, 5, 6, 4 em (a), e 7, 8, 9, 10 em (b).

### 20. Folhas e grau
**Enunciado.** Com primeiro filho e próximo irmão, escreva funções que contem as folhas da árvore geral e que achem o grau dela.

**Resolução.** Folha é quem não tem **filho**. Ter irmão não muda nada:

```cpp
int folhasGeral(const NoGeral* p) {
    if (p == nullptr) return 0;
    int aqui = p->filho == nullptr ? 1 : 0;
    return aqui + folhasGeral(p->filho.get()) + folhasGeral(p->irmao.get());
}
```

O grau de um nó é o tamanho da lista de filhos. O da árvore é o maior deles:

```cpp
int grauGeral(const NoGeral* p) {
    if (p == nullptr) return 0;
    int filhos = 0;
    for (const NoGeral* f = p->filho.get(); f != nullptr; f = f->irmao.get()) filhos++;
    return std::max({filhos, grauGeral(p->filho.get()), grauGeral(p->irmao.get())});
}
```

Na árvore do resumo, são 4 folhas (E, F, G e D) e grau 3.

**Quanto custa?** Ainda O(n): cada nó é contado uma vez, na lista do pai dele.

**O erro comum** é usar a função de folhas da árvore binária. Ela pede os dois lados vazios e acharia só F, G e D: o E tem um irmão e ficaria de fora.

**Resposta:** funções `folhasGeral` e `grauGeral`.

### 21. Da conta para a árvore
**Enunciado.** Para 8 − 2 − 3 × 4: (a) desenhe a árvore; (b) calcule; (c) escreva a pré-ordem e a pós-ordem.

**Resolução.**

(a) A raiz é a **última** operação a ser feita. A multiplicação vem antes das subtrações, e elas são feitas da esquerda para a direita. A última é a segunda subtração:

```
        -
      /   \
     -     *
    / \   / \
   8   2 3   4
```

(b) 8 − 2 = 6; 3 × 4 = 12; 6 − 12 = **−6**.

(c) Pré-ordem: `- - 8 2 * 3 4`. Pós-ordem: `8 2 - 3 4 * -`.

**Cuidado.** Pôr a primeira subtração na raiz muda a conta para 8 − (2 − 3 × 4), que dá 18.

### 22. Só os parênteses que fazem falta
**Enunciado.** Escreva a conta de uma árvore do jeito comum, pondo parênteses só onde a árvore se perderia sem eles.

**Resolução.** Dê uma força a cada operação: `*` e `/` valem 2; `+` e `-` valem 1. Um lado precisa de parênteses em dois casos:
1. a operação dele é **mais fraca** que a do pai;
2. ele é o lado **direito**, e a força é **igual**.

| Árvore | Escrita | Por quê |
|---|---|---|
| (5 − 3) × (4 + 2) | (5 - 3) * (4 + 2) | as duas são mais fracas que a multiplicação |
| (8 − 2) − 3 | 8 - 2 - 3 | força igual, mas à esquerda: já é a ordem da leitura |
| 8 − (2 − 3) | 8 - (2 - 3) | força igual, à direita |
| 8 + (2 × 3) | 8 + 2 * 3 | a multiplicação é mais forte |

**E em 8 + (2 + 3)?** A regra mantém os parênteses. O resultado seria o mesmo sem eles, mas a leitura daria **outra árvore**. Com `-` e `/`, até o resultado mudaria.

**Resposta:** função `escrever`.
