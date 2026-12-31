# O mesmo laço, dezesseis vezes mais faltas: exercícios resolvidos

A cache do exemplo tem 16 blocos de 64 bytes, e cada bloco tem um lugar só.

## Contas da cache

### 1. O tempo médio
**Enunciado.** Qual é o tempo médio, com acerto de 2 ciclos, falta de mais 50 e 4% de faltas?

**Resolução.** 2 + 0,04 × 50 = 4 ciclos.

### 2. Onde fica o 5.000?
**Enunciado.** A cache tem 16 blocos de 64 bytes. Onde fica o endereço 5.000?

**Resolução.** Bloco: 5.000 ÷ 64 = 78, e sobram 8. Lugar: resto de 78 por 16 = 14. É o byte 8 do bloco 78.

### 3. Quem briga com o 0?
**Enunciado.** Quais endereços disputam o mesmo lugar com o endereço 0 nessa cache?

**Resolução.** Os blocos 16, 32, 48…: os endereços de 1.024 em 1.024, e os vizinhos dentro do bloco.

## Escolhas

### 4. Bloco maior é melhor?
**Enunciado.** Aumentar o tamanho do bloco da cache é sempre uma boa troca?

**Resolução.** Não. Traz mais vizinhos, mas cabem menos blocos, e cada falta demora mais. Se o programa pula, os vizinhos são carregados à toa.

### 5. A segunda leitura
**Enunciado.** Um vetor de 1.000 números lido duas vezes, e uma cache de 1.024 bytes. A segunda leitura acerta?

**Resolução.** São 4.000 bytes: não cabem. Ao chegar ao fim, o começo já saiu. A segunda leitura tem as mesmas faltas da primeira. Processe em pedaços que cabem.

## Memória virtual

### 6. Página e posição
**Enunciado.** Com páginas de 4.096 bytes, em que página e em que posição está o endereço 5.000?

**Resolução.** Ele está na página 1, na posição 904: 5.000 − 4.096 = 904.

### 7. O mesmo endereço
**Enunciado.** Dois programas usam o endereço 10.000. Um estraga o dado do outro?

**Resolução.** Não: cada um tem a sua tabela, e a página 2 de um está em outro quadro.

### 8. O disco sem parar
**Enunciado.** O computador ficou lentíssimo, com o disco trabalhando sem parar e a memória cheia. O que é?

**Resolução.** Troca de páginas. Feche programas, ou ponha mais memória. Processador mais rápido não ajuda: ele está esperando.
