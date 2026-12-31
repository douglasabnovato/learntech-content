# Quem fala com o aparelho

A mesma linha de código grava num pendrive, num disco e numa impressora. Quem escreveu a linha não conhece nenhum deles. Entre ela e o metal há uma equipe de programas, em que cada um esconde uma feiura do outro. E, no fim, há uma fila com uma pergunta: quem o disco atende primeiro?

**O que já se supõe:** um aparelho pode ser consultado, pode avisar quando termina (é a **interrupção**) e pode copiar direto para a memória. Esse lado, o do aparelho, está em [Falar com o mundo de fora](/disciplinas/organizacao-de-computadores/falar-com-o-mundo-de-fora). Aqui está o lado do **sistema**.

**Antes de começar:** a tabela "o caminho de um pedido", do [capítulo 6](/disciplinas/sistemas-operacionais/o-nome-nao-e-o-arquivo).

## A ideia central: cada camada esconde uma diferença
| Camada | Esconde | Exemplo |
|---|---|---|
| **biblioteca** do programa | a chamada de sistema | juntar letras até encher |
| **parte comum** do sistema | qual é o aparelho | nome, permissão, área de espera, erros |
| ***driver*** | o modelo | "setor 91" vira ordens daquela placa |
| **atendimento da interrupção** | que tudo acontece ao mesmo tempo | acorda quem esperava |
| aparelho e controlador | o motor, a luz, o ímã | gira, lê, confere |

O **driver** costuma ser escrito por quem fez o aparelho, e quase sempre roda no modo núcleo. Por isso ele é o grande suspeito das telas azuis. O sistema combina uma lista fixa de funções: abrir, ler, gravar, fechar. Quem as oferece entra.

Há duas famílias:

- **de blocos:** pedaços com endereço, em qualquer ordem. Disco, pendrive;
- **de caracteres:** uma sequência que passa. Teclado, rede, impressora.

O relógio não é nenhuma das duas. Ele só avisa, e desse aviso vivem o revezamento, os prazos e a hora.

## Uma tecla, do dedo à tela
1. A tecla faz o controlador guardar um código e **interromper**.
2. O processador guarda onde estava e chama o atendimento.
3. O atendimento faz o **mínimo**: pega o código, põe numa lista e agradece ao controlador.
4. O resto fica para [depois](https://docs.kernel.org/core-api/workqueue.html), com as interrupções ligadas: que letra é, qual programa a espera.
5. O programa, que dormia numa leitura, acorda.

Por que partir em dois? Enquanto o atendimento roda, outros avisos esperam. Se ele demorar, algum se perde.

## A área de espera
A rede entrega em rajadas, e o programa consome em ritmo próprio. No meio, uma área em círculo. Chegam 3, 3, 0, 0 e 1 pacotes, e sai 1 por vez:

| Lugares | Perdidos |
|---|---|
| 4 | **1** |
| 6 | 0 |

Área maior aguenta rajada maior. Não resolve um consumidor **sempre** mais lento: essa enche qualquer uma.

A cópia tem preço. Da placa para o núcleo, e do núcleo para o programa, são duas. Com muito volume, vale evitar uma delas. E área maior também quer dizer dado mais **velho** esperando na fila.

Para o que só um usa por vez, como a impressora, há a **fila de impressão**: o programa entrega o arquivo e vai embora. Um processo só fala com a impressora. Some a tranca, e some o impasse do [capítulo 4](/disciplinas/sistemas-operacionais/voce-primeiro-nao-voce-primeiro).

## Exemplo completo: a fila do disco
O braço está na trilha 50. Chegaram pedidos para as trilhas `82 17 95 43 60 9`, nessa ordem.

| Regra | Ordem | Andou |
|---|---|---|
| **chegada** | 82, 17, 95, 43, 60, 9 | **295** |
| **mais perto** | 43, 60, 82, 95, 17, 9 | 145 |
| **elevador** | 60, 82, 95, 43, 17, 9 | **131** |
| **só na subida** | 60, 82, 95, 9, 17, 43 | 165 |

- **Chegada** é a FIFO, ou FCFS: justa e lenta.
- **Mais perto** (SSTF) parece imbatível, e perdeu para o elevador. Escolher o melhor passo não dá o melhor caminho.
- O **elevador** segue num sentido até o último pedido, e volta. O nome é **LOOK**. O **SCAN**, mais antigo, vai até a beirada do disco antes de virar: com trilhas de 0 a 99, andaria **139**.
- **Só na subida** atende subindo, volta direto ao pedido mais baixo e sobe de novo. É o **C-LOOK**. O **C-SCAN** vai até a beirada e volta à trilha 0: **191**. Anda mais, e a espera fica parecida para todos.

E há a **fome**. Alguém espera a trilha 95, e não param de chegar pedidos perto da 50. Com oito desses chegando, um por vez, nas trilhas `52 49 53 48 54 51 50 52`:

| Regra | Passam na frente da 95 |
|---|---|
| mais perto | **8** |
| elevador | 1 |

Se continuassem chegando, a 95 esperaria para sempre. O elevador não deixa: quando o braço passa, passa.

**E no disco sem partes móveis?** Não há braço. A distância some, e a conta muda: importa juntar pedidos vizinhos, atender muitos ao mesmo tempo e não deixar uma leitura presa atrás de mil gravações. Por isso o Linux deixa [escolher a regra](https://docs.kernel.org/block/switching-sched.html) para cada aparelho, até "nenhuma".

A [demonstração](/laboratorio/quem-fala-com-o-aparelho) move o braço do disco com as quatro regras, deixa a trilha 95 com fome e enche a área de espera até perder pacotes.

## Quando dá errado
O erro é tratado **o mais baixo possível**. O controlador corrige um bit. O driver tenta de novo. O sistema troca o bloco ruim por um reserva. Um conjunto de discos cobre a perda de um inteiro: é o RAID, em [Organização, capítulo 7](/disciplinas/organizacao-de-computadores/falar-com-o-mundo-de-fora). Só o que ninguém resolveu sobe até o programa, com um número de erro.

Há erros que não são do aparelho: gravar num arquivo fechado, ler do que só escreve. Esses voltam na hora, sem tocar em nada.

## Três jeitos de o programa pedir
- **Esperar:** o programa dorme até a resposta. É o comum.
- **Não esperar:** "tem algo? Não? Então sigo".
- **Ser avisado:** pede, segue, e recebe um aviso no fim. É o que o JavaScript faz com `await` por cima.

Por baixo, o aparelho é sempre do terceiro tipo. O sistema finge o primeiro, porque é mais fácil de programar.

## Passo a passo: o aparelho não funciona
1. O sistema **vê** o aparelho? Procure-o na lista de aparelhos.
2. Vê, mas não sabe usar? Falta o driver. Pegue o do próprio sistema ou do fabricante, nunca de um site qualquer.
3. Funciona e para? Leia o registro do sistema na hora da falha.
4. Troque o cabo e a porta antes do driver.
5. Está lento? Conte os pedidos e o tamanho de cada um.
6. O driver mudou ontem? Volte ao anterior.

## Para fazer hoje
Copie 1.000 arquivos pequenos e depois um só, do mesmo tamanho total. Qual camada explica a diferença?
