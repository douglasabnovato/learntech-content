# Um programa, muitos processos: exercícios resolvidos

O cenário é o programa de cadastro da associação, aberto por várias pessoas ao mesmo tempo.

## Programa, processo e situação

### 1. Três cadastros abertos
**Enunciado.** Três pessoas abriram o mesmo programa de cadastro, que está gravado uma vez no disco. Quantos programas e quantos processos há?

**Resolução.** O programa é o arquivo gravado. Cada vez que ele é aberto nasce um processo, com a sua memória.

**Resposta:** **um programa e três processos**, neste cadastro. Há programas, como navegadores, que criam vários por conta própria.

### 2. Mais processador ajuda?
**Enunciado.** Um processo está bloqueado, esperando o disco responder. Dar a ele mais tempo de processador adianta alguma coisa?

**Resolução.** Quem está bloqueado não disputa o processador. Falta algo de fora.

**Resposta:** **não: o que ajuda é o disco responder antes**.

### 3. A passagem que falta
**Enunciado.** No desenho das situações, não há seta de “pronto” para “bloqueado”. Por que essa passagem não existe?

**Resolução.** Para ficar bloqueado, é preciso ter pedido alguma coisa. E só pede quem está com o processador.

**Resposta:** **porque, para pedir e esperar, ele precisa estar executando**.

## Pai, filho e resposta

### 4. A variável do filho
**Enunciado.** Um processo criou um filho, e o filho apagou o conteúdo de uma variável. O pai perdeu esse valor?

**Resolução.** O filho recebeu uma cópia da memória. O que ele muda, muda na cópia.

**Resposta:** **não: cada um tem a sua memória**.

### 5. O arquivo do filho
**Enunciado.** O mesmo filho apagou um arquivo que os dois usavam. Agora, o pai perdeu esse arquivo?

**Resolução.** O arquivo não está na memória de nenhum dos dois. Está no disco.

**Resposta:** **sim, para quem for abri-lo de novo: o disco é o mesmo**. No Linux, se o pai já estava com ele aberto, ainda o lê até fechar.

### 6. Trezentos zumbis
**Enunciado.** A lista de processos mostra 300 zumbis, todos filhos do mesmo pai. De quem é o defeito: dos filhos ou do pai?

**Resolução.** O zumbi é um filho que terminou e deixou a resposta. A linha some quando o pai a lê.

**Resposta:** **do pai, que criou os filhos e nunca leu as respostas**.

## Escolher e calcular

### 7. O uso do processador
**Enunciado.** Cada programa passa metade do tempo esperando, e há três na memória. Pela conta 1 − pⁿ, qual é o uso do processador?

**Resolução.** Aqui p = 0,5 e n = 3. A chance de os três esperarem juntos é 0,5 × 0,5 × 0,5 = 0,125.

**Resposta:** **1 − 0,125 = 0,875, ou 87,5%**. É uma estimativa: supõe que um não atrapalha o outro.

### 8. A tela congelada
**Enunciado.** Um relatório pesado usa dados que já estão na memória e congela a tela. Basta uma linha de execução separada, ou é preciso outro processo?

**Resolução.** O que se quer é tirar o peso da linha que cuida da tela. A linha nova enxerga a mesma memória.

**Resposta:** **a linha basta, e já tem os dados à mão**. O processo protege mais, mas é preciso mandar os dados a ele.

### 9. Terminou com 3
**Enunciado.** Um comando terminou, e o número de saída dele foi 3. O que isso costuma querer dizer?

**Resolução.** Zero quer dizer “deu certo”. O sentido dos outros números é escolha de quem fez o programa.

**Resposta:** **que não foi o “deu certo” de costume; o que o 3 quer dizer está no manual do programa**. No `grep`, por exemplo, 1 só quer dizer “não achei”.
