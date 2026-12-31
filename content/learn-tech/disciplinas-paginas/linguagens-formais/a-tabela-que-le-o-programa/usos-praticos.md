# A tabela que lê o programa: usos práticos

A fonte foi lida em 29/12/2026.

## 1. Da tabela às funções escritas à mão
O GCC, um dos compiladores mais usados do mundo, começou com leitores LALR feitos por um gerador, o Bison. É a família LR deste capítulo. Aos poucos, trocou-os por funções escritas à mão, do tipo do capítulo 5: em 2004 para C++, e em 2006 para C e Objective-C. Em 2021, já eram todas assim.

Não quer dizer que a tabela seja pior. Cada escolha tem preço: a tabela avisa de conflitos na gramática, e as funções à mão deixam controlar cada mensagem de erro.

**Fonte:** [GNU Compiler Collection, Wikipédia](https://en.wikipedia.org/wiki/GNU_Compiler_Collection), em inglês. O segundo parágrafo é nosso.

## 2. O aviso de conflito que ninguém lia
**Exemplo nosso.** Um gerador de leitores mostrava "2 conflitos" em toda compilação. Um dia passaram a 3, e ninguém notou. A regra nova nunca era usada: a antiga ganhava sempre, em silêncio. Hoje o projeto não compila se o número mudar.

## 3. A linguagem de relatórios
**Exemplo nosso.** Uma empresa ia usar um gerador para uma linguagem de seis comandos. Antes, escreveram a gramática no papel e fatoraram dois começos comuns. A tabela LL(1) saiu sem conflito, e o leitor virou sete funções. A maior parte do tempo foi para as mensagens de erro.
