# Da reclamação à tela, e de volta

"O povo marca e não aparece." O posto pediu um aviso em letras grandes: **não falte**. Ninguém perguntou por que faltavam. Uma manhã no balcão mostrou: quem não podia ir não sabia como desmarcar.

**Antes de começar:** observar a tarefa e desenhar no papel, em [Interface Humano-Computador, capítulo 2](/disciplinas/interface-humano-computador/antes-de-desenhar-olhe) e [capítulo 3](/disciplinas/interface-humano-computador/errar-no-papel-e-barato). Aqui as etapas se juntam num caso só, do pedido ao uso.

## A ideia central: uma volta, e não uma fila
| Etapa | A pergunta | O que sai |
|---|---|---|
| **entender** | o que acontece hoje, e com quem? | a tarefa como ela é |
| **definir** | que problema vamos resolver, e como saber? | uma frase e uma meta |
| **modelar** | que passos e que telas são precisos? | a tarefa nova e o mapa das telas |
| **experimentar** | a pessoa consegue? | desenhos no papel e testes |
| **construir** | funciona de verdade, para todos? | a tela conferida |
| **acompanhar** | a meta foi alcançada? | números, e a próxima pergunta |

O teste manda voltar. Voltar da terceira etapa custa uma folha. Voltar da quinta custa semanas. Por isso as primeiras são curtas e se repetem.

O serviço digital do governo britânico trabalha assim. Primeiro, [entende o problema](https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works) antes de se comprometer a construir. Depois, [experimenta ideias](https://www.gov.uk/service-manual/agile-delivery/how-the-alpha-phase-works), contando que o código dessa fase vai para o lixo.

## Exemplo completo: a consulta que ninguém desmarca
### 1. Entender
Em 200 consultas, 40 faltas: **20%**. No balcão, a pesquisa ouviu 12 pessoas que tinham faltado. Oito souberam antes que não iriam. Dessas oito, seis tentaram avisar e desistiram: o telefone não atendeu, ou a página não tinha onde.

O pedido era uma **solução**, "ponha um aviso". O problema era outro.

### 2. Definir
> Quem marcou e não pode ir precisa liberar o horário, sozinho e em pouco tempo, para que outra pessoa use a vaga.

A meta, com número: **faltas abaixo de 15% em dois meses**, e 9 de cada 10 pessoas desmarcando sem ajuda no teste. E o que **não** é meta: enfeitar a página inicial.

### 3. Modelar a tarefa
Sem falar de tela:

1. lembrar que tem consulta
2. saber que dia é, e onde
3. decidir: não vou, ou vou em outro dia
4. avisar
5. ter certeza de que avisou

O passo 1 é onde tudo começa, e nenhum aviso na página ajuda ali: a pessoa não está na página. Daí saiu a ideia de uma **mensagem dois dias antes**, com um link.

### 4. Modelar a navegação
Agora, as telas, e aonde cada uma leva:

| Tela | Leva a |
|---|---|
| início | marcar, minhas consultas, meus dados |
| minhas consultas | consulta, início |
| consulta | minhas consultas, remarcar |
| marcar | início, pronto |
| remarcar | consulta, pronto |
| desmarcar | consulta, remarcar, pronto |
| meus dados | início |
| pronto | (nada) |

Um programa pequeno segue os caminhos a partir do início:

```tela
ninguém chega a desmarcar
pronto não tem saída
```

A tela de desmarcar **existia**. Faltava a porta. Quem fez a tela sabia o endereço, e nunca notou. O conserto é ligar "consulta" a "desmarcar", e "pronto" ao início.

Quantos toques até o fim?

| Entrada | Caminho | Toques |
|---|---|---|
| pela página inicial | início, minhas consultas, consulta, desmarcar, pronto | 4 |
| pela mensagem, que abre a consulta | consulta, desmarcar, pronto | 2 |

### 5. Experimentar
Três folhas de papel e cinco pessoas. A primeira versão perguntava "Deseja cancelar?", com os botões "Cancelar" e "Confirmar". Três das cinco pararam: cancelar o quê, a consulta ou a pergunta? Volta para o papel. A segunda versão:

```tela
Terça, 9 de março, às 10h

Não vai poder ir?
[ Voltar: eu vou ]
[ Escolher outro dia ]

[! Desmarcar esta consulta ]
```

As cinco pessoas seguintes terminaram. Os nomes são o que acontece, sem "sim" e "não". E "Desmarcar", que tira a vaga, vem por último, separado e com contorno vermelho e um sinal de aviso. Continua um **botão**: link leva a um lugar, e tirar a vaga é uma ação. São a pergunta 6 do [capítulo 4](/disciplinas/engenharia-de-usabilidade/duas-pessoas-a-mesma-resposta) e o critério 3.

### 6. Construir
Aqui entram os outros capítulos: a peça certa ([3](/disciplinas/engenharia-de-usabilidade/que-peca-usar-aqui)), a lista de verificação ([4](/disciplinas/engenharia-de-usabilidade/duas-pessoas-a-mesma-resposta)) e a acessibilidade em cada etapa ([5](/disciplinas/engenharia-de-usabilidade/acessivel-desde-o-primeiro-rabisco)). Mais três decisões:

- **Desfazer.** Por uma hora, dá. A tela final mostra "Desmarcada. Desfazer até as 11h20". Depois, a vaga já pode ser de outra pessoa. Como dá para desfazer, a pergunta "Tem certeza?" não é necessária aqui.
- **O link da mensagem não pede o cartão.** Pedir traria de volta a barreira do [capítulo 1](/disciplinas/engenharia-de-usabilidade/o-corpo-a-cabeca-e-a-tela). Ele abre só aquela consulta, vale até o dia dela, e mostra o mínimo: dia, hora e o que dá para fazer. Quem encaminha a mensagem entrega o link, e por isso a especialidade, que é dado de saúde, não aparece ali.
- **Abrir o link nunca desmarca.** Alguns aplicativos abrem links sozinhos, para mostrar a prévia. Só o botão age. Depois dele, sai um aviso: "Sua consulta de terça foi desmarcada. Não foi você? Desfazer."

### 7. Acompanhar
Dois meses, outras 200 consultas:

| \ | Antes | Depois |
|---|---|---|
| faltas | 40 (20%) | 26 (13%) |
| desmarcadas a tempo | 6 | 24 |
| vagas dadas a outra pessoa | 2 | 17 |

As faltas ficaram abaixo dos 15%. Vá com calma:

- 15% de 200 seriam 30. Foram 26: **quatro** consultas de diferença, o que pode ser acaso.
- A outra metade da meta, 9 em cada 10 sem ajuda, **não foi medida**. Cinco pessoas acham tropeços, e não porcentagens.
- Foi a tela? Foi a mensagem? Foi o fim das chuvas? Com um antes e um depois, não se sabe.

O que se sabe é que 17 vagas foram para outra pessoa. O passo seguinte é olhar mais dois meses. E sobrou uma pergunta: por que 26 ainda faltam?

## Passo a passo: do pedido à próxima pergunta
1. O pedido veio como solução? Pergunte que problema ela resolve.
2. Observe a tarefa, e conte.
3. Escreva o problema em uma frase, sem citar tela.
4. Dê um número à meta, e um prazo.
5. Liste a tarefa. Depois, as telas. Depois, as setas.
6. Siga as setas de cada entrada até o fim.
7. Desenhe no papel, teste, volte. Só então programe.
8. Meça de novo. Escolha a próxima pergunta.

## Para fazer hoje
Faça a tabela "tela, leva a" de um site que você usa. Há alguma sem saída?

**Referência.** Conteúdo criado a partir do estudo da disciplina de Engenharia de Usabilidade do curso de Análise e Desenvolvimento de Sistemas do Tecnólogo da Estácio em 2023.
