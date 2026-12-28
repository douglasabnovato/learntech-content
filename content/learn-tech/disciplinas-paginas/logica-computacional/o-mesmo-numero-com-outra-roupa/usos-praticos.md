# O mesmo número, com outra roupa: usos práticos

A fonte foi lida em 26/12/2026.

## 1. A permissão 777 no servidor
Uma página não consegue gravar um arquivo, e alguém sugere: "põe `777` que resolve". Resolve mesmo, e aí mora o perigo.

O manual do comando `chmod` explica que cada algarismo é a soma de 4 para ler, 2 para escrever e 1 para executar. Então 7 é tudo, e os três setes dão tudo a todos: ao dono, ao grupo e a quem mais tiver acesso à máquina.

Antes de trocar o número, pergunte quem precisa escrever. Se é só o dono, `644` deixa os outros lerem e mais nada.

**Fonte:** [Manual do Linux, chmod, em inglês](https://man7.org/linux/man-pages/man1/chmod.1.html)

## 2. A máscara da rede
**Exemplo nosso.** A configuração mostra o endereço `192.168.0.10` e a máscara `255.255.255.0`. Em decimal, a máscara não diz nada. Em binário, são 24 uns seguidos de 8 zeros.

Os uns marcam a parte da rede, igual para todos. Os zeros marcam a parte de cada aparelho: 8 bits, 256 combinações. Por isso `192.168.0.10` e `192.168.0.77` estão na mesma rede, e `192.168.1.10`, não.

## 3. Clarear uma cor sem abrir outra ferramenta
**Exemplo nosso.** O botão é `#3366CC`, e falta uma versão mais clara para quando o mouse passa por cima.

As partes valem 51, 102 e 204. Somando 34 a cada uma, ou seja, `22` em hexadecimal, saem 85, 136 e 238: `#5588EE`. Clarear é aumentar as três partes; escurecer é diminuir. Só não passe de `FF`, que é o máximo.
