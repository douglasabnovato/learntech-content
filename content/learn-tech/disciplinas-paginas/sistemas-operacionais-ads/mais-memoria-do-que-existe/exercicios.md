# Mais memória do que existe: exercícios resolvidos

O cenário é a memória do computador da associação, com páginas de 4.096 bytes. A mesa é a memória, e a estante é o disco.

## Achar a página

### 1. Na virada da página
**Enunciado.** Com páginas de 4.096 bytes, em que página estão os endereços 8.192 e 8.191? A primeira página é a 0.

**Resolução.** 8.192 ÷ 4.096 = 2, sem resto. O 8.191 é um a menos.

**Resposta:** **8.192 é o começo da página 2; 8.191 é o último da página 1**.

### 2. O endereço físico
**Enunciado.** A página 3 está no quadro 6, e o programa pede o byte 10 dessa página. Quadros e bytes também contam a partir do 0. Qual é o endereço físico?

**Resolução.** O quadro 6 começa em 6 × 4.096 = 24.576. Some o resto.

**Resposta:** **o endereço físico é 24.586: 24.576 + 10**.

### 3. O mesmo quadro
**Enunciado.** Dois programas têm a página 0 guardada no mesmo quadro, o 9. Isso é sempre um erro?

**Resolução.** A tabela de cada um pode apontar para o mesmo lugar, de propósito.

**Resposta:** **não: pode ser um trecho compartilhado, como uma biblioteca só de leitura**.

## Quem sai da mesa

### 4. Sai a mais antiga
**Enunciado.** Cabem duas páginas na mesa vazia. Os pedidos são 1, 2, 1, 3, 1. Quantas faltas há, se sai a que entrou primeiro?

**Resolução.** 1 e 2 faltam. O segundo 1 está na mesa. No 3, sai o 1, que entrou primeiro. E o último 1 falta de novo.

**Resposta:** **quatro faltas: 1, 2, 3 e 1 outra vez**.

### 5. Sai a parada há mais tempo
**Enunciado.** Os mesmos pedidos, 1, 2, 1, 3, 1, com dois lugares. Quantas faltas há, se sai a página parada há mais tempo?

**Resolução.** 1 e 2 faltam. O segundo 1 está na mesa. No 3, a parada há mais tempo é a 2. O último 1 continua na mesa.

**Resposta:** **três faltas: 1, 2 e 3**.

### 6. Sair sem gravar
**Enunciado.** Uma página que não foi alterada vai sair da memória. Por que isso é mais barato do que tirar uma alterada?

**Resolução.** A página alterada precisa ser gravada antes de sair, senão a mudança se perde.

**Resposta:** **porque já há uma cópia igual no disco: basta esquecer**.

## Entender os sinais

### 7. Falta ou erro?
**Enunciado.** O programa pediu uma página que é dele, mas está no disco. Outro pediu um endereço que não é dele. O sistema trata os dois casos igual?

**Resolução.** O primeiro é falta de página. O segundo é acesso proibido.

**Resposta:** **não: no primeiro, busca e continua; no segundo, encerra o programa**.

### 8. Só 200 MB livres
**Enunciado.** O comando `free -m` mostra 200 MB em “livre”, numa máquina de 8 GB. É hora de se preocupar?

**Resolução.** O sistema usa a memória parada para guardar cópias de arquivos, e devolve quando alguém pede.

**Resposta:** **ainda não: olhe a coluna “disponível”**.

### 9. Linha ou coluna
**Enunciado.** Uma tabela grande está guardada linha por linha. Por que percorrê-la por linhas costuma ser mais rápido do que por colunas?

**Resolução.** Vizinhos da mesma linha ficam juntos na memória. Descendo a coluna, cada passo pula uma linha inteira.

**Resposta:** **por linhas, muitos vizinhos caem na mesma página; por colunas, cada passo pode cair em outra**.
