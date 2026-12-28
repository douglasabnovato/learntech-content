# Muitas mãos no mesmo serviço: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. A consulta em que o chefe só recebe
O PostgreSQL pode repartir a leitura de uma tabela grande entre vários processos. Um deles, o líder, também trabalha e ainda junta o que os outros acharam.

O manual avisa: se cada parte devolve muitas linhas, o líder passa quase todo o tempo só recebendo. É o "2 minutos por pessoa" das súmulas.

**O que fazer:** faça cada parte devolver pouco. Contar e somar em cada pedaço, e juntar só os totais, rende mais do que mandar todas as linhas.

**Fonte:** [PostgreSQL, como funciona a consulta em paralelo](https://www.postgresql.org/docs/current/how-parallel-query-works.html)
## 2. Montar o programa com oito tarefas
O comando `make -j8` monta um programa fazendo até oito tarefas ao mesmo tempo. Sem o número, `make -j` não põe limite nenhum.

Num projeto grande, isso pode abrir centenas de tarefas de uma vez, e a memória acaba antes do serviço.

**O que fazer:** ponha sempre o número. Comece pela quantidade de núcleos, meça, e tente a metade e o dobro.

**Fonte:** [Manual do make](https://man7.org/linux/man-pages/man1/make.1.html)
## 3. Perguntar em vez de adivinhar
Um programa escrito com "8 tarefas" fixas vai bem na máquina de quem o fez. Num servidor com 2 núcleos, as oito disputam lugar. Num de 32, sobra máquina parada.

O Node traz a função `os.availableParallelism()`, que devolve uma estimativa de quantas tarefas vale a pena abrir ali.

**O que fazer:** use essa resposta como ponto de partida e deixe o número mudar por configuração. Só a medida, com o seu serviço, diz o melhor.

**Fonte:** [Node.js, módulo os](https://nodejs.org/api/os.html)
