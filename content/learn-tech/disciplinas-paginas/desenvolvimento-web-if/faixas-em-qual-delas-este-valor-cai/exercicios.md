# Faixas: exercícios resolvidos

As contas usam o programa que está inteiro no fim do capítulo.

## Achar a faixa

### 1. Em qual grupo?
**Enunciado.** Diga o grupo de quem tem 9, 10, 15, 16 e 3 anos.

**Resolução.** Folha, Galho, Tronco, Copa e nenhum: o primeiro começa em 4.

### 2. O buraco
**Enunciado.** Um frete foi escrito assim: `if (v < 100) 25`, `if (v > 100 && v < 200) 15`, `if (v >= 200) 0`. Que compra fica sem frete definido?

**Resolução.** A de **exatamente 100**. Com a tabela `[[0, 25], [100, 15], [200, 0]]`, 100 cai em 15.

### 3. A tabela fora de ordem
**Enunciado.** O que `faixa([[0, 25], [200, 0], [100, 15]], 250)` devolve?

**Resolução.** **15**, e o certo seria 0. De trás para a frente, a primeira que serve é a de 100. Ordene antes: `tabela.toSorted((a, b) => a[0] - b[0])`.

### 4. Conceito da nota
**Enunciado.** Monte a tabela: menos de 5, "D"; de 5 a menos de 7, "C"; de 7 a menos de 9, "B"; 9 ou mais, "A". Quais notas você testa?

**Resolução.** `[[0, "D"], [5, "C"], [7, "B"], [9, "A"]]`. Notas têm casas decimais, então o vizinho de baixo não é 4, e sim **4,9**: teste 0; 4,9 e 5; 6,9 e 7; 8,9 e 9; e 10.

## Dias, meses e quinzenas

### 5. Bissexto ou não?
**Enunciado.** Diga quais destes anos são bissextos: 2024, 2026, 1900, 2000 e 2100.

**Resolução.** Sim, não, não, sim, não. 1900 e 2100 dividem por 100 e não por 400.

### 6. Quinzena
**Enunciado.** O que `quinzena` responde para (29, 2, 2027), (29, 2, 2028) e (31, 4, 2027)?

**Resolução.** "Em fevereiro de 2027, o dia vai de 1 a 28."; "Segunda quinzena de fevereiro"; "Em abril de 2027, o dia vai de 1 a 30."

### 7. Quantos dias tem a segunda quinzena?
**Enunciado.** Conte os dias da segunda quinzena de fevereiro de 2027, de abril e de maio.

**Resolução.** Ela vai do 16 ao último dia: 28 − 15 = **13**, 30 − 15 = **15** e 31 − 15 = **16**. Quem paga "por quinzena" precisa combinar se o valor muda.

## Onde o programa engana

### 8. A troca que não troca
**Enunciado.** Com `a = 3` e `b = 8`, quanto valem os dois depois de `a = b; b = a;`?

**Resolução.** **8 e 8.** O 3 se perdeu na primeira linha.

### 9. Quinze anos e meio
**Enunciado.** Com a tabela, `faixa(GRUPOS, 15.5)` dá Tronco. Na fila de `if` com `idade <= 15`, sem cortar a parte decimal, o que sai?

**Resolução.** **Nada.** 15,5 não é "até 15" nem "a partir de 16". A tabela não tem esse buraco. Ainda assim, `grupo` só aceita idade em anos completos, porque é assim que a colônia conta.

### 10. Imposto por parte
**Enunciado.** Num imposto por faixas, quem ganha 1.500 paga 0% sobre os primeiros 1.000 e 10% só sobre o que passar. Quanto paga? E se `faixa` fosse aplicada ao total?

**Resolução.** Certo: 10% de 500 = **50**. Aplicando a faixa ao total, daria 150, e quem passasse de 1.000 em um real perderia 100 de uma vez. `faixa` acha a alíquota, mas aqui a conta é por pedaço. Pergunte sempre: **a faixa vale para o total ou só para o que passou?**
