# O nome não é o arquivo

Você apaga um vídeo de 4 GB, e é instantâneo. Copiar o mesmo vídeo levou minutos. Como apagar é mais rápido que gravar? Porque **nada foi apagado**. Este capítulo abre o sistema de arquivos e mostra o que muda em cada operação.

**Primeira leitura:** [Onde o arquivo mora](/disciplinas/sistemas-operacionais-ads/onde-o-arquivo-mora). Aqui um disco de faz de conta mostra cada operação por dentro.

**Antes de começar:** atalhos e dois nomes para um arquivo, em [Onde eu estou?](/disciplinas/sistemas-operacionais-if/onde-eu-estou).

## A ideia central: três coisas separadas
A primeira leitura apresenta as três. Aqui, com o que cada uma guarda no exemplo:

| Peça | Guarda | Exemplo |
|---|---|---|
| **pasta** | nomes, e o número de cada um | `a.txt` → 2 |
| **nó** (*inode*) | dono, tamanho, permissões, quantos nomes, onde estão os blocos | nó 2: 7 letras, 1 nome, blocos 0 e 1 |
| **blocos** | o conteúdo, em pedaços iguais | `bom ` e `dia` |

E um mapa diz quais blocos estão livres. O [nó](https://man7.org/linux/man-pages/man7/inode.7.html) não sabe o nome do arquivo. Quem sabe é a pasta.

## Exemplo completo: criar, dar outro nome, apagar
No nosso disco de faz de conta, com blocos de 4 letras:

| Operação | Pasta | Nó 2 | Blocos |
|---|---|---|---|
| gravar "bom dia" em `a.txt` | `a.txt` → 2 | 1 nome, blocos 0 e 1 | 0 e 1 ocupados |
| dar também o nome `c.txt` | `a.txt` → 2, `c.txt` → 2 | **2 nomes** | igual |
| apagar `a.txt` | `c.txt` → 2 | 1 nome | igual |
| apagar `c.txt` | vazia | some | marcados como **livres** |

No fim, os blocos 0 e 1 ainda contêm "bom " e "dia". Só o mapa mudou. Isso explica três coisas:

- apagar não reescreve o conteúdo: só marca os blocos como livres;
- programas de recuperação às vezes funcionam;
- quem vende um disco precisa **sobrescrever ou cifrar**, e não só apagar.

A [demonstração](/laboratorio/o-nome-nao-e-o-arquivo) cria, dá outro nome e apaga, com a pasta, o nó e os blocos à vista; depois, desliga a luz no meio da gravação.

## A pasta por dentro
A pasta também é um arquivo: uma lista de nomes e números. Há outro desenho, o do **FAT** dos pendrives: a própria entrada da pasta guarda tamanho, data e onde começa o arquivo. É mais simples. Em troca, um arquivo não pode ter dois nomes, porque os dados dele moram na entrada.

Voltando ao nosso. Começa com duas entradas: `.`, ela mesma, e `..`, a de cima. A raiz não tem ninguém acima, e o `..` dela é ela.

Achar `/casa/ana/lista.txt` é repetir um passo: leia o nó da pasta, leia o bloco dela e procure o próximo nome. Este é o disco do exemplo:

| Nó | O que é | Guarda |
|---|---|---|
| 1 | pasta, a raiz | `casa` → 2, `tmp` → 3 |
| 2 | pasta | `ana` → 4 |
| 3 | pasta | `atual` → 7, `volta` → 8 |
| 4 | pasta | `lista.txt` → 5 |
| 5 | arquivo | o conteúdo da lista |
| 7 | atalho | `/casa/ana` |
| 8 | atalho | `/tmp/volta` |

| Caminho | A partir de | Resposta | Leituras |
|---|---|---|---|
| `/casa/ana/lista.txt` | raiz | nó 5 | 7 |
| `lista.txt` | nó 4 | nó 5 | **3** |
| `../../tmp` | nó 4 | nó 3 | 7 |
| `/tmp/atual/lista.txt` | raiz | nó 5 | 12 |
| `/tmp/volta` | raiz | atalhos demais | não chega |

- O caminho **relativo** poupou leituras. Por isso cada processo tem uma pasta atual. E o sistema guarda na memória os nomes já procurados.
- O atalho recomeça a busca. O último aponta para si mesmo. O Linux desiste depois de [40 atalhos](https://man7.org/linux/man-pages/man7/path_resolution.7.html).
- O segundo nome de verdade, do exemplo anterior, não custa leitura a mais. Em troca, só vale no **mesmo sistema de arquivos** (a mesma partição), e não se faz para [pastas](https://man7.org/linux/man-pages/man2/link.2.html): a árvore viraria um círculo, e apagar ou percorrer não teria fim.

Como a lista é guardada importa com muitos nomes. Em sequência, procurar um entre 100 mil lê, em média, metade. Com uma tabela de espalhamento ou uma árvore, poucas leituras bastam. Se a sua pasta tem milhões de arquivos, divida: `fotos/3f/3fa9.jpg`.

Em alguns sistemas, a permissão da pasta tem três sentidos: **ler** é ver os nomes; **gravar** é criar e apagar nomes; **entrar** é passar por ela. Daí a surpresa: dá para apagar um arquivo que você não pode ler, se a pasta deixa.

## E se a luz acabar no meio?
Gravar mexe em três lugares: blocos, nó e pasta. O que sobra se parar entre dois?

| Parou depois de… | Sobra |
|---|---|
| marcar os blocos | espaço ocupado que não é de ninguém |
| criar o nó | um arquivo sem nome |
| pôr o nome antes do conteúdo | um arquivo com lixo dentro |

A saída é o **diário** (*journal*): antes de mexer, anote o que vai fazer. Na volta da luz, refaça o que está anotado por inteiro e ignore o que ficou pela metade. O [ext4](https://docs.kernel.org/filesystems/ext4/journal.html) usa isso. Ele protege a **organização** do disco. O conteúdo que você gravava ainda pode se perder.

## Gravar um arquivo importante sem susto
Nunca grave por cima. Se parar no meio, você perde o novo **e** o velho.

1. Grave tudo num arquivo novo, ao lado: `config.json.novo`.
2. Peça ao sistema para levar ao disco de verdade, com [`fsync`](https://man7.org/linux/man-pages/man2/fsync.2.html). Sem isso, pode estar só na memória.
3. Mude o nome do novo para `config.json`. A troca é uma operação só: quem lê vê o velho inteiro ou o novo inteiro.
4. Para garantir que a troca de nome sobreviva à queda, faça `fsync` também da pasta.

## O caminho de um pedido
Entre o `ler` do seu programa e o disco há camadas:

| Camada | Faz |
|---|---|
| biblioteca | junta pedidos pequenos |
| sistema de arquivos | transforma nome e posição em bloco |
| cache de disco | responde sem ir ao disco, se puder |
| programa do aparelho (*driver*) | fala a língua daquele modelo |
| aparelho | grava ou lê, e avisa |

Cada uma só conversa com a vizinha. Por isso o mesmo programa lê de um pendrive, de um disco ou da rede.

## Passo a passo: "disco cheio"
Os comandos estão explicados em [Onde o arquivo mora](/disciplinas/sistemas-operacionais-ads/onde-o-arquivo-mora). O roteiro curto:

1. Veja o espaço: `df -h`.
2. Veja os nós: `df -i`. Milhões de arquivos minúsculos acabam com eles antes do espaço.
3. Ache as maiores pastas: `du -sh *`.
4. Apagou, e o espaço não voltou? Algum programa ainda está com o arquivo aberto. Feche-o.
5. Registros crescendo? Limite o tamanho deles.

## Para fazer hoje
Procure no seu projeto um lugar que grava por cima de um arquivo. Escreva as quatro linhas que o tornariam seguro.
