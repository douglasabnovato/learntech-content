# Matrizes

Este capítulo usa só o que os capítulos 1 a 5 ensinaram.

## A ideia do capítulo em quatro linhas
- Uma matriz é uma tabela: cada casa tem uma linha e uma coluna, contadas do 0.
- Primeiro a linha, depois a coluna: `m[linha][coluna]`.
- Para passar por tudo, um `for` dentro do outro. Para uma linha só, ou uma coluna só, basta um.
- Trocar os dois números não dá erro de compilação: dá outra casa.

## Criar
```c
int m[2][3] = {
    {5, 8, 2},
    {1, 9, 4}
};
```

São 2 linhas e 3 colunas: 6 casas. As linhas vão de 0 a 1, e as colunas, de 0 a 2.

| Forma | O que acontece |
|---|---|
| `int m[2][3];` | 6 casas sem valor conhecido |
| `int m[2][3] = {{5}, {1}};` | 5 e 1 na primeira coluna, e **zero** no resto |
| `int m[2][3] = {0};` | tudo zero |
| `int m[][3] = {{5, 8, 2}, {1, 9, 4}};` | o compilador conta as linhas. As colunas, não: elas são obrigatórias |

Dê nome às duas medidas, com `#define`. `LINHAS` e `COLUNAS` nos laços mostram na hora se alguém trocou uma pela outra.

## Usar
```c
m[1][2] = 7;
scanf("%d", &m[i][j]);
```

Um par de colchetes para cada número. A forma da matemática não serve: para o C, `m[1, 2]` é o mesmo que `m[2]`, uma linha inteira.

### Passar por tudo
```c
for (int i = 0; i < LINHAS; i++) {
    for (int j = 0; j < COLUNAS; j++) {
        printf("%4d", m[i][j]);
    }
    printf("\n");
}
```

O `i` escolhe a linha e fica parado enquanto o `j` passa por todas as colunas. O `printf("\n")` está fora do laço de dentro: um por linha.

O `%4d` reserva 4 lugares na tela para cada número, e as colunas ficam alinhadas.

### Só uma parte
| O que olhar | O que fica fixo | Laços |
|---|---|---|
| uma linha | a linha: `m[1][j]` | um |
| uma coluna | a coluna: `m[i][0]` | um |
| a diagonal de uma quadrada | nada: `m[i][i]` | um |
| a soma de **cada** linha | | dois, com `soma = 0` **entre** eles |

Na última, o lugar do `soma = 0` decide o resultado. Antes dos dois laços, a segunda linha começa com a soma da primeira.

## Passar do fim
Valem os cuidados do capítulo 4, agora em duas direções. E há uma surpresa.

As linhas ficam guardadas em seguida, uma depois da outra. Numa matriz de 2 por 3, `m[0][3]` não existe. Mas, na memória, ali costuma estar `m[1][0]`: o programa pega um valor da outra linha, e o erro não aparece.

Continua sendo erro. A opção `-fsanitize=address,undefined` do `gcc` costuma apontar.

## Os vizinhos
Muitos problemas olham as casas em volta. Os vizinhos da casa (`i`, `j`) têm linha de `i - 1` a `i + 1` e coluna de `j - 1` a `j + 1`.

Nas bordas, alguns não existem. Pergunte **antes** de usar:

```c
if (a >= 0 && a < LINHAS && b >= 0 && b < COLUNAS) {
    soma = soma + m[a][b];
}
```

E não escreva o resultado na mesma matriz: as casas seguintes ainda precisam dos valores antigos. Use outra, ou mostre direto na tela.

## Matriz e função
```c
int livres(int sala[][LUGARES], int fila);
```

- No parâmetro, o número de linhas pode faltar. **O de colunas, não**: sem ele, o compilador não sabe onde começa a linha seguinte.
- Na chamada, vai só o nome: `livres(sala, 1)`.
- Como o vetor, **a matriz não é copiada**. A função pode mudar o original.
- No capítulo 4, um `const` no parâmetro avisava que a função só ia ler. Com matriz, em C11, isso gera um aviso do compilador na chamada. Por isso os programas daqui não usam.

## Mais de duas medidas
`int livro[10][30][60]` pode ser página, linha e coluna. A ideia é a mesma, com um laço para cada medida.

Um vetor de textos também é uma matriz: `char nomes[3][21]` guarda 3 nomes de até 20 letras, e `nomes[1]` é o segundo nome inteiro.

A [demonstração](/laboratorio/matrizes) mostra cada casa lida e mudada.

## Para conferir se entendeu
1. Em `int m[4][6]`, qual é a última casa?
2. Para somar uma coluna, qual dos dois números anda?
3. Por que o Jogo da Vida não pode escrever a resposta em cima do próprio tabuleiro?

<details>
<summary>Respostas</summary>

1. `m[3][5]`.
2. O da linha, que é o primeiro.
3. Porque a casa seguinte contaria vizinhos que já mudaram.

</details>
