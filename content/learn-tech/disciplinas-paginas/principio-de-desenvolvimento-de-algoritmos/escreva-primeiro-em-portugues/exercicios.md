# Escreva primeiro em português: exercícios resolvidos

Tente cada um no papel antes de abrir a resposta.

## Ler e completar o plano

### 1. Trocar dois valores
**Enunciado.** Escreva em pseudocódigo: ler dois números e trocar um pelo outro.

**Resposta.** `leia(a, b)`, `guarda <- a`, `a <- b`, `b <- guarda`. Sem a terceira caixa, o primeiro valor se perde.

### 2. O leia que sumiu
**Enunciado.** No exemplo, o que acontece se `leia(valor)` sumir do fim do laço?

**Resposta.** Se o primeiro valor não for zero, ele nunca muda, a pergunta sempre dá sim, e o programa não para.

### 3. Quantas perguntas?
**Enunciado.** No programa de 2008, quantas perguntas o computador faz para o 11? E para o 4?

**Resposta.** Para o 11, duas: "é 10?" e "é menor que 10?". Para o 4, três, porque ainda pergunta se é par.

### 4. Conferir à mão
**Enunciado.** Confira à mão: `s <- 0`; `para i de 1 até 4 faça s <- s + i fimpara`. Quanto vale s?

**Resposta.** 1, 3, 6 e **10**.

## Escrever o plano

### 5. A área livre
**Enunciado.** Uma casa ocupa parte de um terreno, e os dois são retângulos. Escreva o plano da área livre.

**Resposta.** Ler as medidas dos dois; calcular as duas áreas; se a da casa for maior, avisar que há erro nas medidas; senão, mostrar a diferença. A comparação não prova que a casa cabe: uma casa comprida e estreita pode ter área menor e não caber.

### 6. A lista sem o zero
**Enunciado.** Como fazer `fechar` parar quando a lista acaba sem o zero?

**Resposta.** Trocar a pergunta por "há valor **e** ele não é zero": `while (i <= entradas.length && valor !== 0)`. No último passo, `i` já andou uma casa, por isso o `<=`.

### 7. O bolo de sorvete
**Enunciado.** O bolo de sorvete da Dalva custa 40 reais para fazer. O preço soma 35% de ganho e 10% da entrega, os dois sobre o custo. Por quanto ela vende?

**Resposta.** 40 × 1,45 = **58 reais**. Se um percentual fosse sobre o outro, daria mais: por isso o plano precisa dizer "sobre o quê".

## Escolher as palavras

### 8. Três perguntas soltas
**Enunciado.** Ache o defeito: `se nota >= 6 então escreva("passou")`, `se nota < 6 então escreva("não passou")`, `se nota = 6 então escreva("no limite")`.

**Resposta.** Com 6, saem duas mensagens. Se só uma pode sair, comece por "é 6?" e use `senão`.

### 9. Quando não ajuda
**Enunciado.** O pseudocódigo ajuda a planejar, mas nem sempre. Quando ele atrapalha?

**Resposta.** Quando copia os detalhes da linguagem, com ponto e vírgula e tudo. Ele pode ter tantas linhas quanto o código, mas precisa ser mais fácil de ler. Em programa de três linhas, a frase basta.
