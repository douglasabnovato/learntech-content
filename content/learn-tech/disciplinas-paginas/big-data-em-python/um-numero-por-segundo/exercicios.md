# Um número por segundo: exercícios resolvidos

A hora do evento, a espera e o que fazer quando ninguém manda nada.

## A janela certa

### 1. Feita às 10h09, chegou às 10h21
**Enunciado.** Uma leitura foi feita às 10h09 e chegou às 10h21. As janelas são de dez minutos. Em qual delas entra?

**Resolução.** A água passou às 10h09. A demora foi da mensagem.

**Resposta:** **na das 10h00 às 10h10**, porque vale a hora do evento.

### 2. Quando a janela fecha
**Enunciado.** A espera é de cinco minutos. Quando fecha a janela das 10h00 às 10h10, no programa do capítulo?

**Resolução.** O programa olha o maior horário de evento que já viu. A janela termina às 10h10, e mais cinco dá 10h15.

**Resposta:** **quando chegar uma leitura das 10h15 ou mais tarde**. O relógio dele anda com os eventos.

### 3. Silêncio total
**Enunciado.** E se, no programa do capítulo, nenhuma leitura nova chegar? O que acontece com a janela aberta?

**Resolução.** O relógio dele só anda quando chega um evento mais novo. Sem evento, ele para.

**Resposta:** **a janela não fecha**. É preciso um aviso separado para o silêncio.

### 4. O relógio adiantado
**Enunciado.** Um medidor está com o relógio um dia adiantado. Que estrago uma leitura dele causa?

**Resolução.** Ela vira o maior horário já visto. A marca d'água salta um dia, e todas as janelas de hoje fecham.

**Resposta:** **fecha janelas antes da hora**, e as leituras boas passam a chegar tarde. Recuse eventos do futuro.

## Repetidas e filas

### 5. A chave que joga fora demais
**Enunciado.** Para achar repetidas, alguém usou só o número da casa como chave. Que erro isso causa?

**Resolução.** A casa manda uma leitura boa a cada quinze minutos. Todas têm o mesmo número de casa.

**Resposta:** **a segunda leitura boa seria descartada**. A chave é a casa e a hora do evento.

### 6. A fila que não para de crescer
**Enunciado.** Chegam 500 mensagens por segundo, e o programa trata 400. De quanto é a fila depois de uma hora?

**Resolução.** Sobram 100 por segundo, e uma hora tem 3.600 segundos. 100 × 3.600.

**Resposta:** **360.000 mensagens**. E continua crescendo enquanto entrar mais do que sai.

## Fluxo ou lote

### 7. A conta do mês
**Enunciado.** A conta de água sai uma vez por mês. Precisa ser calculada em fluxo?

**Resolução.** O prazo é de dias, e a conta precisa estar completa, com os atrasados.

**Resposta:** **não, basta um lote**. Fluxo é para quando esperar custa caro.

### 8. Dois totais para o mesmo dia
**Enunciado.** O fluxo somou 98.000 litros no dia. O lote, refeito à noite, deu 100.000. Qual dos dois está errado?

**Resolução.** O lote viu tudo o que chegou. O fluxo fechou janelas no meio do caminho. A diferença é de 2.000 litros, ou 2%.

**Resposta:** **talvez nenhum**. Some os litros das leituras que chegaram tarde e veja se dão os 2.000.

### 9. O ônibus que não aparece
**Enunciado.** Um aplicativo mostra "nenhum ônibus na linha" quando o sinal dos ônibus cai. Que defeito ele esconde de quem espera no ponto?

**Resolução.** "Não há ônibus" e "não recebi a posição" aparecem iguais. Quem lê a primeira vai embora a pé.

**Resposta:** **a queda do próprio sinal**. A tela devia dizer "sem notícia desde", com a hora do último dado.
