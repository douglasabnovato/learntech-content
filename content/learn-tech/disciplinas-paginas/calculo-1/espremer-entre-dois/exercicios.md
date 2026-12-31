# Espremer entre dois: exercícios resolvidos

Os ângulos estão em radianos. "Sem fim" quer dizer com n crescendo sem parar.

## Limites

### 1. O cosseno perto do zero
**Enunciado.** Qual é o limite de `(1 − cos(4x))/x²` em 0? Multiplique em cima e embaixo por 1 + cos(4x).

**Resolução.** Em cima sobra o quadrado do seno, e a divisão vira (sen(4x)/x)² vezes 1/(1 + cos(4x)). O primeiro vai a 4² = 16, e o segundo, a 1/2. O limite de `(1 − cos(4x))/x²` em 0 é `8`.

### 2. A tangente perto do zero
**Enunciado.** Qual é o limite de `tg(5x)/(2x)` em 0? Use o primeiro limite fundamental.

**Resolução.** É sen(5x)/(2x) vezes 1/cos(5x). O primeiro vai a 5/2, e o segundo, a 1. O limite de `tg(5x)/(2x)` em 0 é `5/2`.

### 3. Oscila e some
**Enunciado.** Qual é o limite de |x| vezes (3 + sen(1/x)), quando x vai a 0?

**Resolução.** O seno não sai de −1 a 1, então o parêntese fica entre 2 e 4, e a conta, entre 2|x| e 4|x|. As duas vão a 0: **0**.

### 4. O triplo dos juros
**Enunciado.** Para onde vai (1 + 3/n)ⁿ, com n crescendo sem fim?

**Resolução.** É o segundo limite fundamental, com 3 no lugar do 1: vai a e³, perto de **20,09**.

## Assíntotas

### 5. Duas retas
**Enunciado.** Quais são as assíntotas da curva 2 + 1/(x − 3)?

**Resolução.** Em pé, **x = 3**. Deitada, **y = 2**.

## Derivadas

### 6. Base três
**Enunciado.** Qual é a derivada de `3ˣ`, uma exponencial de base 3?

**Resolução.** É a própria função vezes o logaritmo da base: `3ˣ` tem derivada `3ˣ · ln(3)`.

### 7. Arco-seno por fora
**Enunciado.** Qual é a derivada de `arcsen(2x)`? Use a tabela e a regra da cadeia.

**Resolução.** A de dentro vale 2, e o quadrado de 2x é 4x². `arcsen(2x)` tem derivada `2/raiz(1 − 4x²)`.

### 8. O hiperbólico ao quadrado
**Enunciado.** Qual é a derivada de `senh(x)²`? Use a tabela e a regra da cadeia.

**Resolução.** Por fora, um quadrado; por dentro, senh(x). `senh(x)²` tem derivada `2 · senh(x) · cosh(x)`.
