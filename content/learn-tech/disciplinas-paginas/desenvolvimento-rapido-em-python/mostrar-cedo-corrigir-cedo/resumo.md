# Mostrar cedo, corrigir cedo

Você passa três meses fazendo um programa, mostra a quem pediu e ouve: "não era bem isso". O desenvolvimento rápido, ou **RAD** (*Rapid Application Development*), nasceu desse susto. A ideia é trocar uma entrega grande no fim por várias pequenas no caminho.

Nesta disciplina, um programa só cresce capítulo a capítulo: o **caderno de empréstimos** de uma biblioteca de bairro.

## A ideia central: o erro custa mais no fim

| \ | Tudo no fim | Em voltas curtas |
|---|---|---|
| A pessoa vê | documentos, e depois o sistema pronto | um protótipo por volta |
| O engano aparece | na entrega | na semana seguinte |
| O que muda pouco | o plano | a data: cada volta tem prazo fixo (*timebox*) |
| Precisa de | pedido claro desde o começo | alguém que use e responda toda semana |

A proposta de James Martin, de 1991, organiza o trabalho em quatro fases:

| Fase | Pergunta | No caderno |
|---|---|---|
| 1. Planejar os requisitos | o que dói, e até onde vamos? | "não sei com quem está o livro" |
| 2. Desenhar com quem usa | é assim que você faria? | papel, lápis e a voluntária ao lado |
| 3. Construir | funciona no seu dia? | gravar, listar, devolver |
| 4. Fazer a transição | dá para largar o antigo? | uma semana com o caderno e o programa juntos |

As fases 2 e 3 **se repetem**. Rápido não quer dizer sem cuidado: quer dizer que a resposta chega rápido.

## Exemplo completo: a primeira conversa
Dona Célia cuida dos empréstimos num caderno de papel. Conversamos meia hora.

- **O pedido:** "quero um sistema de biblioteca".
- **O que dói:** "a pessoa pergunta por um livro, e eu folheio o caderno inteiro".
- **O caso de verdade:** "ontem procurei *Iracema* por dez minutos. Estava com o Beto".

O pedido é grande. A dor é pequena. Então, a volta 1 responde a **uma** pergunta: *com quem está este livro?*

| Entra na volta 1 | Fica anotado para depois |
|---|---|
| gravar livro, pessoa e dia | multa |
| procurar pelo livro | cadastro completo de pessoas |
| marcar a devolução | relatório do mês |

"Fica para depois" é uma lista escrita, à vista de Dona Célia. Nada é negado; tudo tem ordem.

## Quando serve, e quando não

| Serve | Não serve |
|---|---|
| a tela e o uso são a parte difícil | uma falha machuca alguém ou derruba um serviço essencial |
| equipe pequena, que pode decidir | cada mudança pede cinco assinaturas |
| quem usa tem uma hora por semana | ninguém pode testar |
| dá para dividir em pedaços | só tem valor inteiro |

## Por que Python
Escreve-se pouco para ver algo funcionando, e há muita coisa pronta. Para telas na web, as ferramentas prontas costumam vir em três tamanhos:

| Tipo | Traz | Bom para |
|---|---|---|
| completa (*full-stack*) | cadastro, formulário, acesso e banco | um sistema inteiro, do jeito dela |
| pequena (*microframework*) | receber o pedido e responder | poucas telas, ou um serviço |
| assíncrona | muitas conexões esperando juntas | conversa ao vivo, muitos pedidos lentos |

Escolha pela tarefa e pelo que a equipe já conhece. Aprender uma ferramenta nova na semana da entrega não é rápido.

## Passo a passo: a primeira semana
1. Converse meia hora. Peça o último caso de verdade.
2. Escreva a dor em uma frase, com as palavras da pessoa.
3. Escolha a menor coisa que alivia a dor.
4. Escreva a lista do que fica para depois.
5. Desenhe em papel e peça: "me mostre como você faria".
6. Marque a próxima conversa antes de sair.

## Para fazer hoje
- [ ] Perguntei a alguém qual foi a última vez que perdeu tempo com uma tarefa repetida, e anotei o caso.
