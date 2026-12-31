# Vetores

Este capítulo usa só o que os capítulos 1 a 3 ensinaram.

## A ideia do capítulo em quatro linhas
- Um vetor é uma fila de caixas do mesmo tipo, com um nome só.
- Cada caixa tem uma posição, e a primeira é a **0**.
- Com um `for`, a mesma linha serve para todas as caixas.
- O C não confere se a posição existe: quem confere é você.

## Por que um vetor
Para somar 7 números, basta um acumulador: lê, soma e esquece. Mas quantos dias ficaram **acima da média**? A média só é conhecida no fim, e aí é preciso olhar os valores de novo. Eles têm de estar guardados.

Sete variáveis, `dia1`, `dia2` e assim por diante, resolvem mal: cada uma pede a sua linha. E se fossem 365?

## Criar
```c
int passos[7];
```

São 7 caixas de `int`, nas posições **0 a 6**. O 7 é a quantidade, e não a última posição.

| Forma | O que acontece |
|---|---|
| `int v[4];` | 4 caixas sem valor conhecido |
| `int v[4] = {5, 8, 2, 6};` | uma lista, na ordem |
| `int v[4] = {5};` | o 5 na primeira, e **zero** nas outras |
| `int v[4] = {0};` | tudo zero |
| `int v[] = {5, 8, 2};` | o compilador conta: 3 caixas |

Dentro do `main`, um vetor sem lista começa com restos, como qualquer variável do capítulo 1.

### Dar nome ao tamanho
```c
#define DIAS 7

int passos[DIAS];
```

O `#define` fica no alto do arquivo, sem `=` e sem `;`. Antes de compilar, cada `DIAS` é trocado por 7. O número aparece num lugar só, e o nome diz o que ele é.

O tamanho não muda depois. Se não souber quantos valores virão, escolha um máximo, use só as primeiras caixas e guarde numa variável **quantas estão em uso**. Não aceite mais do que o máximo.

## Usar
```c
passos[2] = 9000;
passos[i] = passos[i] + 1;
scanf("%d", &passos[i]);
```

Entre os colchetes vai qualquer conta que dê um inteiro. Não confunda a **posição** com o **valor**: em `v[2] = 9`, a posição é 2, e o valor é 9.

### Percorrer
```c
for (int i = 0; i < DIAS; i++) {
    soma = soma + passos[i];
}
```

Este é o `for` para decorar: começa em 0, vai **enquanto for menor** que o tamanho.

O vetor não pode ser usado de uma vez só. Não há `printf` de um vetor de números inteiro, nem `a = b` para copiar um no outro, nem `a == b` para comparar o conteúdo. Faça caixa por caixa.

## Passar do fim
Num vetor de 3 caixas, a posição 3 não existe. Mas o programa compila, e o C usa o que estiver ali na memória.

O resultado pode ser um número estranho, o programa parado, outra variável estragada ou **nada de visível**. O último é o pior, porque o erro fica escondido.

Três causas comuns:
- `<=` no lugar de `<`;
- usar uma posição que a pessoa digitou, sem conferir;
- olhar o vizinho, `v[i + 1]`, na última volta.

O `gcc` tem uma opção que pega muitos desses erros, mas não todos: `-fsanitize=address,undefined`. O programa avisa e para na hora do erro.

## Quatro jeitos de percorrer

### Achar o maior
Confira antes se há ao menos um valor. Guarde a **posição** do maior até agora, e comece pela primeira caixa:

```c
int m = 0;
for (int i = 1; i < n; i++) {
    if (v[i] > v[m]) {
        m = i;
    }
}
```

Começar com um valor inventado, como `maior = 0`, falha quando todos são negativos.

### Procurar
Ao achar, pare. Se acabar sem achar, responda com algo que nunca seria uma posição, como −1. Quem chamou precisa conferir o −1 **antes** de usar a resposta como posição.

### Contar por valor
Para contar as faces de um dado, crie um contador para cada face. A face é a posição: `vezes[face]++`. Confira antes se o valor cabe no vetor.

### Andar com as caixas
Para tirar o primeiro, cada caixa recebe a seguinte, **do começo para o fim**. Para abrir lugar no começo, cada caixa recebe a anterior, **do fim para o começo**. Na ordem trocada, um valor é apagado antes de ser copiado.

## Vetor e função
```c
int posicaoDoMaior(const int v[], int n);
```

- No parâmetro, os colchetes ficam vazios. Na chamada, vai só o nome: `posicaoDoMaior(pontos, n)`.
- **O tamanho vai junto**, em outro parâmetro. A função não tem como descobrir.
- **O vetor não é copiado.** A função usa as mesmas caixas de quem chamou, e pode mudá-las.
- `const` na frente avisa que a função só vai ler. Se ela tentar mudar, o compilador recusa.

É o contrário do que acontece com um `int`, no capítulo 2. O `return` não devolve um vetor: para isso, a função muda o que recebeu.

A [demonstração](/laboratorio/vetores) mostra cada caixa lida e mudada.

## Para conferir se entendeu
1. Quais são as posições de `double precos[10]`?
2. O que há em cada caixa de `int v[5] = {3, 1};`?
3. Por que a função precisa receber o tamanho do vetor?

<details>
<summary>Respostas</summary>

1. De 0 a 9.
2. 3, 1, 0, 0 e 0.
3. Porque ela recebe só o lugar das caixas, e não quantas são.

</details>
