# Ninguém tem o mapa inteiro

O seu pacote passa por dez, quinze máquinas de donos diferentes. Nenhuma conhece o caminho completo. Cada uma sabe só para que lado mandar. Como isso dá certo quase sempre? E o que acontece quando duas se enganam juntas?

**Antes de começar:** o que quer dizer `/24`, em [O caminho de um pacote](/disciplinas/redes-e-seguranca/o-caminho-de-um-pacote).

## A ideia central: a placa mais específica ganha
O roteador tem uma **tabela**: para tal faixa de endereços, saia por aqui. Várias linhas podem servir. Vale a **mais específica**, a de número maior depois da barra. É a regra da [RFC 4632](https://www.rfc-editor.org/rfc/rfc4632.html).

| Faixa | Saída |
|---|---|
| `0.0.0.0/0` | internet |
| `10.0.0.0/8` | matriz |
| `10.20.0.0/16` | filial |
| `10.20.30.0/24` | laboratório |

- `10.20.30.5` serve nas quatro. Vai ao **laboratório**.
- `10.20.99.1` vai à **filial**.
- `10.7.7.7`, à **matriz**.
- `203.0.113.9` só serve na primeira: **internet**. Ela é o "todo o resto".

## Exemplo completo: faixas que não terminam no ponto
Em `192.168.10.77/26`, que rede é essa?

1. Sobram 32 − 26 = 6 bits: 2⁶ = **64** endereços por faixa.
2. As faixas começam em múltiplos de 64: 0, 64, 128, 192.
3. 77 está entre 64 e 127. A rede é `192.168.10.64`, até `192.168.10.127`.
4. O primeiro é o nome da rede, e o último, o aviso a todos. Cabem **62** aparelhos.

Em `10.20.30.40/20`: 4.096 endereços, que são 16 blocos de 256. O terceiro número anda de 16 em 16, e 30 está entre 16 e 31. De `10.20.16.0` a `10.20.31.255`.

## Quem escreve a tabela: o mapa
Na primeira maneira, cada roteador conta a **todos** quem são seus vizinhos e o custo. Todos montam o mesmo mapa e calculam o caminho mais curto.

| Fio | A–B | A–C | B–C | B–D | C–D | D–E |
|---|---|---|---|---|---|---|
| Custo | 4 | 1 | 2 | 5 | 8 | 3 |

Saindo de A, sempre pelo mais perto que falta:

| Escolhe | Custo | Vem de |
|---|---|---|
| C | 1 | A |
| B | 3 | C |
| D | 8 | B |
| E | 11 | D |

O fio direto A–B custa 4, e dar a volta por C custa **3**. O caminho com menos paradas não é sempre o melhor. Este é o método de **Dijkstra**, passo a passo em [Algoritmos e Complexidade, capítulo 10](/disciplinas/algoritmos-e-complexidade/o-caminho-mais-barato-e-a-volta-completa).

## Quem escreve a tabela: o boato
Não é o boato de [Deixe recado](/disciplinas/sistemas-distribuidos/deixe-recado), que espalha uma notícia ao acaso. Aqui, cada um conta só aos **vizinhos** a que distância está de cada destino (método de **Bellman-Ford**). É simples, e tem um defeito famoso.

A, B e C estão em linha, com custo 1 cada. O fio B–C cai. Mas A tinha dito: "chego a C em 2". B acredita e anota 3. A ouve e anota 4. E assim vai: 5, 6, 7…

Cada um acha que o outro sabe o caminho. O protocolo [RIP](https://www.rfc-editor.org/rfc/rfc2453.html) corta isso dizendo que **16 é infinito**. Aqui, são sete trocas até desistir, contando uma troca quando os dois já falaram. O remédio que evita este caso é não contar a um vizinho as rotas que você aprendeu **com ele**.

## O pacote que anda em círculos
Enquanto as tabelas discordam, um pacote pode rodar entre dois roteadores. Cada pacote leva um contador (**TTL**) que diminui a cada parada. No zero, é jogado fora, e quem o enviou é avisado. O `traceroute` usa isso: manda com 1, depois 2, depois 3, e lê quem reclamou.

A [demonstração](/laboratorio/ninguem-tem-o-mapa-inteiro) mostra a placa que ganha, o mapa e o boato, um passo por vez.

## E entre empresas?
Dentro de uma empresa, vale o menor custo. Entre provedores, vale o **contrato**: por quem se quer passar, e quem se aceita levar. Aí se usa outro protocolo, o BGP. Um anúncio errado de um provedor pode desviar o tráfego dos outros, porque a faixa mais específica ganha.

## Outro jeito de fazer: combinar o caminho antes
Na internet, cada pacote leva o endereço completo e é decidido **na hora**, em cada roteador. Isso é a rede de **datagramas**. Dois pacotes seguidos podem ir por lados diferentes.

Há a rede de **circuito virtual**. Antes do primeiro byte, marca-se o caminho, e cada roteador anota uma linha. Os pacotes levam só uma **etiqueta** curta, que muda a cada parada:

| Entra por | Etiqueta | Sai por | Nova etiqueta |
|---|---|---|---|
| 1 | 12 | 3 | 22 |
| 2 | 12 | 3 | 18 |
| 1 | 13 | 2 | 7 |

As duas etiquetas 12 não se confundem: entram por fios diferentes. Por que trocar o número? Porque assim cada fio escolhe os seus, sem combinar com o mundo inteiro.

| \ | Datagrama | Circuito virtual |
|---|---|---|
| antes de falar | nada | montar o caminho |
| o roteador lembra | das redes | de cada conversa |
| um roteador cai | os outros desviam | as conversas por ali caem |
| reservar capacidade | difícil | natural |

A telefonia antiga reservava o fio inteiro. Se num fio cabem 5 conversas, eram 5 pessoas, e pronto. Mas quem usa um computador passa quase todo o tempo calado. Com 15 pessoas, cada uma ativa 10% do tempo, a chance de mais de 5 falarem juntas é de **0,2%**. A rede de pacotes atende o triplo. E as etiquetas não morreram: provedores as usam por dentro da própria rede. É o [**MPLS**](https://en.wikipedia.org/wiki/Multiprotocol_Label_Switching): a etiqueta da tabela acima vai **por baixo** do IP, entre ele e o enlace. O pacote IP viaja dentro, sem saber.

**De onde veio isso.** A rede de pacotes que deu na internet, a ARPANET, ligou as primeiras máquinas em **1969**. Em 1º de janeiro de **1983**, ela [trocou de protocolo](https://www.rfc-editor.org/rfc/rfc2235.html) e passou ao TCP/IP, que é o de hoje.

## Falar com todos, ou só com um grupo
Um pacote para **todos** os roteadores. Se cada um repassar por todos os fios, ele roda para sempre. A regra que corta: **só repasse o que chegou pelo vizinho que você usaria para falar com a origem.** O resto, jogue fora.

No mapa acima, de A para todos, são **8** mensagens. Seguindo só os fios dos caminhos mais curtos, bastam 4, uma por roteador: é a **árvore**.

Para um **grupo**, a árvore é podada: se só B quer ouvir, usam-se A–C e C–B, e nada vai a D e E. Um vídeo ao vivo passa **uma vez** em cada fio, e é copiado só onde o caminho se divide.

O grupo tem um endereço próprio, de [224.0.0.0 a 239.255.255.255](https://www.rfc-editor.org/rfc/rfc1112.html). O aparelho avisa ao roteador que quer entrar, por um protocolo chamado [IGMP](https://www.rfc-editor.org/rfc/rfc3376.html). Quem envia não sabe quem ouve.

Dentro de uma empresa ou de uma operadora de TV, funciona. Na internet aberta, quase não há: os provedores não repassam. Por isso os vídeos vêm de servidores espalhados, e os programas fazem a árvore por conta própria.

## Muitos aparelhos, um endereço só
Os endereços do IPv4 têm 32 bits, e não bastam para todos. Em casa, os seus são particulares, e o roteador troca o remetente na saída. É o [NAT](https://www.rfc-editor.org/rfc/rfc3022.html):

| Dentro | Fora |
|---|---|
| `192.168.0.5:5000` | `203.0.113.7:40001` |
| `192.168.0.8:5000` | `203.0.113.7:40002` |
| `192.168.0.5:5001` | `203.0.113.7:40003` |

Quem distingue é a **porta**. A resposta que chega à 40002 vai ao `.8`. E a que chega a uma porta sem linha? Jogada fora. É por isso que ninguém de fora alcança o seu computador sem você abrir a porta, e por isso jogos e chamadas precisam de truques.

Quem dá o endereço de dentro é o [DHCP](https://www.rfc-editor.org/rfc/rfc2131.html): o aparelho grita "alguém me dá um?", recebe uma oferta, aceita e ganha confirmação. É emprestado, por um prazo.

O [IPv6](https://www.rfc-editor.org/rfc/rfc8200.html) tem **128 bits**: endereço de sobra, sem essa troca. A proteção que o NAT dava por acaso passa a ser trabalho do firewall, visto em [As defesas do dia a dia](/disciplinas/seguranca-da-informacao/as-defesas-do-dia-a-dia).

## Passo a passo: "não chega na outra rede"
1. Calcule a faixa dos dois lados. São mesmo diferentes?
2. Veja a tabela: `ip route` no Linux, `route print` no Windows.
3. Qual linha ganha para aquele destino?
4. E a **volta**? O outro lado sabe chegar a você?
5. Rode o `traceroute` e veja onde para.
6. As faixas se repetem? Duas redes `192.168.0.0/24` ligadas por VPN não se entendem.

## Para fazer hoje
Veja a tabela do seu computador. Ache a linha de "todo o resto" e a da sua rede.
