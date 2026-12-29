# Na hora certa: exercícios resolvidos

"Subida" é o instante em que o relógio passa de 0 para 1.

## Ler o relógio

### 1. Tarde demais
**Enunciado.** No sinal do capítulo, o relógio sobe no instante 5 e o dado vira 1 no 6. Por que o flip-flop não viu?

**Resolução.** O relógio subiu no 5. No 6, já estava em 1.

### 2. Um pedido para ligar
**Enunciado.** Um JK está em 0 e recebe J = 1 e K = 0. Quanto vale depois da subida?

**Resolução.** Vale **1**: J pede para ligar, e K não pede nada.

### 3. Três viradas
**Enunciado.** Um JK está em 1 e recebe J = 1 e K = 1 por três subidas. Que valores aparecem?

**Resolução.** Ele vira a cada subida: 0, 1 e **0**.

## Montar e cronometrar

### 4. Um tipo feito com outro
**Enunciado.** Como fazer um flip-flop do tipo D usando um JK?

**Resolução.** J = D e K = D'. Com D em 1, liga. Com D em 0, desliga.

### 5. Quatro passos
**Enunciado.** A corrida com o relógio aberto por 4 passos, começando em 0, termina em quê?

**Resolução.** **0**. Com 5, terminaria em 1.

### 6. Um caminho mais curto
**Enunciado.** O relógio soma 2 ns de saída, 6 de caminho e 1 de espera. O caminho cai para 2. Que ritmo cabe agora?

**Resolução.** 2 + 2 + 1 = 5 ns: **200 milhões** por segundo.

## Guardar

### 7. A trava que fala ao contrário
**Enunciado.** Uma trava com NÃO E está ligada. As entradas S', R' passam por 1,1, depois 1,0, depois 1,1. Como termina?

**Resolução.** **Apagada.** 1,1 guarda; 1,0 apaga; 1,1 guarda o que ficou.

### 8. O preço da calma
**Enunciado.** Dois flip-flops no sinal do botão. O que isso custa?

**Resolução.** Uma ou duas voltas de relógio de atraso. Para um dedo, não se nota.
