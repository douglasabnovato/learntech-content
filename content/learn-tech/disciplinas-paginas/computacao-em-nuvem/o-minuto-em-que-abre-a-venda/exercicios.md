# O minuto em que abre a venda: exercícios resolvidos

Cópias para os lados, um mínimo, um máximo e a hora marcada. Cada cópia do site atende 300 pessoas por minuto.

## Quantas cópias

### 1. O pior minuto
**Enunciado.** Chegam 2.000 pessoas no pior minuto, e cada cópia atende 300. Quantas cópias ligar, com uma de folga?

**Resolução.** 2.000 ÷ 300 dá 6,67. Não existe meia cópia, então sobe para 7. Some a de folga.

**Resposta:** **8 cópias**. A conta é pelo pior minuto, e não pelo dia.

### 2. O máximo baixo demais
**Enunciado.** O máximo do escalador é 5, e o movimento pedia 8. O que acontece com quem chega?

**Resolução.** O escalador para em 5. As cinco trabalham cheias, e sobra gente.

**Resposta:** **quem não cabe fica de fora ou na fila**. O bolso foi protegido, e a venda não.

### 3. Doze meses iguais
**Enunciado.** O movimento do site é o mesmo o ano inteiro. Ainda vale ter um escalador automático?

**Resolução.** Sem subida nem descida, não há o que economizar. Mas uma cópia ainda pode morrer.

**Resposta:** **pelo preço, quase nada**. Ele ainda serve para trocar sozinho a cópia que morreu.

## As peças

### 4. Você está bem?
**Enunciado.** O balanceador pergunta às cópias, de tempos em tempos, “você está bem?”. Para que serve essa pergunta?

**Resolução.** Uma cópia travada continua na lista. Sem perguntar, ele mandaria gente para ela.

**Resposta:** **para parar de mandar gente à que não responde**. Quando ela volta a responder, volta à lista.

### 5. Um balanceador só
**Enunciado.** O site tem dez cópias e um balanceador só, montado à mão. O que há de errado?

**Resolução.** Todo mundo passa por ele. Se ele cair, ninguém chega às dez cópias.

**Resposta:** **ele é um ponto único de falha**. Os serviços prontos já cuidam de ter mais de um.

### 6. Liga em 80, desliga em 78
**Enunciado.** O escalador liga uma cópia quando o uso chega a 80% e desliga quando cai a 78%. O que pode acontecer?

**Resolução.** Ligar uma cópia faz o uso cair um pouco, e ele já fica abaixo do limite de desligar. Desligada, o uso sobe de novo.

**Resposta:** **ele liga e desliga sem parar**. Deixe uma folga maior entre os dois limites.

## O programa

### 7. Mais cópias, mais lento
**Enunciado.** O site cresceu para dez cópias e ficou mais lento do que antes. Onde olhar primeiro?

**Resolução.** As cópias dividem a página, mas o banco de dados é um só. Dez cópias mandam mais pedidos a ele.

**Resposta:** **no banco de dados**. A fila mudou de lugar.

### 8. O carrinho que some
**Enunciado.** O carrinho de compras some de vez em quando, sem erro na tela. Qual é a primeira suspeita?

**Resolução.** “De vez em quando” combina com o balanceador, que ora manda para uma cópia, ora para outra.

**Resposta:** **ele mora na memória de uma cópia**. A visita seguinte caiu em outra.

### 9. Um braço maior
**Enunciado.** Crescer para cima, com uma máquina maior, ainda serve para alguma coisa?

**Resolução.** Tem um teto, e trocar costuma parar o site. Em troca, o programa não precisa mudar.

**Resposta:** **serve, e é simples**. Costuma ser o primeiro passo para o banco de dados.
