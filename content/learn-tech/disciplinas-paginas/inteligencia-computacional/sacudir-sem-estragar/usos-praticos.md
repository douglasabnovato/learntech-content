# Sacudir sem estragar: usos práticos

A fonte foi lida em 29/12/2026.

## 1. O menu de saídas do OR-Tools
O OR-Tools, do Google, resolve rotas de entrega. As opções dele têm a mesma divisão deste curso. Primeiro se escolhe **como construir** a rota inicial: uma das opções é ir sempre pelo trecho mais barato. Depois, **como sair** de um ponto preso.

Uma das escolhas só desce, e para no primeiro morro. Entre as outras estão a têmpera, a busca tabu e a busca local guiada. A página diz que, para rotas de veículos, a guiada costuma ser a mais eficiente. Há ainda um limite de tempo, que por padrão vem desligado: lembre de pôr o seu.

**Fonte:** [OR-Tools, opções de rotas](https://developers.google.com/optimization/routing/routing_options), em inglês. O conselho sobre o tempo é nosso.

## 2. Refazer só a quinta-feira
**Exemplo nosso.** A grade de aulas de uma escola tinha quatro janelas ruins, e cada ajuste pequeno criava outra. Em vez de recomeçar, apagaram só a quinta-feira e a montaram de novo. Na terceira tentativa, sobrou uma janela. O resto da semana, que já estava bom, ninguém tocou.

## 3. A sacudida que voltava sempre
**Exemplo nosso.** Um programa de rotas sacudia invertendo um trecho e consertava, também, invertendo trechos. O registro mostrou: 97 de 100 consertos voltavam à mesma rota. Trocaram a sacudida por quatro pedaços fora de ordem, e as voltas caíram para 30.
