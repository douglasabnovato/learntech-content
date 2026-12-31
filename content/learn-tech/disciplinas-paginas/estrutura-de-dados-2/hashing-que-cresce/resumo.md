# Hashing que cresce

**Antes de começar:** função hash, colisão e ocupação estão no [capítulo 2](/disciplinas/estrutura-de-dados-2/hashing-funcoes-e-colisoes).

## A ideia do capítulo em quatro linhas
- Uma tabela hash cheia fica lenta e precisa crescer.
- Mudar o tamanho muda a conta, e quase toda chave troca de lugar.
- O hashing **extensível** divide só o balde que encheu e usa um diretório para achar os baldes.
- O hashing **linear** divide um balde de cada vez, em ordem, e não precisa de diretório.

## Crescer de uma vez

O jeito mais simples tem três passos:
1. reservar uma tabela maior;
2. **refazer a conta** de cada chave com o tamanho novo;
3. guardar a chave na posição nova.

Copiar cada chave para a mesma posição é um erro. Com 5 posições, o 7 fica na 2. Com 11, a busca procura na 7 e não acha.

### Quanto custa
Uma inserção que faz a tabela crescer copia todas as chaves. Mas isso é raro, se a tabela **dobra** de tamanho. Para guardar 1.000 chaves, começando com 1 posição, são 1.023 cópias no total: perto de 1 por chave.

Na média, é barato. O problema é a inserção azarada: com um milhão de chaves, ela para tudo para copiar um milhão. Num arquivo em disco, é pior ainda.

As duas técnicas a seguir espalham esse trabalho.

## Baldes

Aqui, cada posição guarda um **balde**, em que cabem várias chaves. Num arquivo, um balde costuma ser um bloco do disco, que é lido de uma vez só. O que custa caro é o número de baldes abertos.

## Hashing extensível

### Os primeiros bits
A chave é vista em binário. Os primeiros bits dizem em que balde ela está. Com chaves de 4 bits:

| Chave | Em binário | 2 primeiros bits |
|---|---|---|
| 5 | 0101 | 01 |
| 9 | 1001 | 10 |
| 14 | 1110 | 11 |

O **diretório** é um vetor com uma entrada para cada combinação de bits. Cada entrada aponta para um balde.

| Nome | O que é |
|---|---|
| profundidade global | quantos bits o diretório usa. Com `d` bits, são 2ᵈ entradas |
| profundidade local | quantos bits as chaves de um balde têm em comum |

Se a local é menor que a global, mais de uma entrada aponta para o mesmo balde.

### Inserir
| Situação | O que acontece |
|---|---|
| há espaço no balde | a chave entra |
| balde cheio, local **menor** que a global | só o balde se divide, e metade das entradas dele passa para o balde novo |
| balde cheio, local **igual** à global | o diretório dobra, e depois o balde se divide |

Dobrar o diretório copia ponteiros, e não chaves. E só as chaves do balde cheio são repartidas.

Depois de dividir, as chaves podem cair todas do mesmo lado. Nesse caso, divide-se de novo.

### Remover
O **amigo** de um balde é o que só difere no último bit: 010 e 011, por exemplo. Se os dois têm a mesma profundidade local e as chaves cabem num só, eles se juntam.

Quando nenhum balde usa todos os bits do diretório, ele volta à metade.

### Quando dá errado
Se muitas chaves começam com os mesmos bits, o diretório dobra várias vezes para separar poucas chaves. Com chaves de 8 bits e 2 por balde, guardar 0, 1 e 2 já pede um diretório de 128 entradas.

Por isso, na prática, os bits não vêm da chave, e sim do resultado de uma boa função hash. Esse resultado é a **pseudochave**. O nosso código usa a própria chave, para dar para conferir à mão.

Várias chaves com a **mesma** pseudochave também são um problema: nenhum bit as separa. É preciso um limite e uma lista de extras.

## Hashing linear

> Não confunda com a **sondagem linear**, do [capítulo 2](/disciplinas/estrutura-de-dados-2/hashing-funcoes-e-colisoes), que procura a próxima casa livre.

### A regra da vez
A tabela começa com `N` baldes. Uma variável, `vez`, diz qual é o próximo a se dividir: primeiro o 0, depois o 1, e assim por diante.

Quando a **carga** passa de um limite, como 75%:
1. o balde da vez se divide;
2. o balde novo vai para o fim da tabela;
3. a vez passa para o seguinte.

A carga é o número de **todas** as chaves, também as extras, dividido pelo número de casas dos baldes. Por isso, ela pode passar de 100%.

Quando todos os baldes do começo se dividiram, a rodada acaba. O número de baldes dobrou, e a vez volta ao 0.

### Os extras
O balde que se divide é o da vez, e pode **não** ser o que encheu. As chaves que não cabem ficam como extras, numa lista ligada ao balde, até chegar a vez dele.

### Duas contas ao mesmo tempo
No meio da rodada, parte dos baldes já se dividiu. Com `base` baldes no começo da rodada:

```cpp
int b = chave % base;
if (b < vez) b = chave % (2 * base);
```

Vale para chaves a partir de 0. Com chave negativa, some o tamanho ao resto, como no capítulo 2.

Se o balde vem antes da vez, ele já se dividiu, e vale a conta nova. Usar a conta nova para todos é um erro: ela pode dar um balde que ainda não existe.

Quem se divide só manda chaves para um lugar. As chaves do balde `b` ficam nele ou vão para o `b + base`.

## Comparar

Estas são medidas nossas, com 10 mil chaves sorteadas de 20 bits e baldes de 10:

| \ | Extensível | Linear, limite de 80% |
|---|---|---|
| Baldes | cerca de 1.440 | 1.250 |
| Casas ocupadas | cerca de 70% | 80%, contando as extras |
| Diretório | 4.096 entradas | não tem |
| Chaves extras | nenhuma | cerca de 900 |
| Mais chaves repartidas numa inserção | até 20 | até 30 |

Para crescer de uma vez, a última linha poderia chegar a milhares.

| Pergunta | Extensível | Linear |
|---|---|---|
| Quantos baldes a busca abre? | sempre 1, depois do diretório | 1, mais os blocos de extras |
| O que cresce de repente? | o diretório, que dobra | nada |
| Onde a técnica sofre? | chaves com os mesmos primeiros bits | baldes cheios que esperam a vez |

A [demonstração](/laboratorio/hashing-que-cresce) mostra as duas técnicas crescendo, e a extensível encolhendo, passo a passo.

## Para conferir se entendeu
1. Por que dobrar o diretório é mais barato que dobrar a tabela?
2. Um balde tem profundidade local 2, e o diretório tem global 4. Quantas entradas apontam para ele?
3. No hashing linear, por que um balde cheio pode não se dividir logo?

<details>
<summary>Respostas</summary>

1. Porque só os ponteiros são copiados. As chaves ficam onde estão, menos as do balde que se divide.
2. 2 elevado a 4 − 2: são 4 entradas.
3. Porque quem se divide é o balde da vez, em ordem. O cheio usa a lista de extras enquanto espera.

</details>
