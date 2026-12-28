# Onde termina a mensagem?: usos práticos

A fonte foi lida em 27/12/2026.

## 1. O arquivo que chega em pedaços ao navegador
A documentação da Mozilla mostra como ler um arquivo de texto linha por linha enquanto ele chega. O pedaço que a rede entrega não termina no fim da linha. Por isso o programa guarda a sobra, junta com o pedaço seguinte e procura de novo a quebra.

Há outro cuidado: uma letra com acento pode ficar cortada entre dois pedaços. Quem converte os bytes em texto precisa saber que vem mais. E, no fim, a última linha pode não ter quebra: ela também conta.

**Fonte:** [MDN, ler um fluxo aos pedaços](https://developer.mozilla.org/en-US/docs/Web/API/ReadableStreamDefaultReader/read), em inglês

## 2. A resposta cortada
**Exemplo nosso.** Um programa lê uma vez e supõe que veio tudo. No computador de quem fez, funciona. Com o cliente longe, a resposta chega em três pedaços, e o relatório sai pela metade. O conserto: ler até completar o tamanho anunciado.

## 3. O acento que estoura
**Exemplo nosso.** O servidor anuncia o tamanho da resposta contando letras. "José" tem quatro letras e cinco bytes. O navegador para no quarto byte e perde o fim. Só acontecia com nome acentuado, e por isso demorou a ser achado.
