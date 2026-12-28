# Heaps

## A ideia do capítulo em quatro linhas
- Às vezes só interessa saber **quem é o próximo**: o maior, o mais urgente, o mais barato.
- A heap deixa esse valor sempre na raiz. O resto fica só **meio** arrumado, e isso sai barato.
- Ela é uma árvore completa guardada num **vetor**, sem nenhum ponteiro.
- Inserir e remover custam O(log n). Olhar o primeiro custa O(1).

## Definição
Uma **heap binária** segue duas regras:

1. **Forma:** é uma árvore binária completa. Só o último nível pode ter lugares vagos, e eles ficam à direita.
2. **Ordem:** na **heap de máximo**, nenhum filho é maior que o pai. Na **heap de mínimo**, nenhum filho é menor.

```
          88
        /    \
      64      71
     /  \    /
   30   52  45
```

A raiz é o maior valor de todos. Entre **irmãos**, não há regra: o 64 pode ficar à esquerda do 71.

### Heap não é árvore de busca
| \ | Árvore de busca | Heap de máximo |
|---|---|---|
| À esquerda do nó | só menores | só menores ou iguais |
| À direita do nó | só maiores | só menores ou iguais |
| Onde está o maior | descendo à direita | na raiz |
| Procurar um valor qualquer | O(altura) | O(n) |
| Altura | depende da ordem de inserção | sempre a menor possível |

> A palavra *heap* também dá nome à região de memória usada pelo `new`. São coisas diferentes, com o mesmo nome.

## Representação
Numa árvore completa não há buracos. Por isso, basta escrever os níveis em sequência num vetor:

| Casa | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Valor | 88 | 64 | 71 | 30 | 52 | 45 |

As contas substituem os ponteiros. Para o nó da casa i:

| Quem | Casa | Para i = 1 |
|---|---|---|
| Filho à esquerda | 2i + 1 | 3 (o 30) |
| Filho à direita | 2i + 2 | 4 (o 52) |
| Pai | (i − 1) / 2, sem a parte quebrada | 0 (o 88) |

Se a conta do filho passar do fim do vetor, o filho não existe.

## Inserção
1. Coloque o valor na primeira casa livre. A forma continua certa.
2. **Suba:** enquanto ele for maior que o pai, troque os dois.

**Exemplo.** Inserir o 75 na heap acima. Ele entra na casa 6, e o pai é o 71: trocam. O novo pai é o 88: para.

## Remoção
Só se remove a **raiz**.

1. Leve o último valor para a raiz e diminua o vetor. A forma continua certa.
2. **Desça:** enquanto algum filho for maior, troque com o **maior dos dois**.

**Por que o maior?** Quem sobe vira pai do irmão. Se subisse o menor, a regra quebraria ali mesmo. É a cena "Erro: trocar com o filho menor", da [demonstração](/laboratorio/heaps).

**Três cuidados ao descer:** o nó pode não ter filhos, pode ter só o da esquerda, e a conta 2i + 2 pode cair fora do vetor.

## Quanto custa
Subir e descer percorrem no máximo a altura. Como a árvore é completa, a altura é a parte inteira de log₂ n.

| Estrutura | Ver o maior | Inserir | Remover o maior |
|---|---|---|---|
| Vetor fora de ordem | O(n) | O(1) | O(n) |
| Vetor em ordem crescente | O(1) | O(n) | O(1) |
| **Heap** | **O(1)** | **O(log n)** | **O(log n)** |

Os vetores são ótimos numa operação e ruins em outra. A heap é boa em todas.

(No C++, inserir no fim de um `std::vector` às vezes exige copiar tudo para um espaço maior. Na média de muitas inserções, isso não muda a conta.)

## Construir a partir de um vetor
Dá para inserir os valores um por um, em O(n log n). Mas há um jeito melhor:

- as folhas não têm para onde descer: já estão certas;
- comece no **último pai**, a casa n/2 − 1, e volte até a raiz, descendo cada valor.

O custo é **O(n)**. O motivo: metade dos nós não desce, um quarto desce no máximo um nível, um oitavo desce dois. Só a raiz pode descer tudo.

## Aplicações
### Lista de prioridades
Cada item tem um valor e uma prioridade. Sai sempre o de maior prioridade.

**E no empate?** A heap **não** respeita a ordem de chegada por conta própria: veja a cena "Erro: empate fora da ordem de chegada", da [demonstração](/laboratorio/heaps). A saída é guardar também um número de chegada e comparar por ele quando a prioridade empatar.

A pilha e a fila são casos particulares: numa, tem prioridade quem chegou por último; na outra, quem chegou primeiro.

### Ordenação (Heapsort)
1. Transforme o vetor numa heap de **máximo**.
2. Troque a raiz com a última casa. O maior está no lugar definitivo.
3. Diminua a heap em 1, desça a nova raiz e repita.

Custa O(n log n) em **qualquer** caso e não precisa de outro vetor.

### Os k maiores
Para achar os 10 maiores entre um milhão, não é preciso ordenar tudo. Use uma heap de **mínimo** com 10 lugares. A raiz é o pior dos melhores: quem for maior que ela toma o lugar.

## Na biblioteca do C++
`std::priority_queue` é uma heap de **máximo**. Para sair o menor, use `std::greater` como comparação. Cuidado: na nossa `Heap`, é o contrário, porque a pergunta dela é "quem sai antes?".

`std::make_heap`, `std::push_heap` e `std::pop_heap` fazem o mesmo trabalho direto num vetor.

## Para conferir se entendeu
1. O vetor 50, 20, 40, 25 é uma heap de máximo?
2. Um vetor em ordem decrescente é sempre uma heap de máximo?
3. Numa heap de máximo com 1.000 valores diferentes, em que casas pode estar o segundo maior?

<details>
<summary>Respostas</summary>

1. Não. O 25, na casa 3, é filho do 20, na casa 1.
2. Sim. O pai vem sempre antes do filho no vetor e, portanto, não é menor.
3. Só na 1 ou na 2. Em qualquer outra, ele teria acima dele dois valores maiores.

</details>
