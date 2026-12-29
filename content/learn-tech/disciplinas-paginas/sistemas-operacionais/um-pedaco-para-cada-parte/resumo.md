# Um pedaço para cada parte

Um programa tem partes que não se parecem: o código não muda, a pilha cresce, a lista de clientes é de um só. Guardar tudo numa fatia única é como pôr a casa inteira numa caixa. Este capítulo mostra duas ideias: mandar o programa inteiro para o disco e voltar, e dar **um pedaço para cada parte**.

**Primeira leitura:** [Onde cabe?](/disciplinas/sistemas-operacionais-ads/onde-cabe), com a base, o limite, as regras para escolher o buraco e as sobras. Aqui partimos de lá.

**Antes de começar:** a tradução de endereço com base e limite, do texto acima.

## Antes: partições
O jeito mais antigo corta a memória ao ligar a máquina: **partições fixas**, digamos de 100, 200, 300 e 400 MB. Nas contas em destaque desta página, `*` é vezes e `/` é dividido por. Um programa de 120 vai para a de 200, e `200 - 120` dá 80 MB que ninguém usa. É a **fragmentação interna**: a sobra fica **dentro** do pedaço. E só cabem quatro programas, mesmo que pequenos.

As **partições variáveis** cortam na medida, quando o programa chega. A sobra de dentro some. Aparece outra, entre os pedaços, que veremos abaixo.

## A ideia central: o endereço passa a ter dois números
Com base e limite, o programa é uma fatia só. Na **segmentação**, cada parte tem a sua base e o seu limite. O endereço é um par: **qual parte** e **que posição dentro dela**.

| Segmento | Base | Limite | Pode |
|---|---|---|---|
| código | 4000 | 900 | ler, executar |
| dados | 1200 | 300 | ler, gravar |
| pilha | 7000 | 500 | ler, gravar |

A conta: a posição é menor que o limite? O pedido é permitido? Então some a base.

## Exemplo completo: cinco pedidos
Um programa nosso usa essa tabela:

| Pedido | Resposta |
|---|---|
| ler dados, 250 | 1450 |
| executar código, 899 | 4899 |
| gravar dados, 300 | erro: passou do limite |
| gravar código, 10 | erro: não pode |
| ler mapa, 0 | erro: segmento não existe |

Repare no terceiro. O endereço 1500 existe na memória. Só não é **desta** parte. Numa fatia única, a gravação errada cairia em cima de outra coisa do próprio programa, e ninguém perceberia.

E no quarto: a permissão é **por parte**. Um texto colado numa caixa pode chegar aos dados, mas não vira código.

A [demonstração](/laboratorio/um-pedaco-para-cada-parte) traduz os cinco pedidos, mostra os 450 livres em que 300 não cabem e divide um código entre dez pessoas.

## O que se ganha
- **Crescer:** a pilha encheu? Aumente o limite dela, se houver espaço ao lado, ou mude só ela de lugar.
- **Dividir:** dez pessoas usam o mesmo editor. As dez tabelas apontam para **um** código. Com 900 de código e 800 do resto, são `900 + 10*800` dá 8.900, contra `10*1700` dá 17.000.
- **Proteger por sentido:** "só ler" vale para uma parte inteira, e não para uma faixa de números.

## O que se paga: buracos
As partes têm tamanhos diferentes. Com o tempo, a memória vira isto (números inventados, em MB, de um total de 1.000):

| Programa | Começa | Tamanho |
|---|---|---|
| A | 0 | 200 |
| B | 300 | 250 |
| C | 700 | 100 |

Sobram três buracos: 100, 150 e 200. São `100 + 150 + 200` dá 450 livres, e um programa de 300 **não cabe**. É a fragmentação externa.

**Juntar tudo num canto** resolve: B e C mudam de lugar, 350 MB copiados, e os 450 ficam seguidos. Enquanto copia, ninguém trabalha.

## Mandar para o disco e voltar
Não cabe todo mundo? Tire um programa **inteiro**, que está parado, e traga outro. É a **troca** (*swapping*).

O preço é o tamanho. Sai um de 400 MB, entra outro de 400 MB, num disco que faz 200 MB por segundo: `(400 + 400)/200` dá 4 segundos. E isso antes de ele fazer qualquer coisa.

Três cuidados:

- **Quem está esperando o disco não pode sair.** O aparelho vai gravar naquele endereço, e lá estaria outro programa. Ou ele fica preso na memória, ou a entrada vai para uma área do núcleo.
- **Deixe folga para crescer.** Um programa que ocupa exatamente o que pediu precisa mudar de lugar no primeiro crescimento.
- **Não troque sempre os mesmos.** Quem acabou de voltar tem direito a um tempo.

Os sistemas de hoje quase nunca trocam o programa inteiro: mandam **páginas**, as menos usadas. No Linux, uma [configuração](https://docs.kernel.org/admin-guide/sysctl/vm.html) diz o quanto ele prefere fazer isso. Celulares costumam ir por outro lado: encerram o aplicativo, que guarda o necessário antes.

## Juntar as duas ideias
| \ | Página | Segmento |
|---|---|---|
| Tamanho | fixo | o da parte |
| O programa percebe? | não | sim |
| Serve para | caber | separar por sentido |
| Desperdício | dentro da última página | entre os segmentos |

Dá para ter os dois: cada segmento é cortado em páginas. O endereço vira parte, página e resto. A parte dá a permissão, e a página dá o lugar. O preço é uma tabela a mais no caminho.

Os processadores de computador de mesa tiveram isso por anos. No modo de 64 bits, quase tudo da segmentação [ficou de lado](https://docs.kernel.org/arch/x86/x86_64/fsgs.html). As páginas venceram, e a **ideia** ficou: o sistema guarda, para cada programa, uma lista de regiões com começo, tamanho e permissão. É a tabela do início, feita por programa. Quando o seu programa morre com "falha de segmentação", é essa conferência falando.

## Passo a passo: "falha de segmentação"
1. Rode de novo com o depurador e veja **a linha**.
2. O endereço é zero ou quase? Alguém usou um ponteiro vazio.
3. É logo depois de uma lista? Passou do fim.
4. Há recursão? A pilha estourou o limite.
5. Está gravando num texto fixo do programa? Aquela parte é só de leitura.
6. Usou algo já devolvido? Procure com uma ferramenta de memória.

## Para fazer hoje
Abra o gerenciador de tarefas. Quanta memória está em uso, e quanto está no disco? Feche algo grande e veja.
