# Pilhas e filas em uso: usos práticos

As fontes foram lidas em 24/12/2026.

## 1. O programa que roda dentro do navegador
O WebAssembly é um formato de programa que os navegadores executam. O modelo dele é o de uma **máquina de pilha**: as instruções tiram os valores da pilha e põem o resultado de volta.

É a nossa conta pós-fixada. Para somar 2 e 3, o programa diz: ponha 2, ponha 3, some. Nenhum parêntese aparece.

A especificação faz uma ressalva: quem executa o programa não é obrigado a manter uma pilha de verdade. Ela é o modelo que define o resultado.

**Fonte:** [WebAssembly, visão geral](https://webassembly.github.io/spec/core/intro/overview.html)

## 2. Quem usa o processador agora, no Linux
O Linux tem um tipo de agenda para tarefas de tempo real, com prioridades de 1 a 99. A documentação descreve a ideia assim: há **uma lista para cada prioridade**. O sistema procura a lista de maior prioridade que não está vazia e escolhe quem está na frente dela.

É a nossa fila por grau. Com a política chamada `SCHED_FIFO`, aparecem as duas entradas deste capítulo:

| Situação | Onde a tarefa fica |
|---|---|
| estava parada e pode rodar de novo | no **fim** da lista da sua prioridade |
| foi interrompida por outra mais urgente | na **frente** da lista: não perde a vez |

**Fonte:** [Linux, sched(7)](https://man7.org/linux/man-pages/man7/sched.7.html)

## 3. Uma fila de duas pontas, em Python
O `deque` do Python aceita entradas e saídas nas duas pontas, com custo de cerca de O(1) em qualquer uma. O `append` põe no fim, e o `appendleft` põe na frente: é o nosso `porNaFrente`.

A documentação compara com a lista comum da linguagem. Nela, mexer na frente obriga a deslocar todos os outros valores, com custo O(n).

**Fonte:** [Python, collections.deque](https://docs.python.org/3/library/collections.html#collections.deque)
