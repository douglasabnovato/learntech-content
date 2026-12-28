# Recursividade

## A ideia do capítulo em quatro linhas
- Uma função recursiva resolve um problema chamando a si mesma com um problema **menor**.
- O **caso base** é a pergunta tão pequena que já tem resposta. Sem ele, a função não para.
- Cada chamada espera numa pilha até a de cima responder.
- Recursão deixa muita coisa mais clara, mas gasta memória e pode repetir contas.

## Recursividade
Imagine uma fila de cinema. Você quer saber em que lugar está e não enxerga a frente. Pergunta à pessoa da sua frente em que lugar **ela** está e soma 1. Ela faz a mesma pergunta a quem está na frente dela. A primeira pessoa não precisa perguntar a ninguém: ela sabe que é a número 1. A resposta volta, de pessoa em pessoa, até você.

A pergunta é sempre a mesma, a fila é cada vez menor, e a primeira pessoa é o caso base.

### Algoritmo recursivo genérico
1. O problema é pequeno a ponto de a resposta ser conhecida? Responda.
2. Se não, faça a mesma pergunta para um problema **menor**.
3. Use a resposta recebida para montar a sua.

Antes de escrever, responda a três perguntas:

| Pergunta | No fatorial |
|---|---|
| Qual é o caso base? | 0! = 1 |
| O que diminui a cada chamada? | n vira n − 1 |
| Como a resposta menor ajuda? | n! = n · (n − 1)! |

Se nada diminui, ou se a diminuição pode **pular** o caso base, a função não termina.

### Direta e indireta
Na recursão **direta**, a função chama a si mesma. Na **indireta**, A chama B, e B chama A. As regras são as mesmas.

## Condição de parada
O fatorial com `if (n == 0) return 1;` funciona para 0, 1, 2 e assim por diante. E para −1? O n vira −2, −3 e nunca passa por zero. Por isso, quem recebe um valor de fora precisa conferir antes de começar.

## A pilha de execução
Cada chamada guarda os próprios parâmetros, as variáveis locais e o ponto para onde deve voltar. Esse conjunto se chama **registro de ativação**. Eles ficam empilhados:
- chamar põe um registro no topo;
- responder tira o registro do topo, e a chamada de baixo continua de onde parou.

Para `fatorial(4)`, a pilha chega a **5** registros, de `fatorial(4)` a `fatorial(0)`. Só depois as multiplicações acontecem: 1, 1, 2, 6, 24.

A pilha tem tamanho limitado. Quando ela acaba, o programa é interrompido: é o **estouro de pilha**. Ele acontece sem caso base e também com caso base, se o n for grande demais.

A [demonstração](/laboratorio/recursividade) mostra a pilha crescendo e diminuindo, chamada por chamada. A pilha dela tem só 6 lugares, para o estouro caber na tela.

## Exemplos
### Potência
Multiplicar x por ele mesmo n vezes faz n chamadas. Dá para cortar o problema **ao meio**:
- calcule x elevado à metade de n, sem a parte decimal, e multiplique o resultado por ele mesmo;
- se n é ímpar, multiplique por x mais uma vez.

Para n = 1.000, são 11 chamadas em vez de 1.001. O cuidado é guardar a metade numa variável: chamar a função duas vezes desfaz o ganho.

### Maior divisor comum
O método de Euclides troca o par (a, b) por (b, resto de a por b), até o resto ser zero:

mdc(84, 30) → mdc(30, 24) → mdc(24, 6) → mdc(6, 0) = **6**

### Fibonacci
Cada termo é a soma dos dois anteriores: 1, 1, 2, 3, 5, 8, 13…

A versão que copia a definição faz **duas** chamadas por vez e repete contas. No termo 5, a conta de `fibonacci(2)` se repete 3 vezes. O número de chamadas para o termo n é 2 · F(n) − 1:

| Termo | Chamadas |
|---|---|
| 5 | 9 |
| 10 | 109 |
| 20 | 13.529 |
| 30 | 1.664.079 |

A saída é levar os dois últimos termos junto, como parâmetros. Aí são n chamadas. O problema não era a recursão, e sim refazer contas.

### Intervalo
A posição de uma linha em relação à chamada muda tudo:

| Mostrar… | Resultado de 1 a 3 |
|---|---|
| **antes** de chamar | 1 2 3 |
| **depois** de chamar | 3 2 1 |

O que vem antes acontece na ida. O que vem depois acontece na volta, quando a pilha esvazia.

### Vetores
Para achar o maior de n valores, compare o último com o maior dos outros n − 1. Um vetor de 1 posição é o caso base. A mesma forma serve para somar, contar e procurar.

## Substituição de iteração por recorrência
Todo laço pode virar recursão:

| No laço | Na recursão |
|---|---|
| variável que muda | parâmetro |
| condição para continuar | contrário do caso base |
| `i++` | chamada com `i + 1` |

O caminho de volta também existe. Às vezes, ele precisa de uma pilha feita à mão.

## Quando usar
**Recursão ajuda** quando o problema já é recursivo: pastas dentro de pastas, árvores, expressões com parênteses, dividir para conquistar.

**Um laço é melhor** quando há um caminho só e o n pode ser grande. Somar um milhão de números com um milhão de chamadas pode estourar a pilha. O laço usa sempre a mesma memória.

## Para conferir se entendeu
1. `int f(int n) { return n == 0 ? 0 : 1 + f(n - 2); }` funciona para todo n positivo?
2. Quantos registros a pilha chega a ter em `somatorio(10)`, com caso base no 0?
3. Por que `fibonacci(40)` demora na versão ingênua, se a pilha dela nem passa de 39 registros?

<details>
<summary>Respostas</summary>

1. Não. Com n ímpar, ele passa de 1 para −1, pula o zero e não para.
2. 11: do 10 ao 0.
3. A pilha mede a **altura**, e não o total de chamadas. São mais de 200 milhões de chamadas, uma depois da outra.

</details>
