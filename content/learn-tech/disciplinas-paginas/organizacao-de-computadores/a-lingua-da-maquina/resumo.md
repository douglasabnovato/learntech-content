# A língua da máquina

`total = total + n` é uma linha. Para o processador, é o número `01284820`. Neste capítulo você lê esse número, escreve um laço na língua da máquina e vê o que acontece quando uma função chama a si mesma. Os programas foram conferidos num simulador nosso.

**Antes de começar:** números em base 2 e 16, em [O mesmo número, com outra roupa](/disciplinas/logica-computacional/o-mesmo-numero-com-outra-roupa).

## A ideia central: poucas instruções, muito simples
Usamos o **MIPS**, uma família feita para ser regular. Ele tem 32 gavetas rápidas, os **registradores**, e só faz conta com o que está nelas. É o estilo RISC; a comparação com o CISC está em [Arquitetura de Computadores, capítulo 7](/disciplinas/arquitetura-de-computadores/poucas-instrucoes-ou-muitas). A memória fica longe: é preciso trazer e levar.

| Instrução | O que faz |
|---|---|
| `add $t1, $t1, $t0` | t1 = t1 + t0 |
| `addi $t0, $t0, -1` | t0 = t0 + (−1) |
| `lw $t0, 4($s0)` | traz da memória, do endereço s0 + 4 |
| `sw $t1, 0($zero)` | leva para a memória |
| `bne $t0, $zero, volta` | se forem diferentes, vai para `volta` |
| `slt $t2, $t0, $t1` | t2 = 1 se t0 < t1, senão 0 |
| `jal laranjas` | chama: anota a volta em `$ra` e vai |
| `jr $ra` | volta |

`$zero` vale sempre 0. Os `$t` servem para as contas de passagem. O `$sp` aponta para o topo da pilha.

O MIPS aparece pouco em computador novo. A ideia continua: o [RISC-V](https://riscv.org/about/), que é aberto, segue o mesmo desenho.

## Exemplo completo: somar de 5 até 1

```asm
        addi $t0, $zero, 5      # t0 = 5
        addi $t1, $zero, 0      # t1 = 0
volta:  add  $t1, $t1, $t0      # t1 = t1 + t0
        addi $t0, $t0, -1       # t0 = t0 - 1
        bne  $t0, $zero, volta  # se t0 não é 0, volta
        sw   $t1, 0($zero)      # guarda t1 na memória
```

São 6 linhas e **18** instruções executadas: 2 no começo, 3 × 5 no laço e 1 no fim. A memória termina com 15.

## Um número com campos dentro
Toda instrução tem 32 bits. A terceira linha:

| 000000 | 01001 | 01000 | 01001 | 00000 | 100000 |
|---|---|---|---|---|---|
| tipo | 9: t1 | 8: t0 | 9: t1 | não usa | 32: somar |
| formato | primeiro | segundo | resultado | … | a conta |

Em base 16, `01284820`. O processador não lê texto: ele corta o número sempre nos mesmos lugares. Por isso as instruções têm todas o mesmo tamanho.

O `bne` guarda **quantas instruções andar**, contando da seguinte: −3. Assim o trecho funciona em qualquer lugar da memória.

## A função que chama a si mesma
Laranjas empilhadas em pirâmide: a camada n tem n × n, e em cima dela vem a pirâmide de n − 1 camadas. É uma função que chama a si mesma. Mas há um só `$ra`. Se `laranjas(5)` chama `laranjas(4)`, a segunda chamada apaga a volta da primeira. A solução é guardar na **pilha**:

```asm
resto:  addi $sp, $sp, -8       # abre espaço na pilha
        sw   $ra, 0($sp)        # para onde voltar
        sw   $a0, 4($sp)        # o meu n
```

Na volta, faz-se o contrário e devolve-se o espaço. No nosso simulador, a pirâmide de 5 camadas dá 55 laranjas, em 73 instruções.

É isso que "estourar a pilha" quer dizer: chamadas demais, e o espaço acaba.

A [demonstração](/laboratorio/a-lingua-da-maquina) roda a soma instrução por instrução, corta o número em campos, empilha as chamadas e preenche os brancos do ligador.

## Índice ou ponteiro
Somar um vetor de 10 números, de dois jeitos. O primeiro calcula o endereço a cada volta. O segundo guarda o endereço e anda 4:

| Jeito | Instruções no laço | Executadas |
|---|---|---|
| `v[i]`, por índice | 6 | 61 |
| `*p`, por ponteiro | 4 | **42** |

Isso não é motivo para escrever com ponteiro. Os compiladores de hoje costumam fazer a troca sozinhos. Escreva `v[i]`, que se lê melhor.

## De onde vem o número
| Modo | O número está | Exemplo |
|---|---|---|
| imediato | na própria instrução | `addi` |
| registrador | numa gaveta | `add` |
| base mais distância | na memória, em gaveta + número | `lw` |
| relativo ao PC | tantas instruções adiante ou atrás | `bne` |
| quase absoluto | 26 bits na instrução, contados em palavras | `j`, `jal` |

Constante de 32 bits não cabe na instrução. São precisas **duas**: uma para a metade de cima, outra para a de baixo.

## Do arquivo ao programa rodando
Um programa vem em vários arquivos. O montador traduz **um por vez**, e não sabe onde os outros vão ficar. Então ele deixa em branco e anota. Cada arquivo sai com o código, a **tabela de símbolos**, que diz quais nomes ele tem, e os **pedidos**, que dizem o que falta preencher.

O **ligador** junta. Aqui, o arquivo principal chama `dobro`, que está na biblioteca:

| Endereço | Instrução | Do montador | Do ligador |
|---|---|---|---|
| 0 | `addi $a0, $zero, 21` | `20040015` | `20040015` |
| 4 | `jal dobro` | `0c000000` | **`0c000004`** |
| 8 | `sw $v0, 0($zero)` | `ac020000` | `ac020000` |
| 12 | `j fim` | `08000000` | **`08000006`** |
| 16 | `dobro: add $v0, $a0, $a0` | `00841020` | `00841020` |
| 20 | `jr $ra` | `03e00008` | `03e00008` |
| 24 | `fim: addi $t0, $zero, 0` | `20080000` | `20080000` |

Ele põe um arquivo depois do outro, e descobre que `dobro` em 16 e `fim` em 24 são os lugares. Então preenche os brancos. É a [relocação](https://en.wikipedia.org/wiki/Linker_(computing)). O `j` e o `jal` guardam o endereço dividido por 4. O `bne` não precisa de conserto: a distância dele não muda.

Rodando, a memória fica com 42.

O **carregador**, do sistema operacional, faz o resto: abre espaço, copia o código e os dados, prepara a pilha e pula para o começo.

Há ainda a ligação **dinâmica**: a biblioteca fica fora do arquivo e é ligada ao abrir o programa, ou no primeiro uso. O arquivo fica menor, e um conserto na biblioteca vale para todos. O preço: se ela faltar, ou for de outra versão, o programa não abre.

## Passo a passo: traduzir um trecho
1. Dê um registrador a cada variável e anote numa tabela.
2. Escreva o trecho com `se … vá para` no lugar dos blocos.
3. Troque cada linha por uma a três instruções.
4. Chama outra função? Guarde `$ra` e o que precisar depois.
5. Rode passo a passo e confira os registradores.

## Para fazer hoje
Troque o 5 da soma por 10. Calcule o resultado e o número de instruções. Para conferir: 55, em 33 instruções.
