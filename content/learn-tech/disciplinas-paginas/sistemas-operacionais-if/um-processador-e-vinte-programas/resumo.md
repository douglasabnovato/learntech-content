# Um processador e vinte programas

Você escuta música, conversa e baixa um arquivo. Um processador de um núcleo faz **uma coisa por vez**. Como parece tudo junto? Alguém reveza os programas centenas de vezes por segundo. Esse alguém é o sistema operacional.

**Antes de começar:** nada. Este é o começo.

## A ideia central: o dono da fila
Os programas não mexem no disco, na memória nem na tela por conta própria. Eles **pedem**. O sistema decide quem vai, quando e por quanto tempo.

| Ele cuida de | A pergunta que responde | Quando falta |
|---|---|---|
| processador | de quem é a vez? | um programa trava os outros |
| memória | este pedaço é de quem? | um lê a senha do outro |
| arquivos | onde está, e quem pode? | tudo é uma sequência de números no disco |
| aparelhos | quem fala com a impressora? | cada programa teria de conhecer cada modelo |

O miolo que faz isso chama-se **núcleo** (*kernel*). As janelas e os ícones são programas em volta dele.

## Exemplo completo: três programas, um processador
A precisa de 5 instantes, B de 2 e C de 3. Chegam juntos.

**1. Um de cada vez, até o fim.**

| Sem revezar | A | B | C |
|---|---|---|---|
| Começa em | 0 | 5 | 7 |
| Termina em | 5 | 7 | 10 |

C espera **7** instantes sem dar sinal de vida. Se C é o clique do seu mouse, o computador "travou".

**2. Revezando, com fatias de 2.** A ordem fica A2, B2, C2, A2, C1, A1.

| Revezando | A | B | C |
|---|---|---|---|
| Começa em | 0 | 2 | 4 |
| Termina em | 10 | 4 | 9 |

**3. Compare com calma.** O trabalho total é o mesmo: 10. Na média, revezar terminou até **mais tarde**: 7,67 contra 7,33. O ganho é outro: ninguém espera mais de 4 para **começar**. Para quem está na frente da tela, responder logo vale mais.

**4. Fatia menor é sempre melhor?** Não. Cada troca custa um pouco: guardar onde um parou e lembrar onde o outro estava. Com fatias minúsculas, o processador passa o tempo trocando.

## Tipos de sistema
| Tipo | Promessa | Onde |
|---|---|---|
| Uma pessoa, uma tarefa | faz só isto | o DOS dos anos 80 |
| Várias tarefas | responde logo a todos | computador, celular |
| Várias pessoas | uma não atrapalha a outra | servidor |
| Tempo real | responde **dentro do prazo**, sempre | freio, marca-passo, robô |
| Em lote | faz a fila inteira, sem ninguém olhando | folha de pagamento à noite |

"Tempo real" não quer dizer rápido. Quer dizer **previsível**. Um freio que responde quase sempre em 1 milésimo e, às vezes, em 1 segundo não serve.

Hoje os tipos se misturam: o Linux e o Windows servem a várias pessoas e várias tarefas.

## Passo a passo: "o computador está lento"
1. Abra o gerenciador de tarefas (no Linux, `top`).
2. **Processador** perto de 100%? Veja de quem é. Um programa em laço infinito gasta tudo.
3. **Memória** cheia? O sistema passa a usar o disco no lugar dela, e tudo fica muito mais lento.
4. **Disco** em 100%? Pode ser atualização, cópia ou antivírus. Espere e olhe de novo.
5. Nada disso? Talvez o lento seja a rede. Abra um site conhecido em outro aparelho: se lá também demora, o problema não está neste computador. O caminho está em [O caminho de um pacote](/disciplinas/redes-e-seguranca/o-caminho-de-um-pacote).

## Para fazer hoje
Abra o gerenciador de tarefas, ordene por memória e descubra o que é o segundo da lista.
