# Heaps: usos práticos

As fontes foram lidas em 24/12/2026.

## 1. O despertador da libuv
Quando um programa pede "faça isto daqui a 5 segundos", alguém precisa guardar o pedido. A **libuv**, a biblioteca de eventos usada pelo Node.js, guarda os temporizadores dela numa heap de **mínimo**: na raiz está o que vence primeiro.

Assim, para saber quanto tempo pode esperar, basta olhar a raiz.

Quando dois vencem no mesmo instante, a libuv compara um **número de ordem**, dado quando cada um começou. É a solução da cena "Empate resolvido", na [demonstração](/laboratorio/heaps).

**Fonte:** [libuv, código dos temporizadores](https://github.com/libuv/libuv/blob/v1.x/src/timer.c)

## 2. Juntar registros de vários servidores, em Python
O módulo `heapq` do Python traz uma heap de **mínimo** que usa uma lista comum, com as mesmas contas do resumo: os filhos da casa k são 2k + 1 e 2k + 2. Transformar uma lista em heap custa tempo linear, O(n).

A função `merge` junta várias sequências que já estão em ordem numa só. O exemplo da documentação é juntar arquivos de registro, cada um já em ordem de horário. É o nosso exercício 11.

A documentação também trata do empate de prioridades e sugere a mesma saída: um contador de chegada.

**Fonte:** [Python, heapq](https://docs.python.org/3/library/heapq.html)

## 3. A fila de prioridade do Java
A classe `PriorityQueue` do Java também é uma heap, com o **menor** na frente. Os custos são os do resumo:

| Operação | Custo |
|---|---|
| Entrar e sair | O(log n) |
| Ver o primeiro | O(1) |
| Procurar um valor qualquer | O(n) |

Há dois avisos na documentação que agora fazem sentido:
- percorrer a fila **não** mostra os valores em ordem. A heap é só meio arrumada;
- no empate, a escolha é arbitrária.

**Fonte:** [Oracle, PriorityQueue, Java 21](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/PriorityQueue.html)
