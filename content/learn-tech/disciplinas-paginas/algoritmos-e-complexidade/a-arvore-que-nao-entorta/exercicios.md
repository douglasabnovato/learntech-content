# A árvore que não entorta: exercícios resolvidos

A altura é quantos nós há no caminho mais comprido, do topo até embaixo. O balanço é a altura da direita menos a da esquerda. Numa AVL, ele só pode ser −1, 0 ou 1, em todos os nós.

## Girar

### 1. Dez, vinte, trinta
**Enunciado.** Insira 10, 20 e 30, nesta ordem, numa AVL vazia. Quem fica no topo, e com quantos giros?

**Resolução.** Depois do 30, o balanço do 10 vai a 2. Os três estão em linha, e o do meio sobe.

**Resposta:** o **20**, com um giro só.

### 2. Trinta, dez, vinte
**Enunciado.** Agora insira 30, 10 e 20, nesta ordem, numa AVL vazia. Quem fica no topo, e com quantos giros?

**Resolução.** O 10 desce à esquerda do 30, e o 20, à direita do 10. Os três fazem um joelho. O 20 sobe uma vez, para ficarem em linha, e outra, para o topo.

**Resposta:** o **20** também, mas com dois giros.

### 3. O balanço de um nó
**Enunciado.** Um nó tem altura 3 do lado esquerdo e altura 1 do lado direito. Qual é o balanço dele, e o que isso quer dizer?

**Resolução.** É a direita menos a esquerda: 1 − 3. O resultado passou do limite, que é −1.

**Resposta:** o balanço é **−2**: o nó está desregulado e pede conserto, com um ou dois giros.

### 4. O giro põe algo fora do lugar?
**Enunciado.** Um giro pode deixar algum valor do lado errado da árvore?

**Resolução.** O único ramo que muda de pai está entre os dois nós que giraram: é maior que um e menor que o outro. Depois do giro, continua entre eles.

**Resposta:** **não**. A ordem da esquerda para a direita não muda.

### 5. Continuar subindo?
**Enunciado.** Depois do conserto que se faz numa inserção, é preciso continuar consertando os nós de cima?

**Resolução.** A inserção tinha aumentado a altura daquele pedaço em um. O conserto devolve a altura de antes, e os de cima nem percebem.

**Resposta:** **não**, na inserção. Na remoção, pode ser preciso continuar.

## A regra e a promessa

### 6. Altura mínima basta?
**Enunciado.** Uma árvore de quatro nós tem o 4 no topo, o 2 à esquerda, e o 1 e o 3 embaixo do 2. A altura é 3, a menor possível para quatro nós. Ela é uma AVL?

**Resolução.** O lado esquerdo do 4 tem altura 2, e o direito, 0. O balanço do topo é 0 − 2 = −2.

**Resposta:** **não**. Confira a regra em cada nó, e não só a altura total.

### 7. A mais magra de altura cinco
**Enunciado.** Quantos nós, no mínimo, tem uma AVL de altura 5? Comece pelas alturas 1 e 2, que pedem 1 e 2 nós.

**Resolução.** A mais magra tem uma raiz, a mais magra uma altura abaixo e a mais magra duas alturas abaixo. Altura 3: 1 + 2 + 1 = 4. Altura 4: 1 + 4 + 2 = 7. Altura 5: 1 + 7 + 4.

**Resposta:** são **12 nós**, no mínimo, para altura 5.

### 8. Por que guardar a altura
**Enunciado.** Cada nó da AVL guarda a própria altura. Por que não medir de novo a cada inserção?

**Resolução.** Medir a altura do topo visita todos os nós de baixo. Seriam n passos por inserção, em vez dos poucos do caminho.

**Resposta:** para **não percorrer a árvore toda**: assim, a inserção continua na casa de log n.

### 9. Carga à noite, busca de dia
**Enunciado.** Um sistema recebe todos os dados à noite e, de dia, só faz buscas. Ele precisa de uma AVL?

**Resolução.** A AVL se paga quando entradas e buscas se misturam. Aqui, a lista fica parada o dia inteiro.

**Resposta:** **não precisa**. Uma lista em ordem, com busca pela metade, resolve com menos código.
