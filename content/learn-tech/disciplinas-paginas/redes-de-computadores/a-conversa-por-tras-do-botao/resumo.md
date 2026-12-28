# A conversa por trás do botão

Você aperta "enviar", e a carta some da tela. Por trás do botão, dois programas trocaram meia dúzia de frases que uma pessoa consegue ler. Quem as conhece descobre, em um minuto, por que uma mensagem voltou.

**Antes de começar:** o [caminho de um e-mail](/disciplinas/redes-e-seguranca/quem-sabe-onde-fica-esse-nome) e o [capítulo 6](/disciplinas/redes-de-computadores/onde-termina-a-mensagem). A conversa da web, que segue a mesma ideia, está em [Desenvolvimento Web, capítulo 1](/disciplinas/desenvolvimento-web-ads/do-clique-a-resposta). O servidor deste capítulo é de estudo: nada foi testado em servidor ou roteador de verdade.

## A ideia central: comando, número, texto
Os protocolos antigos da internet falam em **linhas de texto**. Um lado manda um comando. O outro responde com um número, para o programa, e uma frase, para a pessoa. O primeiro algarismo já diz quase tudo:

| Começa com | Quer dizer |
|---|---|
| 2 | feito |
| 3 | até aqui, bem; mande o resto |
| 4 | agora não; tente mais tarde |
| 5 | não, e repetir não adianta |

A diferença entre 4 e 5 decide se o seu servidor tenta de novo ou devolve a carta.

## Exemplo completo: uma carta, linha por linha
Ana escreve à padaria, pelo [SMTP](https://www.rfc-editor.org/rfc/rfc5321.html). `C` é quem envia, e `S`, o servidor. Os textos são do nosso programa; os números são os da norma.

```text
S: 220 pronto
C: EHLO escola.example
S: 250 prazer
C: MAIL FROM:<ana@escola.example>
S: 250 certo
C: RCPT TO:<leo@padaria.example>
S: 550 não conheço
C: RCPT TO:<bia@padaria.example>
S: 250 certo
C: DATA
S: 354 pode mandar, e termine com um ponto
C: Subject: Bolo de sábado
C:
C: Pode ser de cenoura?
C: ....e com cobertura
C: .
S: 250 guardada
C: QUIT
S: 221 até logo
```

1. O envelope vem antes: de quem, para quem. O Léo não existe, e a carta segue só para a Bia.
2. Depois de `DATA`, tudo é carta, até uma linha com **um ponto sozinho**.
3. O assunto vai **dentro** da carta. O `De:` que você lê também. O servidor não compara o envelope com ele. É por isso que falsificar é fácil.
4. A linha em branco separa o cabeçalho do texto.

**E se a carta tiver uma linha só com um ponto?** Ela acabaria ali. Por isso quem envia põe **mais um** ponto em toda linha que começa com ponto, e quem recebe tira. Ana escreveu três pontos. Passaram quatro. É o cuidado do "sinal no fim", do [capítulo 6](/disciplinas/redes-de-computadores/onde-termina-a-mensagem).

**E a foto anexada?** O correio nasceu para texto. O [MIME](https://www.rfc-editor.org/rfc/rfc2045.html) resolve sem mudar o carteiro: a carta diz no alto de que tipo é cada parte, e a foto vira letras (*base64*). Três bytes viram quatro letras: uma foto de 3 megabytes viaja com uns 4.

A [demonstração](/laboratorio/a-conversa-por-tras-do-botao) mostra a carta com um ponto sozinho, as duas ligações do FTP e um número virar bytes.

## Buscar a carta: dois jeitos de pensar
O [POP3](https://www.rfc-editor.org/rfc/rfc1939.html) é um balcão: `STAT` diz quantas há, `LIST` dá o tamanho de cada uma, `RETR 1` traz a primeira, `DELE 1` a marca para apagar. Só apaga mesmo no `QUIT`. Se a ligação cai antes, nada se perde.

O [IMAP](https://www.rfc-editor.org/rfc/rfc9051.html) é uma mesa de trabalho **no servidor**: pastas, marcas de lida, e a possibilidade de pedir só um pedaço da carta. Cada comando leva uma etiqueta, como `a1`, e a resposta a repete. Assim o programa pede três coisas sem esperar a primeira.

Hoje, entre o seu programa e o servidor, a norma recomenda que os três vão [dentro do TLS desde o primeiro byte](https://www.rfc-editor.org/rfc/rfc8314.html). Cada um tem a sua porta:

| Conversa | Porta com TLS desde o início | Porta que começa aberta |
|---|---|---|
| seu programa entrega a carta (SMTP) | 465 | 587 |
| servidor entrega a servidor (SMTP) | não há | 25 |
| POP3 | 995 | 110 |
| IMAP | 993 | 143 |

## Duas ligações para um arquivo
O [FTP](https://www.rfc-editor.org/rfc/rfc959.html) separa **conversa** e **carga**. Uma ligação leva os comandos e fica aberta. Para cada arquivo ou lista, abre-se outra, só com os bytes, e ela fecha no fim. É o "fechar a conexão" como sinal de fim.

Mas quem abre a segunda?

- **Ativo:** o cliente diz "estou nesta porta", e o **servidor** o chama. O roteador da sua casa barra: ninguém de dentro pediu aquilo.
- **Passivo:** o cliente pede `PASV`, o servidor diz a porta, e o **cliente** chama. Passa.

```text
C: PASV
S: 227 Entrando no modo passivo (192,0,2,10,195,80)
C: RETR cardapio.pdf
S: 150 abrindo a segunda ligação
S: 226 arquivo entregue
```

Os comandos mais comuns são `USER` e `PASS`, para entrar; `LIST`, para ver a pasta; `RETR`, para trazer; `STOR`, para levar; e `QUIT`. A conversa usa a porta **21**, e a carga do modo ativo sai da **20**.

Os quatro primeiros números são o endereço. A porta vem em dois pedaços: 195 × 256 + 80 = **50.000**.

O FTP manda a senha **aberta**. O FTPS é ele mesmo, dentro do TLS. Prefira o SFTP, que é outro protocolo, dentro do SSH, e usa uma ligação só.

## Perguntar a um roteador como ele está
Você cuida de 40 roteadores. Não dá para entrar em cada um. O **SNMP** é uma conversa curta, em geral por UDP. O **gerente** é o seu programa. O **agente** mora no aparelho e responde na porta 161. Os avisos dele chegam ao gerente na 162.

| Pedido | Para quê |
|---|---|
| Get | quanto vale isto? |
| GetNext | o que vem **depois** disto? |
| GetBulk | os próximos vinte, de uma vez |
| Set | mude isto |
| Trap | o aparelho avisa sem ser perguntado |

**Isto** é um número comprido. Tudo o que se pode perguntar está numa árvore, a **MIB**, e o nome é o caminho desde a raiz. `1.3.6.1.2.1.1.3.0` é o [tempo desde que o aparelho ligou](https://www.rfc-editor.org/rfc/rfc3418.html), em centésimos de segundo.

Com GetNext, você passeia pela árvore sem conhecê-la: pergunte, receba o próximo nome, pergunte a partir dele. A ordem é a dos **números**: 9 vem antes de 10.

**Como isso vira bytes?** Os aparelhos são de fábricas diferentes. O **ASN.1** descreve os dados, e uma regra os escreve sempre igual: **tipo, tamanho, conteúdo**.

| O quê | Bytes |
|---|---|
| nome 1.3.6.1.2.1.1.3.0 | `06 08 2b 06 01 02 01 01 03 00` |
| inteiro 300 | `02 02 01 2c` |
| inteiro 128 | `02 02 00 80` |
| texto "oi" | `04 02 6f 69` |
| nada | `05 00` |

O 128 usa dois bytes: sozinho, `80` seria negativo. E o nome começa com `2b`, 43: os dois primeiros números viram um só, 1 × 40 + 3. O certificado do [capítulo 7](/disciplinas/redes-de-computadores/combinar-um-segredo-em-voz-alta) é escrito desse mesmo jeito.

**O contador que volta ao zero.** O roteador conta bytes desde que ligou, em 32 bits. Leu 4.294.967.000 e, depois, 500? Ele deu a volta: passaram **796** bytes. A 100 megabits por segundo cheios, isso leva uns 344 segundos. A 1 gigabit, **34**. Quem pergunta a cada 5 minutos perde voltas inteiras: use os [contadores de 64 bits](https://www.rfc-editor.org/rfc/rfc2578.html).

E use a versão 3. As antigas mandam a senha aberta; a 3 tem [autenticação e cifra](https://www.rfc-editor.org/rfc/rfc3414.html).

## Passo a passo: "o e-mail não chegou"
1. Ache a mensagem de devolução, e nela o número.
2. Começa com 5? Leia a frase: endereço errado, caixa cheia, remetente recusado.
3. Começa com 4? Espere. O servidor tenta de novo sozinho.
4. Não há devolução? Foi aceita. Procure no lixo eletrônico de quem recebe.
5. Leia as linhas `Received` da carta, **de baixo para cima**: cada servidor pôs a sua, com a hora. As de baixo podem ser inventadas por quem enviou.
6. Só o seu domínio é recusado? Confira os registros que dizem quem pode enviar por ele.

## Para fazer hoje
Abra uma carta recebida, peça para "ver o original" e leia as linhas `Received` de baixo para cima. Por quantas máquinas passou?
