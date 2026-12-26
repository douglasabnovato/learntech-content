# Exercícios resolvidos

Baixe os três arquivos, inventados para o guia: [vendas](vendas.csv), [produtos](produtos.csv) e [faixas](faixas.csv).

1. Abra uma pasta de trabalho nova no Excel.
2. Vá em **Dados**, **De Texto/CSV**, e importe cada arquivo numa aba com o mesmo nome: `vendas`, `produtos` e `faixas`.
3. Confira se a data ficou como data e se o cabeçalho está na linha 1.

No LibreOffice, abra cada arquivo com o separador ponto e vírgula. Os nomes das funções são os do Excel em português.

Faça antes de olhar. Nas fórmulas, as linhas de dados vão de 2 a 11.

## 1. O resumo
**Enunciado.** Quantas vendas houve? Qual é o total? E a média?

**Resposta:** 10 vendas, 1.780 e 178.
```
=CONT.NÚM(vendas!F2:F11)
=SOMA(vendas!F2:F11)
=MÉDIA(vendas!F2:F11)
```

## 2. Alta ou comum
**Enunciado.** Na coluna G, marque "Alta" para vendas de 200 ou mais. Quantas são?

**Resposta:** 5.
```
=SE(F2>=200;"Alta";"Comum")
=CONT.SE(G2:G11;"Alta")
```

## 3. A comissão
**Enunciado.** Ana vendeu 440, Beto, 750 e Cida, 590. Escreva os totais na coluna B de uma aba nova e use a aba `faixas`. Quanto cada um recebe?

**Resolução.** 440 fica na faixa do 0 (3%). 750, na do 700 (8%). 590, na do 500 (5%).

**Resposta:** Ana 13,20; Beto 60,00; Cida 29,50.
```
=B2*PROCV(B2;faixas!$A$2:$B$4;2;VERDADEIRO)
```

## 4. A tabela fora de ordem
**Enunciado.** Alguém ordenou as faixas de 700 para 0. O que acontece com a fórmula anterior?

**Resposta:** pode dar erro ou o valor errado, porque a busca aproximada supõe ordem crescente. Reordene, ou use uma função que não dependa da ordem: `=PROCX(B2;faixas!$A$2:$A$4;faixas!$B$2:$B$4;;-1)`.

## 5. Contar por loja
**Enunciado.** Quantas vendas a loja Centro fez com total de 150 ou mais?

**Resposta:** 3, de 400, 150 e 200.
```
=CONT.SES(vendas!B2:B11;"Centro";vendas!F2:F11;">=150")
```

## 6. Depois de uma data
**Enunciado.** Quantas vendas aconteceram depois de 28/02/2027?

**Resposta:** 4. A venda do próprio dia 28 não entra.
```
=CONT.SE(vendas!A2:A11;">"&DATA(2027;2;28))
```

## 7. A data que é texto
**Enunciado.** A fórmula do 6 devolveu 0. Por quê, e como consertar?

**Resposta:** as datas entraram como texto. Selecione a coluna, vá em **Dados**, **Texto para Colunas**, e escolha Data, DMA. Teste com `=ÉNÚM(A2)`: precisa dar VERDADEIRO.

## 8. O total de uma pessoa
**Enunciado.** Quanto Ana vendeu?

**Resposta:** 440.
```
=SOMASES(vendas!F2:F11;vendas!C2:C11;"Ana")
```

## 9. Dois meses separados
**Enunciado.** Quanto Ana vendeu em janeiro **e** em março, somados?

**Resolução.** São dois intervalos, então somam-se duas contas: 190 em janeiro e 200 em março.

**Resposta:** 390.
```
=SOMASES(vendas!F2:F11;vendas!C2:C11;"Ana";vendas!A2:A11;">="&DATA(2027;1;1);vendas!A2:A11;"<"&DATA(2027;2;1))
+SOMASES(vendas!F2:F11;vendas!C2:C11;"Ana";vendas!A2:A11;">="&DATA(2027;3;1);vendas!A2:A11;"<"&DATA(2027;4;1))
```
Colocar os dois meses na mesma `SOMASES` daria 0: nenhuma data está em janeiro e em março ao mesmo tempo.

## 10. Trazer a categoria
**Enunciado.** Na coluna H, traga a categoria de cada venda. O que acontece na última linha?

**Resposta:** as nove primeiras funcionam. A última dá `#N/D`, porque o código P40 não está em `produtos`.
```
=PROCV(D2;produtos!$B$2:$D$4;2;FALSO)
```

## 11. O que não existe
**Enunciado.** Mostre "não cadastrado" no lugar do erro. Quanto foi vendido por categoria?

**Resposta:** Papelaria 740, Casa 800 e não cadastrado 240. A soma é 1.780, igual ao total.
```
=SEERRO(PROCV(D2;produtos!$B$2:$D$4;2;FALSO);"não cadastrado")
=SOMASES(vendas!F2:F11;vendas!H2:H11;"Papelaria")
```
Avise sobre o P40. Um código sem cadastro é um achado, e não só um erro para esconder.

## 12. Buscar para a esquerda
**Enunciado.** Traga o **nome** do produto, que está antes do código. Por que o `PROCV` não serve?

**Resposta:** ele procura na primeira coluna e só traz o que está à direita.
```
=ÍNDICE(produtos!$A$2:$A$4;CORRESP(D2;produtos!$B$2:$B$4;0))
```

## 13. O cifrão
**Enunciado.** A busca funcionou nas linhas 2 a 4 e deu `#N/D` na linha 5, que também tem o código P10. A fórmula usa `produtos!B2:D4`. Qual é o defeito?

**Resposta:** faltou travar. Na linha 5, o intervalo virou `B5:D7`, que está vazio. Com `$B$2:$D$4`, ele não anda.

## 14. Loja por mês
**Enunciado.** Com uma tabela dinâmica, mostre o total por loja. Como conferir?

**Resposta:** Centro 940 e Norte 840. Somam 1.780. Loja em **Linhas**, Total em **Valores**, com Soma. Para ver por mês, ponha Data em **Colunas** e agrupe.

## 15. A pergunta aberta
**Enunciado.** "O que você faria com esses dados?" Responda em três linhas.

**Resposta possível:** "Beto vendeu mais em valor: 750. Mas são só dez vendas, e uma de 400 pesa muito. Antes de concluir, eu pediria um período maior e cadastraria o P40." Bons testes valorizam quem mostra o limite do que viu.
