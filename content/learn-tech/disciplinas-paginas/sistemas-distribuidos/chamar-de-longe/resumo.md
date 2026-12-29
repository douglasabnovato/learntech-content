# Chamar de longe

A biblioteca do bairro reserva um livro no Centro. No código, há uma linha: `centro.reservar('Iracema')`. Parece uma função qualquer. Ela vira uma mensagem, atravessa a cidade, roda em outra máquina e volta. Este capítulo abre essa linha.

**Antes de começar:** as três histórias do silêncio, no [capítulo 2](/disciplinas/sistemas-distribuidos/um-bit-contra-a-repeticao).

## A ideia central: chamar longe não é chamar perto
| \ | Perto | Longe |
|---|---|---|
| Pode falhar? | junto com você | sozinho, no meio |
| Resultado | fez ou deu erro | fez, não fez ou **não se sabe** |
| Demora | nada | de milésimos a nunca |
| Memória | a mesma | cada um com a sua |

O terceiro resultado é o que muda tudo. Mandar um endereço de memória também não faz sentido: do outro lado, ele aponta para outra coisa.

## Por dentro da linha
É a **chamada de procedimento remoto** (RPC). Os dois lados têm um **representante** (*stub*):

1. Quem chama fala com o representante **local**, que parece a função.
2. Ele **empacota** o nome e os argumentos em bytes.
3. A rede leva.
4. O representante do outro lado **desempacota** e chama a função de verdade.
5. A resposta volta pelo mesmo caminho.

Ninguém escreve os representantes à mão. Descreve-se a função numa **linguagem de definição de interface**, e um programa os gera, para cada linguagem.

**Empacotar exige acordo.** O livro 258, em 4 bytes, é `0 0 1 2` numa ordem e `2 1 0 0` na outra. Lido ao contrário, o 258 vira **33.619.968**. Por isso o formato é combinado: o [XDR](https://www.rfc-editor.org/rfc/rfc4506.txt), antigo, põe o byte maior na frente. Combine também o tamanho dos números, a codificação dos textos e o que fazer com um campo novo.

## Exemplo completo: quantas reservas foram feitas?
O nosso programa tem um representante, um servidor e uma rede que falha de propósito. A função soma 1 a cada reserva. Quem chama tenta até 3 vezes. O servidor pode **lembrar** ou não os pedidos já atendidos.

| O que houve | Sem lembrar | Lembrando |
|---|---|---|
| nada | 1 | 1 |
| a ida se perdeu, uma vez | 1 | 1 |
| a volta se perdeu, uma vez | **2** | 1 |
| fez, caiu e esqueceu | **2** | **2** |
| a volta se perdeu, três vezes | **3** | 1 |

Leia por linhas:

- **A ida se perdeu:** repetir resolve.
- **A volta se perdeu:** a reserva já estava feita. Repetir reserva de novo, a não ser que o servidor reconheça o **número do pedido** e devolva a resposta guardada.
- **Caiu:** a memória dos pedidos foi embora. Só guardar no **disco**, junto com o efeito, resolve.
- **Três voltas perdidas:** quem chama recebe "não se sabe", nas duas colunas. Mas o estrago é outro.

A [demonstração](/laboratorio/chamar-de-longe) perde a ida, perde a volta e troca a ordem dos bytes de um número.

## As promessas possíveis
| Promessa | Como se faz | Serve para |
|---|---|---|
| **pelo menos uma vez** | repete até ter resposta | o que pode se repetir: "qual é o autor?" |
| **no máximo uma vez** | o servidor lembra, ou ninguém repete | reservar, cobrar |
| **exatamente uma vez** | só o **efeito**, com a chave gravada junto | o [capítulo 7](/disciplinas/sistemas-distribuidos/metade-feito) mostra |

Uma operação que pode se repetir sem estrago é **idempotente**. "A reserva 77 é de Ana" é. "Mais uma reserva" não é. O [RPC da RFC 5531](https://www.rfc-editor.org/rfc/rfc5531.txt) leva um número em cada pedido, e deixa a promessa para quem o usa. Leia sempre o que a sua ferramenta promete.

Com quedas no caminho, a **execução** exatamente uma vez é, em geral, impossível: quem volta não sabe se já tinha feito. Por isso se cuida do efeito.

## O que pode falhar
| Falha | O que fazer |
|---|---|
| não se acha o servidor | avisar com um erro próprio, e não com um valor qualquer |
| o pedido se perde | repetir, depois do prazo |
| a resposta se perde | repetir com o **mesmo** número de pedido |
| o servidor cai, antes ou depois de fazer | quem chama não distingue: só o que está no disco dele responde |
| **quem chamou** cai | o servidor trabalha para ninguém |

O último caso deixa **órfãos**: chamadas em andamento, sem dono, gastando máquina e segurando trancas. Três remédios:

- **exterminar:** quem chama anota no disco antes de chamar. Ao voltar, manda parar o que ficou;
- **renascer:** quem volta anuncia "nova época", e todos param o que é da época anterior;
- **prazo:** cada chamada tem um tempo. Quem precisa de mais, pede. É o mais usado.

## Esperar ou não
- **Síncrona:** quem chama fica parado até a resposta. É simples.
- **Assíncrona:** manda, continua, e a resposta chega depois.
- **Só ida:** manda e nem quer resposta. Também não saberá se falhou.

Sempre ponha um **prazo**. Uma chamada sem prazo, para um serviço que travou, trava quem chamou. E quem chamou esse, também.

## Objetos longe
Com objetos, a linha é a mesma: `livro.reservar()`, e o `livro` mora no Centro. O que se tem na mão é uma **referência remota**.

- **Java RMI:** a classe diz que é [remota](https://docs.oracle.com/en/java/javase/21/docs/api/java.rmi/java/rmi/Remote.html), e um registro diz onde ela está. Cada método avisa, na assinatura, que a rede pode falhar. Um objeto remoto vai como **referência**. Um comum vai como **cópia**: mudar a cópia não muda o original.
- **CORBA:** a mesma ideia, entre linguagens diferentes, com a interface descrita à parte. A [versão 1.0 é de 1991](https://en.wikipedia.org/wiki/Common_Object_Request_Broker_Architecture). O Java a [retirou na versão 11](https://openjdk.org/jeps/320). Vale como história e para manter sistema antigo.

Três cuidados:

- **Trancar um objeto de longe.** Se quem trancou cai, ele fica preso. Use validade, como no [capítulo 3](/disciplinas/sistemas-distribuidos/a-vez-passa-de-mao-em-mao).
- **Objeto com cópias que chama outro.** Três cópias de "reserva" chamam "multa", e saem três multas. Todas devem levar o **mesmo** número de pedido.
- **Quem pode chamar?** A referência não é permissão. Isso está no [capítulo 13](/disciplinas/sistemas-distribuidos/provar-quem-e-sem-mandar-a-senha).

## Passo a passo: uma chamada nova
1. Escreva a interface: nome, tipos, erros.
2. Ela pode se repetir sem estrago? Se não, dê uma chave.
3. Mande **pouco e de uma vez**: 40 chamadas pequenas custam 40 viagens.
4. Prazo, e o que fazer quando ele passa.
5. Repetir quantas vezes? Com espera crescente, como em [Redes, capítulo 1](/disciplinas/redes-de-computadores/quanto-tempo-esperar-por-uma-resposta).
6. Campo novo é sempre opcional: nem todos atualizam no mesmo dia.
7. Teste perdendo a **volta**, e não só a ida.

**O que não foi executado:** o RMI, o CORBA e o RPC da RFC. O programa daqui é uma miniatura, dentro de uma máquina só.

## Para fazer hoje
Ache uma chamada de rede no seu projeto. Ela tem prazo? E se a volta se perder?
