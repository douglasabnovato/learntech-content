# Um processador e vinte programas: exercícios resolvidos

Nos exercícios de fila, todos os programas chegam juntos, na ordem em que aparecem.

## A vez de cada um

### 1. Quem cuida?
**Enunciado.** Dois programas tentam gravar no mesmo pedaço de memória. Que parte do sistema evita?

**Resolução.** A que cuida da **memória**. Cada programa só enxerga a sua.

### 2. Reveze
**Enunciado.** X precisa de 3 e Y de 1, com fatia de 1. Em que ordem rodam, e quando Y termina?

**Resolução.** X, Y, X, X. Y termina em **2**. Sem revezar, terminaria em 4.

### 3. Fatia grande
**Enunciado.** No exemplo, com fatias de 5, o que acontece?

**Resolução.** O mesmo que um de cada vez: todos cabem na primeira fatia.

## Que sistema serve?

### 4. Que tipo?
**Enunciado.** (a) o airbag do carro; (b) o servidor da escola; (c) o cálculo mensal de contas de luz.

**Resolução.** (a) tempo real; (b) várias pessoas; (c) em lote.

### 5. Quase sempre
**Enunciado.** Um sistema responde em 2 ms em 99% das vezes e em 900 ms no resto. Serve para o airbag?

**Resolução.** Não. O que importa é o **pior** caso.

## Olhe o que falta

### 6. Vinte abas
**Enunciado.** O processador está em 5% e a memória em 98%. Trocar o processador resolve?

**Resolução.** Não. O que falta é memória. Feche abas ou aumente a memória.

### 7. Dois núcleos
**Enunciado.** Com dois processadores, A (5), B (2) e C (3) podem terminar em quanto tempo?

**Resolução.** Em **5**: A num, B e C no outro. Menos que isso não dá, porque A sozinho leva 5.

### 8. O curto primeiro
**Enunciado.** Sem revezar, em que ordem a média de término fica menor?

**Resolução.** Do mais curto para o mais longo: B em 2, C em 5, A em 10. Média de **5,67**. O defeito: se chegam curtos sem parar, o longo nunca roda.
