# A pasta que mora longe: usos práticos

A fonte foi lida em 27/12/2026.

## 1. O banco de dados na pasta da rede
O SQLite guarda um banco inteiro num arquivo. Parece bom pôr esse arquivo na pasta compartilhada, para todos usarem. Os autores têm uma página só para dizer que, em geral, **não é** o melhor caminho.

O banco depende de trancas no arquivo, e em algumas pastas de rede elas já falharam. O resultado pode ser um banco **estragado**. Eles sugerem um banco com servidor, que recebe os pedidos e é o único a tocar no arquivo.

**Fonte:** [SQLite, uso pela rede](https://www.sqlite.org/useovernet.html), em inglês

## 2. "Orçamento (cópia em conflito)"
**Exemplo nosso.** Duas pessoas mudaram a mesma planilha sem internet. A pasta sincronizada guardou as duas. Ninguém percebeu a segunda, e o cliente recebeu a errada. Hoje a equipe procura arquivos com "conflito" no nome toda sexta, e a planilha disputada virou documento compartilhado.

## 3. O preço velho que não saía
**Exemplo nosso.** O preço mudou no servidor, e metade dos clientes via o antigo. A página valia por um dia na cópia do navegador. Baixaram a validade da **página** para um minuto. As fotos continuam valendo um ano, porque cada versão tem um nome novo.
