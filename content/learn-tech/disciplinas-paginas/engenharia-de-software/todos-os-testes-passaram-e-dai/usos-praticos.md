# Todos os testes passaram. E daí?: usos práticos

A fonte foi lida em 27/12/2026.

## 1. O mutante que aparece na revisão
O Google estraga o código de propósito, em grande escala. Quando alguém pede revisão de uma mudança, um programa cria mutantes nas linhas **que mudaram** e que algum teste executa. Os que sobrevivem aparecem como comentário, ao lado do código: "troquei isto, e nenhum teste percebeu".

O difícil foi não cansar as pessoas. No começo, elas achavam inúteis **85%** dos mutantes. A equipe passou a criar no máximo um por linha, a limitar quantos aparecem em cada mudança e a pular linhas em que a troca não ensina nada, como as que só escrevem um registro. A parte considerada útil subiu para **89%**.

**Fonte:** [Google, teste de mutação na prática e em escala](https://ar5iv.labs.arxiv.org/html/2102.11378), em inglês

## 2. O teste que nunca falhou
**Exemplo nosso.** Um teste calculava o desconto e terminava ali, sem comparar com nada. Ficou verde por dois anos, inclusive no mês em que o desconto saiu em dobro. Hoje, todo teste novo é visto **falhando** uma vez, antes de ser aceito.

## 3. Doze combinações no lugar de setenta e duas
**Exemplo nosso.** Uma gráfica testava cartões: 3 papéis, 4 tamanhos, 3 cores e 2 acabamentos. São 72 combinações, e o dia só dava para 15. Escolheram 12 que cobrem todos os pares e somaram 3 que os clientes mais pedem.
