# A vez passa de mão em mão: usos práticos

A fonte foi lida em 27/12/2026.

## 1. A tranca que venceu enquanto o dono dormia
Martin Kleppmann, autor de livros sobre o assunto, desenhou o caso num artigo de 2016. Um programa pega a tranca, com validade, e congela: a linguagem dele parou tudo para limpar a memória. Essas pausas já chegaram a durar **minutos**.

A tranca vence, outro programa a recebe e grava. O primeiro acorda, sem saber de nada, e grava por cima. Conferir a validade antes de gravar não salva: a pausa pode cair bem entre conferir e gravar. O conserto é o do capítulo: um número que cresce a cada tranca, e um armazenamento que recusa os menores. O artigo cita um banco conhecido, o HBase, que teve esse defeito.

**Fonte:** [Martin Kleppmann, como trancar entre computadores](https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html), em inglês

## 2. O resumo das três da manhã
**Exemplo nosso.** O programa que manda o resumo diário passou a rodar em dois servidores, e todos receberam dois e-mails. A solução foi uma linha no banco, com a data como chave única. Quem consegue gravar a linha manda. O outro recebe um erro e vai dormir.

## 3. "Fulano está editando"
**Exemplo nosso.** Um sistema de atas mostrava esse aviso e bloqueava os outros. Alguém fechou o computador no meio, e a ata ficou presa o fim de semana. Agora o aviso vale por dois minutos e se renova enquanto a pessoa digita.
