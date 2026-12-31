# De quem é esta tarefa: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. Siga a informação
Os princípios GRASP, publicados por Craig Larman, dão um caminho para o especialista: olhe a tarefa, veja de que informação ela precisa e descubra onde essa informação está.

**O que fazer:** antes de escrever a função, faça a lista dos dados que ela usa. Se quase todos são de uma classe, a função é dela.

**Fonte:** [Wikipédia, GRASP (em inglês)](https://en.wikipedia.org/wiki/GRASP_%28object-oriented_design%29)
## 2. A conta que não é da tela
Num texto sobre como organizar telas, Martin Fowler dá o exemplo de um medidor. A diferença entre o valor medido e a meta é regra do assunto, e não tem nada a ver com a tela.

**O que fazer:** procure contas dentro do código das telas. Se a conta valeria também num relatório impresso, leve-a para quem tem os dados.

**Fonte:** [Martin Fowler, arquiteturas de tela (em inglês)](https://martinfowler.com/eaaDev/uiArchs.html)
## 3. A pergunta no lugar da bronca
**Exemplo nosso, inventado:** na revisão, “não gostei daqui” gerou uma discussão de dois dias. No caso seguinte, perguntaram “quem já tem esses dados?”, e a resposta veio em cinco minutos.

**O que fazer:** ao pedir uma mudança de lugar, escreva a pergunta e o motivo. Um princípio com nome tira a conversa do gosto.
