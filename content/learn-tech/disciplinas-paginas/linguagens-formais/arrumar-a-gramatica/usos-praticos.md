# Arrumar a gramática sem mudar a linguagem: usos práticos

A fonte foi lida em 29/12/2026.

## 1. A gramática que aceitava mais do que devia
Até a versão 3.8, o Python era lido por um leitor que não aceita recursão à esquerda. Uma soma não podia ser escrita como `expr: expr '+' term | term`. Escrevia-se `expr: term ('+' term)*`, que gera uma árvore achatada. Outra parte do programa tinha de refazer a árvore certa.

Em outros pontos, a gramática aceitava mais do que a linguagem, e uma conferência posterior recusava o que sobrava. A versão 3.9 trocou o leitor por um que entende a recursão à esquerda. A regra escrita voltou a ser a regra pensada.

**Fonte:** [PEP 617](https://peps.python.org/pep-0617/), em inglês

## 2. A permissão que não valia para ninguém
**Exemplo nosso.** Um arquivo de permissões tinha 90 regras. Fizeram as duas perguntas dos inúteis: esta regra libera algo? Alguém chega até ela? Dezessete não passaram. Tiraram uma por vez, com a mesma lista de acessos testada antes e depois.

## 3. O apelido do apelido
**Exemplo nosso.** Num sistema antigo, um endereço levava a outro, que levava a um terceiro. Eram cadeias. Copiaram o destino final para cada um, e só depois apagaram os do meio. Se tivessem apagado antes, os primeiros ficariam sem destino.
