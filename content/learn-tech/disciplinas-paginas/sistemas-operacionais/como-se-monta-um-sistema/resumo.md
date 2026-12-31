# Como se monta um sistema

O freio do carro, o caixa do banco e o seu celular têm sistema operacional. No celular, meio segundo de atraso irrita. No freio, mata. São programas com o mesmo nome e prioridades opostas. Este capítulo mostra os tipos, de onde vieram e as formas de montar um por dentro.

**Primeira leitura:** [Quem pode mexer na máquina](/disciplinas/sistemas-operacionais-ads/quem-pode-mexer-na-maquina), que apresenta o núcleo num bloco só, em camadas e mínimo. Aqui comparamos os três com contas.

**Antes de começar:** a chamada de sistema, do [capítulo 1](/disciplinas/sistemas-operacionais/pedir-ao-dono-da-casa).

## A ideia central: "bom" depende de quem espera
Os tipos estão em [Um processador e vinte programas](/disciplinas/sistemas-operacionais-if/um-processador-e-vinte-programas). Aqui, a pergunta é outra: quem espera, e o que é ser bom para essa pessoa?

| Tipo | Quem espera | O que é ser bom |
|---|---|---|
| **em lote** | ninguém, na hora | terminar muitos trabalhos por dia |
| **de tempo compartilhado** | uma pessoa, na tela | responder logo a cada um |
| **de tempo real** | o mundo físico | cumprir o **prazo**, sempre |
| **embarcado** | quem nem sabe que ele existe | caber em pouca memória e gastar pouca bateria |
| **de rede e distribuído** | gente em outras máquinas | dividir recursos sem confundir |

Uma máquina mistura vários. O servidor que atende pessoas de dia roda relatórios em lote à noite.

## De onde veio cada um
1. **Sem sistema.** Uma pessoa reservava a máquina inteira e ligava fios. Quase todo o tempo ia embora preparando.
2. **Lote.** Um programa pequeno lia o próximo trabalho sozinho. A máquina parou de esperar por gente.
3. **Vários na memória.** Enquanto um espera o disco, outro calcula. A conta de quantos cabem está em [Um programa, muitos processos](/disciplinas/sistemas-operacionais-ads/um-programa-muitos-processos).
4. **Tempo compartilhado.** No começo dos anos 1960, o [CTSS](https://multicians.org/thvv/7094.html), do MIT, dividia uma máquina entre várias pessoas em terminais.
5. **Um para cada um.** O computador ficou barato. A história do UNIX e do DOS está em [DOS, UNIX e Linux](/disciplinas/dos-unix-e-linux/dos-unix-e-linux-tres-decisoes-antigas-que-voce-usa-hoje).
6. **No bolso e nas coisas.** Bateria e segurança viraram o centro.

A cada passo, o que era caro ficou barato, e a pergunta mudou. Primeiro se poupava a máquina. Depois, a pessoa.

## Exemplo completo: a mesma máquina, duas promessas
**Lote contra tempo compartilhado.** Três trabalhos de 10 minutos chegam juntos. No segundo caso, cada um recebe 1 minuto por vez.

| \ | Terminam em | Média | O último começa em |
|---|---|---|---|
| lote | 10, 20 e 30 | **20** | 20 |
| tempo compartilhado | 28, 29 e 30 | 29 | **2** |

Em lote, a média de término é melhor. Mas o terceiro fica 20 minutos sem sinal de vida. Quem está na tela prefere a segunda linha. Nenhuma das duas está errada.

**Tempo real.** Uma máquina de hospital tem duas tarefas que se repetem. A mede o coração: gasta 2 ms, a cada 5. (Nas contas em destaque, `*` é vezes, `/` é dividido por, `**` é elevado a, e o ponto faz o papel da vírgula.) B desenha a curva: gasta 4 ms, a cada 7. Cada uma precisa acabar antes de a próxima vez começar. Cabe? `2/5 + 4/7` dá 0,971: usam 97% do processador. Cabe, justo.

Dando sempre a vez à mais frequente (é a **taxa monotônica**). Cada letra é 1 ms, e o ponto é o processador parado:

```text
AABBBAABBBAAB.BAABBBAABBBAABBBAABB.
```

No instante 7, B só fez 3 dos seus 4. **Perdeu o prazo**, e o que faltava é jogado fora. Dava para prever? Para prioridade fixa há um teste, de Liu e Layland: com 2 tarefas, até `2*(2**0.5 - 1)` dá 0,828 há garantia. Com 0,971, não há. Passar do limite não é perder na certa: é ter de conferir. Agora, dando a vez a quem **vence primeiro**:

```text
AABBBBAABBBBAABAABBBAABBBBAABBAABB.
```

Nenhuma perda, com a mesma máquina e as mesmas tarefas. É o "prazo mais próximo primeiro" (**EDF**), que o Linux oferece como uma [classe à parte](https://docs.kernel.org/scheduler/sched-deadline.html). Se a conta passasse de 1, nenhuma ordem salvaria.

**E se um prazo falhar?** No **crítico** (*hard*), como o freio, uma falha é um desastre. No **não crítico** (*soft*), como o vídeo, a imagem engasga, e a vida segue. O segundo pode usar mais o processador, e aceitar uma perda de vez em quando.

A [demonstração](/laboratorio/como-se-monta-um-sistema) compara lote e tempo compartilhado, perde e cumpre o prazo com as mesmas tarefas e conta as trocas de modo.

## Como montar por dentro
| Desenho | Quem está no modo núcleo |
|---|---|
| **num bloco só** | tudo: arquivos, rede, aparelhos |
| **em camadas** | tudo, mas cada parte só chama a de baixo |
| **núcleo mínimo** | trocar de processo, passar mensagens e pouco mais |
| **máquina virtual** | um programa que finge ser a máquina, com sistemas inteiros em cima |
| **exonúcleo** | só a divisão: este bloco do disco é seu. O resto é biblioteca de cada programa |

As camadas são da época do sistema [THE](https://www.cs.utexas.edu/~EWD/transcriptions/EWD01xx/EWD196.html), de Dijkstra. A de baixo reparte o processador. A seguinte cuida da memória. As de cima podem fingir que processador e memória sobram. O ganho foi poder **conferir** uma camada de cada vez.

O núcleo mínimo põe o programa do disco e o de arquivos como processos comuns. O [MINIX 3](https://www.minix3.org/) é assim.

**Quanto custa separar?** Um pedido de leitura precisa do serviço de arquivos e do serviço de disco.

| Desenho | Mensagens | Trocas de modo |
|---|---|---|
| num bloco só | 0 | 2 |
| núcleo mínimo | 4 | **8** |

No primeiro, entra-se no núcleo e se sai. No segundo, o pedido vai e volta de cada serviço, e cada mensagem entra no núcleo e sai. É a conta mais simples: sistemas reais juntam passos.

**E quanto se ganha?** Se o programa do disco tem um defeito:

- num bloco só, ele escreve onde não devia, e a máquina para;
- no núcleo mínimo, **ele** para. Outro processo percebe e o liga de novo.

A máquina virtual separa ainda mais: cada sistema pensa que está sozinho. A comparação com o contêiner está em [Um computador dentro do outro](/disciplinas/sistemas-operacionais-ads/um-computador-dentro-do-outro).

## Decidir e fazer são coisas diferentes
"Trocar de processo" é um **mecanismo**. "Quem é o próximo" é uma **política**. Se as duas ficam misturadas, mudar a regra exige mexer no núcleo inteiro. Separadas, o mesmo mecanismo serve ao freio e ao celular.

## Passo a passo: escolher um sistema para um aparelho
1. Quem espera pela resposta, e o que acontece se ela atrasar?
2. Há prazo que não pode falhar? Some gasto dividido por período. Passou de 1, não cabe.
3. Há bateria? Memória de quantos KB? Precisa de sistema?
4. O que acontece se um programa do aparelho falhar? Alguém liga de novo?
5. Por quantos anos haverá correção?
6. Só então compare nomes.

## Para fazer hoje
Liste cinco aparelhos da sua casa com sistema dentro. Qual deles tem prazo?
