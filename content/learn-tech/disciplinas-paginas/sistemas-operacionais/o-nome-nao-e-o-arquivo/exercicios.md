# O nome não é o arquivo: exercícios resolvidos

O disco do exemplo é o de faz de conta do capítulo, com a árvore de sete nós.

## Blocos

### 1. Um byte só
**Enunciado.** Um arquivo de 1 byte, com blocos de 4.096. Quanto ele ocupa no disco?

**Resolução.** Um bloco inteiro: 4.096 bytes. Mil arquivos assim ocupam 4 MB para guardar 1 KB. Alguns sistemas guardam os minúsculos dentro do próprio nó.

### 2. Dez mil bytes
**Enunciado.** Um arquivo de 10.000 bytes, com blocos de 4.096. Quantos blocos, e quanto sobra?

**Resolução.** Três blocos, 12.288 bytes. Sobram 2.288.

## Nomes

### 3. Dois nomes
**Enunciado.** Dois nomes, um arquivo. Você muda o conteúdo por um deles. O que o outro mostra?

**Resolução.** A mudança: é o mesmo nó. A permissão também é uma só.

### 4. Apagar o atalho
**Enunciado.** No disco do exemplo, apague `/tmp/atual`. O que acontece com `/casa/ana/lista.txt`?

**Resolução.** Nada. Some o nó 7, que só guardava o caminho. O nó 5 nem sabia que o atalho existia: atalho não entra na conta de nomes.

## Conferir e garantir

### 5. Em uso e livre
**Enunciado.** O conferidor diz: "o bloco 5 está em uso e marcado como livre". Qual é o perigo?

**Resolução.** O próximo arquivo gravado pode receber o bloco 5 e estragar o que está lá. É o erro mais grave da lista.

### 6. Ocupado e sem dono
**Enunciado.** O conferidor diz: "o bloco 9 está ocupado e não é de ninguém". É grave?

**Resolução.** Não: é espaço perdido. Basta marcá-lo como livre.

### 7. Salvo, mas nem tanto
**Enunciado.** O programa avisou "salvo", e depois da queda o arquivo voltou à versão antiga. Como?

**Resolução.** O conteúdo estava na memória do sistema, esperando para ir ao disco. Faltou o `fsync` antes do aviso.

### 8. Ejetar
**Enunciado.** Por que o pendrive pede para ser ejetado antes de sair?

**Resolução.** Pelo mesmo motivo. Ejetar leva ao aparelho o que ainda está na memória.
