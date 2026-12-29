# Quatro moldes: exercícios resolvidos

Em cada um, diga primeiro qual é o molde. Só depois faça a conta.

## Quantas dão certo?

### 1. Cinco acertos no chute
**Enunciado.** Dez questões no chute, com cinco alternativas cada. Qual é a chance de acertar 5 ou mais?

**Resolução.** É uma binomial, com n = 10 e p = 0,2. As chances de 0 a 4 acertos são 10,7%, 26,8%, 30,2%, 20,1% e 8,8%. Somam 96,7%, sem perder as casas no caminho. O que falta para 100% é a resposta: **3,3%**.

### 2. Exatamente a média
**Enunciado.** Na mesma prova, qual é a chance de acertar exatamente 2, que é a média?

**Resolução.** C(10, 2) × 0,2² × 0,8⁸ = 45 × 0,04 × 0,168 = **30,2%**. O mais comum ainda é menos de um terço.

## Páginas e cópias

### 3. Três erros na página
**Enunciado.** Um texto tem, em média, 3 defeitos de digitação por página. Qual é a chance de uma página ter exatamente 3?

**Resolução.** É um Poisson de média 3: exp(−3) × 3³ ÷ 3! = 0,0498 × 27 ÷ 6 = **22,4%**.

### 4. Dez cópias testadas
**Enunciado.** Das 40 cópias, com 4 ruins, testam-se 10. Chance de não ver nenhuma ruim?

**Resolução.** É o sorteio sem volta, com 10 tiradas de 40. Cada cópia tirada precisa ser boa: 36/40 × 35/39 × … × 27/31, dez frações. Dá **30,0%**.

## Até acontecer

### 5. O dado que demora
**Enunciado.** Chance de um dado levar mais de 6 jogadas para dar o primeiro 6?

**Resolução.** As seis primeiras jogadas precisam falhar: (5/6)⁶ = **33,5%**.

### 6. Quantas jogadas?
**Enunciado.** Quantas jogadas leva, em média, até um dado dar o primeiro 6?

**Resolução.** **6**. E uma em cada três pessoas leva mais que isso.

### 7. Chamados em ondas
**Enunciado.** Os chamados vêm em ondas depois de cada atualização. O molde de Poisson serve?

**Resolução.** Não para o dia todo: eles não são independentes. Separe as horas depois da atualização.

### 8. Uma em mil por dia
**Enunciado.** Uma chance de 1 em 1.000 por dia. Num ano de 365 dias, ao menos uma vez?

**Resolução.** É o contrário de nenhuma vez no ano: 1 − 0,999³⁶⁵ = **30,6%**.
