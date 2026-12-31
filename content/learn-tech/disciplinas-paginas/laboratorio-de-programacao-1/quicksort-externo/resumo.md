# Quicksort externo

O [quicksort](/disciplinas/estrutura-de-dados-2/quicksort-e-timsort) escolhe um valor, o pivô, separa os menores dos maiores e repete em cada lado. Essa separação está em [Só os k primeiros e o sorteio justo](/disciplinas/laboratorio-de-programacao-1/so-os-k-primeiros-e-o-sorteio-justo). A outra forma de ordenar um disco é a [intercalação](/disciplinas/estrutura-de-dados-2/arvore-b-e-intercalacao-de-arquivos): ordena pedaços que cabem na memória e depois os junta.

## A ideia do capítulo em quatro linhas
- Os números estão no disco, e só alguns cabem na memória.
- Leia das duas pontas. O pequeno volta para a esquerda, o grande, para a direita, e os do meio ficam na memória.
- No fim da passada, o meio está pronto. Repita em cada ponta.
- Não é preciso um segundo disco: cada número é gravado onde outro já foi lido.

## O problema
Um arquivo tem um milhão de números, e a memória do programa guarda dez mil. O quicksort comum não serve: ele troca números de lugares distantes, um a um, e cada troca pode custar uma ida ao disco.

O que conta é **quantas vezes o disco é lido**. Comparar dois números na memória é quase de graça.

## Uma passada

### A área
A memória guarda uma **área** com `m` números, sempre em ordem. Ela faz o papel do pivô. Em vez de um número só no meio, temos vários.

### O que fazer com cada número lido

| O número lido | Aonde vai |
|---|---|
| é maior que o último que saiu da área para a direita | direto para a direita |
| é menor que o último que saiu da área para a esquerda | direto para a esquerda |
| nenhum dos dois | entra na área |

Se a área encheu, alguém precisa sair:
- sai o **menor**, para a esquerda, se a esquerda tem menos números ou empatou;
- senão, sai o **maior**, para a direita.

Assim, os dois lados crescem juntos, enquanto os números deixam.

> **Cuidado:** só compare com "o último que saiu da área" depois que alguém saiu dela. Começar esse valor com 0 manda para a direita todo número positivo.

### Um exemplo com três lugares
O disco tem `6 2 9 4 1 8 5`:

| Lido | O que acontece | Área depois |
|---|---|---|
| 6, da esquerda | entra | 6 |
| 5, da direita | entra | 5 6 |
| 2, da esquerda | entra, e a área enche: o 2 sai para a esquerda | 5 6 |
| 8, da direita | entra, e a área enche: o 8 sai para a direita | 5 6 |
| 9, da esquerda | é maior que 8: vai para a direita | 5 6 |
| 1, da direita | é menor que 2: vai para a esquerda | 5 6 |
| 4, da esquerda | entra, e a área enche: o 4 sai para a esquerda | 5 6 |

O disco ficou com `2 1 4`, depois `5 6`, depois `9 8`. O 5 e o 6 estão no lugar certo para sempre. As pontas ainda não estão em ordem.

### De que ponta ler
Em geral, reveze: uma vez da esquerda, outra da direita. Mas gravar só pode ser em cima do que já foi lido. Por isso, há uma regra antes:

**Se uma ponta não tem lugar livre, leia dela.**

Com pelo menos 2 lugares na área, essa regra garante que nenhum número é apagado antes de ser lido.

### O fim da passada
Tudo foi lido, e sobraram até `m − 1` números na área. Grave-os no meio, em ordem. Esquecer essa gravação perde números.

## O disco inteiro
Repita a passada na ponta esquerda e na ponta direita. Um trecho que cabe na área sai pronto de uma vez.

O programa `externo.c` chama a função para a ponta **menor** e continua, no mesmo laço, com a maior. Com isso, nunca há mais de log₂ n chamadas à espera.

## Quanto custa
Cada **volta** lê e grava todos os trechos que faltam. Se as pontas saem do mesmo tamanho, 200 números com 20 lugares ficam assim: trechos de 200, depois de 91, de 36 e de 9. São 4 voltas.

O disco entrega um **bloco** por vez, com muitos números. Com blocos de `b` números, cada volta lê n ÷ b blocos.

| Situação | Blocos lidos, mais ou menos |
|---|---|
| tudo cabe na área | n ÷ b |
| pontas parecidas | (n ÷ b) × log₂(n ÷ m) |
| limite: em toda passada, quase tudo cai num lado só | (n ÷ b) × (n ÷ m) |

Uma passada sai torta quando os números vêm sempre crescendo **na ordem de leitura**. Um arquivo já em ordem não é esse caso, porque a leitura reveza as pontas.

### Contra a intercalação
O programa `custo.c` faz a conta dos dois métodos. Com um milhão de números, 10.000 na memória e blocos de 100:

| \ | Quicksort externo | Intercalação |
|---|---|---|
| voltas no disco | 7 | 3 |
| espaço a mais no disco | nenhum | o de uma cópia |
| pontas desiguais | dá mais voltas | não acontece: são sempre 3 |

A intercalação junta muitos arquivos de uma vez, 99 nesta conta, e por isso dá menos voltas. É a mais usada. O quicksort externo vale a pena quando **não há espaço para uma cópia**.

A [demonstração](/laboratorio/quicksort-externo) mostra a área, a escolha da ponta, a passada e três erros.

> **O disco deste capítulo é um vetor.** Os programas leem e gravam posições dele, para dar para ver tudo. O exercício 12 diz o que muda com um arquivo de verdade.

## Para conferir se entendeu
1. A área tem 50 lugares. Quantos números, no máximo, ficam prontos numa passada?
2. O lado esquerdo não tem lugar livre, e era a vez da direita. De onde o programa lê?
3. Por que a área guarda vários números, e não um pivô só?

<details>
<summary>Respostas</summary>

1. 49. O que completa a área faz um sair na mesma hora.
2. Da esquerda.
3. Cada passada deixa todos eles prontos e diminui o que falta. Com mais lugares, são menos voltas no disco.

</details>
