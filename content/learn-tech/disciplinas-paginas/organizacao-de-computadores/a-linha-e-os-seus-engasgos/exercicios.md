# A linha de montagem e os seus engasgos: exercícios resolvidos

A linha tem cinco etapas. Sem nenhuma parada, são tantos ciclos quantas instruções, mais 4.

## Contar ciclos

### 1. Sem dependência
**Enunciado.** Dez instruções entram na linha, sem nenhuma dependência entre elas. Quantos ciclos?

**Resolução.** Sem nenhuma parada, são 10 + 4 = 14 ciclos.

### 2. Quantas esperas?
**Enunciado.** Sem atalho, um `add` grava `$t1`, e a instrução seguinte lê `$t1`. Quantas esperas?

**Resolução.** Duas. Se houver uma instrução independente no meio, uma. Com duas no meio, nenhuma.

### 3. Depois do `lw`
**Enunciado.** Por que o atalho não resolve o `lw` seguido de uso?

**Resolução.** A conta da segunda acontece no mesmo ciclo em que a memória ainda está respondendo. O fio não leva um valor que não existe.

## Desvios e etapas

### 4. As duas apostas
**Enunciado.** O laço roda 100 vezes. Quanto se perde apostando "não desvia"? E "desvia"?

**Resolução.** "Não desvia": erra 99, e perde 198 ciclos. "Desvia": erra só a saída, e perde 2.

### 5. Encurtar uma etapa só
**Enunciado.** Dá para tirar 50 picossegundos de uma etapa só. Em qual vale a pena, e qual é o novo ciclo?

**Resolução.** Na de memória, a maior: de 300 para 250. O ciclo cai para 250. Em qualquer outra, continuaria em 300.

### 6. A média da soma
**Enunciado.** Qual é a média de ciclos por instrução da soma de 5 até 1, com atalho?

**Resolução.** 30 ÷ 18 = 1,67. Num laço longo, tende a 5 ciclos para 3 instruções: 1,67 também.

## Ordem e filas

### 7. Pode trocar?
**Enunciado.** Pode trocar o `sw` com o `add` anterior no exemplo do vetor?

**Resolução.** Não: ele grava o t1 que o `add` calcula. A ordem só muda quando ninguém depende.

### 8. A fila da equipe
**Enunciado.** A sua equipe revisa, testa e publica. A revisão leva 3 dias; o resto, 1. Contratar mais gente para testar ajuda?

**Resolução.** Não. A fila anda no ritmo da revisão. É a etapa maior.
