# Mandar repetir e mandar escolher: exercícios resolvidos

Ler um laço linha por linha e achar o erro por um.

## Ler linha por linha

### 1. O que aparece?
**Enunciado.** Leia este código em JavaScript. Que número ele mostra?

```js
let x = 5;
x = x + 2;
x = x * 10;
console.log(x);
```

**Resolução.** O sinal = manda guardar. x começa em 5, passa a 7 e depois a 70.

**Resposta:** **70, uma linha de cada vez**. A última linha só mostra o que ficou guardado.

### 2. Um sinal trocado
**Enunciado.** Este laço soma os números de 1 a 100. Quanto daria com `n < 100` no lugar de `n <= 100`?

```js
let soma = 0;
for (let n = 1; n <= 100; n++) {
  soma = soma + n;
}
```

**Resolução.** Como está, dá 5.050. Com <, o 100 fica de fora: 5.050 − 100.

**Resposta:** **4.950, o famoso erro por um**. Teste sempre o primeiro e o último.

### 3. Contar com um if
**Enunciado.** Quatro pixels, na ordem vermelho, verde e azul: (255, 0, 0), (255, 128, 0), (100, 100, 100) e (255, 255, 255). Escreva um laço que conte quantos têm o vermelho em 255.

**Resolução.** Comece em zero e some 1 a cada resposta “sim”.

```js
const pixels = [[255, 0, 0], [255, 128, 0], [100, 100, 100], [255, 255, 255]];
let quantos = 0;
for (const [r] of pixels) {
  if (r === 255) quantos = quantos + 1;
}
```

**Resposta:** **3 pixels, e só o cinza fica de fora**. Três sinais === comparam; um só = guarda.

## Filtros

### 4. Clarear sem passar
**Enunciado.** Para clarear um pixel, somamos 60 a cada número. O que fazer com um vermelho que já está em 255?

**Resolução.** 255 + 60 = 315, e o máximo é 255. `Math.min(255, n + 60)` fica com o menor dos dois.

**Resposta:** **parar em 255, com `Math.min(255, n + 60)`**. O limite faz parte da regra.

### 5. Só preto e branco
**Enunciado.** A regra é: média de 128 ou mais vira branco; menos que isso vira preto. O que acontece com o laranja (255, 128, 0)?

**Resolução.** (255 + 128 + 0) ÷ 3 ≈ 127,67. Sem arredondar, fica abaixo de 128.

**Resposta:** **vira preto, por um terço de ponto**. O limite é uma escolha: teste outros.

### 6. Inverter duas vezes
**Enunciado.** Inverter troca cada número n por 255 − n. O que acontece com quem é invertido duas vezes?

**Resolução.** 255 − (255 − n) = n.

**Resposta:** **volta a ser a imagem original**. Ajuda a achar um erro, mas não basta: um filtro que não faz nada também passa.

## Repetir em duas direções

### 7. Uma linha na tela
**Enunciado.** Uma imagem tem 5 colunas e 4 linhas. Quero pintar a linha 2 inteira. Quantas voltas dá o laço, e o que muda em cada uma?

**Resolução.** A linha fica parada em 2. A coluna vai de 0 a 4.

**Resposta:** **cinco voltas, e só a coluna x anda**. A linha 2 é a terceira, porque se conta do zero.

### 8. A regra do tabuleiro
**Enunciado.** Num tabuleiro de 4 × 4, os quadrados pretos e brancos se alternam, e o do canto (0, 0) é preto. Que regra pinta os pretos?

**Resolução.** Ande um quadrado para o lado ou para baixo: a soma coluna + linha muda em 1, e a cor troca.

**Resposta:** **pinte quando a coluna mais a linha der par**. São 16 voltas e 8 quadrados pretos.

### 9. Do pedido ao laço
**Enunciado.** “Para cada funcionário com hora extra, some o valor.” Que peças de código esse pedido usa?

**Resolução.** “Para cada” é repetição. “Com hora extra” é escolha. “Some” precisa de um lugar para guardar.

**Resposta:** **um `for`, um `if` e uma variável para a soma**. São as mesmas peças dos filtros.
