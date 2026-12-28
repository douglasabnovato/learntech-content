# Portas que somam: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. As contas já vêm prontas
O circuito SN7447 recebe os quatro fios de um algarismo e acende os sete risquinhos do número. O SN74LS283 soma dois números de quatro bits, já com o "vai um" calculado antes, para não esperar coluna por coluna.

São o placar e o somador deste capítulo, cada um numa pastilha.

**O que fazer:** antes de montar um circuito ou escrever uma função, procure a peça pronta. Saber fazer à mão serve para escolher bem e para achar o defeito.

**Fontes:** [Texas Instruments, SN7447](https://www.ti.com/lit/ds/symlink/sn54ls47.pdf) e [SN74LS283](https://www.ti.com/lit/ds/symlink/sn74ls283.pdf)
## 2. A condição que nunca acontece
O programa diz: se `a` ou `b`, faça uma coisa; senão, se `a`, faça outra. A segunda parte nunca roda. Se `a` fosse verdade, a primeira já teria resolvido.

É a mesma ideia do capítulo: em `A ou (A e B)`, o resto sobra. A regra `no-dupe-else-if`, da ferramenta ESLint, acusa esse caso sem precisar rodar o programa.

**O que fazer:** ligue essa regra no projeto. Quando ela acusar, não apague a linha logo: descubra o que quem escreveu **queria** que acontecesse.

**Fonte:** [ESLint, no-dupe-else-if](https://eslint.org/docs/latest/rules/no-dupe-else-if)
## 3. O frete que não olhava o valor
**Exemplo nosso:** a regra do frete grátis era "cliente e compra acima de 100, ou cliente e compra até 100, ou cupom". Com a tabela na mão, ela virou "cliente ou cupom".

A conta mostrou que o valor da compra não importava. A equipe foi perguntar, e era para importar: alguém tinha juntado duas promoções e trocado um sinal.

**O que fazer:** simplifique para **entender** a regra. Se um dado some da conta, pergunte se ele deveria estar lá.
