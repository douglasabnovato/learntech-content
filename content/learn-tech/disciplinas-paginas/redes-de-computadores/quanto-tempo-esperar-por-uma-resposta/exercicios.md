# Quanto tempo esperar por uma resposta: exercícios resolvidos

Tenha à mão a conta do capítulo: espera = média + 4 × desvio.

## Fazer a conta

### 1. A primeira medida
**Enunciado.** A primeira medida é 200 ms. Qual é a espera, sem o mínimo?

**Resolução.** O desvio é metade da medida: 200 + 4 × 100 = **600** ms.

### 2. A segunda medida
**Enunciado.** A medida seguinte também é 200 ms. Para quanto vai a espera?

**Resolução.** Desvio 75, média 200: **500** ms.

### 3. Três toques seguidos
**Enunciado.** A espera é 300, e o relógio toca três vezes seguidas. Quanto se esperou ao todo?

**Resolução.** 300 + 600 + 1.200 = **2.100** ms.

## Repetir sem piorar

### 4. O tempo sorteado
**Enunciado.** Por que somar um tempo sorteado à espera antes de repetir?

**Resolução.** Mil clientes que caíram juntos voltariam juntos, a cada dobra. O sorteio os espalha.

### 5. O que pode repetir
**Enunciado.** Pode repetir sem medo? Ler um cadastro; somar 10 ao saldo; gravar "saldo = 50".

**Resolução.** Ler e gravar um valor fixo, sim. Somar, não: repetido, soma 20.

## Escolher o limite

### 6. Dois segundos, por ser redondo
**Enunciado.** O limite foi posto em 2 segundos porque "é um número redondo". O normal é 40 ms. Qual é o problema?

**Resolução.** Cada falha segura a pessoa, e uma conexão, por cinquenta vezes o normal. Meça e aproxime.

### 7. Quarenta e cinco milissegundos
**Enunciado.** E se o limite, no mesmo sistema, for posto em 45 ms?

**Resolução.** Qualquer variação vira repetição, e a repetição aumenta a carga. Olhe os 99 em 100.

### 8. Cinco milissegundos depois
**Enunciado.** Um pacote foi repetido, e a confirmação chega 5 ms depois. O RTT é 5?

**Resolução.** Provavelmente não: ela é do primeiro envio. Por isso essa medida não entra na conta.
