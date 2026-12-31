# Você primeiro. Não, você primeiro: exercícios resolvidos

"A espera B" quer dizer: A só anda depois que B soltar algo.

## Há risco?

### 1. Uma fila de esperas
**Enunciado.** A espera B; B espera C; C não espera ninguém. Há impasse?

**Resolução.** Não. C termina, depois B, depois A.

### 2. Três trancas
**Enunciado.** Três linhas, três trancas: a 1 pega X e Y; a 2, Y e Z; a 3, Z e X. Pode travar?

**Resolução.** Pode: cada uma com a primeira na mão. Com a ordem X, Y, Z, a 3 pega X e depois Z, e o risco some.

### 3. Quatro bancadas
**Enunciado.** Quatro bancadas em círculo, com uma chave de aperto entre cada duas. Em cada uma há um conserto que pede duas chaves e pega primeiro a da esquerda. E então?

**Resolução.** Todas com uma chave, todas esperando. Numere as chaves e pegue a de menor número primeiro: uma delas começará pela direita, e o círculo se quebra.

## Evitar

### 4. Tudo de uma vez
**Enunciado.** Pegar todas as trancas de uma vez: que condição isso tira, e qual é o custo?

**Resolução.** A de segurar enquanto espera. O custo é prender coisas que só seriam usadas no fim.

### 5. A situação é segura?
**Enunciado.** Livre: 1 unidade. P tem 1 e pode pedir até 2. Q tem 3 e pode pedir até 6. A situação é segura?

**Resolução.** Não. P recebe 1, termina e devolve: há 2 livres. Q ainda pode pedir 3, e não há. Falta uma unidade para existir um final certo.

## No dia a dia

### 6. O banco cancelou
**Enunciado.** O banco de dados cancelou a sua transação por impasse. É um defeito do banco?

**Resolução.** Não: foi o conserto dele. Refaça a transação do começo, com limite de tentativas. Se for frequente, arrume a ordem.

### 7. Só esperar menos
**Enunciado.** Pôr um tempo máximo de espera em cada tranca resolve tudo?

**Resolução.** Tira o programa do buraco, e não a causa. Se todos desistem juntos e voltam juntos, travam de novo. Use com espera sorteada.

### 8. Duas vezes a mesma
**Enunciado.** Uma linha pega a mesma tranca duas vezes. O que pode acontecer?

**Resolução.** Ela espera por si mesma: um círculo de um só. Algumas trancas permitem; outras, não. Leia a documentação da sua.
