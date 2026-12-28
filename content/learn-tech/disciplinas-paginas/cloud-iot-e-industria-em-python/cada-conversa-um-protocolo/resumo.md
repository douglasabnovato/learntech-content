# Cada conversa, um protocolo

A câmara nova fica do outro lado do pasto, a novecentos metros da casa. O Wi-Fi não chega. O Ravi subiu no telhado com o celular, esticou o braço e perdeu o sinal no terceiro mourão.

— Compra um fio comprido — disse a Dona Celeste.
— Novecentos metros de fio, vó? Para mandar um número por hora?

A pergunta dele era a certa. O caminho depende do tamanho do recado, da distância e da pressa.

**Para quem é.** Para quem precisa escolher como as coisas conversam. **Para ir mais fundo:** o curso de [Redes de Computadores](/disciplinas/redes-de-computadores), que abre a conversa entre as máquinas passo a passo.

## A ideia central: duas escolhas, e não uma
Fala-se em "protocolo de IoT" como se fosse uma coisa só. São duas perguntas:

1. **Por onde vai?** O meio: cabo, Wi-Fi, Bluetooth, celular, rádio de longo alcance.
2. **Em que forma?** A conversa: pedir e receber, ou publicar e assinar.

Nenhum meio dá tudo. Entre **alcance**, **velocidade** e **pilha**, dá para ter no máximo dois:

| Meio | Alcance | Velocidade | Pilha |
|---|---|---|---|
| Wi-Fi | a casa | alta | gasta muito |
| Bluetooth de baixa energia | um cômodo ou dois | baixa | dura muito |
| Zigbee | a casa, passando de aparelho em aparelho | baixa | dura muito |
| rede de celular | onde houver sinal | alta | gasta, e há plano a pagar |
| LoRa | quilômetros | muito baixa | dura muito |

O **LoRa** é o rádio do pasto. A página sobre ele fala em [cerca de 10 quilômetros em condições práticas](https://en.wikipedia.org/wiki/LoRa). O preço é mandar poucos bytes por vez, e poucas vezes. O **LoRaWAN** é a rede montada em cima desse rádio.

Agora, a forma da conversa:

| Protocolo | Como conversa | Onde brilha |
|---|---|---|
| **HTTP** | pede e recebe | aparelho na tomada, integração com sites |
| **CoAP** | pede e recebe, como o HTTP, em mensagens pequenas | aparelho com pouca memória |
| **MQTT** | publica e assina, com intermediário | muitos aparelhos, muitos interessados |
| **AMQP** | filas, com confirmação | entre os servidores da empresa |
| **DDS** | publica e assina, **sem** intermediário | robôs, veículos, tempo real |
| **XMPP** | troca de mensagens com endereço, como um bate-papo | quem precisa saber quem está presente |

## Exemplo completo: o peso do envelope
Mandar `11.2` são quatro caracteres. O resto da mensagem é envelope. O programa monta um pedido HTTP, uma publicação MQTT e um pedido CoAP, e conta os bytes.

```js
const dado = '11.2';
const bytes = (t) => t.length;                               // só há letras sem acento: 1 byte cada

const http = ['POST /camara2/temperatura HTTP/1.1', 'Host: queijaria.exemplo', 'Content-Type: text/plain',
  `Content-Length: ${bytes(dado)}`, '', dado].join('\r\n');

const assunto = 'camara2/temperatura';
const mqtt = 2 + 2 + bytes(assunto) + bytes(dado);          // tipo e tamanho, tamanho do assunto, assunto, dado

const opcoes = ['camara2', 'temperatura'].reduce((s, p) => s + 1 + bytes(p), 0);
const coap = 4 + opcoes + 1 + bytes(dado);                  // cabeçalho, caminho, separador, dado

for (const [nome, n] of [['HTTP', bytes(http)], ['MQTT', mqtt], ['CoAP', coap]]) {
  console.log(`${nome}: ${n} bytes, ${n - bytes(dado)} de envelope`);
}
```
```tela
HTTP: 112 bytes, 108 de envelope
MQTT: 27 bytes, 23 de envelope
CoAP: 29 bytes, 25 de envelope
```

São mensagens curtas, e não as menores possíveis: só o `Content-Type` do HTTP leva 26 bytes. E isso sem contar a conexão, a cifra e as camadas de baixo, que somam bem mais. O MQTT abre a conexão uma vez e a mantém. No HTTP, abrir uma conexão por leitura pode custar mais que a própria leitura.

E por que o CoAP é leve? O cabeçalho é binário, de 4 bytes, em vez de texto. E ele [viaja por UDP](https://datatracker.ietf.org/doc/html/rfc7252), sem abrir conexão: cada mensagem diz se quer confirmação ou não.

### Cabe no rádio do pasto?
No LoRa, a conta que manda é o **tempo no ar**. Enquanto um aparelho fala, quem falar no mesmo canal pode atropelá-lo, e os dois recados se perdem. Cada envio paga um pedágio fixo, o preâmbulo e o cabeçalho, e depois os bytes. Vamos supor o ajuste mais lento, de maior alcance, e um limite de 1% do tempo. São valores de exemplo; o ajuste e a regra mudam conforme o lugar.

```js
const simbolo = 4096 / 125000;                              // segundos, no ajuste mais lento
const tempoNoAr = (n) => simbolo * (12.25 + 8 + Math.max(0, Math.ceil((8 * n - 4) / 40) * 5)); // preâmbulo, cabeçalho e dado
for (const [nome, n] of [['texto JSON', bytes('{"camara":2,"temperatura":11.2,"umidade":86}')], ['três números em 4 bytes', 4]]) {
  const s = tempoNoAr(n), espera = s * 99;
  console.log(`${nome}: ${n} bytes, ${s.toFixed(2)} s no ar, uma a cada ${(espera / 60).toFixed(1)} min`);
}
```
```tela
texto JSON: 44 bytes, 2.14 s no ar, uma a cada 3.5 min
três números em 4 bytes: 4 bytes, 0.83 s no ar, uma a cada 1.4 min
```

Onze vezes menos bytes dão pouco mais de duas vezes menos tempo, por causa do pedágio. Mesmo assim, vale. Quatro bytes bastam: um para a câmara, dois para a temperatura vezes dez, um para a umidade. Onde cada byte pesa, o texto bonito fica para depois do gateway.

## Passo a passo: escolher o caminho
1. Anote o tamanho do recado, quantas vezes ele vai e a distância.
2. Há tomada? Se não há, comece pela coluna da pilha.
3. Elimine os meios que não chegam. Teste no lugar, com parede, chuva e mato.
4. Pergunte se há muitos interessados. Se sim, publicar e assinar.
5. Some o custo do mês: plano, gateway, serviço.
6. Escolha o mais simples que passou por tudo.

## Para fazer hoje
- [ ] Escolha um aparelho sem fio da sua casa e descubra: qual é o meio e o que acontece com ele se o Wi-Fi cair?
