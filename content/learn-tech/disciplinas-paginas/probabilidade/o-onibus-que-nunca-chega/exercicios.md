# O ônibus que nunca chega: exercícios resolvidos

Transforme cada pergunta num trecho: de quanto a quanto?

## No ponto

### 1. No máximo cinco minutos
**Enunciado.** Um ônibus passa certinho de 15 em 15 minutos, e você chega ao acaso. Qual é a chance de esperar 5 ou menos?

**Resolução.** É a uniforme, e 5 minutos em 15 dão **1 em 3**.

### 2. Um e dezenove
**Enunciado.** Os intervalos se alternam: 1 minuto e 19 minutos. Qual é a espera média?

**Resolução.** Cada intervalo pesa pelo seu tamanho: (1 + 361) ÷ (2 × 20) = **9,05** minutos.

## Sem memória

### 3. Mais de vinte
**Enunciado.** A espera é exponencial, com média de 10 minutos. Qual é a chance de esperar mais de 20?

**Resolução.** São dois trechos de 10, um depois do outro: 0,368² = **13,5%**. Pela fórmula, exp(−20 ÷ 10) dá o mesmo.

### 4. No máximo cinco
**Enunciado.** Na mesma espera, qual é a chance de esperar no máximo 5 minutos?

**Resolução.** É o contrário de passar de 5 minutos: 1 − exp(−5 ÷ 10) = 1 − 0,607 = **39,3%**.

## A normal e as turmas

### 5. Entre 162 e 178
**Enunciado.** As alturas de um grupo seguem a normal, com média 170 e desvio 8. Que parte fica entre 162 e 178?

**Resolução.** É 1 desvio para cada lado da média: **68,3%**.

### 6. Acima de 186
**Enunciado.** No mesmo grupo, que parte fica acima de 186?

**Resolução.** São 2 desvios, e só um dos lados: **2,3%**.

### 7. Turma de 10, turma de 50
**Enunciado.** Uma escola tem uma turma de 10 e outra de 50. Qual é o tamanho médio por turma? E por aluno?

**Resolução.** 30 por turma. Por aluno: (10 × 10 + 50 × 50) ÷ 60 = **43,3**.

### 8. A média menor que o desvio
**Enunciado.** O tempo de resposta tem média 200 ms e desvio 400. É normal?

**Resolução.** Não pode: a normal daria muitos tempos negativos. Há uma cauda longa.
