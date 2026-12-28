# Sete andares para um recado

— O sistema de reservas não funciona — disse a cozinheira.

— É a internet — disse o Seu Anselmo.

— É o computador — disse o hóspede do chalé 3, que entende de tudo.

A Tainá não discutiu. Pegou um papel, escreveu sete linhas e começou a perguntar de baixo para cima. Na quarta, achou.

**Para quem é.** Para quem ouve "problema na camada 3" e quer saber de que lado subir. O envelope dentro do envelope, com as contas, está em [O caminho de um pacote](/disciplinas/redes-e-seguranca/o-caminho-de-um-pacote); leia-o antes. **Para ir mais fundo:** a camada de transporte por dentro, em [Onde termina a mensagem?](/disciplinas/redes-de-computadores/onde-termina-a-mensagem).

## A ideia central: cada andar faz uma coisa e confia no de baixo

Mandar um recado entre dois programas é um problema grande demais. Cortado em camadas, cada uma resolve um pedaço, usa o serviço da de baixo e não precisa saber como ele é feito. É por isso que o mesmo navegador funciona no cabo e no Wi-Fi.

Existem dois desenhos famosos:

| OSI | Pergunta do andar | TCP/IP | Exemplo |
|---|---|---|---|
| 7 · aplicação | o que se quer? | aplicação | HTTP, DNS |
| 6 · apresentação | em que formato? | aplicação | UTF-8, JSON |
| 5 · sessão | é a mesma conversa? | aplicação | entrar e retomar |
| 4 · transporte | para que programa? chegou tudo? | transporte | TCP, UDP |
| 3 · rede | para que computador, e por onde? | internet | IP |
| 2 · enlace | para que aparelho vizinho? | enlace | Ethernet, Wi-Fi |
| 1 · física | que sinal é um 1? | enlace | cabo, rádio |

O [OSI](https://en.wikipedia.org/wiki/OSI_model) foi publicado em 1984 como modelo de referência. Os protocolos feitos para ele não pegaram. O que roda na internet é o [TCP/IP](https://www.rfc-editor.org/rfc/rfc1122.html), com quatro camadas. Do OSI ficaram a numeração, usada todo dia, e um bom jeito de pensar.

As camadas 5 e 6 são as mais discutidas: nos programas reais, elas vivem **dentro** da aplicação. E há coisas que não cabem em um andar só. A cifra do `https`, por exemplo, fica entre o transporte e a aplicação, e cada livro a põe num lugar.

### Três palavras

- **Serviço** é o que a camada oferece à de cima: "entrego em ordem".
- **Interface** é como se pede: as funções que o programa chama.
- **Protocolo** é a conversa com a camada **igual**, do outro lado: que campos, em que ordem.

Trocar o protocolo sem mudar o serviço não quebra quem está em cima. É a mesma ideia de esconder os detalhes de uma peça de programa.

### Quem abre qual envelope

Nem todo aparelho sobe os sete andares:

| Aparelho | Vai até | Olha |
|---|---|---|
| repetidor | 1 | o sinal |
| comutador comum | 2 | o endereço da placa (MAC) |
| roteador | 3 | o endereço IP |
| barreira de rede simples | 4 | também as portas |
| intermediário de aplicação ([capítulo 5](/disciplinas/comunicacao-entre-aplicacoes/quem-fala-no-lugar-do-outro)) | 7 | o pedido inteiro |

## Exemplo completo: subir a escada

A Tainá transformou as perguntas em testes, e parou no **primeiro** que falhou.

```js
const escada = [
  ['1 física', 'a luz da placa acende?', (e) => e.cabo],
  ['2 enlace', 'a placa está na rede virtual certa?', (e) => e.cabo && e.vlanCerta],
  ['3 rede', 'o outro computador responde?', (e) => e.cabo && e.vlanCerta && e.rota],
  ['4 transporte', 'a porta 443 aceita ligação?', (e) => e.cabo && e.vlanCerta && e.rota && e.portaAberta],
  ['7 aplicação', 'o pedido recebe um 200?', (e) => e.cabo && e.vlanCerta && e.rota && e.portaAberta && e.programa],
];
const tudoBem = { cabo: true, vlanCerta: true, rota: true, portaAberta: true, programa: true };
for (const defeito of ['portaAberta', 'cabo', 'programa']) {
  const estado = { ...tudoBem, [defeito]: false };
  const falhas = escada.filter(([, , teste]) => !teste(estado));
  console.log(`defeito em ${defeito}: ${falhas.length} teste(s) falham; o primeiro é ${falhas[0][0]} (${falhas[0][1]})`);
}
```
```tela
defeito em portaAberta: 2 teste(s) falham; o primeiro é 4 transporte (a porta 443 aceita ligação?)
defeito em cabo: 5 teste(s) falham; o primeiro é 1 física (a luz da placa acende?)
defeito em programa: 1 teste(s) falham; o primeiro é 7 aplicação (o pedido recebe um 200?)
```

Com o cabo solto, **cinco** testes falham. Quem começa por cima vê o pedido sem resposta e vai mexer no programa. O primeiro que falha, de baixo para cima, aponta o lugar.

Na pousada, o servidor respondia e a porta não. Uma atualização tinha ligado uma barreira de rede que barrava a 443.

### Começar por cima, por baixo ou no meio?

Subir desde o cabo é seguro e lento. Na prática, comece pelo **meio**: o outro computador responde? Se sim, os andares 1 a 3 estão bem, e você sobe. Se não, desce. Um teste corta a escada em dois. Um cuidado: há computadores que ignoram o `ping` de propósito. Sem resposta, confirme com outro teste antes de descer.

## Passo a passo: dizer onde está o defeito

1. Escreva o que falha, de onde para onde, e desde quando.
2. Teste o meio: o destino responde pelo **número**?
3. Não? Confirme com outro teste, porque há quem ignore o `ping`. Se nada responder, desça: roteador, comutador, cabo.
4. Sim? Suba: o nome vira número? A porta aceita? O programa responde?
5. Pare no primeiro andar que falhar.
6. Mude **uma** coisa e repita **o mesmo** teste.
7. Escreva o que era. A próxima vez será em outro feriado.

## Para fazer hoje

- [ ] Escreva os cinco testes da escada num papel e deixe-o perto do computador.
