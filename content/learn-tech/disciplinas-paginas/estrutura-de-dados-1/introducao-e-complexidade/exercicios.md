# Introdução ao C++ e complexidade: exercícios resolvidos

Algumas respostas citam uma função, uma classe ou uma operação pelo nome. O código inteiro delas entra nesta página quando terminar de ser compilado e testado.

## Parte 1 · C++

### 1. Conta, pergunta e letra
**Enunciado.** O que aparece na tela?

```cpp
int x = 17;
double m = x / 5 + x % 5 / 2.0;
char letra = 'A' + 2;
std::cout << m << ' ' << (x / 5.0 > 3) << ' ' << letra;
```

**Resolução.**
1. `x / 5` divide dois inteiros: 3. `x % 5` é o resto: 2.
2. `%` e `/` vêm antes do `+`. O 2 é dividido por 2.0 e dá 1. A soma é 4, e o `cout` mostra `4`, sem vírgula.
3. `x / 5.0` é 3,4. A pergunta "é maior que 3?" dá verdadeiro, e o `cout` mostra um `bool` como `1`.
4. Cada letra é guardada como um número. Duas posições depois do A está o C. Como a variável é `char`, o `cout` mostra a letra.

**Resposta:** `4 1 C`.

**E se fosse `std::cout << 'A' + 2`?** A soma de um `char` com um `int` é um `int`. Na tabela ASCII, o A é 65, e apareceria 67.

### 2. Potência na tela
**Enunciado.** Um programa lê base e expoente e mostra a potência com `cout`, a partir de um `double`. O que aparece para 2 elevado a 20?

**Resolução.** O valor certo é 1048576, com 7 algarismos. O `cout` mostra 6 por padrão e passa para a forma com expoente.

**Resposta:** `1.04858e+06`. O valor na memória está certo. Com `std::cout.precision(15)`, aparece 1048576.

### 3. A linha que veio vazia
**Enunciado.** Um programa lê a quantidade de alunos e, depois, o nome completo do primeiro. O usuário digita `3`, Enter, `Lia Prado`, Enter. O nome chega vazio. Por quê?

```cpp
int n = 0;
std::string nome;
std::cin >> n;
std::getline(std::cin, nome);
```

**Resolução.**
1. O `>>` lê o 3 e para **antes** do Enter. O Enter continua na fila de entrada.
2. O `getline` lê até o próximo Enter. O primeiro que ele encontra é esse, logo na frente. A linha lida é vazia.
3. `Lia Prado` continua na fila e será lido por quem vier depois.

**Conserto.** Peça para pular os espaços e as quebras de linha antes de ler:

```cpp
std::getline(std::cin >> std::ws, nome);
```

**Por que não trocar o `getline` por `>>`?** Ele para no primeiro espaço, e o nome ficaria só `Lia`.

**A lição.** `>>` e `getline` funcionam bem separados. O cuidado é quando um vem depois do outro.

### 4. O nome não cabe na etiqueta
**Enunciado.** Uma etiqueta de prateleira tem lugar para 10 letras. Escreva uma função que mostre o nome inteiro, se couber. Se não couber, ela corta o fim e põe três pontos, sem passar da largura.

**Resolução.** Compare o tamanho com a largura:
1. se o texto cabe, devolva como veio;
2. se não cabe, guarde lugar para os três pontos: ficam `largura - 3` letras.

```cpp
std::string etiqueta(const std::string& texto, std::size_t largura) {
    if (largura < 4) throw std::invalid_argument("a largura precisa ser pelo menos 4");
    if (texto.size() <= largura) return texto;
    return texto.substr(0, largura - 3) + "...";
}
```

**Exemplo.** "Caixa de parafusos" tem 18 letras. Ficam as 7 primeiras, contando o espaço, e os pontos: `Caixa d...`, com 10.

**Teste as bordas.** "Fita crepe" tem 10 letras e sai inteira. "Fitas crepe" tem 11 e vira `Fitas c...`. Com `<` no lugar de `<=`, a primeira seria cortada sem precisar.

**Cuidado com acentos.** O `size` conta bytes, e não letras. Em UTF-8, "é" ocupa 2. O corte pode cair no meio de uma letra.

**Resposta:** função `etiqueta`.

## Parte 2 · Complexidade

### 5. Quem ganha, e a partir de quando?
**Enunciado.** O algoritmo A faz 100n operações, e o B faz 2n². O C faz 20n log₂ n, e o D faz n². Em cada dupla, quem é o melhor para n grande? A partir de que n?

**Resolução.**
- **A e B.** Iguale: 100n = 2n², e n = 50. Com n = 50, os dois fazem 5.000. Com menos, o B faz menos operações. Com mais, o A.
- **C e D.** Divida os dois por n: compare 20 log₂ n com n. Não há conta direta, então experimente:

| n | 20 log₂ n | Quem faz menos |
|---|---|---|
| 100 | 132,9 | D, que é O(n²) |
| 143 | 143,2 | D, por pouco |
| 144 | 143,4 | C |
| 1.000 | 199,3 | C, 5 vezes menos |

**Resposta:** o A ganha a partir de n = 51, e o C, a partir de n = 144.

**Na prática.** É por isso que bibliotecas de ordenação costumam usar um método simples, O(n²), nos trechos pequenos.

### 6. Com n = 100
**Enunciado.** Quantas vezes o `k++` roda em cada trecho, com n = 100? E qual é a ordem?

- a) `for (int i = 1; i <= n; i *= 3) k++;`
- b) `for (int i = 0; i < n; i++) for (int j = i + 1; j < n; j++) k++;`
- c) `for (int i = n; i > 0; i -= 5) k++;`
- d) `for (int i = 0; i < n; i++) for (int j = 1; j < n; j *= 2) k++;`
- e) `for (int i = 0; i * i < n; i++) k++;`

**Resolução.**

| Trecho | Conta | Vezes | Ordem |
|---|---|---|---|
| a | 1, 3, 9, 27, 81 | 5 | O(log n) |
| b | 99 + 98 + … + 0 | 4.950 | O(n²) |
| c | 100 / 5 | 20 | O(n) |
| d | 100 voltas de 7: 1, 2, 4, 8, 16, 32, 64 | 700 | O(n log n) |
| e | de 0 a 9 | 10 | O(√n) |

**O detalhe do c.** Andar de 5 em 5 divide o trabalho por 5. **Andar** de um tanto fixo dá sempre O(n). O logaritmo só aparece quando o i é **multiplicado** ou dividido.

**O detalhe do e.** O teste não compara o i, e sim o quadrado dele. O laço para quando i chega à raiz de n.

### 7. O laço escondido
**Enunciado.** A função `tamanho` conta as letras de um texto, uma por uma, até o zero do fim. Quantas letras ela percorre, no total, num texto de 1.000 letras?

```cpp
for (int i = 0; i < tamanho(texto); i++)
    if (texto[i] == ' ') espacos++;
```

**Resolução.**
1. O teste do laço roda uma vez a mais que o corpo: **1.001** vezes.
2. Cada teste chama `tamanho`, que percorre as 1.000 letras.
3. Total: 1.001 · 1.000 = **1.001.000**. Em geral, n(n + 1): O(n²).

**Conserto.** O texto não muda durante o laço. Conte uma vez, antes:

```cpp
const int n = tamanho(texto);
for (int i = 0; i < n; i++)
    if (texto[i] == ' ') espacos++;
```

Agora são 1.000 letras percorridas pela função, e a ordem é O(n).

**E com `std::string`?** O `size()` já sabe a resposta, e chamá-lo no teste não faz mal. É preciso conhecer o custo do que se chama.

### 8. Até que tamanho dá?
**Enunciado.** Um computador faz 1 bilhão de operações por segundo. Qual é o maior n que cada algoritmo resolve em 1 segundo? E num computador 10 vezes mais rápido?

**Resolução.** Procure o maior n em que a frequência não passa de 10⁹ e, depois, de 10¹⁰.

| Frequência | Em 1 segundo | Com 10 vezes mais velocidade |
|---|---|---|
| n | 1.000.000.000 | 10.000.000.000 |
| n² | 31.622 | 100.000 |
| n³ | 1.000 | 2.154 |
| 2ⁿ | 29 | 33 |

**O que a tabela mostra.** No linear, o computador novo resolve um problema 10 vezes maior. No quadrático, pouco mais de 3 vezes. No exponencial, o n aumenta **4**.

**Por que só 4?** Cada unidade a mais em n dobra o trabalho. Dez vezes mais velocidade paga só três dobras e um pouco. O 29 já deixava folga, e por isso coube mais uma.

**A lição.** Quando a ordem é ruim, trocar o algoritmo rende mais que trocar o computador.

### 9. Prever a próxima medida
**Enunciado.** Quatro programas foram medidos, em milissegundos. Quanto cada um deve levar com n = 16.000?

| Programa | n = 1.000 | n = 2.000 | n = 4.000 |
|---|---|---|---|
| A | 10 | 20 | 40 |
| B | 3 | 12 | 48 |
| C | 5 | 6 | 7 |
| D | 8 | 64 | 512 |

**Resolução.** Veja o que acontece quando n dobra. De 4.000 para 16.000, são **duas** dobras.

| Programa | A cada dobra | Combina com | Com n = 16.000 |
|---|---|---|---|
| A | 2 vezes | O(n) | 160 ms |
| B | 4 vezes | O(n²) | 768 ms |
| C | soma 1 | O(log n) | 9 ms |
| D | 8 vezes | O(n³) | 32.768 ms, quase 33 segundos |

**Com n = 1.000, o B era o mais rápido.** Com 16.000, ele perde para o A e para o C. Uma medida só não mostra o que vem depois.

**Cuidado.** Isto é uma previsão, e não uma garantia. Medidas de verdade variam, e um programa pode mudar de comportamento quando a memória rápida acaba.

### 10. Qual frase está errada?
**Enunciado.** Diga se cada frase é verdadeira e corrija as falsas.

- a) Um algoritmo O(n) é sempre mais rápido que um O(n²).
- b) Dois laços de n voltas, um depois do outro, dão O(n²).
- c) n² + 1.000n é O(n²).
- d) A busca binária serve para qualquer vetor.
- e) Num algoritmo de log₂ n operações, dobrar o n acrescenta uma operação.

**Resolução.**
- **a) Falsa.** Só vale a partir de algum n. Com n = 10, 100n dá 1.000 operações, e n² dá 100.
- **b) Falsa.** Em sequência, eles somam: 2n, que é O(n). Só multiplicam quando um está **dentro** do outro.
- **c) Verdadeira.** Até n = 1.000, o segundo termo é o maior ou empata. Depois, o n² domina.
- **d) Falsa.** O vetor precisa estar em ordem. Fora de ordem, ela pode descartar justamente a metade em que o valor está.
- **e) Verdadeira.** log₂(2n) = log₂ n + 1.

**Resposta:** a, b e d são falsas. Todas parecem certas até alguém pedir a condição: a partir de que n, dentro ou em sequência, com que vetor.

### 11. Comparar fotos duas a duas
**Enunciado.** Um programa procura fotos parecidas num álbum. Ele compara cada foto com todas as outras, uma vez por par, e cada comparação leva 1 milissegundo. Quanto demora com 200 fotos? E com 2.000?

**Resolução.**
1. O número de pares é n(n − 1)/2.
2. **200 fotos:** 200 · 199 / 2 = 19.900 pares, ou **19,9 segundos**.
3. **2.000 fotos:** 2.000 · 1.999 / 2 = 1.999.000 pares, ou 1.999 segundos: **33 minutos e 19 segundos**.

O álbum ficou 10 vezes maior, e a espera, cerca de **100** vezes. É o sinal de O(n²).

**E se a comparação ficar duas vezes mais rápida?** O tempo cai pela metade, e a ordem não muda. Com 20.000 fotos, ainda seriam mais de 27 horas.

**Outro caminho.** Calcular um resumo de cada foto, um número curto, leva n passos. Depois, só se comparam as que têm resumos próximos. O trabalho cai porque a maioria dos pares nem é olhada.

### 12. Uma janela sobre a imagem
**Enunciado.** Para suavizar uma imagem de n × n pontos, um programa passa por cada quadrado de 3 × 3 e soma os 9 pontos. Quantos pontos ele lê com n = 100? E se o quadrado tiver metade da largura da imagem?

**Resolução.**
1. O quadrado de lado 3 cabe em n − 2 posições na horizontal e em n − 2 na vertical.
2. Com n = 100: 98 · 98 = 9.604 quadrados. Cada um lê 9 pontos: **86.436** leituras.
3. O 9 é fixo, então a ordem é **O(n²)**.

**Com um quadrado de lado s,** são (n − s + 1)² posições e s² leituras em cada uma. Para n = 100 e s = 50: 51² · 50² = 2.601 · 2.500 = **6.502.500**.

Se s cresce junto com n, os dois fatores crescem como n², e a ordem é **O(n⁴)**.

**A lição.** São quatro laços nos dois casos. O que muda é até onde vão os dois de dentro: um número fixo, ou um número que depende de n.

### 13. Parar no primeiro
**Enunciado.** Um vetor guarda o saldo de cada dia do mês. Ache o primeiro dia negativo. Quantos dias são olhados no melhor caso, no pior e em média?

```cpp
int primeiroNegativo(const std::vector<double>& saldo) {
    for (std::size_t i = 0; i < saldo.size(); i++)
        if (saldo[i] < 0) return static_cast<int>(i);
    return -1;
}
```

**Resolução.**
- **Melhor caso:** o primeiro dia já é negativo. É **1** olhada.
- **Pior caso:** só o último é negativo, ou nenhum é. São **n**.
- **Em média:** suponha um único dia negativo, com a mesma chance de ser qualquer um. A conta é (1 + 2 + … + n) / n = (n + 1)/2. Para 30 dias, **15,5**.

**A ordem é O(n)** no pior caso e na média: a metade de n ainda cresce como n.

**E sem o `return` no meio do laço?** A função olharia sempre os n dias. A ordem do pior caso seria a mesma, e o melhor caso deixaria de ser 1.

**Cuidado com a média.** Ela depende do que se supõe. Se quase nunca há saldo negativo, o caso comum é o pior.

### 14. Responder mil somas
**Enunciado.** Um vetor guarda a chuva de cada um dos 365 dias do ano. Um site recebe 1.000 perguntas do tipo "quanto choveu do dia a ao dia b?". Como não somar tudo de novo a cada pergunta?

**Resolução.** Guarde, uma vez, o total **acumulado** até cada dia. A posição 0 vale 0:

| Dia | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Chuva | – | 4 | 0 | 7 | 2 | 5 |
| Acumulado | 0 | 4 | 4 | 11 | 13 | 18 |

A resposta é o acumulado até b, **menos** o acumulado até o dia anterior a a.

**Exemplo.** Do dia 2 ao 4: 13 − 4 = **9**. Confira: 0 + 7 + 2 = 9.

**Trabalho, no pior caso:**
- **somando a cada pergunta:** 1.000 · 365 = 365.000 somas;
- **com o acumulado:** 365 somas para preparar e 1.000 subtrações, **1.365** contas.

De O(q · n) para O(q + n), com q perguntas.

**O preço.** Um segundo vetor. E, se a chuva de um dia for corrigida, todos os acumulados dali em diante mudam.

**A posição 0** evita um caso especial: sem ela, a pergunta que começa no dia 1 precisaria de um `if`.

### 15. Dois preços que somam o vale
**Enunciado.** Os preços de uma loja estão em ordem crescente: 2, 5, 8, 11 e 14. Você tem um vale de 19 e quer gastar tudo em dois produtos diferentes. Ache um par sem testar todos.

**Resolução.** Ponha um dedo em cada ponta e some:
1. 2 + 14 = 16. Falta. O 2 já está com o maior preço possível e não serve para ninguém: avance o da esquerda.
2. 5 + 14 = **19**. Achou.

```cpp
int i = 0, j = n - 1;
while (i < j && preco[i] + preco[j] != vale) {
    if (preco[i] + preco[j] < vale) i++;
    else j--;
}
// se i < j, o par é (i, j). Se não, não há par.
```

**Trabalho.** Cada passo descarta um preço. São no máximo n − 1 somas: **O(n)**. Testar todos os pares seria n(n − 1)/2, ou 10 neste caso.

**E quando não há par?** Com um vale de 20: 16, 19, 22 e 19 de novo, com 8 e 11. Os dedos se encontram, e a resposta é não. Foram 4 somas, o máximo.

**Sem a ordem, não funciona.** Descartar o 2 só é seguro porque o 14 é o maior de todos.
