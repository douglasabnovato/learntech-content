# Quem sai para o próximo entrar

Você põe mais memória no computador, e ele passa a trabalhar **mais**. Parece impossível. Com uma política ruim e um azar de ordem, acontece. Este capítulo mostra o caso com números, e a política que não cai nele.

**Primeira leitura:** [Mais memória do que existe](/disciplinas/sistemas-operacionais-ads/mais-memoria-do-que-existe). Aqui comparamos as políticas com a melhor possível e procuramos o degrau.

**Antes de começar:** páginas, quadros e a tabela, do texto acima ou de [Organização de Computadores, capítulo 6](/disciplinas/organizacao-de-computadores/o-mesmo-laco-mais-faltas).

## A ideia central: errar pouco, já que não dá para adivinhar
A memória real tem um número de **quadros**. O programa usa mais páginas do que cabe. Quando falta uma, ela vem do disco, e outra tem de sair. Qual?

A melhor escolha é tirar **a que vai demorar mais para ser usada**. Só que isso exige conhecer o futuro. Serve de régua: nenhuma política faz melhor.

| Política | Tira | Lembra de |
|---|---|---|
| fila (FIFO) | a que chegou primeiro | nada |
| menos recente (LRU) | a que está sem uso há mais tempo | cada uso |
| segunda chance (ou relógio) | a que chegou primeiro, se não foi usada | um sinal por página |
| futuro (OPT) | a que vai demorar mais | o que ninguém sabe |

## Exemplo completo: mais memória, mais faltas
Os pedidos: `1 2 3 4 1 2 5 1 2 3 4 5`.

| Política | Com 3 quadros | Com 4 quadros |
|---|---|---|
| fila | 9 faltas | **10** |
| menos recente | 10 | 8 |
| segunda chance | 9 | **10** |
| futuro | 7 | 6 |

A fila piorou com mais memória. É a **anomalia de Belady**. A segunda chance caiu na mesma armadilha (contando a página que acaba de chegar como usada). Com quatro quadros, o 5 chega e tira o 1, que era o mais antigo e seria o próximo pedido. E assim por diante.

A "menos recente" nunca sofre disso: o que ela guarda com 3 quadros está sempre incluído no que guarda com 4.

Repare também que, com 3, a fila **ganhou** da menos recente. Um exemplo não escolhe política.

A [demonstração](/laboratorio/quem-sai-para-o-proximo-entrar) repete os doze pedidos com 3 e com 4 quadros, protege um favorito e mostra o degrau das quatro páginas em volta.

## Por que lembrar do uso costuma ganhar
Programas usam poucas páginas de cada vez e voltam a elas. Com `1 2 3 1 2 4 1 2 5 1 2 3`, em que 1 e 2 são os favoritos, e 3 quadros:

- fila: **8** faltas, porque joga fora os favoritos;
- menos recente: **6**, igual ao futuro.

Mas anotar **todo** uso da memória seria caríssimo. A **segunda chance** aproxima: o processador liga um sinal na página usada. Na hora de tirar, se o sinal está ligado, desliga e passa adiante. A página que acaba de chegar já conta como usada.

Nesse exemplo curto ela não ajuda: dá **8**, como a fila, porque quase todos os sinais estão ligados. Ela melhora quando dá tempo de alguns se apagarem. Com `1 2 1 3 1 4 1 5 1 6 1 2 1 3`, em que só o 1 é favorito, e 3 quadros:

| Política | Faltas |
|---|---|
| fila | 10 |
| segunda chance | 9 |
| menos recente | 8 |
| futuro | 7 |

Fica no meio do caminho, e custa um sinal por página.

## O caso ruim da menos recente
Quatro páginas em volta, `1 2 3 4 1 2 3 4…`, quarenta pedidos, 3 quadros: **40** faltas. Ela sempre tira justamente a próxima. Com um quadro a mais: **4**.

É um degrau, e não uma rampa. As páginas que o programa está usando nesta fase são o **conjunto de trabalho**. Se ele cabe, tudo corre. Se falta um quadro, desaba.

Se a soma dos conjuntos de todos os programas não cabe, o computador só troca páginas. Abrir mais um programa o deixa mais lento para **todos**. A saída é parar alguns, e não revezar mais depressa.

O tamanho da página, a tabela em níveis e a divisão dos quadros entre programas estão no [capítulo 9](/disciplinas/sistemas-operacionais/a-tabela-que-nao-cabe).

## Passo a passo: qualquer cache
1. Meça a taxa de acerto antes de escolher política.
2. Descubra o conjunto de trabalho: aumente aos poucos e procure o degrau.
3. Comece pela menos recente. É boa e conhecida.
4. O acesso é em volta, ou uma varredura longa? Proteja os favoritos dela.
5. Quem sai estava mudado? Grave antes.
6. Repita a medida com o uso real.

## Para fazer hoje
Escreva uma sequência de 10 pedidos em que a fila ganhe da menos recente, com 2 quadros. Confira passo a passo, como no primeiro exercício.
