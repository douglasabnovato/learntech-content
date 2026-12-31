# Quem fala com o aparelho: exercícios resolvidos

Nas contas em destaque, `*` é vezes, `/` é dividido por, `**` é elevado a, e o ponto faz o papel da vírgula.

## O braço do disco

### 1. Por ordem de chegada
**Enunciado.** O braço está na 53, e os pedidos são 58, 43 e 73. Quanto anda por chegada?

**Resolução.** Vai à 58, volta à 43 e sobe à 73: `5 + 15 + 30` dá **50**.

### 2. Pelo mais perto
**Enunciado.** Com o braço na 53 e os pedidos 58, 43 e 73, quanto anda pelo mais perto?

**Resolução.** 58, 43 (a 15, empatado com a 73, e chegou antes) e 73: também **50**.

### 3. No elevador
**Enunciado.** E no elevador, subindo primeiro, quanto anda com os mesmos pedidos?

**Resolução.** 58, 73 e 43: `5 + 15 + 30` dá **50**. As três empataram. Com três pedidos, a regra quase não importa.

## Avisos e esperas

### 4. Esperar dentro do aviso
**Enunciado.** O atendimento da interrupção chama uma função que espera o disco. O que há de errado?

**Resolução.** Ele **não pode dormir**: não é um processo, e tomou o lugar de um. Deve anotar e deixar a espera para a segunda parte.

### 5. Cem a mais por segundo
**Enunciado.** Chegam 1.000 pacotes por segundo, e o programa consome 900. Que área de espera basta?

**Resolução.** **Nenhuma.** Ela cresce 100 por segundo. Consuma mais depressa ou recuse na entrada.

### 6. A tecla e o bloco
**Enunciado.** Por que o teclado interrompe, e o disco copia direto para a memória?

**Resolução.** A tecla é um byte, de vez em quando. Um bloco são milhares: um aviso para cada byte tomaria o processador.

## Que camada foi?

### 7. A impressora trava
**Enunciado.** A impressora trava, e o programa também. O que está faltando?

**Resolução.** A **fila**. O programa está falando direto com ela.

### 8. Sem ejetar
**Enunciado.** "Tirei o pendrive sem ejetar, e o arquivo sumiu." Que camada estava com ele?

**Resolução.** A área de espera do sistema: o "gravado" era na **memória**. O [capítulo 6](/disciplinas/sistemas-operacionais/o-nome-nao-e-o-arquivo) mostra o `fsync`.
