# Chutar e melhorar: usos práticos

A fonte foi lida em 29/12/2026.

## 1. A planilha que aponta para si mesma
Numa planilha, uma fórmula que depende dela mesma é uma **referência circular**, e o normal é o Excel reclamar. Mas dá para ligar o cálculo iterativo. Aí ele repete as contas e para em 100 voltas, ou quando nada muda mais que 0,001. O manual aconselha deixar desligado na maior parte das planilhas.

Um caso nosso em que o círculo é de propósito: o bônus é 10% do lucro, e o lucro já desconta o bônus. Com 1.100 antes do desconto, as voltas dão 110; 99; 100,1; 99,99. Vai a **100**. É o ponto fixo.

**Fonte:** ajuda da Microsoft, [referência circular](https://support.microsoft.com/en-us/office/remove-or-allow-a-circular-reference-in-excel-8540bd0f-6e97-4483-bcf7-1b49cd50d123), em inglês.

## 2. Dois setores que cobram um do outro
**Exemplo nosso.** A informática gasta 100 por mês e paga 20% do custo do pessoal. O pessoal gasta 50 e paga 10% do custo da informática. Quanto custa cada um, no fim?

São duas letras, e cada linha cuida de uma. De zeros, com Seidel: (100; 60), (112; 61,2), (112,24; 61,22). Em três voltas, parou de mudar. A diagonal vale 1, e os de fora, 0,2 e 0,1: o critério das linhas já garantia.

## 3. Comece da resposta de ontem
**Exemplo nosso.** O sistema de três letras do capítulo foi resolvido ontem: (1, 2, 3). Hoje, o primeiro número da direita passou de 17 para 18.

Partindo de zeros, Seidel leva 4 passos para errar menos de um milésimo. Partindo da resposta de ontem, leva 2. Foi a metade do trabalho. A eliminação, sem ter guardado L e U, recomeçaria do nada.

