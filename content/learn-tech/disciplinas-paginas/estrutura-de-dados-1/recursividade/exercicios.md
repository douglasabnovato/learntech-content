# Recursividade: exercícios resolvidos

Os trechos em C++ desta página são curtos e não foram compilados.

## Escrever a recursão

### 1. Apertos de mão
**Enunciado.** Numa reunião com n pessoas, cada uma aperta a mão de todas as outras, uma vez só. Quantos apertos são? Responda com uma função recursiva.

**Resolução.**
1. Caso base: com 1 pessoa, são 0 apertos.
2. O que diminui: imagine a reunião **sem** a última pessoa que chegou. São n − 1.
3. Montagem: quem chegou por último aperta a mão das n − 1 que já estavam.

```cpp
int apertos(int n) {               // n >= 1
    if (n == 1) return 0;
    return apertos(n - 1) + (n - 1);
}
```

**Exemplo.** Para 6 pessoas: 0 + 1 + 2 + 3 + 4 + 5 = **15**.

**Sem recursão:** n(n − 1)/2. Cada pessoa aperta n − 1 mãos, e cada aperto foi contado pelas duas. Para 30 pessoas, **435**.

**A ideia que fica.** Para montar a recursão, pergunte o que muda quando chega **mais um**.

### 2. Somar algarismos até sobrar um
**Enunciado.** Some os algarismos de um número. Se o resultado tiver mais de um algarismo, some de novo, até sobrar só um. Para 4072: 4 + 0 + 7 + 2 = 13, e 1 + 3 = **4**.

**Resolução.** São duas recursões, uma dentro da outra.

```cpp
int somaAlgarismos(int n) {        // n >= 0
    if (n < 10) return n;
    return somaAlgarismos(n / 10) + n % 10;
}
int reduzir(int n) {
    if (n < 10) return n;
    return reduzir(somaAlgarismos(n));
}
```

- Na primeira, `n % 10` separa o último algarismo, e `n / 10` são os outros.
- Na segunda, o que diminui é o próprio número: a soma dos algarismos é sempre menor que um número de dois ou mais algarismos.

**Exemplo longo.** 999.999 → 54 → 9. Bastam duas somas.

**E um número negativo?** Ele é menor que 10 e voltaria como veio. Quem chama precisa recusar, ou tirar o sinal antes.

### 3. Quantas vezes a letra aparece?
**Enunciado.** Conte quantas vezes uma letra aparece num texto, sem usar laço. Em "banana", o a aparece 3 vezes.

**Resolução.**
1. Caso base: quando a posição chega ao fim do texto, a conta é 0. O texto vazio já cai aqui.
2. O que diminui: a parte do texto que falta olhar.
3. Montagem: some 1 se a letra da posição é a procurada, mais a conta do resto.

```cpp
int quantas(const std::string& texto, char letra, std::size_t i = 0) {
    if (i == texto.size()) return 0;
    return (texto[i] == letra ? 1 : 0) + quantas(texto, letra, i + 1);
}
```

**Por que passar a posição, e não um texto menor?** Criar um texto novo a cada chamada copiaria as letras que sobram: 5, 4, 3, 2, 1 e 0 em "banana". Num texto de n letras, são n(n − 1)/2 letras copiadas. A posição custa um número só.

**Altura da pilha:** n + 1 registros. Para um texto de um milhão de letras, use um laço.

### 4. Caminhos no quarteirão
**Enunciado.** Numa grade de ruas, você começa na esquina de cima, à esquerda, e quer chegar à de baixo, à direita. Só anda para a direita ou para baixo. Quantos caminhos há numa grade de 3 × 3 esquinas? E de 4 × 4?

**Resolução.**
1. Caso base: com uma linha ou uma coluna só, há **um** caminho, sempre reto.
2. A última esquina é alcançada por cima ou pela esquerda.
3. Montagem: some os caminhos até cada uma dessas duas.

```cpp
int caminhos(int linhas, int colunas) {   // as duas >= 1
    if (linhas == 1 || colunas == 1) return 1;
    return caminhos(linhas - 1, colunas) + caminhos(linhas, colunas - 1);
}
```

**A tabela dos resultados:**

| Linhas | 1 coluna | 2 colunas | 3 colunas | 4 colunas |
|---|---|---|---|---|
| 1 | 1 | 1 | 1 | 1 |
| 2 | 1 | 2 | 3 | 4 |
| 3 | 1 | 3 | **6** | 10 |
| 4 | 1 | 4 | 10 | **20** |

Cada número é a soma do de cima com o da esquerda.

**Resposta:** 6 e 20. O exercício 11 mostra por que esta versão fica lenta numa grade maior.

### 5. Inverter sem outro vetor
**Enunciado.** Inverta um vetor com recursão, sem criar outro. {3, 8, 1, 9, 4} vira {4, 9, 1, 8, 3}.

**Resolução.**
1. Troque as duas pontas.
2. O que sobra é o mesmo problema, com um trecho duas posições menor.
3. Caso base: o trecho tem 0 ou 1 elemento.

```cpp
void inverter(int* v, int inicio, int fim) {
    if (inicio >= fim) return;
    std::swap(v[inicio], v[fim]);
    inverter(v, inicio + 1, fim - 1);
}
```

**Por que `>=`, e não `==`?** Com quantidade ímpar, os dois se encontram no meio. Com quantidade par, eles se **cruzam** sem nunca ficar iguais. Com `==`, a função passaria direto e sairia do vetor.

**Quantas chamadas?** Para 5 elementos, 3: duas trocas e o caso base. Para 1.000, 501.

**Vetor vazio:** a chamada é com `inicio` 0 e `fim` −1. O caso base resolve.

### 6. A plaqueta do medidor
**Enunciado.** O número de um medidor de água é gravado na plaqueta em pares, contados a partir da direita, com um traço entre eles: 7051203 aparece como 7-05-12-03. Escreva uma função recursiva que mostre assim qualquer número inteiro não negativo.

**Resolução.**
1. Caso base: um número menor que 100 não tem traço.
2. Os dois últimos algarismos são `n % 100`. O resto do número é `n / 100`.
3. Mostre primeiro o resto do número, com a mesma função. Depois, o traço e os dois últimos.

```cpp
void mostrar(long long n) {
    if (n < 100) { std::cout << n; return; }
    mostrar(n / 100);
    std::cout << '-' << std::setw(2) << std::setfill('0') << n % 100;
}
```

**A armadilha.** Para 7051203, `n % 100` vale 3. Sem completar com zeros, a tela mostra 7-5-12-3. O certo é **7-05-12-03**.

**O zero continua ligado.** O `setfill('0')` vale também depois da função. Para alinhar outra coisa com espaços, volte com `std::setfill(' ')`.

**Por que a recursão combina?** Os algarismos saem da conta do fim para o começo, e a tela precisa deles do começo para o fim. Mostrar **depois** da chamada inverte a ordem.

**Quantas chamadas?** Uma por par: 4 para 7051203.

## Entender e transformar

### 7. Dobrar de um lado, cortar do outro
**Enunciado.** O que esta função devolve para (7, 13)? E para dois números positivos quaisquer?

```cpp
int f(int a, int b) {              // b >= 0
    if (b == 0) return 0;
    int resto = f(2 * a, b / 2);
    return b % 2 == 0 ? resto : resto + a;
}
```

**Resolução.** Siga as chamadas e anote o `a` quando o `b` é ímpar:

| a | b | b é ímpar? | Entra na soma |
|---|---|---|---|
| 7 | 13 | sim | 7 |
| 14 | 6 | não | – |
| 28 | 3 | sim | 28 |
| 56 | 1 | sim | 56 |
| 112 | 0 | caso base | 0 |

7 + 28 + 56 = **91**, que é 7 · 13.

**Por que dá certo?** Se b é par, a · b = 2a · (b/2). Se é ímpar, sobra um a, que entra na soma.

**Quantas chamadas?** O b cai pela metade: para 13, são 5. Para 1.000, são 11. Somar o a mil vezes faria 1.000 somas.

**Resposta:** o produto a · b.

### 8. Quem usa mais pilha?
**Enunciado.** Quantos registros cada função empilha, no máximo, com n = 10? E com n = 1.000.000?

```cpp
int a(int n) { return n <= 0 ? 0 : 1 + a(n - 3); }
int b(int n) { return n == 0 ? 0 : 1 + b(n / 2); }
```

**Resolução.** Cada uma faz uma chamada só. A altura da pilha é o número de valores de n até o caso base, contando com ele.
- **`a(10)`:** 10, 7, 4, 1, −2. São **5**.
- **`b(10)`:** 10, 5, 2, 1, 0. Também são **5**.

Com n = 10, elas empatam. Com um milhão:
- **`a`:** são 333.334 subtrações até passar de zero, e **333.335** registros.
- **`b`:** um milhão tem 20 algarismos em binário, e cada chamada tira um. São **21** registros.

**A lição.** Se cada registro ocupar 48 bytes, `a` precisa de 16 milhões de bytes, e muitos programas têm uma pilha de 1 a 8 milhões. A `b` usa cerca de mil.

**E o que elas devolvem?** O número de passos: 4 e 4 com n = 10.

### 9. Do laço para a recursão
**Enunciado.** Escreva sem laço uma função equivalente a esta, para n a partir de 0:

```cpp
int g(int n) {
    int v = 5;
    for (int i = 0; i < n; i++) v = 2 * v - 3;
    return v;
}
```

**Resolução.** Há dois caminhos.

**Olhando para trás.** O valor depois de n voltas é o de n − 1 voltas, com a conta aplicada mais uma vez:

```cpp
int g(int n) { return n == 0 ? 5 : 2 * g(n - 1) - 3; }
```

**Levando a variável junto.** O `v` do laço vira parâmetro, e a conta acontece antes da chamada:

```cpp
int g(int n, int v = 5) { return n == 0 ? v : g(n - 1, 2 * v - 3); }
```

**Conferindo com n = 4.** As duas passam por 5, 7, 11, 19 e **35**. A primeira faz as contas na volta. A segunda, na ida.

**Dá para fazer sem nenhum dos dois?** Tire 3 de cada valor: 2, 4, 8, 16, 32. É 2ⁿ⁺¹, então a resposta é 2ⁿ⁺¹ + 3. Para n = 4, 32 + 3 = 35.

### 10. Para ou não para?
**Enunciado.** Para quais inteiros n ≥ 1 cada função termina?

```cpp
int p(int n) { return n == 10 ? 0 : 1 + p(n + 3); }
int q(int n) { return n <= 0 ? 0 : 1 + q(n - n / 2); }
int r(int n) { return n == 1 ? 0 : 1 + r(n % 2 == 0 ? n / 2 : n - 1); }
```

**Resolução.** Não basta ter um caso base. É preciso **chegar** nele.
- **`p`:** o n cresce de 3 em 3 e precisa cair exatamente em 10. Só 1, 4, 7 e 10 conseguem. O 2 passa por 5, 8 e 11, e segue.
- **`q`:** parece cortar pela metade. Mas, com n = 1, `n / 2` é 0, e 1 − 0 continua 1. Todo n positivo chega ao 1 e fica ali: ela **nunca** termina.
- **`r`:** o par vai para a metade, e o ímpar vira par. O valor sempre diminui e nunca pula o 1. Termina **sempre**. Para 12: 12, 6, 3, 2, 1.

**Conserto da `q`:** use `q(n / 2)`, que leva o 1 ao 0.

**A pergunta que resolve.** O valor diminui em **toda** chamada, inclusive na última antes do caso base?

**Resposta:** `p` só para 1, 4, 7 e 10. `q` para nenhum. `r` para todos.

### 11. Anotar para não refazer
**Enunciado.** A função do exercício 4 conta 48.620 caminhos numa grade de 10 × 10. Quantas chamadas ela faz? Como fazer cada conta uma vez só?

**Resolução.**
1. Cada caso base devolve 1, e o resultado é a soma deles. Então, há 48.620 casos base.
2. Cada chamada que não é caso base junta duas respostas numa. Para juntar 48.620 em uma, são 48.619.
3. Total: **97.239** chamadas.

Mas só existem 100 pares diferentes de linhas e colunas. A mesma conta é refeita muitas vezes. A saída é **anotar** cada resposta numa tabela:

```cpp
int caminhos(int l, int c, std::vector<std::vector<int>>& feito) {
    if (l == 1 || c == 1) return 1;
    int& resposta = feito[l][c];          // 0 quer dizer "ainda não sei"
    if (resposta == 0)
        resposta = caminhos(l - 1, c, feito) + caminhos(l, c - 1, feito);
    return resposta;
}
```

A tabela `feito` começa com l + 1 linhas e c + 1 colunas, tudo em zero. As duas medidas são 1 ou mais.

**Agora são quantas?** Há 81 pares com as duas medidas maiores que 1. Cada um faz a soma uma vez e chama a função duas vezes. Com a primeira chamada, são 2 · 81 + 1 = **163**.

**Por que 0 serve de aviso?** Nenhuma resposta de verdade é 0. Se fosse possível, seria preciso outro sinal, como −1.

**Resposta:** 97.239 chamadas sem a tabela e 163 com ela.
