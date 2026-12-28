# Por que é sempre assim?: exercícios resolvidos

Par é 2 × k, com k inteiro. Ímpar é 2 × k + 1. Um contraexemplo é um caso em que a condição vale e o resultado falha.

## Provar ou derrubar

### 1. Par vezes qualquer
**Enunciado.** Prove que o produto de um número par por qualquer inteiro é par.

**Resolução.** Seja 2a o par e b o inteiro. 2a × b = 2 × (a × b), e a × b é inteiro.

**Resposta:** **é 2 vezes um inteiro: par**. Valeu para quaisquer a e b, sem testar nenhum.

### 2. Ímpar é primo?
**Enunciado.** “Todo número ímpar maior que 1 é primo.” Prove a frase ou derrube-a com um caso.

**Resolução.** 3, 5 e 7 são primos. O seguinte é 9, e 9 = 3 × 3.

**Resposta:** **falsa: o 9 é ímpar e não é primo**. Três acertos seguidos enganaram.

### 3. Vire e negue
**Enunciado.** Prove, para todo inteiro n: se 7n + 4 é ímpar, então n é ímpar. Use a contrapositiva.

**Resolução.** Suponha n par: n = 2k. Então 7n + 4 = 14k + 4 = 2 × (7k + 2), que é par.

**Resposta:** **com n par, a conta dá par: provado**. A frase virada e a original valem juntas.

## Uma fila de casos

### 4. De 1 a 100
**Enunciado.** Quanto é 1 + 2 + 3 + … + 100? Use a fórmula provada no capítulo.

**Resolução.** n × (n + 1) ÷ 2, com n = 100: 100 × 101 ÷ 2 = 5.050.

**Resposta:** **a soma dá 5.050, sem somar um a um**. A prova garante que vale para 100.

### 5. A soma dos ímpares
**Enunciado.** Prove por indução que a soma dos n primeiros ímpares é n².

**Resolução.** Com n = 1, 1 = 1². Se vale para k, o próximo ímpar é 2k + 1, e k² + 2k + 1 = (k + 1)².

**Resposta:** **o primeiro vale, e cada um puxa o próximo**. Com 4 ímpares: 1 + 3 + 5 + 7 = 16.

### 6. Dois para trás
**Enunciado.** Uma sequência começa com 2 e 4. Cada termo é o triplo do anterior menos o dobro do que vem antes dele. Ache a regra e prove.

**Resolução.** Ela dá 2, 4, 8, 16: parece 2ⁿ. Os dois primeiros conferem. Se vale para k − 1 e k, o próximo é 3 × 2ᵏ − 2 × 2ᵏ⁻¹ = 3 × 2ᵏ − 2ᵏ = 2 × 2ᵏ = 2ᵏ⁺¹.

**Resposta:** **o termo n é 2ⁿ, sempre**. O passo usou os dois anteriores; supor todos os anteriores se chama indução forte.

## Desconfie

### 7. Quem conhece quem
**Enunciado.** Numa festa de 5 pessoas, conhecer é mútuo. Prove que duas conhecem o mesmo número de convidados.

**Resolução.** Cada uma conhece de 0 a 4. Mas 0 e 4 não aparecem juntos: se alguém conhece todos, ninguém fica com zero. Sobram 4 valores para 5 pessoas.

**Resposta:** **há mais pessoas que valores: algum se repete**. É a casa dos pombos.

### 8. Duzentos clientes
**Enunciado.** “Testei com 200 clientes e funcionou.” Isso prova que o programa funciona com todos?

**Resolução.** Os 200 mostram casos parecidos com eles. Nome vazio, valor enorme ou outro fuso podem não estar ali.

**Resposta:** **não prova, mas é boa evidência**. Diga também que casos não foram testados.

### 9. Falta um dominó
**Enunciado.** “Se vale para k, vale para k + 1. Portanto, vale para todos.” O que falta nesse raciocínio?

**Resolução.** Falta mostrar que vale para o primeiro. Assim se “provaria” n = n + 1: se k = k + 1, some 1 dos dois lados.

**Resposta:** **falta o primeiro caso, o começo da fila**. Sem ele, nenhum dominó cai.
