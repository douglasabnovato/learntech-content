# Onde o arquivo mora: exercícios resolvidos

O cenário é o disco do computador da associação e o pen drive da secretaria. Os blocos têm 4 KB.

## Pasta, ficha e blocos

### 1. Mover e copiar
**Enunciado.** Mover um arquivo enorme para outra pasta da mesma partição é instantâneo. Levar o mesmo arquivo ao pen drive demora. Por quê?

**Resolução.** Na mesma partição, os blocos ficam onde estão: só muda a anotação de qual pasta tem o nome.

**Resposta:** **no outro aparelho, todos os blocos precisam ser copiados**. Entre duas partições do mesmo disco, também há cópia.

### 2. Um byte
**Enunciado.** Um arquivo tem 1 byte, e o disco entrega blocos de 4 KB. Quanto espaço ele costuma ocupar, e que nome tem essa sobra?

**Resolução.** O menor pedaço que se entrega é um bloco.

**Resposta:** **um bloco inteiro, de 4 KB; a sobra é fragmentação interna**. Alguns sistemas guardam os minúsculos na própria ficha.

### 3. Quarenta e cem
**Enunciado.** A ficha do ext3 guarda 12 endereços de blocos de 4 KB. Um arquivo de 40 KB e um de 100 KB precisam de um bloco só de endereços?

**Resolução.** 40 ÷ 4 = 10 blocos, que cabem na ficha. 100 ÷ 4 = 25 blocos, e 25 − 12 = 13.

**Resposta:** **o de 40 KB, não; o de 100 KB, sim, para os 13 blocos que faltam**.

## Quando algo se perde

### 4. Um elo estragado
**Enunciado.** Na tabela FAT, cada bloco aponta para o próximo. Um elo no meio do arquivo se estragou. O que se perde?

**Resolução.** Para chegar a um bloco, é preciso passar por todos os anteriores.

**Resposta:** **o resto do arquivo dali em diante**. Por isso a FAT costuma guardar uma segunda cópia da tabela.

### 5. Pen drive formatado
**Enunciado.** A secretaria fez uma formatação rápida no pen drive e vai doá-lo. Os dados antigos sumiram de verdade?

**Resolução.** A formatação rápida cria anotações vazias. Os blocos continuam com o que tinham.

**Resposta:** **não: sumiram as anotações; antes de doar, faça uma limpeza própria**.

### 6. Diário e cópia
**Enunciado.** O sistema de arquivos tem diário. Isso dispensa a cópia de segurança dos documentos da associação?

**Resolução.** O diário evita que as anotações se contradigam depois de uma queda. Ele não guarda versões antigas.

**Resposta:** **não: ele não desfaz engano nem conserta disco quebrado**.

## Conferir com as mãos

### 7. Seguir a tabela
**Enunciado.** Na tabela, o 12 aponta para o 5, o 5 para o 31, o 31 para o 8, o 8 para o 44, o 44 para o 17, e o 17 traz −1. Quantos blocos tem o arquivo que começa no 12?

**Resolução.** Siga: 12, 5, 31, 8, 44, 17. O −1 quer dizer que acabou.

**Resposta:** **seis blocos, e o último é o 17**.

### 8. Nome e tamanho iguais
**Enunciado.** O arquivo no pen drive tem o mesmo nome e o mesmo tamanho do original. Isso prova que a cópia está boa?

**Resolução.** Nome e tamanho são anotações. O conteúdo pode ter mudado sem mudar nenhuma das duas.

**Resposta:** **não prova: compare o conteúdo, por exemplo com o `cmp`**.

### 9. Disco cheio com espaço
**Enunciado.** O sistema diz “disco cheio”, mas o `df -h` mostra espaço sobrando. A pasta tem milhões de arquivos minúsculos. O que pode ter acabado?

**Resolução.** Cada arquivo gasta uma ficha, por menor que seja. E as fichas também têm número certo.

**Resposta:** **as fichas (*i-nodes*); o `df -i` mostra quantas restam**.
