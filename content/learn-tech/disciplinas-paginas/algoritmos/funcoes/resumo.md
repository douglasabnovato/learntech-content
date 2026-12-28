# Funções

Este capítulo usa só o que o [capítulo 1](/disciplinas/algoritmos/dados-entrada-e-saida) ensinou.

## A ideia do capítulo em quatro linhas
- Uma função é um pedaço do programa com nome, que faz uma tarefa.
- Quem chama entrega valores e espera; a função trabalha e pode devolver uma resposta.
- Cada função tem as próprias variáveis, que somem quando ela termina.
- O que a função recebe é uma cópia: mudar a cópia não muda o original.

## Por que dividir
Você já usou funções prontas: `printf` e `scanf`. Não foi preciso saber como elas são feitas, só o que pedir. Agora você vai criar as suas.

Três motivos:
- **Escrever uma vez.** O cálculo do desconto fica num lugar só. Se a regra mudar, você conserta num lugar só.
- **Ler melhor.** `comDesconto(80, 10)` diz o que faz. A conta solta não diz.
- **Testar em partes.** Dá para conferir uma função sozinha antes de usá-la.

## As partes de uma função
```c
double comDesconto(double preco, double porcento) {
    return preco - preco * porcento / 100;
}
```

| Parte | Nome | O que diz |
|---|---|---|
| `double` no começo | tipo de retorno | a resposta tem parte decimal |
| `comDesconto` | nome | como ela será chamada |
| `double preco, double porcento` | parâmetros | o que ela precisa receber |
| o que está entre `{` e `}` | corpo | o que ela faz |
| `return …;` | retorno | entrega a resposta e termina |

Cada parâmetro tem o próprio tipo. Escrever `double preco, porcento` é erro.

Escrever a função não a executa. Ela só roda quando alguém **chama**.

## Chamar
```c
double final = comDesconto(80, 10);
```

Os valores entregues, 80 e 10, são os **argumentos**. Eles entram nos parâmetros **pela ordem**: o primeiro em `preco`, o segundo em `porcento`.

O que acontece:
1. O `main` para nessa linha e espera.
2. `preco` nasce com 80, e `porcento`, com 10.
3. A função calcula e devolve 72.
4. O `main` continua: o 72 entra no lugar da chamada e vai para `final`.

Um argumento pode ser um número, uma variável, uma conta ou até outra chamada:

```c
comDesconto(preco, 5 + 5)
comDesconto(comDesconto(100, 10), 10)
```

Na segunda linha, a chamada de dentro roda primeiro. Dela sai 90, e de fora sai 81. Dois descontos de 10% não são um de 20%.

### Guarde a resposta
Uma chamada sozinha na linha joga a resposta fora:

```c
comDesconto(80, 10);            // calcula 72, e ninguém guarda
```

O programa compila e parece certo. Para usar a resposta, guarde numa variável, mostre na tela ou ponha numa conta.

## O `return`
- **Devolve um valor só.**
- **Termina a função na hora.** Uma linha escrita logo depois dele não roda.
- O valor é convertido para o tipo de retorno. Se a função é `int` e a conta dá 7.5, volta 7.

Esquecer o `return` numa função que promete um valor é erro, e o resultado de quem usar essa resposta pode ser qualquer um. O compilador costuma avisar.

## Funções que não devolvem nada
```c
void mostrarLinha(int quantos, double preco) {
    printf("%d x %.2f\n", quantos, preco);
}
```

A palavra `void` quer dizer "vazio". Essa função **faz** algo, mostrar, mas não tem resposta. Ela termina na chave que fecha, e é chamada sozinha:

```c
mostrarLinha(2, 4.50);
```

Tentar guardar a resposta dela é erro, porque não há resposta.

**Mostrar não é devolver.** O `printf` escreve para a pessoa ler. O `return` entrega para o programa usar. Uma função que só mostra o resultado não serve para uma conta seguinte. Na dúvida, devolva, e deixe quem chamou decidir se mostra.

Uma função sem parâmetros leva `void` entre os parênteses, como o `main`: `int main(void)`. Na chamada, os parênteses ficam vazios: `saudar()`.

## Cada função com as suas variáveis
O lugar em que um nome vale é o seu **escopo**. Uma variável criada numa função, ou recebida como parâmetro, é **local**: só existe ali, e só enquanto a função roda.

Isso explica três coisas:
- uma função não enxerga as variáveis de outra;
- o mesmo nome em duas funções são **duas caixas**;
- na chamada seguinte, as caixas são novas, e não lembram dos valores antigos.

## O parâmetro é uma cópia
```c
int dobro(int n) {
    n = 2 * n;
    return n;
}
```

```c
int a = 5;
int b = dobro(a);
```

O teste de mesa ganha um grupo de colunas para cada função:

| linha | main: a | main: b | dobro: n |
|---|---|---|---|
| `int a = 5;` | 5 | – | – |
| `int b = dobro(a);` (chama) | 5 | – | – |
| `int dobro(int n)` | 5 | – | 5 |
| `n = 2 * n;` | 5 | – | 10 |
| `return n;` | 5 | – | 10 |
| `int b = dobro(a);` (volta) | 5 | 10 | – |

O `n` virou 10, e o `a` continuou 5. Isso se chama **passagem por valor**: vai o valor, e não a caixa.

Para mudar o `a`, use a resposta: `a = dobro(a);`.

E o `scanf`, que muda a variável? Ele recebe `&idade`, que diz **onde** a caixa está. Criar funções assim é possível, mas fica fora deste capítulo.

## Onde escrever
O compilador lê de cima para baixo. Ao chegar numa chamada, ele já precisa conhecer a função. Há dois jeitos.

**1. A função inteira antes do `main`.** É o mais simples para programas curtos.

**2. Só a declaração antes, e o corpo depois:**

```c
double area(double largura, double altura);   // declaração, com ;

int main(void) {
    printf("%.1f\n", area(4, 2.5));
    return 0;
}

double area(double largura, double altura) {  // corpo, sem ;
    return largura * altura;
}
```

A **declaração**, também chamada de protótipo, é a primeira linha da função com ponto e vírgula. Ela basta para o compilador conferir quantos valores a chamada entrega e de que tipo.

Em qualquer dos jeitos, o programa começa no `main`, e não na primeira linha do arquivo.

## Como criar uma função
Responda antes de escrever:
1. **Qual é a tarefa?** Se a resposta tem "e", talvez sejam duas funções.
2. **O que ela precisa receber?** São os parâmetros.
3. **O que ela devolve?** É o tipo de retorno. Se nada, `void`.
4. **Que exemplo eu sei de cabeça?** Com 80 e 10, tem de sair 72. Esse é o seu teste.

Um bom nome já responde à primeira pergunta: `comDesconto` ajuda, e `calc2` não.

A [demonstração](/laboratorio/funcoes) mostra as chamadas linha a linha.

## Para conferir se entendeu
1. Qual é a diferença entre parâmetro e argumento?
2. `void f(int n)` faz `n = 0;`. Depois de `int a = 3; f(a);`, quanto vale `a`?
3. Por que `printf` dentro da função não substitui o `return`?

<details>
<summary>Respostas</summary>

1. O parâmetro é a variável escrita na função. O argumento é o valor entregue na chamada.
2. 3: a função zerou a cópia.
3. Porque ele só mostra na tela. O resto do programa não recebe o valor.

</details>
