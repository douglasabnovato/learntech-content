# Que caixa usar?: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. Quem passa na frente
O Kubernetes, que distribui programas entre servidores, dá prioridade a cada um deles. Na fila de espera, os de prioridade maior ficam na frente. Se o primeiro não cabe em lugar nenhum, pode até tirar do ar um programa menos importante, para abrir lugar. Se nem assim couber, tenta os seguintes.

**O que fazer:** quando a sua fila tiver prioridade, decida o que acontece se o primeiro não puder ser atendido. A fila inteira espera?

**Fonte:** [Kubernetes, prioridade](https://kubernetes.io/docs/concepts/scheduling-eviction/pod-priority-preemption/)
## 2. O empate e a desistência
A documentação do `heapq` lista os problemas de uma fila de prioridade: o empate, a prioridade que muda e a tarefa que desiste. Para o empate, a saída é guardar um número de chegada entre a prioridade e a tarefa.

**O que fazer:** teste a sua fila com duas tarefas de mesma prioridade. Para a desistência, não use `remove`, que desarruma a caixa: marque a tarefa como cancelada, e pule-a quando sair.

**Fonte:** [Python, fila de prioridade](https://docs.python.org/3/library/heapq.html#priority-queue-implementation-notes)
## 3. Os dez maiores pedidos
**Exemplo nosso:** o painel de uma loja punha 80 mil pedidos em ordem só para mostrar os dez maiores. Com `heapq.nlargest(10, …)`, o programa olha cada pedido uma vez e só guarda dez.

**O que fazer:** se a tela mostra só os primeiros, não ordene o resto. No banco, peça já com limite.
