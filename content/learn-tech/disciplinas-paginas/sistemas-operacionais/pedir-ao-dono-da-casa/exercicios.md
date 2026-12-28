# Pedir ao dono da casa: exercícios resolvidos

Os comandos são do Linux. Tente responder antes de ler a resolução.

## A porta

### 1. Precisa da porta?
**Enunciado.** Quais destas ações precisam da porta: somar dois números, abrir um arquivo, ler a hora, ordenar uma lista?

**Resolução.** Somar e ordenar, não: é memória própria. Abrir arquivo, sim. A hora também é do sistema, embora o Linux tenha um atalho para lê-la sem trocar de modo.

### 2. Dez mil linhas
**Enunciado.** Gravar 10 mil linhas de 100 bytes: quantas chamadas, uma por linha ou em pedaços de 8 KB?

**Resolução.** 10.000 contra 1.000.000 ÷ 8.192, arredondado para cima: **123**.

### 3. O registro vazio
**Enunciado.** O programa imprime "começou", trava, e nada aparece no arquivo de registro. Por quê?

**Resolução.** O texto estava no buffer. Registros importantes pedem para esvaziar o buffer a cada linha.

## A cópia e o número de saída

### 4. Em que pasta?
**Enunciado.** Depois de `( cd /tmp )`, em que pasta você está?

**Resolução.** Na mesma de antes. Quem mudou de pasta foi a cópia.

### 5. Dois comandos
**Enunciado.** Na linha `comando1 && comando2`, em que caso o segundo comando roda?

**Resolução.** Quando o primeiro sai com zero. Com `||`, é o contrário.

### 6. O defunto
**Enunciado.** Um processo terminou, e ainda aparece na lista como "defunct". O que é?

**Resolução.** Ele acabou, e o pai ainda não leu o número de saída. Quase não ocupa nada. Se houver muitos, o defeito é do pai.

## Muitos processos

### 7. Um por visita
**Enunciado.** Um servidor cria um processo por visita. Com 10 mil visitas ao mesmo tempo, o que acontece?

**Resolução.** Memória e trocas demais. Melhor um número fixo de processos ou linhas, e uma fila.

### 8. Forçar sempre?
**Enunciado.** Por que não usar sempre o `kill -9` para encerrar um programa?

**Resolução.** O programa não fecha arquivos, não avisa os outros e pode deixar uma tranca presa. É o último recurso.
