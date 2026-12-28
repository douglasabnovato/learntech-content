# Introdução à ordenação

## A ideia do capítulo em quatro linhas
- **Bolha:** troca vizinhos fora de ordem até não haver mais trocas.
- **Seleção:** procura o menor e o põe na frente. Depois repete com o resto.
- **Inserção:** pega um valor por vez e o encaixa na parte que já está em ordem.
- **Shell:** é a inserção, mas primeiro com saltos grandes. É o único dos quatro que serve para milhares de valores.

## Introdução
**Ordenar** é rearrumar os valores em ordem crescente ou decrescente.

O maior motivo é **buscar depois**. Num vetor em ordem, a busca binária descarta metade a cada comparação. A ordem também deixa os iguais lado a lado, o que ajuda a achar repetidos e a contar.

### Alguns conceitos
| Palavra | Significado |
|---|---|
| **Registro** | um item da tabela, como um aluno |
| **Chave** | o campo usado para comparar, como a nota |
| **Ordenação interna** | tudo cabe na memória principal |
| **Ordenação externa** | os dados não cabem, e parte fica no disco |
| **Estável** | registros com chaves iguais mantêm a ordem em que estavam |

Neste capítulo, toda ordenação é interna.

### Vale a pena ordenar?
Depende de quantas buscas vêm depois. Para uma busca só, percorrer o vetor é mais barato do que ordenar. O exercício 16 faz a conta.

### Como medir
Contamos **comparações** e **gravações** no vetor. Uma troca são duas gravações. Olhamos três situações: o melhor caso, o pior e o médio.

## Método BubbleSort (bolha)
```cpp
for (int fim = n - 1; fim > 0; fim--) {
    bool trocou = false;
    for (int i = 0; i < fim; i++) {
        if (v[i + 1] < v[i]) { std::swap(v[i], v[i + 1]);  trocou = true; }
    }
    if (!trocou) break;
}
```

A cada passada, o maior da parte que falta chega ao fim. Por isso, a passada seguinte pode ser mais curta.

A variável `trocou` é uma melhoria: sem nenhuma troca, o vetor está pronto. Sem ela, um vetor já em ordem custaria O(n²) comparações.

## Método SelectionSort (seleção)
```cpp
for (int i = 0; i < n - 1; i++) {
    int m = i;
    for (int j = i + 1; j < n; j++) {
        if (v[j] < v[m]) m = j;
    }
    if (m != i) std::swap(v[i], v[m]);
}
```

São sempre n(n − 1)/2 comparações, em qualquer ordem inicial. Em troca, ele faz no máximo n − 1 trocas: o menor número entre os três métodos simples, no pior caso.

**Não é estável:** a troca pode jogar um valor por cima de um igual. É a cena "Erro: a seleção embaralha os iguais", da [demonstração](/laboratorio/introducao-a-ordenacao).

## Método InsertionSort (inserção)
```cpp
for (int i = 1; i < n; i++) {
    int pivo = v[i], j = i;
    while (j > 0 && pivo < v[j - 1]) {
        v[j] = v[j - 1];  j--;
    }
    v[j] = pivo;
}
```

É como arrumar cartas na mão. A parte da esquerda está sempre em ordem, e o **pivô** entra nela.

Num vetor quase em ordem, cada pivô anda pouco, e o custo fica perto de O(n).

**O detalhe do `<`:** com `<=`, o pivô passaria na frente dos iguais, e o método deixaria de ser estável.

## Método ShellSort
O ponto fraco da inserção é andar **uma casa por vez**. Um valor pequeno no fim do vetor precisa de muitos passos para chegar ao começo.

O Shell, criado por Donald Shell em 1959, compara cada valor com quem está **h casas antes**. Com h grande, os valores dão saltos longos. Depois, h diminui. No fim, com h = 1, ele é a inserção comum, mas num vetor quase pronto.

**Quais passos usar?** Um conjunto conhecido, atribuído a Knuth, começa em 1 e segue a conta h = 3h + 1: 1, 4, 13, 40, 121, 364... Comece pelo maior que servir e volte. No nosso código, para 1.000 valores: 364, 121, 40, 13, 4, 1.

O último passo **tem** de ser 1. Sem ele, o vetor pode terminar fora de ordem.

**Não é estável:** um salto pode passar por cima de um igual.

## Comparação
| Método | Melhor caso | Caso médio | Pior caso | Estável? |
|---|---|---|---|---|
| Bolha, com `trocou` | O(n) | O(n²) | O(n²) | sim |
| Seleção | O(n²) | O(n²) | O(n²) | não |
| Inserção | O(n) | O(n²) | O(n²) | sim |
| Shell, passos 3h + 1 | O(n log n) | sem fórmula exata conhecida | O(n^1,5) | não |

Os quatro usam só O(1) de memória a mais.

**Na prática.** Comparações contadas por um programa nosso em JavaScript, num vetor sorteado de cada tamanho:

| Método | 1.000 valores | 10.000 valores |
|---|---|---|
| Bolha | 499 mil | 50 milhões |
| Seleção | 500 mil | 50 milhões |
| Inserção | 255 mil | 25 milhões |
| Shell | 14 mil | 242 mil |

Com 10 vezes mais valores, os três primeiros fazem perto de 100 vezes mais comparações. O Shell faz cerca de 17 vezes mais.

## Qual escolher
- **Poucos valores, ou quase em ordem:** inserção.
- **Gravar é caro e comparar é barato:** seleção.
- **Alguns milhares, com código curto:** Shell.
- **No dia a dia:** a ordenação da linguagem, como `std::sort` ou `std::stable_sort`.

A bolha serve mais para aprender.

## Para conferir se entendeu
1. O vetor já está em ordem, e a bolha usa a variável `trocou`. Qual dos quatro faz mais comparações?
2. Por que a inserção com h = 4 sozinha não basta?
3. Você quer ordenar por nome e, depois, por cidade, sem perder a ordem dos nomes. O que o segundo método precisa ter?

<details>
<summary>Respostas</summary>

1. A seleção: sempre n(n − 1)/2.
2. Ela só põe em ordem os valores que estão a 4 casas um do outro. Os vizinhos nunca são comparados.
3. Ser estável.

</details>
