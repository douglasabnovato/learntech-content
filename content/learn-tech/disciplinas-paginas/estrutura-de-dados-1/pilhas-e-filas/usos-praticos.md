# Pilhas e filas: usos práticos

As fontes foram lidas em 24/12/2026.

## 1. A página que trava
Uma página da internet usa uma pilha e uma fila ao mesmo tempo:
- a **pilha** guarda as funções em andamento, como no [capítulo 2](/disciplinas/estrutura-de-dados-1/recursividade);
- a **fila** guarda as tarefas que esperam, como responder a um clique. Em geral, a primeira que chega é a primeira atendida.

A próxima tarefa só sai da fila quando a pilha fica **vazia**. Por isso, uma função demorada trava tudo: os cliques continuam entrando na fila, mas ninguém os atende. O conselho da documentação é dividir o trabalho longo em tarefas menores.

**Fonte:** [MDN, JavaScript execution model](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model)

## 2. A fila circular do núcleo do Linux
O núcleo do Linux documenta filas circulares para quando um lado produz dados e o outro consome. São os nossos `fim` e `comeco`, com os nomes `head` e `tail`.

Para separar cheia de vazia, ele usa a **segunda solução** do resumo: uma casa fica sempre sem uso.

Há também um truque de velocidade. Se o tamanho é uma potência de 2, a conta da volta dispensa a divisão e usa só uma operação de bits, que é mais rápida.

**Fonte:** [The Linux Kernel, Circular Buffers](https://docs.kernel.org/core-api/circular-buffers.html)

## 3. Uma fila com limite, em Python
O módulo `queue` do Python serve para partes de um programa que trabalham ao mesmo tempo passarem tarefas umas às outras. Ele tem a fila comum e também uma versão em que sai o último que entrou, ou seja, uma pilha.

Dá para definir um tamanho máximo. Com a fila cheia, quem tenta colocar mais uma tarefa **espera** abrir uma vaga. Assim, quem produz depressa não enche a memória de quem consome devagar.

**Fonte:** [Python, queue](https://docs.python.org/3/library/queue.html)
