# A vida inteira de um objeto: usos práticos

A fonte foi lida em 28/12/2026.

## 1. O que fazer com o que não era esperado
O protocolo que leva quase tudo na internet, o **TCP**, é descrito com estados: são 11. O documento diz o que fazer até quando chega uma mensagem para uma conexão que **não existe**. A resposta não é silêncio: manda-se um aviso de recusa, o *reset*. E, se o que chegou já era um aviso desses, ele é jogado fora, para os dois lados não ficarem recusando para sempre.

É o "acontecimento que ninguém tratou" deste capítulo, tratado e escrito.

**Fonte:** [RFC 9293, seções 3.3.2 e 3.10.7.1](https://www.rfc-editor.org/rfc/rfc9293.html), em inglês

## 2. Oito dias em processamento
**Exemplo nosso.** Uma loja procurou os pedidos parados no mesmo estado havia mais de uma semana. Achou 40 em "processamento". Todos tinham o pagamento **parcial**, e só havia setas para "pago" e "recusado". O buraco estava ali desde o começo.

## 3. O aluno trancado que se formou
**Exemplo nosso.** Num sistema de escola, "formar" servia para qualquer matrícula. Uma trancada virou formada por um clique errado. A tabela de estados tinha 20 casas, e só 6 com seta. Escreveram as 14 proibições, uma a uma, como testes.
