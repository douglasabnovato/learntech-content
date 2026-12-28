# Não espere na porta: exercícios resolvidos

Primeiro calcule quanto cabe no cano. Depois compare com o que o programa manda.

## Quanto cabe no cano

### 1. Bytes no cano
**Enunciado.** Uma linha tem 10 megabits por segundo e ida e volta de 80 ms. Quantos bytes cabem no cano?

**Resolução.** A conta é 10.000.000 × 0,08 ÷ 8 = **100.000** bytes.

### 2. Metade da linha
**Enunciado.** Com janela de 50.000 bytes nessa linha, qual é o máximo?

**Resolução.** 50.000 a cada 80 ms: 625.000 bytes por segundo, ou **5** megabits. Metade.

## Um por vez ou vários

### 3. Duzentos pedidos
**Enunciado.** Duzentos pedidos, um de cada vez, a 40 ms. Quanto demora? E de dez em dez?

**Resolução.** Um por vez, são 8 segundos. De dez em dez, **0,8**.

### 4. O primeiro se perde
**Enunciado.** Janela de 4, "volta tudo", e o primeiro se perde. Quantos pacotes da leva se repetem?

**Resolução.** Os quatro: quem recebe joga fora os que vieram depois.

## Quem segura quem

### 5. Cabem zero bytes
**Enunciado.** Quem recebe avisa que cabem zero bytes. A rede está com defeito?

**Resolução.** Não. O programa de lá não está lendo. O problema está nele.

### 6. TCP ou UDP
**Enunciado.** TCP ou UDP? Baixar um arquivo; voz ao vivo; pergunta curta ao DNS.

**Resolução.** TCP; UDP; em geral UDP: uma pergunta, uma resposta, e se repete se faltar.

### 7. O dobro da velocidade
**Enunciado.** Dobrar a velocidade da linha dobra a cópia de um pacote por vez?

**Resolução.** Quase nada: o tempo está na espera. De 30,12 ms por pacote passa a 30,06.

### 8. Uma janela enorme
**Enunciado.** Por que não usar logo uma janela enorme em toda conexão?

**Resolução.** Ela pode encher quem recebe ou a rede no meio do caminho. Aí os pacotes se perdem, e tudo fica pior.
