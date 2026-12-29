# Deixe recado

Telefonar só funciona se o outro atender. Um bilhete espera. A biblioteca do Centro fecha às 18h, e os pedidos das 20h não precisam se perder: basta deixar recado. Metade dos sistemas distribuídos vive de recados.

**Antes de começar:** a chamada de longe, no [capítulo 8](/disciplinas/sistemas-distribuidos/chamar-de-longe).

## A ideia central: quem manda e quem recebe não precisam estar juntos
Há duas perguntas, e elas são independentes:

| \ | **Guardado:** o recado espera | **Passageiro:** se o outro não está, perdeu |
|---|---|---|
| **Quem manda segue em frente** | e-mail, fila | aviso por UDP |
| **Quem manda espera** | até a fila guardar | a chamada do capítulo 8 |

Guardar o recado separa os dois **no tempo**. Quem manda também não precisa saber **quem** vai ler: isso os separa no espaço. É mais trabalho para montar, e muito menos para mudar depois.

## Exemplo completo: a fila de pedidos
O Centro deixa os pedidos numa fila. Quem atende pega um, trabalha e **confirma**. Só com a confirmação o recado some.

```text
pôr Iracema -> 1
pôr Vidas Secas -> 2
pegar -> 1 Iracema
pegar -> 2 Vidas Secas
confirmar 1 -> sim
venceu 2 -> volta
pegar -> 2 Vidas Secas
confirmar 2 -> sim
pegar -> vazia
```

Na sexta linha, quem pegou o 2 caiu no meio. O prazo venceu, e o recado voltou para a fila. Ninguém perdeu o pedido.

O preço: e se ele tivesse **terminado**, e caído antes de confirmar? O 2 seria feito duas vezes. A fila promete **pelo menos uma vez**. Quem atende reconhece o repetido pelo número.

O padrão [MQTT](https://docs.oasis-open.org/mqtt/mqtt/v5.0/os/mqtt-v5.0-os.html), usado por sensores, deixa escolher por recado: no máximo uma vez, pelo menos uma ou exatamente uma. Cada degrau custa mais mensagens.

**O recado que nunca dá certo.** Falhou, voltou, falhou, voltou. Depois de 5 vezes, tire-o do caminho, para uma fila à parte, e avise uma pessoa.

## Um para muitos
**Multicast** é mandar a um grupo. Por fora, parece uma mensagem só. Três graus de cuidado:

- **sem garantia:** alguém pode não receber;
- **confiável:** todos os vivos recebem, ou ninguém;
- **em ordem:** e aí há três ordens.

| Ordem | Garante | Exemplo |
|---|---|---|
| **de quem manda** (FIFO) | as de cada um chegam na ordem em que ele mandou | "abri" antes de "fechei" |
| **causal** | a resposta nunca chega antes da pergunta | "sim" depois de "abrimos sábado?" |
| **total** | **todos** recebem na mesma ordem, seja ela qual for | duas contas sobre a mesma multa |

A causal usa o vetor do [capítulo 5](/disciplinas/sistemas-distribuidos/que-horas-sao-depende): a mensagem leva o que quem mandou já tinha visto. Chega o "sim" de Beto, com "já vi 1 de Ana"? Se a de Ana ainda não chegou, o "sim" espera.

A total, sozinha, não obriga as outras duas. Muitos sistemas juntam. E por que ela importa? A cópia 1 recebe "multa de 10" e depois "dobre a multa": 20. A cópia 2 recebe ao contrário: 10. As mesmas mensagens, e duas verdades.

Uma saída é um **numerador**. Tudo passa por ele, que dá um número. Cada um só entrega o seguinte, e guarda os adiantados:

```text
2 dobre a multa
1 multa de 10
4 avise a pessoa
3 desconto de 5
```

Chegou assim, embaralhado. Entregou-se 1, 2, 3, 4. Se o 3 se perdesse, o 4 ficaria **preso**, até alguém reenviar o 3. Se o numerador cair, faz-se uma [eleição](/disciplinas/sistemas-distribuidos/quem-manda-quando-o-chefe-some). Sem numerador, dá para usar os números do [capítulo 5](/disciplinas/sistemas-distribuidos/que-horas-sao-depende), com mais mensagens.

## O boato
Contar uma novidade a cem computadores sem uma lista central. Cada um que sabe conta, a cada rodada, a **um** sorteado. Uma das corridas, com 100:

| Rodada | 0 | 3 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|
| Sabem | 1 | 8 | 28 | 43 | 62 | 79 | 89 | 97 | 99 | **100** |

No começo dobra. No fim, demora: quase todos os sorteados já sabem. Em mil corridas, a média foi de **12,3** rodadas. Com 1.000 computadores, em 300 corridas, **18,1**: dez vezes mais gente, e só 6 rodadas a mais.

O preço são as mensagens repetidas: 556, em média, para 100. Uma lista central gastaria 99. Em troca, **qualquer um** pode cair no meio, e a novidade continua.

**Contar ou perguntar?** No que vimos, quem sabe **conta**. Dá para fazer o contrário: a cada rodada, cada um **pergunta** a um sorteado "tem novidade?". Ou os dois. Em mil corridas, com 100 computadores:

| Jeito | Rodadas | Depois da metade |
|---|---|---|
| contar | 12,3 | 5,4 |
| perguntar | 9,8 | 2,8 |
| os dois | **6,5** | 2,1 |

No fim, quase todos sabem. Quem **conta** sorteia gente que já sabe. Quem ainda não sabe e **pergunta** quase sempre acerta. Em compensação, sem novidade nenhuma, as perguntas continuam. Duas cópias que se comparam e se igualam assim, de tempos em tempos, fazem **anti-entropia**.

**Apagar é difícil.** Você apaga um dado, e um atrasado conta de novo o boato antigo. O apagado volta. Por isso se espalha um boato **de que foi apagado**, com data.

A [demonstração](/laboratorio/deixe-recado) espalha um boato, faz uma fila crescer e escolhe a reserva de um áudio.

## O que não pode parar: o fluxo
Áudio e vídeo são recados com hora marcada. Um pedaço atrasado vale tanto quanto um perdido. Combina-se a **qualidade do serviço**: quantos bits por segundo, quanto atraso, quanta **variação** no atraso.

A variação se resolve com uma **reserva**: comece a tocar um pouco depois. Os pedaços levaram 50, 60, 110 e 55 ms. Com 100 ms de reserva, o terceiro chega tarde. Com 120, nenhum. Quem conversa ao vivo não aceita reserva grande; quem vê um filme, sim. O [RTP](https://www.rfc-editor.org/rfc/rfc3550.txt) leva, em cada pedaço, um número e a hora, para tocar na ordem e juntar som e imagem.

## Coordenar sem se conhecer
**Publicar e assinar.** Quem tem a novidade publica. Quem quer, assina:

- **por assunto:** "livros/novos";
- **por conteúdo:** "livro novo, infantil, com mais de 3 exemplares". É mais útil, e mais caro: alguém compara cada publicação com cada assinatura.

**O mural.** Outra ideia é um lugar comum com fichas, o **espaço de tuplas**, da linguagem [Linda](https://en.wikipedia.org/wiki/Linda_%28coordination_language%29). São três operações, e procura-se por um molde, em que `?` aceita qualquer coisa:

```text
pôr pedido, Iracema, Centro
pôr pedido, Vidas Secas, Norte
ler pedido, ?, Norte -> pedido, Vidas Secas, Norte
tirar pedido, ?, ? -> pedido, Iracema, Centro
tirar pedido, ?, ? -> pedido, Vidas Secas, Norte
tirar pedido, ?, ? -> nada
```

**Tirar** é atômico: dois atendentes nunca tiram a mesma ficha. O mural vira uma fila, uma tranca e um quadro de avisos, sem que ninguém saiba quem está do outro lado. Com várias cópias do mural, tirar exige que elas concordem, e volta o [capítulo 6](/disciplinas/sistemas-distribuidos/tres-copias-tres-opinioes).

## Passo a passo: chamada ou recado?
1. Quem pede precisa da resposta **agora**? Chamada.
2. Pode ser depois? Recado guardado.
3. Um ou muitos leem? Fila ou assinatura.
4. A ordem importa? Entre quais recados? Quase nunca é entre todos.
5. Quem lê reconhece o repetido?
6. Para onde vai o que falhou 5 vezes?
7. Meça o **tamanho** da fila. Se só cresce, falta quem atenda.

## Para fazer hoje
Procure algo no seu projeto que a pessoa espera, sem precisar. Daria para deixar recado?
