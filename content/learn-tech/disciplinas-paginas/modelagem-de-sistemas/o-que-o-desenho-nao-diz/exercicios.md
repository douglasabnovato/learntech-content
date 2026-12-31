# O que o desenho não diz: exercícios resolvidos

A foto com os aluguéis L1 a L4 e as três regras são as do resumo.

## Quantidades

### 1. Aluguel sem cliente
**Enunciado.** Um aluguel sem cliente passa na conferência das quantidades?

**Resolução.** Não: o lado do cliente pede exatamente 1.

### 2. Cliente sem aluguel
**Enunciado.** Um cliente sem nenhum aluguel passa na conferência das quantidades?

**Resolução.** Passa. O lado do aluguel aceita 0 ou mais.

## Horários e começo

### 3. Volta às 11, saída às 11
**Enunciado.** L1 vai das 9 às 11, e um novo começa às 11, com a mesma bicicleta. Os dois se cruzam?

**Resolução.** Não, pela regra do programa: a volta às 11 libera às 11.

### 4. O ovo e a galinha
**Enunciado.** "Todo departamento tem um chefe, e todo chefe é de um departamento", os dois obrigatórios. Qual é o problema?

**Resolução.** Quem se cria primeiro? Um lado precisa aceitar zero, ou os dois nascem no mesmo passo.

## Onde mora a regra?

### 5. Onde mora a nota?
**Enunciado.** Aluno e Disciplina têm a nota entre eles. Onde ela mora?

**Resolução.** Na ligação entre os dois, que vira a classe **Matrícula**.

### 6. No máximo três
**Enunciado.** "Um cliente tem no máximo 3 aluguéis abertos." Isso cabe na ponta da ligação?

**Resolução.** Não: `0..3` limitaria também os antigos. É regra ao lado.

## Consertar

### 7. A menor correção
**Enunciado.** Corrija a foto do resumo para que nenhuma regra quebre, mudando o mínimo.

**Resolução.** Por exemplo: L2 passa para uma bicicleta B3, e a volta de L4 vira 16. L3 continua aberto, sozinho em B1.

### 8. Sempre ou no fim?
**Enunciado.** A regra vale a todo instante ou só no fim da operação?

**Resolução.** No fim. Durante a troca de uma bicicleta por outra, ela pode falhar por um instante, desde que ninguém veja.
