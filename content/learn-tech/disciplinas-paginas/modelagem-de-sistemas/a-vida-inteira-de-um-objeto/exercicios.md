# A vida inteira de um objeto: exercícios resolvidos

As duas versões da bicicleta são as do resumo.

## Os quatro defeitos

### 1. O fim é o fim
**Enunciado.** Na versão corrigida, por que `aposentada` não é "sem saída"?

**Resolução.** Porque ela foi declarada como fim da vida.

### 2. Até cem e acima
**Enunciado.** As condições são "valor até 100" e "valor acima de 100". Há buraco?

**Resolução.** Não: o 100 está na primeira, e nada fica de fora.

### 3. Até cem e a partir
**Enunciado.** As condições são "valor até 100" e "valor a partir de 100". Qual é o defeito?

**Resolução.** É ambíguo no 100: as duas setas servem.

## Contar combinações

### 4. Três condições
**Enunciado.** Um acontecimento tem três condições de sim ou não. Quantas combinações é preciso testar?

**Resolução.** São 2 × 2 × 2 = **8** combinações.

### 5. Dezesseis casas
**Enunciado.** A versão corrigida tem 4 estados e 4 acontecimentos. Quantas casas tem a tabela?

**Resolução.** 16. Com seta, só **4** pares: alugar, devolver, consertar e condenar. As outras 12 são proibições.

## Consertar e completar

### 6. A bicicleta reservada
**Enunciado.** Conserte o estado `reservada` da primeira versão. Quais são as saídas?

**Resolução.** Ou se acrescenta `livre`, "reservar", `reservada`, e também o cancelamento, ou se apaga o estado.

### 7. Depois de 24 horas
**Enunciado.** Uma seta diz "depois de 24 horas, cancelar". Que acontecimento é esse?

**Resolução.** O tempo: na UML, um evento de tempo, `after(24 h)`. É legítimo, e alguém precisa verificá-lo: uma tarefa agendada.

### 8. Sem defeito nenhum
**Enunciado.** O desenho não tem nenhum dos quatro defeitos. Ele está certo?

**Resolução.** Está bem formado. Se a loja não aposenta na revisão, continua errado. Isso, só o dono diz.
