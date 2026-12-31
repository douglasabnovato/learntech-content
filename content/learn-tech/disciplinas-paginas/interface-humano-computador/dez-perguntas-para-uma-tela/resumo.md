# Dez perguntas para uma tela

Não há ninguém para testar hoje, e a tela sai amanhã. Dá para achar boa parte dos defeitos sozinho, com uma lista de perguntas e um pouco de má vontade.

**Antes de começar:** os tipos de erro, do [capítulo 1](/disciplinas/interface-humano-computador/a-culpa-nao-e-de-quem-clicou).

## A ideia central: inspecionar com uma lista
Jakob Nielsen publicou [dez princípios](https://www.nngroup.com/articles/ten-usability-heuristics/) que quase toda tela boa respeita, chamados de **heurísticas**. Aqui, em forma de pergunta e com as nossas palavras:

| \ | Pergunta |
|---|---|
| 1 | Sei o que está acontecendo agora? |
| 2 | Fala a minha língua, ou a do sistema? |
| 3 | Consigo sair e desfazer? |
| 4 | O mesmo nome quer dizer a mesma coisa em toda parte? |
| 5 | Impede o erro antes de reclamar? |
| 6 | Preciso lembrar de algo que a tela podia mostrar? |
| 7 | Quem usa todo dia tem atalho? |
| 8 | O que é enfeite atrapalha o que importa? |
| 9 | A mensagem de erro diz como sair? |
| 10 | Há ajuda no lugar em que travei? |

## Exemplo completo: a tela antiga de viagens
A tela inventada: título "SV-02", campos "Orig.", "Dest.", "C.C.", botões "Processar" e "Limpar" lado a lado. Ao enviar, nada muda por oito segundos.

| Defeito | Pergunta | Gravidade |
|---|---|---|
| nada muda por oito segundos; a pessoa clica de novo e cria dois pedidos | 1 | **4** |
| "Limpar" ao lado de "Processar", sem volta | 3 e 5 | 3 |
| "C.C." pede o código do centro de custo, que está em outro sistema | 6 | 3 |
| "Processar" em vez de "Enviar para a chefia" | 2 | 2 |
| "SV-02" no título | 2 | 1 |

A gravidade vai de 1 (feio) a 4 (impede ou estraga). É a [escala de Nielsen](https://www.nngroup.com/articles/how-to-rate-the-severity-of-usability-problems/) sem o zero, que quer dizer "não é problema". Junte três coisas: **quantos** encontram, **quanto** atrapalha e se **continua** atrapalhando depois da primeira vez.

O primeiro conserto não é o mais visível. O título feio incomoda; o pedido em dobro custa dinheiro.

A [demonstração](/laboratorio/dez-perguntas-para-uma-tela) clica duas vezes numa tela muda, põe cinco defeitos em ordem, troca três nomes por um e junta as listas de três pessoas.

## O limite da inspeção
Você conhece o sistema, e isso cega. A inspeção acha defeitos que não incomodam ninguém e deixa passar outros que travam todo mundo. Mais de uma pessoa inspecionando **separada**, e só depois juntando as listas, acha mais. O [conselho de Nielsen](https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/) é de três a cinco. E ela não substitui o [teste com gente](/disciplinas/interface-humano-computador/cinco-pessoas-e-um-silencio).

## Passo a passo: uma inspeção de uma hora
1. Escolha uma **tarefa**, e não "o sistema".
2. Percorra-a inteira uma vez, sem anotar.
3. Percorra de novo com as dez perguntas.
4. Anote defeito, lugar e pergunta. Sem conserto ainda.
5. Dê a gravidade no fim, com todos à vista.
6. Escreva o conserto dos de 3 e 4.

## Para fazer hoje
Faça uma tarefa inteira num site público com as dez perguntas. Dê a gravidade no fim.
