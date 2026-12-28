# O endereço que anda: exercícios resolvidos

Nos de código, multiplique sinal por sinal e só depois some.

## Endereço e código

### 1. O IP na casa do vizinho
**Enunciado.** Por que não basta levar o mesmo IP para a rede do vizinho?

**Resolução.** Porque os roteadores mandam a faixa dele para a sua casa. As respostas iriam para lá.

### 2. Ana manda 0
**Enunciado.** Ana manda 0, e Beto, 1. O que há no ar? O que ouve quem quer escutar a Ana?

**Resolução.** No ar: 0, 2, −2, 0. Pelo código dela: (0 − 2 − 2 + 0) / 4 = −1, ou seja, **0**.

### 3. Dois códigos parecidos
**Enunciado.** Os códigos 1, 1, 1, 1 e 1, 1, 1, −1 servem para duas pessoas?

**Resolução.** Não. Multiplicados e somados, dão 1 + 1 + 1 − 1 = 2, e não zero. Um atrapalha o outro.

## Trocar de antena

### 4. Margem de 5
**Enunciado.** Com margem de 5, na tabela das antenas, há troca?

**Resolução.** Uma só, na medida 10: 8 é maior que 2 + 5. Na 9, 7 não passa de 3 + 5. Ficou quase sem sinal antes de trocar.

## A casa e a visita

### 5. Em casa
**Enunciado.** Você está em casa, com o endereço de casa. O que o agente de casa faz com os seus pacotes?

**Resolução.** Nada. Não há visita registrada, e eles seguem normalmente.

### 6. Recife, por Lisboa
**Enunciado.** Bia está em Recife, você também, e a sua casa é em Lisboa. O que há de ruim?

**Resolução.** Toda mensagem dela vai a Lisboa e volta. É o triângulo.

## Canais e ruído

### 7. Quantas conversas
**Enunciado.** São 420 canais, em grupos de 7 células, e 35 células na cidade. Quantas conversas cabem? E se as células forem divididas em quatro?

**Resolução.** 420 ÷ 7 = 60 por célula, e 35 × 60 = **2.100**. Com 140 células menores, 140 × 60 = **8.400**. O preço é ter quatro vezes mais antenas, e trocar de célula mais vezes.

### 8. Repetir ali mesmo
**Enunciado.** No Wi-Fi com muito ruído, por que repetir ali mesmo é melhor que deixar para o TCP?

**Resolução.** A repetição custa uma viagem curta, até a antena. Pelo TCP, custa a ida e volta inteira, e ainda diminui a janela sem motivo.
