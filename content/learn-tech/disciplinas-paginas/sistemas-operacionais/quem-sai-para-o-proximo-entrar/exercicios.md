# Quem sai para o próximo entrar: exercícios resolvidos

Uma falta é um pedido de página que não está na memória.

## Contar faltas

### 1. Cinco pedidos
**Enunciado.** Conte as faltas da fila com os pedidos `1 2 1 3 1` e 2 quadros.

**Resolução.** 1 falta, 2 falta, 1 está, 3 falta e tira o 1, 1 falta. São **4**. A menos recente tiraria o 2: **3**.

### 2. Quadros à vontade
**Enunciado.** Com quadros à vontade, quantas faltas há no primeiro exemplo do capítulo?

**Resolução.** Cinco: uma por página diferente. Essas ninguém evita sem adivinhar.

### 3. Para que serve o futuro
**Enunciado.** Por que a política do futuro serve, se ela não existe?

**Resolução.** Como régua. Se a sua política dá 8 e o futuro dá 7, há pouco a ganhar trocando de política. Melhor pôr mais memória.

## Por dentro da regra

### 4. Todos os sinais ligados
**Enunciado.** Todos os sinais estão ligados. O que faz a segunda chance?

**Resolução.** Dá uma volta desligando todos e tira a primeira. Vira a fila comum.

### 5. A página mudada
**Enunciado.** Tirar da memória uma página que foi mudada custa mais?

**Resolução.** Sim: primeiro é preciso gravá-la no disco. Por isso os sistemas preferem tirar as que não mudaram.

## Tempo e tamanho

### 6. Uma em cem mil
**Enunciado.** Acesso normal: 100 nanossegundos. Falta: 10 milissegundos. Com uma falta a cada 100 mil acessos, qual é a média?

**Resolução.** 100 + 10.000.000 ÷ 100.000 = **200** nanossegundos. Uma falta em cem mil dobra o tempo.

### 7. Mil e cem itens
**Enunciado.** A sua cache tem 1.000 lugares, e um laço percorre 1.100 itens, sempre na mesma ordem. Qual é a taxa de acerto com a menos recente?

**Resolução.** Zero. É o caso da volta. Aumente para 1.100, ou não deixe esse laço usar a cache.

### 8. Trocar o processador
**Enunciado.** Um programa novo tornou todos lentos. Trocar o processador ajuda?

**Resolução.** Não, se o problema é troca de páginas. O processador está esperando o disco. Mais memória, ou menos programas.
