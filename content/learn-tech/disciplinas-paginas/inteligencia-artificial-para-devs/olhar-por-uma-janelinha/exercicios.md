# Olhar por uma janelinha: exercícios resolvidos

A janela tem 3 por 3 e anda de um em um pixel. Largura do mapa: lado da foto − 3 + 1.

## Tamanho e peso

### 1. O mapa
**Enunciado.** Uma foto de 8 × 8 passa por uma janela de 3 × 3. Que tamanho tem o mapa?

**Resolução.** 8 − 3 + 1 = 6, na largura e na altura.

**Resposta:** **6 por 6, com 36 casas no total**. A janela não pode sair da foto.

### 2. Uma borda de zeros
**Enunciado.** Pus uma borda de zeros, de um pixel, em volta da mesma foto de 8 × 8. E agora?

**Resolução.** A foto vira 10 × 10, e 10 − 3 + 1 = 8.

**Resposta:** **sai 8 por 8, o tamanho original**. É o motivo mais comum para usar a borda.

### 3. Dez contra milhares
**Enunciado.** Quantos números tem um filtro 3 × 3 com viés? E ligar 64 pixels a 36 neurônios, cada um com viés?

**Resolução.** Filtro: 3 × 3 + 1 = 10. Ligar tudo: 64 × 36 + 36 = 2.340.

**Resposta:** **10 contra 2.340, na mesma foto pequena**. O filtro usa os mesmos pesos em todo lugar.

### 4. Em cores
**Enunciado.** A foto agora é colorida, com três números por pixel. Quantos números tem o filtro 3 × 3 com viés?

**Resolução.** 3 × 3 × 3 = 27, mais o viés.

**Resposta:** **28 números: 27 pesos e o viés**. A janela olha as três cores ao mesmo tempo.

## O que o filtro vê

### 5. Bordas deitadas
**Enunciado.** O filtro do capítulo acha bordas em pé. Que pesos achariam bordas deitadas?

**Resolução.** Vire o filtro: em vez de direita menos esquerda, faça baixo menos cima.

**Resposta:** **linha de cima com −1, do meio com 0, de baixo com 1**. A soma dos nove continua zero.

### 6. A parede branca
**Enunciado.** Quanto dá o filtro de borda numa parede branca, em que todos os pixels valem 9?

**Resolução.** Direita: 27. Esquerda: 27. 27 − 27 = 0.

**Resposta:** **zero, porque não há diferença entre os lados**. Se a parede toda clareia por igual, continua zero.

## Fotos de verdade

### 7. A mesma garrafa dez vezes
**Enunciado.** Na esteira há dez fotos seguidas da mesma garrafa. Sorteei, foto a foto, quais vão para o teste. Há problema?

**Resolução.** A mesma garrafa acaba no treino e no teste.

**Resposta:** **sim: o acerto sai alto e não vale**. Separe por garrafa, e não por foto.

### 8. Duas caixas
**Enunciado.** Qual é a sobreposição de duas caixas iguais? E a de duas caixas que não se tocam?

**Resolução.** Iguais: a parte comum é tudo, e a divisão dá 1. Sem se tocar: a parte comum é zero.

**Resposta:** **1 para as iguais e 0 para as separadas**. Os outros casos ficam no meio.

### 9. No espelho
**Enunciado.** Espelhei todas as fotos do treino para dobrar os dados. Isso sempre pode ser feito?

**Resolução.** Garrafa espelhada continua garrafa. Já o “b” espelhado vira “d”.

**Resposta:** **não: só quando o espelho não muda a resposta**. Pense em letras, placas e setas.
