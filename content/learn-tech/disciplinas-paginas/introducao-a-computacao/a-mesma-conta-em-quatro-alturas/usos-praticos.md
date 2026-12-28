# A mesma conta em quatro alturas: usos práticos

A fonte foi lida em 27/12/2026.

## 1. O navegador e os passos no meio do caminho
O Chrome roda JavaScript com um motor chamado V8. Em 2016, a equipe contou por que ele ganhou um intérprete: traduzir tudo para o chip gastava memória demais, mesmo quando o trecho rodava uma vez só.

A saída foi traduzir primeiro para passos curtos, como os deste capítulo. Eles ocupam de metade a um quarto do espaço do código do chip feito pelo tradutor mais simples.

**Fonte:** [V8, o intérprete Ignition](https://v8.dev/blog/ignition-interpreter), em inglês

## 2. "Na minha máquina funciona"
**Exemplo nosso.** O programa roda no computador de quem fez e falha no servidor. A equipe desce os andares, um por um: o texto do programa é o mesmo, a versão da linguagem não é. Achar o andar levou dez minutos. Procurar em todos teria levado a tarde.

## 3. O número que ninguém entende
**Exemplo nosso.** Num programa antigo aparece `604800`. Alguém troca por `7 * 24 * 60 * 60`, e fica claro que são os segundos de uma semana. O programa não fica mais lento: o tradutor faz a conta antes.
