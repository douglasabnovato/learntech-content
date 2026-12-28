# Sim, não, e, ou: exercícios resolvidos

Nas luzes do placar, o tempo vale 1, a falta vale 2, a bola do A vale 4 e a prorrogação vale 8.

## Que porta resolve?

### 1. A roleta
**Enunciado.** A roleta da quadra só libera com crachá e também com a digital. Que porta faz isso?

**Resolução.** Falta um, não libera. Só há sim quando os dois são sim.

**Resposta:** a porta **E**: ela só dá 1 quando as duas entradas são 1.

### 2. As três janelas
**Enunciado.** Um aviso acende se alguma das três janelas estiver aberta. O sensor dá 1 quando a janela está fechada. Que porta usar?

**Resolução.** O aviso só fica apagado quando as três estão fechadas, ou seja, quando os três sensores dão 1. É o contrário do E.

**Resposta:** a porta **NÃO E**: ela só dá 0 quando todas as entradas são 1.

### 3. Apagar a luz da quadra
**Enunciado.** Pode apagar a luz quando não há jogo nem treino. Que porta diz "pode apagar"?

**Resolução.** Se há jogo, não pode. Se há treino, também não. Só sobra o caso em que os dois são 0.

**Resposta:** a porta **NÃO OU**: ela só dá 1 quando as duas entradas são 0.

### 4. Os dois árbitros
**Enunciado.** Dois árbitros marcam, cada um, se houve falta. A mesa é chamada quando eles discordam. Que porta chama a mesa?

**Resolução.** Discordar é um dizer 1 e o outro dizer 0, em qualquer ordem.

**Resposta:** a porta **OU exclusivo (XOR)**. Para "os dois concordam", seria a XNOR.

## Contas com máscara

### 5. Coluna por coluna
**Enunciado.** Faça, bit a bit, `1010` E `0011`. Depois, `1010` XOR `0011`.

**Resolução.** Compare coluna por coluna. No E, só a terceira coluna tem 1 nos dois. No XOR, dão 1 as colunas em que eles são diferentes: a primeira e a quarta.

**Resposta:** o E dá **`0010`**, e o XOR dá **`1001`**.

### 6. Limpar metade do byte
**Enunciado.** Que máscara, usada com E, limpa os quatro bits da esquerda de um byte e deixa os outros como estão?

**Resolução.** E com 0 dá 0, e E com 1 não muda. Ponha 0 no que quer limpar e 1 no que quer manter.

**Resposta:** a máscara **`00001111`**, que em hexadecimal é `0F`.

### 7. O byte vale 13
**Enunciado.** O placar guarda as luzes no número 13. Quais dos avisos estão acesos agora?

**Resolução.** Separe em potências de 2: 13 = 8 + 4 + 1. O 2, que é a falta, ficou de fora.

**Resposta:** **prorrogação, bola do A e tempo** estão acesos. A falta está apagada.

## Cuidado e economia

### 8. Faltou uma barra
**Enunciado.** No código das luzes, alguém escreveu `luzes = TEMPO` no lugar de `luzes |= TEMPO`. O que acontece?

**Resolução.** O `|=` junta o bit do tempo com os que já estavam lá. O `=` põe o número 1 no lugar de tudo.

**Resposta:** **todas as outras luzes apagam**, e só o tempo fica aceso.

### 9. Quantas NÃO E?
**Enunciado.** Usando só portas NÃO E, de duas entradas, quantas bastam para fazer um OU? E um XOR, com a receita do capítulo?

**Resolução.** No OU, uma porta nega o A, outra nega o B, e a terceira junta. No XOR, a primeira junta A e B, duas comparam o resultado com cada um, e a quarta fecha.

**Resposta:** **3 para o OU e 4 para o XOR**, todas iguais.
