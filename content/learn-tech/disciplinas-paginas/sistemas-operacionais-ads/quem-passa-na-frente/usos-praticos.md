# Quem passa na frente: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. Trabalho para a hora vaga
O navegador tem a função `requestIdleCallback`: ela guarda uma tarefa de pouca importância para um momento em que a página está parada. Assim, o toque e a animação passam na frente. Dá para combinar um prazo, para a tarefa não esperar sem fim.

**O que fazer:** separe o que a pessoa espera do que pode ficar para depois, como contar visitas. Mande só o segundo grupo para a hora vaga, com prazo.

**Fonte:** [MDN, requestIdleCallback (em inglês)](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestIdleCallback)
## 2. Quem sai para o importante entrar
No Kubernetes, cada programa pode ter uma prioridade. Se um importante não cabe em nenhuma máquina, o sistema tenta tirar os menos importantes para abrir espaço.

**O que fazer:** antes de dar prioridade alta a um serviço, liste quem pode ser tirado para ele entrar. Se a lista tiver algo que não pode parar, a prioridade está errada.

**Fonte:** [Kubernetes, prioridade e preempção (em inglês)](https://kubernetes.io/docs/concepts/scheduling-eviction/pod-priority-preemption/)
## 3. A impressora na véspera da festa
**Exemplo nosso, inventado:** alguém mandou imprimir 300 cartazes, e atrás ficou uma ficha de uma página, com a pessoa esperando no balcão. A ficha passou na frente, e os cartazes atrasaram menos de um minuto.

**O que fazer:** numa fila com trabalhos muito diferentes, deixe o curto passar. Combine também um limite, para o longo não ficar para sempre.
