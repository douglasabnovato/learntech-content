# Onde cabe?: exercícios resolvidos

O cenário é a memória do computador da associação, dividida entre vários programas.

## O endereço e a área

### 1. Dentro e fora
**Enunciado.** Um programa tem base 30.000 e limite 5.000. Para onde vão os endereços 4.999 e 5.000 dele?

**Resolução.** Os endereços válidos vão de 0 a 4.999. O verdadeiro é a base mais o endereço.

**Resposta:** **o 4.999 vai para 34.999; o 5.000 dá erro, porque está fora da área**.

### 2. O 275 de cada um
**Enunciado.** Dois programas leem o endereço 275. Um pode encontrar ali o dado do outro, com a tradução funcionando?

**Resolução.** Cada 275 é somado à base do seu programa, e as bases são diferentes.

**Resposta:** **não: o mesmo número leva a lugares diferentes**.

### 3. Pilha cheia, memória vazia
**Enunciado.** Um programa parou por falta de pilha, com 6 GB de memória livre na máquina. Como isso é possível?

**Resolução.** A pilha tem um limite só dela, que não cresce com a memória da máquina.

**Resposta:** **a pilha tem um limite próprio, bem menor; procure uma função que se chama sem parar**.

## Buracos e sobras

### 4. Um pedido de 55
**Enunciado.** Os buracos livres são de 40, 100 e 60, nessa ordem. Chega um pedido de 55. Qual buraco cada regra escolhe: primeiro, melhor e pior?

**Resolução.** O de 40 não serve. Restam o de 100, que vem antes e é o maior, e o de 60, que é o mais justo.

**Resposta:** **primeiro: 100; melhor: 60; pior: 100**.

### 5. Setenta e cinco livres
**Enunciado.** Há buracos de 30, 20 e 25, separados. Um pedido de 50 não entrou. O que houve?

**Resolução.** A soma é 75, mais do que o pedido. Mas nenhum pedaço, sozinho, chega a 50.

**Resposta:** **fragmentação externa: há espaço no total, mas não junto**.

### 6. Dois vizinhos livres
**Enunciado.** Um bloco livre de 5 fica ao lado de outro bloco livre de 5. O que a lista de livres deve registrar?

**Resolução.** Se ficarem separados na lista, um pedido de 8 será recusado sem motivo.

**Resposta:** **um bloco só, de 10: os vizinhos se juntam**.

## Páginas e escolha

### 7. Vinte mil bytes
**Enunciado.** A página tem 4.096 bytes, e o programa pede 20.000. Quantas páginas ele recebe, e quanto sobra na última?

**Resolução.** Quatro páginas dão 16.384, e falta. Cinco dão 20.480.

**Resposta:** **cinco páginas, com 480 bytes de sobra**.

### 8. Página de um byte
**Enunciado.** Se a sobra fica dentro da última página, por que não usar páginas de 1 byte e acabar com ela?

**Resolução.** Para cada página, a tabela guarda onde ela está.

**Resposta:** **porque a tabela ficaria maior do que os próprios dados**.

### 9. A regra do seu programa
**Enunciado.** Você precisa escolher entre primeiro, melhor e pior para guardar blocos no seu programa. Como decidir?

**Resolução.** Nenhuma vence sempre: depende dos tamanhos e da ordem dos pedidos.

**Resposta:** **meça com os seus pedidos; sem medida, “o primeiro que serve” é simples e rápido**.
