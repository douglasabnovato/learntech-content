# O nome do incômodo

"Essa tela é confusa." Todos concordam, e ninguém sabe o que mudar. Falta dar nome ao incômodo. Com o nome certo, o conserto quase aparece sozinho.

**Antes de começar:** as dez perguntas de Nielsen, em [Interface Humano-Computador, capítulo 4](/disciplinas/interface-humano-computador/dez-perguntas-para-uma-tela). Aqui entra uma lista mais fina.

## A ideia central: dezoito critérios em oito famílias
Christian Bastien e Dominique Scapin publicaram em 1993, na França, uma lista de **critérios ergonômicos**. São [18, em 8 famílias](https://www.usabilis.com/criteres-ergonomiques-bastien-et-scapin/). A coluna da pergunta é nossa.

| Família | Critério | A pergunta |
|---|---|---|
| 1. Condução | 1 convite | sei o que fazer agora, e em que formato? |
| 1. Condução | 2 agrupar pelo lugar | o que é junto está perto? |
| 1. Condução | 3 agrupar pela forma | o que é igual tem a mesma cara? |
| 1. Condução | 4 retorno imediato | cada ação tem resposta na hora? |
| 1. Condução | 5 legibilidade | dá para ler, com esta letra e neste fundo? |
| 2. Carga | 6 concisão | leio e digito pouco? |
| 2. Carga | 7 ações mínimas | quantos passos até o fim? |
| 2. Carga | 8 densidade | há informação demais na tela? |
| 3. Controle | 9 ação explícita | só acontece o que eu mandei? |
| 3. Controle | 10 controle da pessoa | posso parar, voltar e cancelar? |
| 4. Adaptação | 11 flexibilidade | há mais de um caminho? |
| 4. Adaptação | 12 experiência | serve a quem começa e a quem usa todo dia? |
| 5. Erros | 13 proteção | impede ou avisa antes? |
| 5. Erros | 14 mensagem | diz o que houve e o que fazer? |
| 5. Erros | 15 correção | conserto só o que errei? |
| 6. Coerência | 16 coerência | a mesma coisa é igual em toda tela? |
| 7. Significado | 17 significado | o nome diz o que é? |
| 8. Compatibilidade | 18 compatibilidade | combina com o jeito da pessoa e da tarefa? |

A diferença para as dez perguntas é o tamanho do grão. "O que é enfeite atrapalha?" aqui se divide em concisão e densidade, e cada uma pede um conserto diferente.

## Exemplo completo: a tela do posto
A tela de marcar consulta, na primeira versão:

```tela
AGENDAMENTO AMB.
CNS [               ]   Esp. [ 07        ]
Data [          ]   Turno [ 1 ]   Fone [          ]
[ Limpar ] [ OK ] [ Voltar ]
```

A pessoa digita a data como `5/3`, aperta OK e lê "Erro 12". Todos os campos voltam vazios.

| O incômodo | Critério | O conserto |
|---|---|---|
| "CNS" e "Esp." | 17 significado | "Cartão de saúde ou CPF" e "Consulta com quem?" |
| a especialidade é 07, e o turno é 1 | 17 significado | mostrar "Clínico geral" e "Manhã" |
| nada diz como escrever a data | 1 convite | um exemplo ao lado: "5 3 2027" |
| "Erro 12" | 14 mensagem | "Falta o ano. Exemplo: 5 3 2027" |
| os campos voltam vazios | 15 correção | guardar tudo e marcar só a data |
| "Limpar" ao lado de "OK" | 13 proteção | tirar o "Limpar" |
| telefone no meio dos dados da consulta | 2 agrupar pelo lugar | dois grupos: "Você" e "A consulta" |

Sete incômodos, e o 17 aparece duas vezes. Repare que um clique só feriu dois critérios: a mensagem não explica, e a correção obriga a refazer.

A tela depois:

```tela
Marcar consulta

Você
  Cartão de saúde ou CPF  [               ]
  Telefone para aviso     [               ]
A consulta
  Com quem?   ( ) Clínico geral  ( ) Dentista  ( ) Pediatra
  Que dia?    dia [  ] mês [  ] ano [    ]   Exemplo: 5 3 2027
  Período?    ( ) Manhã  ( ) Tarde
[ Ver horários livres ]
```

O dia ainda vai mudar de peça, no [capítulo 3](/disciplinas/engenharia-de-usabilidade/que-peca-usar-aqui). E a mesma tarefa, no celular e com as dez perguntas de Nielsen, está na leitura [UX e usabilidade em mobile e web](/biblioteca/ux-e-usabilidade-em-mobile-e-web). Compare: a outra lista acha outros defeitos.

## Os critérios também brigam
Mostrar tudo numa tela atende às **ações mínimas** e fere a **densidade**. Dividir em cinco telas faz o contrário. Não há resposta geral: pergunte quem usa.

- **Morador, uma vez por ano:** poucas perguntas por tela.
- **Atendente, oitenta vezes por dia:** tudo junto, com teclado.

São duas telas para a mesma tarefa. É o critério 12.

## Passo a passo: dar nome
1. Escreva o incômodo como a pessoa falou.
2. Diga o que aconteceu, sem opinião: "digitou, apertou, os campos sumiram".
3. Ache o critério. Se couberem dois, anote os dois.
4. Escreva o conserto **do critério**, e não do gosto.
5. Confira se o conserto não estraga outro.

## Para fazer hoje
Pegue a última reclamação de tela que você ouviu e ache o número dela na tabela.

**Referência.** Conteúdo criado a partir do estudo da disciplina de Engenharia de Usabilidade do curso de Análise e Desenvolvimento de Sistemas do Tecnólogo da Estácio em 2023.
