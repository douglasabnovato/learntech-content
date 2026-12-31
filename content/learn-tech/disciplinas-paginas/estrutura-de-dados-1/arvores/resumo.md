# Árvores

## A ideia do capítulo em quatro linhas
- Numa lista, cada nó aponta para um. Numa **árvore**, um nó pode apontar para vários.
- Quase toda função de árvore é recursiva: resolva os filhos e junte com o nó.
- Na **árvore binária de busca**, cada comparação descarta um lado inteiro.
- Isso só é rápido se a árvore for **baixa**. Inserir em ordem crescente a transforma numa lista.

## Pesquisa sequencial e pesquisa binária
Procurar num vetor qualquer é olhar um por um: O(n). Num vetor em ordem, a pesquisa binária do [capítulo 2](/disciplinas/estrutura-de-dados-1/recursividade) corta a metade a cada olhada: O(log n).

Mas manter o vetor em ordem custa caro. Inserir no meio empurra os outros: O(n). A árvore de busca tenta ficar com os dois: procurar depressa **e** inserir sem empurrar ninguém.

## Definições
Vamos usar esta árvore:

```
        50
       /  \
     30    70
    /  \     \
  20    40    80
```

| Palavra | Significado | No exemplo |
|---|---|---|
| **Raiz** | o nó que não tem pai | 50 |
| **Pai** e **filho** | os dois lados de uma seta | 30 é pai de 20 |
| **Folha** | nó sem filhos | 20, 40, 80 |
| **Grau** de um nó | quantos filhos ele tem | 30 tem grau 2, e 70, grau 1 |
| **Grau da árvore** | o maior grau entre os nós | 2 |
| **Nível** | quantas setas da raiz até o nó | 50 está no nível 0, e 40, no 2 |
| **Altura** de um nó | quantas setas até a folha mais distante abaixo dele | 30 tem altura 1 |
| **Altura da árvore** | a altura da raiz | 2 |
| **Subárvore** | um nó com tudo o que está abaixo dele | 30, 20 e 40 |

Por convenção, a árvore **vazia** tem altura **−1**. Assim, a conta "1 + a maior altura dos filhos" dá 0 para uma folha, sem caso especial.

Há livros que começam os níveis em 1. Confira a convenção antes de comparar respostas.

## Árvore binária
Cada nó tem no máximo dois filhos, e eles têm **lado**: um filho só à esquerda é diferente de um filho só à direita.

| Forma | Regra |
|---|---|
| **Estritamente binária** | todo nó tem 0 ou 2 filhos |
| **Cheia** | todos os níveis estão completos |
| **Completa** | só o último nível pode não estar completo, e ele é preenchido da esquerda para a direita |

Numa árvore cheia, o nível i tem 2ⁱ nós. No total, são 2^(h+1) − 1. Com altura 2: 1 + 2 + 4 = 7.

Os nomes mudam de um livro para outro. O que aqui é "cheia" pode aparecer como "perfeita".

### Representação
**Num vetor:** cada casa guarda o valor e as **posições** dos dois filhos, com −1 para "não tem".

**Encadeada:** cada nó guarda o valor e dois ponteiros. É a forma mais comum:

```cpp
struct No {
    int valor;
    std::unique_ptr<No> esq;
    std::unique_ptr<No> dir;
};
```

## Percursos
Numa lista, só há um caminho natural. Numa árvore, é preciso escolher **quando** visitar o nó:

| Percurso | Ordem | No exemplo | Bom para |
|---|---|---|---|
| **Pré-ordem** | nó, esquerda, direita | 50, 30, 20, 40, 70, 80 | copiar a árvore |
| **Em ordem** | esquerda, nó, direita | 20, 30, 40, 50, 70, 80 | listar em ordem crescente |
| **Pós-ordem** | esquerda, direita, nó | 20, 40, 30, 80, 70, 50 | apagar a árvore |
| **Em largura** | nível por nível | 50, 30, 70, 20, 40, 80 | achar o nó mais perto da raiz |

Os três primeiros vão fundo antes de ir para o lado. Usam uma **pilha**, que costuma ser a de chamadas. O último usa uma **fila**: sai um nó, entram os filhos dele. São as duas estruturas do [capítulo 7](/disciplinas/estrutura-de-dados-1/pilhas-e-filas).

Todos custam O(n), porque passam uma vez por cada nó.

**Por que pós-ordem para apagar?** Se o pai sumir primeiro, perdemos o endereço dos filhos.

## O molde da recursão
A maioria das funções do capítulo cabe neste molde:

```cpp
int contar(const No* p) {
    if (p == nullptr) return 0;                    // árvore vazia
    return 1 + contar(p->esq.get()) + contar(p->dir.get());
}
```

Para a altura, troque a soma pelo maior dos dois lados e o 0 por −1.

**O limite:** a pilha de chamadas chega à altura da árvore. Numa árvore que virou uma lista muito longa, ela pode estourar, até na hora de apagar os nós.

## Árvore binária de busca
**Regra:** à esquerda de um nó, **todos** são menores que ele. À direita, **todos** são maiores.

Repare no "todos". Não basta olhar os filhos: a cena "Erro: conferir só os filhos", da [demonstração](/laboratorio/arvores), mostra uma árvore errada em que cada pai combina com os próprios filhos.

**E os repetidos?** O material aceita valores iguais à direita. A nossa versão os recusa, o que deixa as contas mais simples.

### Buscar
Compare com o nó. Igual: achou. Menor: esquerda. Maior: direita. Sem nó: não está.

Numa árvore binária qualquer, seria preciso olhar os dois lados.

### Inserir
Faça a busca. O lugar onde ela termina sem achar é o lugar do nó novo. Ele entra sempre como **folha**.

### Remover
São três casos:

1. **Folha:** é só tirar.
2. **Um filho:** ele sobe para o lugar do pai.
3. **Dois filhos:** troque o valor pelo do **menor da direita** e remova esse menor. Ele não tem filho à esquerda e, por isso, cai no caso 1 ou 2.

O maior da esquerda também serviria.

### Quanto custa
As três operações descem um caminho: custam O(altura). E a altura depende da **ordem de inserção**:

| Mesmos valores, outra ordem | Altura |
|---|---|
| 30, 10, 40, 20, 50 | 2 |
| 10, 20, 30, 40, 50 | 4 |

| Quantidade de nós | Menor altura | Maior altura |
|---|---|---|
| 7 | 2 | 6 |
| 1.000 | 9 | 999 |
| 1.000.000 | 19 | 999.999 |

No melhor caso, O(log n). No pior, O(n): a árvore virou uma lista.

### Árvores que se equilibram
Uma árvore **AVL** exige que, em todo nó, as alturas dos dois lados difiram no máximo em 1. Com essa regra, a altura fica O(log n). O trabalho é consertar a árvore a cada inserção e remoção, o que não faz parte deste capítulo.

## Árvores gerais
Na árvore binária, cada nó tem até dois filhos. Numa **árvore geral**, tem quantos precisar. É o caso das pastas do computador:

```
A   (pasta principal)
├── B
│   ├── E
│   └── F
├── C
│   └── G
└── D
```

O A tem grau 3, e a altura é 2. Nenhum filho é "o da esquerda": eles só têm uma ordem, o primeiro, o segundo, o terceiro.

### Como guardar
Dar a cada nó um ponteiro por filho possível desperdiça memória: quase todos ficariam vazios. A saída usa só **dois** ponteiros por nó:

- um para o **primeiro filho**;
- outro para o **próximo irmão**.

| Nó | Primeiro filho | Próximo irmão |
|---|---|---|
| A | B | não tem |
| B | E | C |
| C | G | D |
| D | não tem | não tem |
| E | não tem | F |
| F | não tem | não tem |
| G | não tem | não tem |

Para visitar os filhos de um nó, vá ao primeiro e siga de irmão em irmão. É uma lista encadeada.

### É uma árvore binária
Dois ponteiros por nó é o que uma árvore binária tem. Ponha o primeiro filho à esquerda e o próximo irmão à direita:

```
        A
       /
      B
     / \
    E   C
     \  / \
     F G   D
```

O desenho muda, mas a informação é a mesma, e dá para voltar. Repare que a raiz nunca tem nada à direita: ela não tem irmãos.

| Na árvore geral | Na binária que a guarda |
|---|---|
| ser folha | não ter nada **à esquerda** |
| altura 2 | altura 3: descer para a direita não é descer de nível |
| pré-ordem: A, B, E, F, C, G, D | pré-ordem: a mesma |
| pós-ordem: E, F, B, G, C, D, A | **em ordem**: a mesma |

A altura da árvore geral precisa de outra conta. Só a esquerda soma 1:

```cpp
int alturaGeral(const NoGeral* p) {
    if (p == nullptr) return -1;
    return std::max(1 + alturaGeral(p->filho.get()), alturaGeral(p->irmao.get()));
}
```

## Árvore de expressão
Uma conta também é uma árvore. Os números são as folhas, e cada operação tem dois filhos, que são os lados dela. Esta é a árvore de (5 − 3) × (4 + 2):

```
        *
      /   \
     -     +
    / \   / \
   5   3 4   2
```

Não há parênteses no desenho. Eles dizem o que se calcula primeiro, e a árvore já mostra isso: o que está **mais embaixo** vem antes.

### Calcular
Para fazer a conta de um nó, é preciso ter os dois lados prontos. É uma **pós-ordem**:

```cpp
int calcular(const NoConta* p) {
    if (p->esq == nullptr) return p->numero;       // folha
    int a = calcular(p->esq.get());
    int b = calcular(p->dir.get());
    return aplicar(p->operacao, a, b);
}
```

A conta tem ao menos um número: a árvore vazia não entra aqui.

| Passo | Nó | Conta |
|---|---|---|
| 1 | − | 5 − 3 = 2 |
| 2 | + | 4 + 2 = 6 |
| 3 | × | 2 × 6 = 12 |

### Os percursos escrevem a conta
| Percurso | Resultado |
|---|---|
| Pré-ordem | `* - 5 3 + 4 2` |
| Em ordem | `5 - 3 * 4 + 2` |
| Pós-ordem | `5 3 - 4 2 + *` |

A pré-ordem e a pós-ordem guardam a conta inteira, sem parênteses. A "em ordem" **perde** informação: 5 − 3 × 4 + 2 dá −5, e não 12. Para escrevê-la do jeito comum, é preciso pôr os parênteses de volta.

### Montar a árvore
Leia a forma da pós-ordem da esquerda para a direita, com uma pilha **de árvores**:
1. número: empilhe uma folha;
2. operação: desempilhe duas árvores e junte as duas sob a operação;
3. no fim, a única árvore da pilha é a conta.

**Cuidado com a ordem.** A primeira que sai da pilha é o lado **direito**.

**Para que montar a árvore, se a pilha já calcula?** Porque a árvore fica. Dá para calcular de novo com outros valores, simplificar ou traduzir. É o que um compilador faz com as contas de um programa.

## Na biblioteca do C++
`std::set` e `std::map` guardam as chaves em ordem e garantem O(log n) para buscar, inserir e remover. Em geral, por dentro, são árvores que se equilibram.

## Para conferir se entendeu
1. A pré-ordem de uma árvore de busca começa com 40. O que isso diz sobre o 40?
2. Numa árvore cheia de altura 3, quantos nós há? E quantas folhas?
3. Onde está o menor valor de uma árvore de busca?

<details>
<summary>Respostas</summary>

1. Ele é a raiz: a pré-ordem visita o nó antes de tudo.
2. 2⁴ − 1 = 15 nós, e 2³ = 8 folhas.
3. Descendo sempre para a esquerda, até não dar mais. Pode não ser uma folha, porque ainda pode ter um filho à direita.

</details>
