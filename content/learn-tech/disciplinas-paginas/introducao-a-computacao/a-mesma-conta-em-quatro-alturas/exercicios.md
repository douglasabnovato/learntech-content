# A mesma conta em quatro alturas: exercícios resolvidos

Desenhe a pilha a cada passo. Os pratos entram e saem só por cima.

## Escrever e ler passos

### 1. Os passos de uma soma
**Enunciado.** Escreva os passos da nossa máquina para a conta `s = a + b`.

**Resolução.** `LÊ a`, `LÊ b`, `SOMA`, `GUARDA s`.

### 2. Os passos com parênteses
**Enunciado.** E para `s = (a + b) * 2`? Onde entra a multiplicação?

**Resolução.** `LÊ a`, `LÊ b`, `SOMA`, `PÕE 2`, `MULTIPLICA`, `GUARDA s`.

### 3. Que conta é esta?
**Enunciado.** Que conta é esta? `PÕE 5`, `LÊ n`, `MULTIPLICA`, `PÕE 1`, `SOMA`, `GUARDA r`

**Resolução.** É `r = 5 * n + 1`. A multiplicação vem primeiro, e a soma, depois.

## Rodar a pilha

### 4. Rodar com n = 3
**Enunciado.** Rode os passos do exercício anterior com n = 3. Quanto fica em r?

**Resolução.** 5 vezes 3 dá 15, mais 1: **16**.

### 5. A pilha mais alta
**Enunciado.** Qual é o maior tamanho da pilha em `x = 2 + 3 * y`?

**Resolução.** **3**: antes de multiplicar, estão lá o 2, o 3 e o valor de y.

## Enxugar e levar para outra máquina

### 6. Enxugar os segundos
**Enunciado.** `s = 60 * 60 * h` pode ser enxugado para quê?

**Resolução.** `PÕE 3600`, `LÊ h`, `MULTIPLICA`, `GUARDA s`.

### 7. A conta que não enxuga
**Enunciado.** E `s = h * 60 * 60`, no nosso tradutor, muda alguma coisa?

**Resolução.** Não muda: `h * 60` vem primeiro e depende de h. Um tradutor melhor trocaria a ordem.

### 8. No computador roda, no celular não
**Enunciado.** O programa pronto roda no seu computador e não no celular. Por quê?

**Resolução.** Foi traduzido para outro chip e outro sistema. Precisa de outra tradução, ou de uma máquina virtual nos dois.
