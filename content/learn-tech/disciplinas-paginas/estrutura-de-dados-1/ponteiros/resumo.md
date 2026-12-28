# Ponteiros e alocação dinâmica

## A ideia do capítulo em quatro linhas
- Toda variável mora num endereço. Um ponteiro é uma variável que guarda um endereço.
- Com o endereço, uma função consegue mudar uma variável de quem a chamou.
- `new` pede memória enquanto o programa roda, e `delete` devolve.
- Cada `new` precisa de um `delete`, do tipo certo e uma vez só. Quase todo erro do capítulo quebra essa regra.

## Ponteiros

### Introdução
A memória é uma fila de bytes numerados. O número de cada byte é o seu **endereço**. Uma variável tem quatro coisas: nome, tipo, valor e endereço. O tipo diz quantos bytes ela ocupa. Nos computadores comuns, um `char` ocupa 1, um `int` e um `float` ocupam 4, e um `double`, 8.

Dois operadores abrem o assunto:

| Escrita | Lê-se | O que dá |
|---|---|---|
| `&idade` | endereço de idade | onde a variável mora |
| `*p` | conteúdo de p | o que está no endereço guardado em `p` |

Um é o caminho de volta do outro: `*&idade` é a própria `idade`.

### Exemplos
```cpp
int idade = 20;
int *p = &idade;   // p guarda o endereço de idade
*p = 21;           // muda idade
```

O asterisco tem dois papéis. Na declaração, diz que `p` é um ponteiro. Numa expressão, pede o conteúdo do endereço.

Um ponteiro declarado sem valor guarda lixo. Gravar por meio dele é escrever num endereço qualquer. Se ainda não há para onde apontar, use `nullptr`, que significa "nada".

### Aritmética de ponteiros
Somar 1 a um ponteiro não soma 1 ao endereço. Ele avança **um elemento**:

**endereço de p + n = endereço de p + n × tamanho do tipo**

Se `p` é `double*` e guarda 2000, então `p + 3` é 2024. É por isso que o ponteiro precisa ter tipo.

### Vetores e funções
Na maioria das expressões, o nome de um vetor vira o endereço do primeiro elemento. Daí a igualdade que explica os colchetes:

**`v[i]` é o mesmo que `*(v + i)`**

O índice começa em 0 porque ele é uma distância: o primeiro elemento está a zero passos do começo.

O nome do vetor, porém, **não é** uma variável ponteiro. Não dá para escrever `v = v + 1` nem `v++`.

#### Passar por valor e passar o endereço
Uma função recebe **cópias**. Mudar a cópia não muda o original. Para mudar o original, passamos o endereço dele:

```cpp
void dobrar(int *n) { *n = *n * 2; }

int total = 8;
dobrar(&total);    // total passa a ser 16
```

O mesmo recurso permite entregar mais de um resultado. Uma função `divisao`, por exemplo, recebe dois endereços e grava neles o quociente e o resto.

Com vetores, a função sempre recebe o endereço do primeiro elemento. Disso saem duas consequências:
- a função pode mudar os valores do vetor original;
- ela **não sabe o tamanho**. É preciso passar o tamanho junto.

## Alocação Dinâmica de Memória

### Introdução
A memória de um programa tem quatro áreas:

| Área | O que guarda | Quando some |
|---|---|---|
| instruções | o programa compilado | no fim do programa |
| estática | variáveis globais e `static` | no fim do programa |
| **pilha** | variáveis locais | no fim da função ou do bloco |
| **heap** | o que veio de `new` | quando alguém chama `delete` |

A pilha se cuida sozinha, mas o tamanho de cada variável precisa ser conhecido antes. O heap aceita qualquer tamanho, decidido na hora. O preço é que a devolução passa a ser responsabilidade de quem programa.

A [demonstração](/laboratorio/ponteiros) mostra só a pilha e o heap, que são as áreas em que este capítulo mexe.

### Operadores new e delete
```cpp
int *p = new int;    // pede lugar para um int
*p = 7;
delete p;            // devolve o lugar
p = nullptr;         // p deixa de guardar um endereço vencido
```

O `delete` devolve **o bloco**, e não o ponteiro. A variável `p` continua existindo e ainda guarda o endereço antigo.

### Alocação dinâmica de vetores e matrizes
```cpp
float *notas = new float[n];
// ...
delete[] notas;
```

Os colchetes fazem par. O que veio de `new[]` volta com `delete[]`, e o que veio de `new` volta com `delete`. Trocar os dois é um erro que o compilador normalmente aceita.

Para uma matriz, há duas formas:
- **um bloco por linha**, mais um vetor de ponteiros. Ao devolver, as linhas vêm primeiro;
- **um bloco só** para os valores, mais um vetor de ponteiros para o começo de cada linha. São apenas dois pedidos, e a escrita `mat[i][j]` continua valendo. É a forma da versão revisada.

O [capítulo 5](/disciplinas/estrutura-de-dados-1/matriz-esparsa) mostra a matriz num vetor só, sem ponteiros para as linhas.

### Funções
Uma função pode criar um vetor e devolver o endereço dele. O cuidado é **onde** ele mora:

```cpp
float *errado() { float r[3]; return r; }           // r some no fim da função
float *certo()  { float *r = new float[3]; return r; }
```

No primeiro caso, quem chama recebe o endereço de algo que já não existe. No segundo, o bloco continua vivo, e **quem chama passa a ser responsável pelo `delete[]`**. Essa troca de dono precisa estar escrita no comentário da função.

### Os cinco erros clássicos

| Erro | Como acontece | O que se vê |
|---|---|---|
| acesso fora do bloco | usar `v[n]` num vetor de n posições | às vezes nada, às vezes outro dado estragado |
| vazamento | perder o único endereço de um bloco | o programa usa cada vez mais memória |
| ponteiro solto | usar o bloco depois do `delete` | valores que mudam sozinhos |
| devolver duas vezes | dois `delete` no mesmo bloco | falha, muitas vezes longe da causa |
| par trocado | `new` com `delete[]`, ou `new[]` com `delete` | comportamento imprevisível |

O pior deles é o que **parece funcionar**. Imagine um laço que soma a chuva de 3 dias e dá uma volta a mais. Nos nossos testes, que vigiam cada acesso à memória, os 3 totais saem certos, e só um aviso mostra a gravação depois do fim do vetor. A cena "Erro: gravar depois do fim do vetor", da [demonstração](/laboratorio/ponteiros), mostra um caso parecido. Em C++, não há aviso nem garantia: pode sair certo, sair errado ou falhar no `delete[]`.

A [demonstração](/laboratorio/ponteiros) mostra os quatro primeiros, linha por linha. O par trocado não tem cena, porque o estrago não aparece no desenho da memória: ele depende do compilador.

### E hoje?
O C++ atual tem formas que devolvem a memória sozinhas:
- `std::vector`, para vetores;
- `std::unique_ptr`, para um objeto com um dono só.

Os ponteiros não perderam o valor. Listas, árvores e grafos, dos próximos capítulos, são feitos deles. O que mudou é que raramente é preciso escrever `delete` à mão.

## Para conferir se entendeu
1. `p` é um `int*` que guarda o endereço 3000. Quanto é `p + 5`?
2. Por que uma função que recebe só `float *v` não consegue calcular a média de `v`?
3. Depois de `int *a = new int; int *b = a; delete a;`, falta um `delete b`?

<details>
<summary>Respostas</summary>

1. 3020, com `int` de 4 bytes.
2. Porque o endereço não diz quantos valores existem. Falta o tamanho.
3. Não. Existe um bloco só, com dois ponteiros para ele, e ele já foi devolvido. `delete b` seria devolver duas vezes.

</details>
