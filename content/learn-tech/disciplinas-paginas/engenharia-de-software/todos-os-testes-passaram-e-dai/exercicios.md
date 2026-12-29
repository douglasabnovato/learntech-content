# Todos os testes passaram. E daí?: exercícios resolvidos

A regra da multa é a do capítulo: folga de 2 dias, 2 reais por dia, teto de 20 e metade para associado.

## A regra da multa

### 1. Onze dias e dez dias
**Enunciado.** Quanto paga um associado com 11 dias? E quem não é associado, com 10?

**Resolução.** O associado paga 20 ÷ 2 = **10**. O outro paga 10 × 2 = **20**.

### 2. Dois testes só
**Enunciado.** Dois testes: 1 dia → 0, e 20 dias → 20. Que trocas da tabela eles deixam passar?

**Resolução.** Quatro: só `= 20` → `= 21` é notada.

## Escolher os casos

### 3. De 8 a 64 letras
**Enunciado.** Uma senha aceita de 8 a 64 letras. Que tamanhos testar?

**Resolução.** Teste 7, 8, 64 e 65 letras. E também zero.

### 4. Menos três dias
**Enunciado.** A função recebe −3 dias. O que ela devolve, e isso está certo?

**Resolução.** Zero, porque −3 ≤ 2. Pode estar certo por acaso. Decida: dias negativos são erro de quem chamou?

## Combinar opções

### 5. Quatro opções de dois
**Enunciado.** São quatro opções, cada uma com dois valores. Quantas combinações há ao todo?

**Resolução.** São 2 × 2 × 2 × 2 = 2⁴ = **16** combinações.

### 6. Safari, espanhol, Mac
**Enunciado.** Um defeito só aparece no Safari, em espanhol, no Mac. O teste em pares garante achá-lo?

**Resolução.** Não: são três opções juntas. Pode calhar de estar na lista, ou não.

## Confiar no teste

### 7. A mesma fórmula
**Enunciado.** O teste compara o resultado com a mesma fórmula do código. Qual é o problema?

**Resolução.** Se a fórmula está errada, está errada nos dois. Escreva o valor esperado à mão.

### 8. Nenhum sobreviveu
**Enunciado.** Todos os mutantes morreram. Isso quer dizer que o programa está certo?

**Resolução.** Os testes percebem mudanças no que **existe**. Não percebem a regra que ninguém escreveu.
