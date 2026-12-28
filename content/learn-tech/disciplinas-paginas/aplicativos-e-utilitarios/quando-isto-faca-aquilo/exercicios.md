# Quando isto, faça aquilo: exercícios resolvidos

Nas contas, a posição é medida em pontos, e o jogo roda a 60 quadros por segundo.

## Andar e pular

### 1. Pontos por quadro
**Enunciado.** O herói anda 240 pontos por segundo. Quanto anda num quadro, a 60 por segundo?

**Resolução.** São 60 quadros em um segundo: 240 ÷ 60 = **4** pontos.

### 2. A plataforma
**Enunciado.** O herói pula com velocidade 480, e a gravidade é de 1.200. Ele alcança uma plataforma a 100 pontos?

**Resolução.** Não. A altura do pulo é 480² ÷ (2 × 1.200) = **96** pontos, e faltam 4.

## Bater

### 3. Bateu?
**Enunciado.** O herói está em x 0, y 0, com 10 por 10. A moeda está em x 5, y 20, com 10 por 10. Eles bateram?

**Resolução.** Não. Cruzam na largura, mas a moeda começa em 20 e o herói acaba em 10.

### 4. Encostou
**Enunciado.** O herói está em x 0, y 0, com 10 por 10. A moeda, do mesmo tamanho, está em x 10, y 0. Eles bateram?

**Resolução.** Pela nossa regra, não: as bordas se tocam, mas não se cruzam. Se quiser que conte, troque `<` por `<=`.

## Regras que faltam

### 5. Pulo sem fim
**Enunciado.** Que condição faltou em "quando apertar espaço, pule"?

**Resolução.** "E estiver no chão." Sem ela, a pessoa pula de novo no meio do ar.

### 6. As vidas que somem
**Enunciado.** Três vidas, uma perdida por quadro de contato. A 60 quadros por segundo, quanto tempo até acabar?

**Resolução.** 3 quadros: 3 ÷ 60 = **0,05** segundo.

### 7. Lua
**Enunciado.** Com metade da gravidade e o mesmo pulo, o que muda?

**Resolução.** A altura e o tempo no ar **dobram**: 300 pontos e 2 segundos.

### 8. Atravessou
**Enunciado.** Um tiro anda 1.800 pontos por segundo, e a parede tem 10 de largura. Por que às vezes ele passa por dentro?

**Resolução.** Ele anda 30 pontos por quadro. Num quadro está antes; no outro, já depois. Confira o caminho inteiro, ou faça passos menores.
