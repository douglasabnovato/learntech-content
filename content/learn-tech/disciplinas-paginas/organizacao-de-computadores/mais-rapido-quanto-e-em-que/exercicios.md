# Mais rápido quanto, e em quê?: exercícios resolvidos

Um GHz é um bilhão de ciclos por segundo. Tente fazer a conta antes de ler a resolução.

## A conta dos três números

### 1. Quanto tempo?
**Enunciado.** Um programa roda 50 milhões de instruções, com média de 3 ciclos, a 1,5 GHz. Quanto tempo leva?

**Resolução.** 150 milhões de ciclos ÷ 1,5 bilhão = 0,1 s.

### 2. O que falta para empatar?
**Enunciado.** O computador velho tem 3 GHz e média de 2,4 ciclos no seu programa. O novo tem 2,5 GHz e roda as mesmas instruções. Que média ele precisa ter para empatar?

**Resolução.** O velho gasta 2,4 ÷ 3 = 0,8 nanossegundo por instrução. No novo, 0,8 × 2,5 = **2,0** ciclos. Abaixo disso, ele ganha, mesmo com o relógio menor.

### 3. O compilador novo
**Enunciado.** O compilador novo gera 20% menos instruções, e a média sobe de 2,0 para 2,2. Valeu?

**Resolução.** 0,8 × 2,2 = 1,76, contra 2,0. Sim: 12% menos tempo.

### 4. Milhões por segundo
**Enunciado.** "MIPS" também é milhões de instruções por segundo. Por que é uma medida ruim para comparar?

**Resolução.** Porque ignora quantas instruções o programa precisa. Uma máquina pode fazer muitas instruções pequenas e terminar depois.

## O ganho no todo

### 5. A consulta melhorou
**Enunciado.** No exemplo da página de 1.000 ms, a consulta caiu de 200 para 20 ms. De quanto foi o ganho no todo?

**Resolução.** De 1.000 para 820 ms: 1,22 vez. Na consulta, foram 10 vezes. Diga os dois.

### 6. O máximo possível
**Enunciado.** Num programa, 92% do trabalho pode ser dividido entre processadores. Com infinitos, qual é o ganho máximo?

**Resolução.** Sobram 8%: 1 ÷ 0,08 = 12,5 vezes. Os 8% mandam.

## Medir e relatar

### 7. Cinco medidas
**Enunciado.** O teste deu 40, 41, 40, 95 e 40 ms. O que relatar?

**Resolução.** O valor do meio, 40 ms, e que houve um de 95. A média, 51, não descreve nenhuma das vezes.

### 8. Ninguém percebeu
**Enunciado.** Um laço ficou 100 vezes mais rápido, e ninguém percebeu a diferença no programa. Por quê?

**Resolução.** Ele ocupava uma parte pequena do tempo. O passo 3 teria avisado antes.
