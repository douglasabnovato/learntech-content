# Vários neurônios: exercícios resolvidos

Cada neurônio tem um peso por entrada e mais um viés. A rede do capítulo tem duas entradas, dois neurônios no meio e um na saída.

## Conte e monte

### 1. Quantos números?
**Enunciado.** Quantos números o treino ajusta na rede do capítulo, com dois neurônios no meio e um na saída?

**Resolução.** No meio: 2 × (2 pesos + 1 viés) = 6. Na saída: 2 pesos + 1 viés = 3.

**Resposta:** **nove números: 6 no meio e 3 na saída**. O viés conta como os outros.

### 2. Uma rede maior
**Enunciado.** E numa rede com 10 entradas, 20 neurônios no meio e 3 na saída?

**Resolução.** No meio: 20 × (10 + 1) = 220. Na saída: 3 × (20 + 1) = 63. 220 + 63 = 283.

**Resposta:** **283 números, e ainda é uma rede pequena**. Cada entrada nova traz mais 20.

### 3. O “só um” à mão
**Enunciado.** Monte a regra “só um aceso” com três neurônios de degrau. O que cada um faz?

**Resolução.** Um faz “ou”, outro faz “e”. A saída usa pesos 1 e −1, viés 0. Um aceso: 1 − 0 = 1. Os dois: 1 − 1 = 0.

**Resposta:** **“ou”, “e”, e a saída faz “ou menos e”**. É a rede que o treino precisa descobrir.

## O que dá errado

### 4. Todos iguais
**Enunciado.** Os dois neurônios do meio começam com pesos iguais, inclusive os que os ligam à saída. O que acontece no treino?

**Resolução.** Recebem a mesma entrada, dão a mesma saída e levam a mesma culpa.

**Resposta:** **andam iguais para sempre, como se fossem um só**. Por isso os pesos começam sorteados.

### 5. O passo enorme
**Enunciado.** O passo do treino passou de 0,5 para 500. O que se espera do erro?

**Resolução.** O gradiente vale perto de onde se está. Um salto grande cai longe do vale.

**Resposta:** **que ele salte por cima do vale, e não melhore**. Com o começo 1, o erro passa de 100 e fica por lá.

## Leia a saída

### 6. O preço do palpite
**Enunciado.** O certo é 1. Quanto custa dizer 0,4? E dizer 0,01? Use −ln do que foi dito; ln é o logaritmo natural, `Math.log` em JavaScript.

**Resolução.** −ln 0,4 ≈ 0,92, e −ln 0,01 ≈ 4,61. 4,61 ÷ 0,92 ≈ 5.

**Resposta:** **0,92 e 4,61: umas cinco vezes mais**. Errar com certeza sai caro.

### 7. A conta curta
**Enunciado.** Por que, na saída, a culpa é só “saiu menos o certo”, sem a derivada da sigmoide?

**Resolução.** A derivada da entropia cruzada tem embaixo o mesmo y × (1 − y) que a da sigmoide tem em cima.

**Resposta:** **porque as duas derivadas se cancelam**. É um dos motivos para usar as duas juntas.

### 8. Três notas iguais
**Enunciado.** O que a softmax devolve quando as três notas são iguais, por exemplo 5, 5 e 5?

**Resolução.** Só a diferença conta, e aqui ela é zero. 1 ÷ 3 ≈ 0,333.

**Resposta:** **0,333 para cada uma das três respostas**. A rede não tem preferência.

### 9. O gato de vidro
**Enunciado.** A softmax deu 0,95 para vidro numa foto de um gato. Como pode?

**Resolução.** Ela reparte 1 entre as respostas que existem: plástico, vidro e alumínio.

**Resposta:** **“nenhuma das três” não está na lista**. Crie uma saída para isso, ou mande a dúvida para uma pessoa.
