# Achar o que se repete e escrever o passo a passo: exercícios resolvidos

Do caso para a regra, e a regra nas pontas.

## A regra que se repete

### 1. Continue a fila
**Enunciado.** A fila é 3, 6, 12, 24. Qual é o próximo número, e qual é a regra?

**Resolução.** Cada número é o dobro do anterior. Só com 3 e 6, “some 3” também serviria.

**Resposta:** **48, porque cada um é o dobro do anterior**. Desconfie de regra tirada de dois casos.

### 2. A escada com seis
**Enunciado.** Os apartamentos 11, 12, 21, 22, 31 e 32 limpam a escada, uma semana cada, nessa ordem, a começar pelo primeiro da lista na primeira semana. Quem limpa na semana 38?

**Resolução.** 38 = 6 × 6 + 2. O resto é 2: segundo da lista.

**Resposta:** **o apartamento 12, o segundo da lista**. Se o resto fosse zero, seria o último.

### 3. Cem dias depois
**Enunciado.** Hoje é terça-feira. Que dia da semana será daqui a 100 dias?

**Resolução.** A semana repete a cada 7. 100 = 14 × 7 + 2. Dois dias depois de terça.

**Resposta:** **quinta-feira: só o resto 2 importa**. As 14 semanas inteiras não mudam o dia.

## Escrever e testar

### 4. A maior nota
**Enunciado.** Escreva os passos para achar a maior nota de uma lista, olhando uma nota por vez.

**Resolução.** Guarde a primeira como “maior”. Olhe as outras, uma por uma. Se a da vez for maior que a guardada, troque.

**Resposta:** **no fim, a resposta é a nota guardada**. Só se olha cada nota uma vez.

### 5. Teste de mesa
**Enunciado.** Siga estes passos com as notas 6, 9, 4 e 9: guarde a primeira; troque sempre que vier uma maior. O que fica guardado, e o que falta prever?

**Resolução.** Guarda 6. Vem 9: troca. Vem 4: não. Vem 9: não é maior que 9, não troca.

**Resposta:** **fica o 9, e falta prever a lista vazia**. Sem notas, não há primeira para guardar.

### 6. Embaralhar até dar certo
**Enunciado.** “Embaralhe as cartas e veja se ficaram em ordem; se não, repita.” É um bom jeito de ordenar 10 cartas diferentes?

**Resolução.** São 10 × 9 × 8 × … × 1 = 3.628.800 ordens possíveis, e só uma serve.

**Resposta:** **não: pode dar sorte, mas nada garante quando termina**. Um algoritmo precisa ter fim.

## Jogar metade fora

### 7. De 1 a 100
**Enunciado.** Penso num número de 1 a 100 e respondo “maior” ou “menor”. Perguntando sempre o do meio, quantas tentativas bastam?

**Resolução.** Cada resposta joga fora pelo menos metade. No pior caso sobram 100, 50, 25, 12, 6, 3 e 1: são sete perguntas.

**Resposta:** **sete tentativas bastam, no pior caso**. Um por um, poderiam ser cem.

### 8. A lista fora de ordem
**Enunciado.** Procuro um nome numa lista que não está em ordem. Olhar o do meio e jogar metade fora funciona?

**Resolução.** O do meio só diz para que lado ir quando há ordem.

**Resposta:** **não: sem ordem, o nome pode estar na metade jogada fora**. O padrão parecia o mesmo, e faltava uma condição.

### 9. Dois que acertam
**Enunciado.** Dois algoritmos dão a resposta certa para uma lista de dez itens. Como escolher um deles?

**Resolução.** Veja quanto trabalho cada um faz quando a lista cresce, e qual é mais fácil de entender.

**Resposta:** **com dez itens, fique com o mais claro**. Com um milhão, meça o trabalho antes.
