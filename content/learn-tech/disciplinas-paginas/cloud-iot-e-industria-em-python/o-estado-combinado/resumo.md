# O estado combinado

Do celular, a Dona Celeste mudou a câmara para 10 graus. A tela mostrou "10". No dia seguinte, a câmara estava a 12. A placa tinha ficado sem rede justo naquela hora, e a ordem nunca chegou.

— Mas ali dizia 10! — reclamou ela.
— Ali dizia o que a senhora **pediu** — explicou o Ravi. — Não o que a câmara **estava fazendo**.

**Para quem é.** Para quem vai escolher uma plataforma de IoT ou montar uma. **Para ir mais fundo:** [Só quando pedirem](/disciplinas/big-data-em-python/so-quando-pedirem) e o resto do curso de Big Data, para quando as leituras se acumulam.

## A ideia central: pedido é uma coisa, estado é outra
Entre os aparelhos e as telas fica a **plataforma**, também chamada de *middleware*. Ela evita que cada projeto refaça as mesmas peças:

| Peça | Pergunta que responde |
|---|---|
| **cadastro** | que aparelhos são meus, e quem é cada um? |
| **entrada** | como a mensagem chega, por MQTT, HTTP ou CoAP? |
| **histórico** | qual era a temperatura ontem? |
| **regras** | se passar de 13, avisar quem? |
| **estado** | o que foi pedido, e o que ele diz estar fazendo? |
| **atualização** | como mando o programa novo para todos? |

A quinta peça resolve a história da abertura. A plataforma guarda uma **cópia do estado** do aparelho, com dois lados: o **desejado**, escrito pelas telas, e o **relatado**, escrito só pelo aparelho. A diferença entre os dois é a tarefa pendente. A Amazon chama essa cópia de [sombra do aparelho](https://docs.aws.amazon.com/iot/latest/developerguide/iot-device-shadows.html).

Com isso, a ordem não se perde: quando a placa voltar, ela pergunta "o que falta?", faz e relata.

## Exemplo completo: a sombra da câmara
```js
class Sombra {
  desejado = {}; relatado = {}; versao = 0;
  pedir(mudanca) { Object.assign(this.desejado, mudanca); this.versao++; }
  relatar(estado) { Object.assign(this.relatado, estado); this.versao++; }
  falta() {
    return Object.fromEntries(Object.entries(this.desejado).filter(([k, v]) => this.relatado[k] !== v));
  }
  tela() {
    const f = this.falta();
    return Object.entries(this.relatado).map(([k, v]) => (k in f ? `${k}: ${v} (pedido: ${f[k]}, aguardando)` : `${k}: ${v}`)).join(' | ');
  }
}
const camara = new Sombra();
camara.relatar({ alvo: 12, ventilador: 'automático' });
camara.pedir({ alvo: 10 });
console.log('sem rede: ', camara.tela());
camara.pedir({ alvo: 9 });
camara.pedir({ alvo: 10.5 });
console.log('ao voltar, falta:', camara.falta());

const placa = { alvo: 12, limites: [10, 14] };
const aplicar = (falta) => {
  const [min, max] = placa.limites;
  if ('alvo' in falta) placa.alvo = Math.min(max, Math.max(min, falta.alvo));
  return { alvo: placa.alvo };
};
camara.relatar(aplicar(camara.falta()));
console.log('com rede: ', camara.tela());
```
```tela
sem rede:  alvo: 12 (pedido: 10, aguardando) | ventilador: automático
ao voltar, falta: { alvo: 10.5 }
com rede:  alvo: 10.5 | ventilador: automático
```

Repare em duas coisas. Os três pedidos feitos sem rede viraram **um**, o último. Isso é ótimo para "qual o alvo" e seria péssimo para "abra o portão três vezes": estado se substitui, ordem se enfileira.

E a placa não obedece a qualquer pedido. Ela tem limites próprios. Se alguém pedir 2 graus por engano, ela fica em 10 e relata 10, e a tela mostra os dois números:

```js
camara.pedir({ alvo: 2 });
camara.relatar(aplicar(camara.falta()));
console.log(camara.tela());
```
```tela
alvo: 10 (pedido: 2, aguardando) | ventilador: automático
```

Falta uma peça: "aguardando" aqui engana, porque a placa já respondeu e não vai obedecer. Num sistema de verdade, ela relata também o motivo (`recusado: fora de 10 a 14`), e a tela mostra "recusado".

### Regras que não gritam
A regra "passou de 13, avise" manda uma mensagem por leitura enquanto durar o calor. O certo é avisar na **mudança** de estado: quando começou e quando acabou.

```js
const leituras = [11, 12, 13.2, 13.5, 13.1, 12.9, 13.3, 12.4, 11.8];
const ingenua = leituras.filter((g) => g > 13).length;
let quente = false;
const avisos = [];
for (const g of leituras) {
  if (!quente && g > 13) { quente = true; avisos.push(`esquentou (${g})`); }
  if (quente && g < 12.5) { quente = false; avisos.push(`normalizou (${g})`); }
}
console.log('regra ingênua:', ingenua, 'mensagens');
console.log('na mudança:   ', avisos.join(', '));
```
```tela
regra ingênua: 4 mensagens
na mudança:    esquentou (13.2), normalizou (12.4)
```

É a folga do [capítulo 2](/disciplinas/cloud-iot-e-industria-em-python/sentir-e-agir), agora protegendo a paciência das pessoas.

### Pronta ou montada?
Há plataformas de vários tipos. O [ThingSpeak](https://www.mathworks.com/help/thingspeak/) recebe dados em canais e os analisa com MATLAB, e é comum em ensino. O [ThingsBoard](https://thingsboard.io/docs/why-thingsboard/) traz cadastro, painéis e regras e se instala na própria máquina. O código é público, mas, desde a versão 4.4, a licença põe limites ao uso. Leia a licença antes de escolher: ela também muda. As grandes nuvens vendem as peças separadas. E algumas acabam: o Xively, muito citado em cursos, passou de dono em dono, e hoje o endereço dele [leva a outra página](https://en.wikipedia.org/wiki/Xively).

Para escolher, a pergunta que mais economiza dor é: **consigo tirar meus dados e trocar de endereço sem subir na escada?**

## Passo a passo: escolher ou montar a plataforma
1. Liste as seis peças e marque as que você precisa hoje.
2. Separe desejado e relatado desde o primeiro aparelho.
3. Dê limites próprios à placa.
4. Escreva cada regra com começo, fim e quem recebe.
5. Teste a exportação dos dados antes de assinar.
6. Guarde o endereço da plataforma numa configuração, e não dentro do programa.

## Para fazer hoje
- [ ] Num aplicativo que controla algo, desligue a internet do aparelho e mude um valor. A tela mostra o pedido ou o estado?
