# Falar um de cada vez, e perceber o ruído

Um raio, um motor ligado, um cabo ruim: um 0 vira 1. Quem recebe precisa **perceber**. E, no Wi-Fi, todos falam no mesmo ar: se dois falam juntos, ninguém entende. Este capítulo trata do último metro da rede.

**Antes de começar:** as camadas, em [O caminho de um pacote](/disciplinas/redes-e-seguranca/o-caminho-de-um-pacote), e o "um ou outro" (XOR), que dá 1 só quando os dois bits são diferentes.

## A ideia central: mandar um resumo junto
Quem envia faz uma conta com os dados e manda o resultado. Quem recebe refaz a conta. Se não bater, joga fora.

| Conta | Como | Não percebe |
|---|---|---|
| [paridade](/disciplinas/circuitos-digitais/o-bit-que-denuncia) | a quantidade de 1 é par? | dois bits trocados |
| soma | soma os pedaços | dois pedaços fora de ordem |
| resto (**CRC**) | divide e manda o resto | alguns erros raros |

A soma é a que o cabeçalho do IPv4, o TCP e o UDP [usam](https://www.rfc-editor.org/rfc/rfc1071.html): é barata. O resto é o que as placas de rede usam: um resto de 3 bits percebe todo trecho estragado de até 3 bits seguidos.

## Exemplo completo: o resto, feito à mão
Dados `101101`, divisor combinado `1011`. Divide-se com XOR, sem "vai um".

1. O divisor tem 4 bits: ponha **3** zeros no fim: `101101000`.
2. Onde houver 1 à esquerda, faça XOR com o divisor:

```text
101101000
1011
000001000
     1011
000000011
```

3. O resto são os 3 últimos: `011`.
4. Envie `101101011`.
5. Quem recebe divide o que chegou. Resto `000`: aceito.

Troque um bit qualquer, e o resto deixa de ser zero.

**Isso não é segurança.** Quem muda os dados de propósito refaz a conta. Contra gente, use o que está no [capítulo 7](/disciplinas/redes-de-computadores/combinar-um-segredo-em-voz-alta).

A [demonstração](/laboratorio/falar-um-de-cada-vez-e-perceber-o-ruido) faz a divisão com XOR e mostra o comutador aprender, um passo por vez.

## O comutador aprende sozinho
O **switch** não sabe quem está em cada porta. Ele olha **quem enviou**.

| Chega | Pela porta | Aprende | Manda para |
|---|---|---|---|
| A → B | 1 | A está na 1 | 2, 3 e 4: não sabe onde está B |
| B → A | 2 | B está na 2 | só a 1 |
| A → B | 1 | | só a 2 |

Depois de duas mensagens, os outros já não escutam a conversa. Os endereços aqui são os da **placa** (MAC), e não os IP. Para descobrir a placa de um IP da mesma rede, o computador pergunta a todos: "quem tem este IP?". É o **ARP**.

Cuidado: dois comutadores ligados por dois cabos formam um círculo, e um aviso a todos roda para sempre. Os de empresa têm um protocolo que desliga o cabo a mais.

## Quem fala agora?
Quando muitos dividem o mesmo fio, ou o mesmo ar, há três famílias de regra:

| Regra | Bom | Ruim |
|---|---|---|
| **dividir**: cada um tem a sua fatia | ninguém bate | fatia de quem está calado se perde |
| **passar a vez**: fala quem tem a ficha | justo, sem batida | se a ficha some, para tudo |
| **tentar**: fale, e se bater, repita | rápido com pouca gente | piora com muita |

Quanto se perde tentando? O método mais antigo é o [**ALOHA**](https://en.wikipedia.org/wiki/ALOHAnet), de 1971, em que cada um falava quando queria. Veja primeiro a versão melhorada, com turnos marcados. Há n aparelhos, e cada um fala num turno com chance 1/n. O turno só serve se **um só** falar:

| Aparelhos | Turnos aproveitados |
|---|---|
| 2 | 50% |
| 10 | 38,7% |
| 100 | 37,0% |

Com muita gente, tende a **36,8%**. No ALOHA original, sem turnos, cai à metade: **18,4%**. Por isso se melhorou a regra: **escutar antes** de falar. A Ethernet de cabo compartilhado também escutava **durante**, parava na batida e sorteava a espera, com sorteio maior a cada nova batida (**CSMA/CD**). Para notar a batida, quem fala precisa ainda estar falando quando ela volta: a ida e a volta do sinal. Por isso o quadro tem no mínimo **64 bytes**. Com um comutador, cada um tem o seu fio, e a batida acabou.

E corrigir o erro, no lugar de só notá-lo? Dá, com mais bits: é o que faz o código de [Hamming](/disciplinas/circuitos-digitais/o-bit-que-denuncia). Vale quando repetir é caro, como num satélite.

## Quando só há dois
Numa linha direta entre dois pontos, não há vez a disputar. O **PPP** cuida do resto: onde começa e termina o quadro, se chegou inteiro, quem é o outro, que endereço usar. Ele serviu a internet por telefone, e ainda aparece, adaptado, em muita fibra residencial: é o usuário e a senha que se põem no roteador.

O byte `7e` marca [começo e fim](https://www.rfc-editor.org/rfc/rfc1662.html). E se os dados tiverem um `7e`? Ele vira dois: `7d 5e`. O próprio `7d` vira `7d 5d`:

```text
48 7e 49 7d
7e 48 7d 5e 49 7d 5d 7e
```

É o ponto dobrado do correio, no [capítulo 8](/disciplinas/redes-de-computadores/a-conversa-por-tras-do-botao), agora com bytes.

## No ar, a educação é outra
No Wi-Fi, quem fala não consegue ouvir os outros ao mesmo tempo. Não dá para notar a batida. Então a regra é **evitar** (**CSMA/CA**):

1. Escute. Alguém fala? Espere.
2. Silêncio? Espere mais um tempo **sorteado** e fale.
3. Quem recebeu confirma. Sem confirmação, repita, com sorteio maior.

Há um caso que o ouvido não resolve: A e C ouvem o ponto de acesso, e não ouvem um ao outro. Os dois acham que há silêncio. É a **estação escondida**. O remédio é pedir a vez ao ponto de acesso, que avisa todos.

## Passo a passo: o Wi-Fi está ruim
1. Teste com o cabo. Se melhora, o problema é o ar.
2. Chegue perto do ponto de acesso e teste de novo.
3. Veja quantas redes usam o mesmo canal, e mude.
4. Use a faixa de 5 GHz quando estiver perto. Ela tem mais espaço e atravessa pior as paredes.
5. Um aparelho lento e distante atrasa todos: ele ocupa o ar por mais tempo.
6. O que não se move vai no cabo.

## Para fazer hoje
Baixe um programa cuja página publique o SHA-256 e confira com `sha256sum`.
