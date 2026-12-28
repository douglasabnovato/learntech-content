# Casos de uso: a história de cada objetivo: usos práticos

A fonte foi lida em 26/12/2026.

## 1. Gastar o tempo no texto, e não no boneco
Martin Fowler, que escreve sobre projeto de software, diz que os diagramas de caso de uso têm pouco valor: o que importa está no texto. E que os melhores casos são curtos e fáceis de ler.

Ele também avisa que ninguém deveria passar semanas gerando esses documentos antes de começar a programar. Uma página com o caminho principal e os desvios já rende uma boa conversa com quem vai usar o sistema.

**Fonte:** [Martin Fowler, casos de uso, em inglês](https://martinfowler.com/bliki/UseCase.html)

## 2. Cada desvio vira teste e mensagem
**Exemplo nosso.** O desvio 5a diz que o sinal não pode ser menor que a metade. Para uma placa de R$ 41,20, saem três testes: R$ 20,59 é recusado, R$ 20,60 passa e R$ 41,20 passa.

A mensagem de erro também já está no texto: "O sinal mínimo é R$ 20,60". Quem escreve o desvio com cuidado poupa trabalho de quem testa e de quem escreve a tela.

## 3. Quanto tempo vai levar?
**Exemplo nosso.** Alguém pede o prazo para "registrar encomenda". O caminho principal tem sete passos e parece um dia de trabalho.

Os quatro desvios contam outra história: cadastrar cliente no meio do caminho, corrigir sem apagar o que foi digitado, guardar um orçamento, recusar o sinal. Antes de responder, conte os desvios. São eles que costumam estourar o prazo.
