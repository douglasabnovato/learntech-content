# Recursão, ponteiros e memória

**Antes de começar:** caso base e pilha de execução estão no [capítulo 2 de Estrutura de Dados I](/disciplinas/estrutura-de-dados-1/recursividade). Endereço, `new` e `delete` estão no [capítulo 3](/disciplinas/estrutura-de-dados-1/ponteiros). Este capítulo não repete essa parte.

## A ideia do capítulo em quatro linhas
- Um pedaço de vetor também é um vetor: basta um ponteiro para o começo e um tamanho.
- Isso permite recursão sem copiar nada.
- Trocar valores e trocar ponteiros são operações diferentes.
- Quando o total é desconhecido, o vetor muda de bloco. Os endereços guardados antes deixam de valer.

## Recursão no laboratório

### Um passo que anda
Para mostrar de `a` até `b`, mostramos `a` e pedimos o resto a partir de `a + passo`. O caso base é "`a` passou de `b`".

Ter caso base não basta. É preciso **chegar mais perto dele** a cada chamada:

| Passo | "Passou de b" quer dizer | De 8 a 1 |
|---|---|---|
| positivo | `a > b` | não mostra nada |
| negativo | `a < b` | com −3: 8 5 2 |
| zero | nunca acontece | não termina |

Por isso, a nossa função escolhe o teste pelo sinal do passo e recusa o zero.

### O resto do vetor também é um vetor
Se `v` aponta para o primeiro valor, `v + 1` aponta para o segundo. O par (`v + 1`, `n - 1`) descreve o mesmo vetor sem a primeira casa:

```cpp
long long somar(const int* v, int n) {
    if (n == 0) return 0;
    return v[0] + somar(v + 1, n - 1);
}
```

O `n` é 0 ou mais. Nenhum valor é copiado. Em cada chamada, `v[0]` é uma casa diferente.

O `const` promete que a função só lê. Se alguém escrever `v[0] = 9` ali dentro, o programa não compila.

### Um por vez ou ao meio
Para achar o menor valor, há dois jeitos de dividir:

| \ | Tirar um por vez | Dividir ao meio |
|---|---|---|
| Chamadas para n valores | n | 2n − 1 |
| Altura da pilha | n | cresce com o logaritmo de n |
| Com n = 1.000 | 1.000 chamadas, altura 1.000 | 1.999 chamadas, **altura 11** |

Dividir ao meio **não** faz menos comparações: as duas formas olham todos os valores. O ganho está na pilha, que quase não cresce.

É diferente da busca binária, que joga metade fora. Aqui, as duas metades são visitadas.

### E o laço?
Somar, contar e achar o menor são mais simples com um laço, que usa sempre as mesmas variáveis. Nestes exercícios, a recursão serve de treino. Ela vence em estruturas que se dividem, como as [árvores](/disciplinas/estrutura-de-dados-1/arvores).

## Ponteiros no laboratório

### Três funções para trocar
| Assinatura | Chamada | Troca x e y? |
|---|---|---|
| `trocar(int a, int b)` | `trocar(x, y)` | **não**: mexe em cópias |
| `trocar(int* a, int* b)` | `trocar(&x, &y)` | sim |
| `trocar(int& a, int& b)` | `trocar(x, y)` | sim |

`int&` é uma **referência**: outro nome para a mesma variável. Ela já nasce ligada a alguém e não muda de alvo. Dentro da função, não é preciso o asterisco.

A primeira e a terceira têm a mesma chamada. Olhando só para `trocar(x, y)`, não dá para saber se algo muda. É preciso ler a assinatura.

A biblioteca já traz a troca pronta: `std::swap(x, y)`, em `<utility>`.

### Trocar os valores ou trocar os ponteiros
Com `p` apontando para `x` e `q` para `y`:
- `trocar(p, q)` usa os endereços e muda **x e y**;
- `trocarPonteiros(p, q)` muda **p e q**, e `x` e `y` ficam como estavam.

A segunda recebe `int*&`, uma referência a um ponteiro. Ela é útil quando cada ponteiro leva a um bloco grande: trocar dois endereços custa o mesmo para 10 ou para 10 milhões de valores.

### Mais de um resultado
Uma função que filtra um vetor tem duas respostas: **onde** está o bloco novo e **quantos** valores ele tem. Uma sai no `return`, e a outra, por referência:

```cpp
int* separarPares(const int* v, int n, int& quantos);
```

O comentário da função precisa dizer quem faz o `delete[]`. Aqui, é quem chama.

## Um vetor que cresce

### Quando não sabemos o total
`new int[n]` exige o tamanho antes. Se os números chegam até a entrada acabar, a saída é trocar de bloco quando a casa livre acaba:

1. pedir um bloco **maior**;
2. **copiar** os valores;
3. **devolver** o bloco antigo;
4. guardar o endereço do novo.

A ordem importa. Devolver antes de copiar perde os valores. Guardar o novo endereço antes de devolver perde o bloco antigo.

### Por que dobrar
Aumentar uma casa por vez obriga a copiar tudo a cada número. Dobrar deixa as cópias raras:

| Para ler 1.000 números | Valores copiados |
|---|---|
| uma casa a mais por vez | 499.500 |
| o dobro por vez | **1.023** |

O preço é a sobra: no pior momento, quase metade do bloco está vazia.

### O endereço que ficou velho
Depois de crescer, os valores moram em outro lugar. Um ponteiro guardado antes, como `int* primeiro = &v[0];`, ainda leva ao bloco devolvido. Usá-lo é o **ponteiro solto** do [capítulo 3 de Estrutura de Dados I](/disciplinas/estrutura-de-dados-1/ponteiros), e quase sempre aparece longe da causa.

A saída é guardar a **posição**, e não o endereço: `v[0]` vale antes e depois.

O `std::vector` faz tudo isto sozinho: pede, copia e devolve. O cuidado com endereços guardados, porém, **continua valendo** para ele.

A [demonstração](/laboratorio/recursao-ponteiros-e-memoria) mostra as somas, as trocas e o vetor que cresce, passo a passo.

## Para conferir se entendeu
1. Em `somar(v + 1, n - 1)`, o que acontece se alguém esquecer o `- 1` do `n`?
2. `trocar(x, y)` não mudou nada. Como a função deve ter sido escrita, e como corrigir sem mexer na chamada?
3. Um bloco de 8 casas está cheio, e chega mais um número. Quantos valores são copiados?

<details>
<summary>Respostas</summary>

1. O `n` nunca chega a 0. A função lê depois do fim do vetor, e a pilha não para de crescer.
2. Foi escrita como `trocar(int a, int b)`, que troca só as cópias. A correção é `trocar(int& a, int& b)`.
3. 8. O bloco novo tem 16 casas, e o número que chegou entra na nona.

</details>
