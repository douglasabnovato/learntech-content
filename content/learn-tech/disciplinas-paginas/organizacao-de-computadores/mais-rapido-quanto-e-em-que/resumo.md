# Mais rápido quanto, e em quê?

O anúncio diz "3 GHz". O computador do lado tem 2 GHz e abre o seu programa antes. Ninguém mentiu. Faltaram dois números. Este capítulo mostra quais, e como descobrir onde vale a pena mexer.

**Antes de começar:** as partes de um computador, em [Montagem e Manutenção](/disciplinas/montagem-e-manutencao), e do programa ao circuito, em [Introdução à Computação, capítulo 2](/disciplinas/introducao-a-computacao/a-mesma-conta-em-quatro-alturas).

## A ideia central: três números multiplicados
O processador trabalha em batidas, os **ciclos**. O tempo de um programa é:

> **instruções** × **ciclos por instrução** ÷ **ciclos por segundo**

| Número | Quem muda |
|---|---|
| instruções | o algoritmo, a linguagem e o compilador |
| ciclos por instrução, em média | o projeto do processador e o uso da memória |
| ciclos por segundo (GHz) | a fabricação |

O anúncio mostra só o último.

## Exemplo completo: três consertos para o mesmo programa
Um programa roda 100 milhões de instruções a 2 GHz:

| Tipo | Parte | Ciclos cada | Peso |
|---|---|---|---|
| contas | 60% | 1 | 0,6 |
| memória | 30% | 4 | 1,2 |
| desvios | 10% | 2 | 0,2 |
| **média** | 100% | … | **2,0** |

Tempo: 100 milhões × 2 ÷ 2 bilhões = **100 ms**.

- **Memória duas vezes mais rápida** (2 ciclos): média 1,4. Tempo: **70 ms**.
- **Relógio de 3 GHz,** com a memória igual no relógio de parede: ela passa a custar 6 ciclos. Média 2,6. Tempo: **86,7 ms**.
- **Contas de graça** (0 ciclo): média 1,4. Tempo: **70 ms**, e ninguém sabe fazer isso.

O relógio subiu 50%, e o tempo caiu 13% (1,15 vez mais rápido). O processador mais rápido só espera mais depressa.

## A parte que você não melhorou
Uma página leva 1.000 ms: 700 de imagens, 200 de consulta, 100 de código.

- Deixar o código **10 vezes** mais rápido: 910 ms.
- Deixar as imagens **2 vezes** mais rápidas: 650 ms.

Mesmo com o código em zero, seriam 900. O ganho é limitado pela parte em que você mexe. É a **lei de Amdahl**, e cabe em uma frase: **melhore o que ocupa mais tempo**.

## Passo a passo: antes de otimizar
1. Meça o todo, com o caso real.
2. Meça as partes. Some e confira se dá o todo.
3. Para cada parte, calcule: "e se ela sumisse?" É o máximo que dá para ganhar.
4. Mexa na que tem o maior máximo.
5. Meça de novo, do mesmo jeito.
6. Anote o antes e o depois, com a máquina usada.

A [demonstração](/laboratorio/mais-rapido-quanto-e-em-que) troca o relógio, a memória e as contas, corta cada parte de uma página e mostra duas médias que se contradizem.

## Medir sem se enganar
- Rode várias vezes e olhe o valor do meio. A primeira costuma ser mais lenta.
- Compare no mesmo computador, com os mesmos dados.
- Desconfie de teste pequeno. Ele cabe inteiro na memória rápida, e o seu programa talvez não.
- "Duas vezes mais rápido" é o tempo antigo dividido pelo novo. 100 para 50 é 2 vezes.

## Programas de medida
Para comparar computadores, usam-se programas combinados antes: os **benchmarks**. Os da [SPEC](https://www.spec.org/cpu2017/Docs/overview.html) são programas de verdade, com regras para rodar e para publicar. Um programinha inventado para o teste costuma medir só uma coisa, e um fabricante pode se ajustar a ele.

E como resumir vários números? Um computador foi 2 vezes mais rápido num programa e 8 vezes no outro. A média comum dá 5. Mude agora a referência: o outro foi 0,5 e 0,125, com média 0,31. Mas 1 ÷ 5 é 0,2: **as duas contas se contradizem**. A **média geométrica**, a raiz do produto, dá 4 de um lado e 0,25 do outro: concorda. Por isso a SPEC a usa.

O estrago pode ser maior: a média comum chega a trocar o **vencedor**. Três computadores, dois programas, em segundos: A leva 10 e 10; B, 5 e 1,25; C, 20 e 2. Com A de referência, a média comum dá 2,75 a C: ele ganha de A. Com C de referência, dá 1,1 a A: agora A ganha de C. A geométrica dá 1,58 a C no primeiro caso e 0,63 a A no segundo: C ganha nos dois.

Nenhuma média diz como será o **seu** programa.

## Para fazer hoje
Abra um site seu, veja a aba de rede do navegador e escreva: o total, a maior parte e quanto se ganharia se ela sumisse.
