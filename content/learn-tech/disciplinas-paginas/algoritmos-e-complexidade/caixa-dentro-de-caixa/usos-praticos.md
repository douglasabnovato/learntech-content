# Caixa dentro de caixa: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. O erro tem nome
Quando a recursão não para, ou vai fundo demais, a pilha enche. No navegador, a mensagem muda de um para outro: "too much recursion" ou "Maximum call stack size exceeded".

A MDN mostra as causas mais comuns. A primeira coisa a conferir é o **caso base**: ele existe? Toda chamada chega mais perto dele?

**O que fazer:** imprima o valor recebido nas primeiras chamadas. Se ele não anda na direção do caso base, o erro está ali.

**Fonte:** [MDN, InternalError: too much recursion](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Too_much_recursion)

## 2. O limite que o Python põe de propósito
O Python não espera a memória acabar. Ele tem uma profundidade máxima para as chamadas e para com um erro quando ela é passada. Assim, uma recursão sem fim não derruba o interpretador.

O módulo `sys` deixa ver esse limite e até mudá-lo. Aumentar parece o conserto mais rápido, mas quase sempre esconde o problema: ou falta o caso base, ou o trabalho é uma fila comprida, que pede um laço.

**Fonte:** [Python, módulo sys](https://docs.python.org/3/library/sys.html)

## 3. A pasta que apontava para si
**Exemplo nosso.** Um programa somava o tamanho das pastas: os arquivos daqui, mais o total de cada pasta de dentro. Funcionou por meses.

Um dia, alguém criou, dentro de uma pasta, um atalho para a de cima. A pasta passou a conter a si mesma, e a soma não parou mais. O caso base estava certo. O que não valia mais era a ideia de que cada passo desce.

**O que fazer:** guarde por onde já passou e não entre duas vezes no mesmo lugar. É o assunto de [Pontos e ligações](/disciplinas/algoritmos-e-complexidade/pontos-e-ligacoes).
