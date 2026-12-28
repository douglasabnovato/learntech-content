# Não espere na porta

Uma linha de 100 megabits por segundo, e a cópia anda a menos de meio. Ninguém está usando a rede. O defeito é a educação: o programa manda um pacote, espera a resposta e só então manda outro. A linha passa **99,6%** do tempo vazia.

**Antes de começar:** o relógio e a repetição, do [capítulo 1](/disciplinas/redes-de-computadores/quanto-tempo-esperar-por-uma-resposta).

## A ideia central: encher o cano
Entre mandar e receber a confirmação passam, digamos, 30 milésimos. Um pacote de 1.500 bytes leva 0,12 milésimo para sair. Se só há um por vez:

| Pacotes sem confirmação | Uso da linha |
|---|---|
| 1 | 0,4% |
| 10 | 4% |
| 100 | 40% |
| 251 ou mais | 100% |

Esse número é a **janela**. Para saber quanto cabe no cano, multiplique: 100 milhões de bits × 0,030 s ÷ 8 = **375.000 bytes** viajando ao mesmo tempo.

Repare: comprar uma linha mais rápida não ajuda quem tem a janela pequena.

## Exemplo completo: oito pacotes, janela de 4, o terceiro se perde
**Volta tudo** (*Go-Back-N*). Quem recebe só aceita em ordem. O 2 sumiu, e o 3, que chegou, é jogado fora.

| Rodada | Envia (volta tudo) |
|---|---|
| 1 | 0 1 2 3 |
| 2 | 2 3 4 5 |
| 3 | 6 7 |

São **10** envios.

**Só o faltante** (*Selective Repeat*). Quem recebe guarda o 3 e avisa que falta o 2.

| Rodada | Envia (só o faltante) |
|---|---|
| 1 | 0 1 2 3 |
| 2 | 2 4 5 |
| 3 | 6 7 |

São **9**. Com janela de 4 a diferença é pequena. Com 251, uma perda no começo repetiria os 251, sendo 250 à toa.

O preço do segundo: quem recebe precisa de memória para guardar o que chegou fora de ordem. O TCP confirma "recebi tudo até aqui" e, quando os dois lados combinam, conta também os trechos soltos que já tem.

A [demonstração](/laboratorio/nao-espere-na-porta) mostra as duas maneiras de repetir e quanto da linha cada janela usa.

## Quem recebe também manda
Um celular lento pode não dar conta. Em cada resposta ele diz quantos bytes ainda cabem. Se disser **zero**, quem envia para e pergunta de tempos em tempos. Isso é o **controle de fluxo**: protege quem recebe. Proteger a **rede** é outro assunto, do [capítulo 3](/disciplinas/redes-de-computadores/a-estrada-e-de-todos).

## Abrir a conversa
Antes do primeiro byte, os dois combinam por onde começa a contagem: *quero falar*, *pode, e eu também quero*, *certo*. É uma ida e volta antes do pedido. Com a proteção do [capítulo 7](/disciplinas/redes-de-computadores/combinar-um-segredo-em-voz-alta), mais uma. A 30 milésimos cada, a primeira resposta chega em cerca de **90**.

Por isso vale **reaproveitar** a conexão.

E o **UDP**? Não abre conversa, não confirma e não ordena. Serve quando o atrasado não interessa mais, como numa ligação de voz, ou quando o programa cuida disso sozinho.

## Passo a passo: a cópia está lenta
1. Meça a ida e volta, com `ping`.
2. Multiplique pela velocidade e divida por 8: é quanto deveria estar viajando.
3. O programa espera resposta a cada item? Mande vários.
4. Muitos arquivos pequenos? Junte-os num só.
5. Conexão nova a cada pedido? Reaproveite.
6. Só então pense em mais velocidade.

## Para fazer hoje
Ache um laço que faz um pedido por volta. Conte as voltas, multiplique pela ida e volta e anote.
