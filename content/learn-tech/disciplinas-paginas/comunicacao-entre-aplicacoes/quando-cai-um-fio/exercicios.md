# Quando cai um fio: exercícios resolvidos

Desenhe a rede num papel e risque os cabos. A pousada tem uma recepção e quatro chalés, numerados de 1 a 4.

## Riscar um cabo

### 1. O corte na fila
**Enunciado.** Os chalés estão em fila: a recepção liga no 1, o 1 no 2, e assim por diante. Cortou-se o cabo entre o 2 e o 3. Quem fica sem rede?

**Resolução.** O 1 e o 2 ainda têm caminho até a recepção. Do corte em diante, não há outro caminho.

**Resposta:** **os chalés 3 e 4** ficam sem rede.

### 2. A mesa 7
**Enunciado.** Um escritório tem 20 mesas, cada uma com o seu cabo até o centro. O cabo da mesa 7 quebrou. Quem para?

**Resolução.** É uma estrela. Nenhuma outra mesa usa aquele cabo.

**Resposta:** **só a mesa 7** para. E já se sabe que cabo olhar.

### 3. O centro queimou
**Enunciado.** No mesmo escritório de 20 mesas, quem queimou foi o comutador, no centro. Quem para?

**Resolução.** Os cabos estão inteiros. Mas todos os caminhos passavam por ele.

**Resposta:** **as 20 mesas** param. O centro é o ponto fraco da estrela.

### 4. Dois cortes no anel
**Enunciado.** Um anel aguenta um corte. O que acontece quando dois cabos são cortados?

**Resolução.** Com um corte, dá para ir pelo outro lado. Com dois, sobram dois pedaços sem ligação entre si.

**Resposta:** **a rede se parte em dois pedaços**. Só continua quem ficou no pedaço da recepção.

## Desenhar melhor

### 5. Seis pontos, todos com todos
**Enunciado.** Quantos cabos tem uma malha completa com 6 pontos?

**Resolução.** Cada ponto se liga a outros 5: 6 × 5 = 30. Cada cabo foi contado duas vezes, uma em cada ponta: 30 ÷ 2.

**Resposta:** **15 cabos**, contra 5 numa estrela que usa um dos pontos como centro.

### 6. Um cabo a mais
**Enunciado.** A pousada está em fila e só tem dinheiro para mais um cabo. Onde ele ajuda mais?

**Resolução.** O chalé 4 é o que mais depende dos outros. Um cabo dele até a recepção fecha a volta. Num comutador comum, esse laço derruba a rede: por isso a proteção vem antes do cabo.

**Resposta:** **do último chalé à recepção**: a fila vira anel. Ligue a proteção contra laços antes de ligar o cabo. Passando de 100 metros, use fibra.

### 7. Dois cabos para garantir
**Enunciado.** Alguém ligou dois comutadores com dois cabos, “para garantir”. É uma boa ideia?

**Resolução.** Dois caminhos formam um laço. Sem proteção, o aviso a todos roda sem parar e enche a rede.

**Resposta:** **só com a configuração certa**: a proteção contra laços, ou os dois cabos juntos num só caminho lógico.

## Que alcance tem?

### 8. O fone sem fio
**Enunciado.** Um fone sem fio está ligado ao telefone, no bolso da mesma pessoa. Que nome tem uma rede desse alcance?

**Resolução.** O alcance é o de uma pessoa, menor que o de uma casa.

**Resposta:** **PAN**, a rede de uma pessoa só.

### 9. Duas filiais
**Enunciado.** Duas filiais, em estados diferentes, são ligadas por uma operadora. Essa ligação é LAN ou WAN?

**Resolução.** Ela atravessa estados, e o cabo é alugado. Dentro de cada filial, os cabos são da empresa.

**Resposta:** **a ligação entre elas é WAN**. Dentro de cada filial, há uma LAN.
