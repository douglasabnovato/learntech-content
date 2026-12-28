# A estrada é de todos: usos práticos

A fonte foi lida em 27/12/2026.

## 1. O site que pede calma com um número
Quando alguém manda pedidos demais, o servidor pode responder com o código **429**. A documentação da Mozilla explica que o limite costuma valer por endereço de rede ou por pessoa, e que a resposta pode trazer o tempo de espera.

Esse tempo vem no cabeçalho `Retry-After`: em segundos, ou como data e hora. É o "pacote perdido" do servidor. A diferença é que ele diz quando voltar.

**Fonte:** [MDN, o código 429](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/429) e [Retry-After](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Retry-After), em inglês

## 2. Quantas tarefas ao mesmo tempo?
**Exemplo nosso.** Um programa converte fotos, e ninguém sabe quantas o servidor aguenta juntas. Ele começa com uma, soma mais uma enquanto tudo vai bem e corta à metade quando dá erro. Achou o ponto certo sozinho, e muda quando o servidor muda.

## 3. A chamada que trava às seis
**Exemplo nosso.** Toda tarde, a videochamada travava. Era a hora da cópia de segurança, que enchia a fila do roteador. Limitar o envio a 80% da linha deixou a fila vazia, e a cópia demorou só alguns minutos a mais.
