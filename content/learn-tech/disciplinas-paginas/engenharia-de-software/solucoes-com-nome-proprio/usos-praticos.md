# Soluções com nome próprio: usos práticos

A fonte foi lida em 27/12/2026.

## 1. O observador que avisa quando há gente demais
No Node.js, boa parte das peças avisa o que aconteceu, e quem quiser escuta. A documentação combina três coisas que este capítulo discutiu. Os ouvintes rodam um depois do outro, **na ordem** em que entraram. O aviso de erro é especial: se ninguém o escuta, o programa termina.

E há um alarme para o ouvinte que nunca sai. Ao passar de **10** ouvintes para o mesmo aviso, aparece uma mensagem de possível vazamento de memória. Ele não proíbe o décimo primeiro. Só pergunta, à sua maneira: você esqueceu de tirar alguém?

**Fonte:** [Node.js, documentação de eventos](https://nodejs.org/api/events.html), em inglês

## 2. Dois serviços de pagamento
**Exemplo nosso.** Uma loja trocou de serviço de pagamento em uma tarde, porque só um arquivo falava com ele. O teste usava um serviço de mentira, que anotava o pedido e nunca cobrava. A troca seguinte, para o serviço de mensagens, levou três semanas: esse não tinha adaptador.

## 3. O padrão que saiu
**Exemplo nosso.** Alguém criou uma estratégia para "vários tipos de nota". Depois de dois anos, só havia um tipo. Trocaram os cinco arquivos por uma função de seis linhas. Quando o segundo tipo chegar, a tabela volta em meia hora.
