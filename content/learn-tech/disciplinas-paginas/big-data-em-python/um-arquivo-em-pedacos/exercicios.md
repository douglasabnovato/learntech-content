# Um arquivo em pedaços: exercícios resolvidos

Blocos, cópias e índice, com as contas que se fazem antes de comprar disco.

## As contas do disco

### 1. Quantos blocos
**Enunciado.** Um arquivo de 1.000 MB é cortado em blocos de 128 MB. Quantos blocos são?

**Resolução.** 1.000 ÷ 128 = 7,8. Sete blocos ficam cheios, e o que sobra vai para mais um.

**Resposta:** **oito blocos**, e o último fica incompleto.

### 2. Três vezes o disco
**Enunciado.** Um ano de leituras ocupa 168 GB. Quanto disco é preciso com três cópias de cada bloco?

**Resolução.** Multiplique o tamanho pelo número de cópias: 168 × 3.

**Resposta:** **504 GB**. Faça essa conta antes de comprar.

### 3. Quantas podem cair
**Enunciado.** Com duas cópias de cada bloco, em máquinas diferentes, quantas podem cair ao mesmo tempo com a garantia de nada se perder?

**Resolução.** Se cai uma, a outra cópia continua de pé. Se caem duas, somem os blocos que estavam só naquelas duas.

**Resposta:** **uma, qualquer que seja**. As cópias são as quedas que se aguenta, mais uma.

## Onde fica cada coisa

### 4. As três na mesma máquina
**Enunciado.** Por que não guardar as três cópias de um bloco na mesma máquina, em discos ou pastas diferentes?

**Resolução.** A companhia fez o caso mais fraco: outra pasta, no mesmo disco. Outro disco já protege do disco que quebra. Falta proteger da máquina que para, com todos os discos dentro.

**Resposta:** **porque a máquina pode parar inteira**. Só uma cópia em outra máquina protege disso.

### 5. O índice parou
**Enunciado.** A máquina que guarda o índice parou, e as outras seguem ligadas. O que acontece com os blocos?

**Resolução.** Os blocos continuam nos discos. O que falta é saber que bloco é de qual arquivo e onde está.

**Resposta:** **estão lá, e ninguém os acha**. Por isso o índice também precisa de cópia e de uma máquina reserva.

### 6. Um milhão de miudezas
**Enunciado.** O que o HDFS prefere guardar: um milhão de arquivos de 1 KB, ou um arquivo de 1 GB?

**Resolução.** O total é quase igual. A diferença está no índice, que guarda uma anotação para cada arquivo e cada bloco.

**Resposta:** **um arquivo de 1 GB**. As miudezas enchem o índice sem encher os discos.

## Escolher o lugar certo

### 7. O telefone novo do Seu Olavo
**Enunciado.** O Seu Olavo mudou de telefone. Dá para corrigir só essa linha no meio de um arquivo do HDFS?

**Resolução.** O arquivo pronto só cresce no fim. Para mudar o meio, seria preciso gravar outro arquivo inteiro.

**Resposta:** **não dá**. Cadastro que muda fica num banco de dados.

### 8. Quem viaja até quem
**Enunciado.** O arquivo está em blocos de 128 MB, e a soma de um bloco cabe em 20 caracteres. O que deve viajar pela rede?

**Resolução.** Mandar o bloco até o programa gasta 128 milhões de caracteres. Mandar o programa até o bloco gasta pouco, e a volta são 20.

**Resposta:** **o programa vai, e a soma volta**. Mover a conta sai mais barato que mover o dado.

### 9. A semana de zeros
**Enunciado.** Um programa com defeito trocou uma semana de leituras por zeros. Há três cópias de cada bloco, em três máquinas. Dá para recuperar a semana?

**Resolução.** O defeito gravou por cima, e as três cópias guardam os mesmos zeros. Nenhuma máquina quebrou, e por isso nada pareceu errado.

**Resposta:** **só com um backup de antes do defeito**, ou refazendo a partir do cru. As cópias protegem da quebra, e não do engano.
