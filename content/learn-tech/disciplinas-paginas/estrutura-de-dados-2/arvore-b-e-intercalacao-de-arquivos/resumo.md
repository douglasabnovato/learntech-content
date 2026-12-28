# Árvore B e intercalação de arquivos

## A ideia do capítulo em quatro linhas
- Ler do disco demora muito mais que ler da memória. O que conta é **quantas leituras** o programa faz.
- A **árvore B** guarda muitas chaves em cada nó. Com poucos níveis, poucas leituras.
- Ela cresce por cima: o nó cheio se divide, e a chave do meio sobe.
- Para ordenar mais dados do que cabem na memória, ordene pedaços e depois **junte os arquivos**, todos de uma vez.

## O problema
O disco entrega um **bloco** por vez, com alguns milhares de bytes, mesmo que o programa queira um número só.

Numa árvore binária equilibrada com um milhão de chaves, uma busca passa por até 20 nós. Se cada nó estiver num bloco diferente, são 20 leituras. E de cada bloco o programa usa uma chave só.

## Árvore B

### A regra
A árvore tem uma **ordem**, `d`:
1. cada nó guarda de `d` a `2d` chaves, em ordem. Só a raiz pode ter menos;
2. um nó com `m` chaves, que não é folha, tem `m + 1` filhos;
3. todas as folhas ficam no **mesmo nível**.

Os livros não usam todos a mesma definição de ordem. Alguns contam os filhos, e não as chaves.

Cada nó tem o tamanho de um bloco. Com `d` = 100, uma árvore com um milhão de chaves tem no máximo 3 níveis. Com cem milhões, no máximo 4.

### Buscar
Dentro do nó, procure a chave. Se ela não está, as chaves vizinhas dizem por qual filho descer. Cada nível é uma leitura.

### Inserir
1. Desça até a folha e ponha a chave no lugar.
2. Se o nó passou de `2d` chaves, corte em dois. A chave do meio sobe para o pai.
3. O pai pode passar do limite também. Repita com ele.
4. Se a raiz foi cortada, nasce outra em cima, com uma chave só.

É por isso que as folhas ficam sempre no mesmo nível: a árvore só ganha altura pela raiz.

Esquecer de subir a chave do meio deixa um filho a mais. Nenhuma busca chega até ele.

### Remover
Se a chave não está numa folha, a seguinte entra no lugar dela. A seguinte está sempre numa folha, e é de lá que uma chave sai.

Se a folha ficou com menos de `d` chaves, ela precisa de um irmão vizinho. A chave do pai que separa os dois desce, e tudo vira um nó só:

| O nó juntado tem | O que fazer |
|---|---|
| até `2d` chaves | fica assim. O pai perdeu uma chave: confira o pai |
| mais de `2d` chaves | corte de novo, e a do meio sobe. O pai não perdeu nada: acabou |

## Árvore B+

### O que muda
Na árvore B, uma chave pode estar em qualquer nó. Ler todas em ordem exige subir e descer. A **árvore B+** separa os papéis:
- as **folhas** guardam todas as chaves, com os dados delas;
- os outros nós só guardam **placas de caminho**, que são cópias de algumas chaves;
- cada folha aponta para a **próxima**.

Esta tem ordem 1, com até 2 chaves por nó. Entraram 50, 20, 70, 30, 60, 10 e 40:

```
                 [50]
           /              \
       [20 30]            [60]
      /   |   \          /    \
   [10] → [20] → [30 40] → [50] → [60 70]
```

O 50 aparece duas vezes: na raiz, como placa, e na folha, onde está de verdade.

### Buscar
Na placa, quem é **menor** vai para a esquerda, e quem é **igual ou maior**, para a direita. A busca vai sempre até a folha, mesmo que a chave apareça no caminho.

### Buscar um intervalo
Quais chaves estão entre 25 e 60?
1. Desça até a folha onde o 25 estaria: `[20]`.
2. Ande pelas folhas, da esquerda para a direita: 30, 40, 50, 60.
3. Pare na primeira chave maior que 60.

São 6 nós lidos: 3 na descida e mais 3 folhas. Numa árvore com cem mil chaves seguidas e ordem 100, um intervalo de mil chaves leu 13 nós.

### Dividir
É aqui que quase todo mundo erra. O nó que passou do limite se divide, e uma chave sobe. Mas há dois casos:

| Nó que se divide | A chave que sobe |
|---|---|
| folha | é uma **cópia**: ela continua na folha da direita |
| outro nó | **sai** dali, como na árvore B: era só uma placa |

Inserir 10, 20 e 30 mostra o primeiro caso. A folha `[10 20 30]` vira `[10]` e `[20 30]`, e uma cópia do 20 sobe:

```
    [20]
   /    \
[10] → [20 30]
```

Se o 20 saísse da folha, o dado dele sumiria.

### Remover
A chave sai da folha. Se a folha fica com menos de `d` chaves, ela pega uma da vizinha ou se junta com ela, como na árvore B. Nos dois casos, a placa do pai muda. Uma placa pode continuar igual depois que a chave dela saiu: ela ainda separa os lados certos. O código daqui não remove.

### Qual usar

| \ | Árvore B | Árvore B+ |
|---|---|---|
| Achar uma chave | pode parar antes da folha | vai sempre até a folha |
| Ler um intervalo em ordem | sobe e desce | anda pelas folhas |
| Nós de cima | guardam também os dados | só placas: cabem mais, e a árvore pode ficar mais baixa |

> **Fonte:** [Wikipedia, B+ tree](https://en.wikipedia.org/wiki/B%2B_tree), para a cópia que sobe e as folhas ligadas. O código e os exemplos são nossos.

## Intercalar arquivos

### Ordenar o que não cabe na memória
1. Leia um pedaço que caiba na memória, ordene e grave num arquivo. Repita até o fim dos dados.
2. Junte os arquivos, que já estão em ordem, num só.

O segundo passo só guarda na memória o **topo** de cada arquivo, que é o próximo número a ler. O menor dos topos vai para a saída, e o arquivo dele lê outro.

### Quantos de uma vez
Cada passada lê e grava todos os dados. Com 100 pedaços:

| Arquivos juntados de cada vez | Passadas |
|---|---|
| 2 | 7 |
| 10 | 2 |
| 100 | 1 |

Juntar muitos de uma vez poupa o disco. O limite é a memória: cada arquivo aberto precisa de um espaço para os blocos lidos.

### Achar o menor topo
Comparar todos os topos, para cada número, sai caro: com 64 arquivos, são 63 comparações. É melhor um **torneio**.

Os topos disputam de dois em dois, e o menor segue. Na **árvore de perdedores**, cada disputa guarda quem **perdeu**, e o vencedor de todas vai para a saída.

Quando um arquivo lê o número seguinte, só o caminho dele muda. O número novo enfrenta, em cada nível, o perdedor que está guardado ali. Com 64 arquivos, são no máximo 6 comparações por número.

Guardar o vencedor de cada disputa também funciona. Mas, para refazer o caminho, seria preciso olhar os dois lados de cada disputa. Com o perdedor, basta olhar um lugar.

### Quando um arquivo acaba
Ele passa a perder de qualquer número. O trabalho termina quando o vencedor também é um arquivo que acabou.

Usar um número no lugar do fim é perigoso. Se o fim valer 0, ele vence os outros, e a saída se enche de zeros.

A [demonstração](/laboratorio/arvore-b-e-intercalacao-de-arquivos) mostra a árvore B e a intercalação, passo a passo.

## Para conferir se entendeu
1. Por que a árvore B guarda tantas chaves em cada nó?
2. Quando a árvore B ganha um nível?
3. Quantos números de cada arquivo a intercalação precisa ter na memória?

<details>
<summary>Respostas</summary>

1. Porque o disco entrega um bloco inteiro por leitura. Com nós grandes, há menos níveis e menos leituras.
2. Quando a raiz se divide.
3. Um só, o topo. Na prática, os programas leem um bloco inteiro, para ir menos vezes ao disco.

</details>
