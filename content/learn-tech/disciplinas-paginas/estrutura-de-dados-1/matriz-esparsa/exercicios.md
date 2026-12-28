# Matrizes e matriz esparsa: exercícios resolvidos

Os trechos em C++ desta página são curtos e não foram compilados.

Nas matrizes com zeros de lugar fixo, valem três regras:
- índice fora da matriz é erro;
- consultar uma posição de zero fixo devolve 0;
- atribuir um valor diferente de zero nessa posição é erro.

## Triangular, simétrica e antissimétrica

### 1. Do k de volta para o par
**Enunciado.** Uma triangular inferior está num vetor, linha por linha, com `k = i(i + 1)/2 + j`. Que elemento está em k = 17? E em k = 100?

**Resolução.** A linha i começa em i(i + 1)/2. Ache a última linha que começa em k ou antes. O que sobra é a coluna.

| Linha i | 4 | 5 | 6 | 13 | 14 |
|---|---|---|---|---|---|
| Começa em | 10 | 15 | 21 | 91 | 105 |

- **k = 17:** a linha 5 começa em 15, e a 6, em 21. A coluna é 17 − 15 = 2. É o elemento **(5, 2)**.
- **k = 100:** a linha 13 começa em 91. A coluna é 9. É o elemento **(13, 9)**.

Em código, desconte uma linha de cada vez:

```cpp
int i = 0;
while (k > i) { k -= i + 1; i++; }   // a linha i tem i + 1 valores
int j = k;
```

**Confira:** j nunca passa de i, porque só há valores até a diagonal.

**Para que serve?** Para percorrer o vetor direto, sem perguntar por cada par, e ainda saber onde cada valor mora na matriz.

### 2. Guardar a superior por colunas
**Enunciado.** Uma triangular superior de ordem n pode ser guardada coluna por coluna. Qual é a fórmula do k? O que essa escolha facilita?

**Resolução.**
1. A coluna j tem valores nas linhas de 0 a j. São j + 1.
2. Antes dela, passaram 1 + 2 + … + j = j(j + 1)/2 valores.
3. Dentro da coluna, ande i posições: **k = j(j + 1)/2 + i**.

**Exemplo.** O elemento (2, 4) está em 10 + 2 = **12**.

**Compare com a forma por linhas,** `k = i·n − i(i − 1)/2 + (j − i)`. Para n = 5, o mesmo elemento está em 10 − 1 + 2 = 11. Nessa fórmula aparece o **n**. Na de colunas, não.

**O que isso facilita?** Aumentar a ordem de n para n + 1. Por colunas, nenhum valor muda de lugar: entram n + 1 valores no fim do vetor. Por linhas, quase todos andam.

**E a coincidência?** É a fórmula da triangular inferior com i e j trocados. Faz sentido: virar a matriz troca linhas por colunas.

### 3. A tabela de distâncias
**Enunciado.** Uma transportadora guarda a distância entre 6 cidades, numeradas de 0 a 5. A distância de A até B é a mesma de B até A, e de uma cidade até ela mesma é 0. Quantos valores guardar, e onde fica a distância entre as cidades 2 e 5?

**Resolução.**
1. A matriz é simétrica, e a diagonal é toda zero. Basta o triângulo **abaixo** da diagonal.
2. A linha i tem i valores: são 6 · 5 / 2 = **15**, em vez de 36.
3. Antes da linha i passaram 0 + 1 + … + (i − 1) = i(i − 1)/2 valores. Então, `k = i(i − 1)/2 + j`, com i > j.
4. O pedido (2, 5) está acima da diagonal. Troque os índices: (5, 2) fica em 10 + 2 = **12**.

**Três respostas para a consulta:** se i = j, devolva 0 sem olhar o vetor. Se i < j, troque. Se i > j, vá direto.

**Com 100 cidades:** 4.950 valores no lugar de 10.000.

**Antes de usar, confira a regra.** Com ruas de mão única, a volta pode ser mais longa que a ida. Aí a matriz não é simétrica, e cada par precisa dos dois valores.

### 4. Somar sem olhar i nem j
**Enunciado.** Duas triangulares inferiores de mesma ordem estão em vetores, linha por linha. Some as duas. É preciso calcular o k de cada par?

**Resolução.** Não. O elemento (i, j) está no **mesmo k** nas duas. Some os vetores, posição por posição:

```cpp
for (std::size_t k = 0; k < a.size(); k++) soma[k] = a[k] + b[k];
```

**Exemplo de ordem 3.** Com A em {1, 2, 3, 4, 5, 6} e B em {6, 5, 4, 3, 2, 1}, a soma é {7, 7, 7, 7, 7, 7}. O elemento (2, 0), em k = 3, é 4 + 3 = 7.

**Trabalho.** São n(n + 1)/2 somas. Para n = 100, 5.050 no lugar de 10.000.

**A armadilha.** Os dois vetores precisam ter a **mesma arrumação**. Uma triangular superior, por linhas, tem o mesmo tamanho, e a soma roda sem erro nenhum. Mas, de ordem 3, k = 1 é o (1, 0) numa e o (0, 1) na outra. O resultado não serve para nada.

**E a soma de uma inferior com uma superior?** Ela não é triangular: pode ter valores em todas as casas.

### 5. Multiplicar sem passar pelos zeros
**Enunciado.** Multiplique uma triangular inferior de ordem n, guardada linha por linha, por um vetor x. Use cada valor guardado uma vez.

**Resolução.** A posição i do resultado soma `L(i, j) · x[j]`. Acima da diagonal, tudo é zero, e j só precisa ir de 0 até i. Nessa ordem, k anda de um em um, sem fórmula:

```cpp
std::size_t k = 0;
for (int i = 0; i < n; i++) {
    float soma = 0;
    for (int j = 0; j <= i; j++) soma += vet[k++] * x[j];
    resultado[i] = soma;
}
```

**Exemplo de ordem 3.** O vetor é {2, 1, 3, 4, 0, 5}, e x = (1, 2, 3):
- linha 0: 2 · 1 = **2**;
- linha 1: 1 · 1 + 3 · 2 = **7**;
- linha 2: 4 · 1 + 0 · 2 + 5 · 3 = **19**.

**Trabalho.** São 6 multiplicações, no lugar de 9. Com n grande, é cerca de metade.

**O zero da linha 2** está num lugar que **pode** ter valor. Ele fica guardado e entra na conta. A economia vem dos zeros de lugar fixo.

## Diagonais

### 6. Andar pelas diagonais
**Enunciado.** Uma matriz quadrada de ordem n está inteira num vetor, com `k = n·i + j`. Em que posições estão a diagonal principal e a secundária? De quanto em quanto andar?

**Resolução.**
- **Principal:** i = j, então k = n·i + i = i(n + 1). Comece em 0 e ande de **n + 1** em n + 1.
- **Secundária:** j = n − 1 − i, então k = n·i + n − 1 − i = (n − 1) + i(n − 1). Comece em n − 1 e ande de **n − 1** em n − 1.

**Exemplo com n = 5:**

| Diagonal | Posições |
|---|---|
| principal | 0, 6, 12, 18, 24 |
| secundária | 4, 8, 12, 16, 20 |

O 12 está nas duas: é o centro. Quem soma as duas diagonais precisa descontá-lo uma vez, quando n é ímpar.

**Quando parar?** São n passos. "Enquanto k couber no vetor" serve para a principal e **falha** na secundária: o passo seguinte ao 20 é 24, que cabe e não é dela.

**E se a matriz não for quadrada?** Com n colunas, a principal continua andando de n + 1, mas tem só o menor número entre linhas e colunas.

### 7. Uma faixa mais larga embaixo
**Enunciado.** Numa matriz faixa de ordem 6, há valores na diagonal, em duas paralelas abaixo dela e em uma acima. São p = 3 e q = 2. Todas as linhas ocupam a mesma largura. Qual é o tamanho do vetor, quantas posições sobram e onde está o elemento (4, 2)?

**Resolução.**
1. **Largura:** p + q − 1 = 4. O vetor tem 6 · 4 = **24** posições.
2. **Valores de verdade:** 6 na diagonal, 5 + 4 abaixo e 5 acima. São 20, e **sobram 4**.
3. **Fórmula:** `k = i · 4 + (j − i + 2)`. Para (4, 2): 16 + 0 = **16**.

**Onde estão as sobras?** Nas pontas. A linha 0 não tem as duas de baixo, e a linha 1 não tem uma delas: posições 0, 1 e 4. A linha 5 não tem a de cima: posição 23.

**Antes de acessar,** confira se o par está na faixa: i − j < 3 e j − i < 2. O elemento (0, 2) não está. A fórmula daria 4, que é uma sobra da linha 1.

**Vale a pena?** A cheia teria 36. Com ordem 1.000 e a mesma faixa, seriam 4.000 posições no lugar de 1.000.000, com as mesmas 4 de sobra.

### 8. O tabuleiro de damas
**Enunciado.** Num tabuleiro n × n, só as casas em que i + j é par são usadas. Guarde essas casas num vetor, sem sobra.

**Resolução.**
1. **Quantas são?** Metade das casas. Com n par, n²/2. Com n ímpar, (n² + 1)/2, porque o canto (0, 0) conta.
2. **Onde ficam?** Na matriz cheia, a posição é n·i + j. Entre duas casas usadas seguidas, ela anda 2, em média. Isso sugere dividir por 2 e jogar fora o resto:

**k = (n·i + j) / 2**, em divisão inteira.

**Conferindo com n = 4:**

| (i, j) | 0,0 | 0,2 | 1,1 | 1,3 | 2,0 | 2,2 | 3,1 | 3,3 |
|---|---|---|---|---|---|---|---|---|
| 4i + j | 0 | 2 | 5 | 7 | 8 | 10 | 13 | 15 |
| k | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |

No tabuleiro 8 × 8, são **32** posições, e a casa (5, 3) está em 43 / 2 = **21**.

**Uma sugestão não é prova.** Ela foi testada de ordem 1 a 12: cada casa usada recebe um k só dela, e não sobra nenhum.

**E as outras casas?** Aqui se guardam peças, e não números. Consultar uma delas devolve "vazia", no lugar do 0, e pôr uma peça ali é um erro.

### 9. Blocos na diagonal
**Enunciado.** Uma matriz de ordem 6 só tem valores em três blocos 2 × 2, encostados na diagonal. O primeiro ocupa as linhas e colunas 0 e 1, o segundo, 2 e 3, e o terceiro, 4 e 5. Faça a representação linear.

**Resolução.**
1. **Quem está num bloco?** Os pares em que i e j caem no mesmo bloco: `i / 2 == j / 2`, em divisão inteira.
2. **Quantos valores?** Cada linha tem 2. São 6 · 2 = **12**, no lugar de 36.
3. **Onde?** Antes da linha i passaram 2i valores. Dentro da linha, a coluna do bloco é o resto de j por 2:

**k = 2i + j % 2**

**Exemplos.** O (3, 2) está em 6 + 0 = **6**, e o (4, 5), em 8 + 1 = **9**. O (1, 2) não está em bloco nenhum: 1 / 2 é 0, e 2 / 2 é 1.

**Com blocos de tamanho s,** troque o 2: a condição é `i / s == j / s`, e k = s·i + j % s. A ordem precisa ser um múltiplo de s.

**Cuidado.** Esta matriz cabe na tridiagonal, mas não é igual a ela. A tridiagonal de ordem 6 guardaria 16 valores, e 4 deles, como o (1, 2), seriam sempre zero.
