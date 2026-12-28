# Procurar descendo: exercícios resolvidos

A árvore do capítulo tem o 50 no topo, o 20 e o 70 abaixo dele, o 10 e o 35 abaixo do 20, o 60 e o 90 abaixo do 70, e o 40 à direita do 35. A altura é quantos nós há no caminho mais comprido, do topo até embaixo.

## Descer pela árvore

### 1. O caminho do 35
**Enunciado.** Que nós a busca do 35 visita, a partir do topo?

**Resolução.** 35 é menor que 50: vai para a esquerda. É maior que 20: vai para a direita. Ali está ele.

**Resposta:** visita **50, 20 e 35**: três olhadas.

### 2. Onde entra o 15
**Enunciado.** Se chegar uma caixa com o código 15, em que lugar da árvore ela entra?

**Resolução.** 15 é menor que 50 e menor que 20: desce até o 10. É maior que 10, e à direita do 10 não há ninguém.

**Resposta:** entra **à direita do 10**, sem empurrar nenhuma outra.

### 3. A menor e a maior
**Enunciado.** Sem percorrer a árvore toda, como achar a menor caixa? E a maior?

**Resolução.** Tudo o que está à esquerda é menor. Então, desça sempre à esquerda até não haver mais. Para a maior, sempre à direita.

**Resposta:** a menor é o **10**, e a maior, o **90**.

### 4. Quem ocupa o lugar do 50
**Enunciado.** Se a caixa 50 sair do topo, quem ocupa o lugar dela sem quebrar a regra?

**Resolução.** Quando há dois filhos, sobe a menor caixa do lado direito, que é a próxima em ordem. Do lado direito estão 60, 70 e 90.

**Resposta:** sobe o **60**, e o 70 fica só com o 90.

### 5. O código repetido
**Enunciado.** Chegou um código que já está na árvore. O que faz a função de inserir do capítulo, que só trata "menor" e "maior"?

**Resolução.** O código não é menor nem maior que o do nó. Nenhum dos dois desvios acontece, e ela devolve o nó como estava.

**Resposta:** **não faz nada**. Se a repetição importa, guarde uma quantidade no nó.

## A regra e a altura

### 6. O 45 embaixo do 70
**Enunciado.** O filho esquerdo do 70 poderia ser o 45, já que 45 é menor que 70?

**Resolução.** A regra vale para todos os de cima, e não só para o pai. O 70 está do lado direito do 50, onde tudo é maior que 50.

**Resposta:** **não**. Olhar só o pai engana.

### 7. Mil caixas
**Enunciado.** Com mil caixas numa árvore de busca, qual é a menor altura possível? E a maior?

**Resolução.** Com altura 9 cabem 2⁹ − 1 = 511 caixas. Com altura 10, cabem 1.023. No outro extremo, elas chegam em ordem e viram uma fila.

**Resposta:** a menor é **10**, e a maior, **1.000**.

### 8. A lista fora de ordem
**Enunciado.** O percurso "entre" mostra o lado esquerdo, o nó e o lado direito. Numa árvore, ele saiu fora de ordem. O que isso prova?

**Resolução.** Numa árvore de busca, esse percurso sempre sai em ordem crescente. Se não saiu, algum nó está do lado errado.

**Resposta:** que ela **não é uma árvore de busca**. É um ótimo teste.

### 9. Os quilos de cada ramo
**Enunciado.** Cada nó guarda os quilos de uma caixa. Que percurso serve para somar os quilos de cada ramo: antes, entre ou depois?

**Resolução.** Para fechar a soma do pai, é preciso já ter a soma dos dois lados.

**Resposta:** o percurso **"depois"**, que cuida dos filhos antes do pai.
