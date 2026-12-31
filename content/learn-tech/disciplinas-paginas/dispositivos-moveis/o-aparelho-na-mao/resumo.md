# O aparelho na mão

O grupo se reúne aos sábados, às seis da manhã, no parque. Contam pássaros e anotam num caderno. O Téo programa e fez uma página para substituir o caderno. No computador, ficou linda. No parque, com luva, sol na tela e um galho na outra mão, ninguém acertava os botões. A Dona Lina, que conta pássaros há trinta anos, devolveu o celular: "Meu caderno não apaga quando bate o sol."

**Para quem é.** Quem já fez uma página ou um programa pequeno e quer fazer algo para o celular. **Para ir mais fundo:** observar quem usa antes de desenhar, em [Antes de desenhar, olhe](/disciplinas/interface-humano-computador/antes-de-desenhar-olhe).

## A ideia central: não é um computador pequeno
O celular muda as condições do trabalho, e não só o tamanho da tela:

| Condição | O que ela pede |
|---|---|
| **mão ocupada, dedo grosso** | poucos botões, grandes e afastados |
| **atenção partida** | uma tarefa por tela, e poder parar no meio |
| **sinal que vai e vem** | funcionar sem internet, pelo menos o essencial |
| **bateria** | não gastar quando ninguém está olhando |
| **aparelhos de todo tipo** | telas, marcas e sistemas velhos convivendo |
| **vai no bolso e se perde** | guardar pouco, e guardar bem |

Cada linha volta em pelo menos um capítulo. Antes de escolher ferramenta, escreva em que **situação** a pessoa vai usar.

## Três caminhos
| Caminho | Como é | Bom para | Cuidado |
|---|---|---|---|
| **site** que se ajusta à tela | abre no navegador | alcançar todos já, com um código só | menos acesso ao aparelho |
| **nativo** | feito com as ferramentas do Android (Kotlin) ou do iPhone (Swift) | usar tudo o que o aparelho oferece | dois programas para manter |
| **multiplataforma** | um código para os dois, como o **React Native** | equipe pequena, app comum | uma camada a mais entre você e o aparelho |

No React Native, você escreve em JavaScript, e a tela usa [componentes do próprio sistema](https://reactnative.dev/docs/intro-react-native-components): o texto e o campo de digitar do Android são os do próprio Android. Não é uma página dentro de uma moldura.

Este curso usa React Native nos trechos de tela. A parte que **pensa** é JavaScript puro, e roda aqui. As decisões valem para qualquer caminho.

> **React Native não executado aqui.** Os trechos marcados como `jsx` mostram a tela e não rodaram. Os blocos `js` rodaram, e a resposta está logo abaixo de cada um.

## Exemplo completo: o dedo cabe no botão?
A tela é feita de pontinhos, os **pixels**, que aqui chamamos de pontos. O tamanho do botão se mede numa unidade que não depende de quantos eles são. No Android, é o **dp**. A 160 pontos por polegada, 1 dp é 1 ponto; numa tela mais densa, vale mais pontos:

```js
const pontos = (dp, densidade) => Math.round(dp * (densidade / 160));
const milimetros = (dp) => (dp / 160 * 25.4).toFixed(1);
for (const [nome, d] of [['tela simples', 160], ['tela média', 320], ['tela densa', 480]])
  console.log(`${nome}: 48 dp = ${pontos(48, d)} pontos, uns ${milimetros(48)} mm`);

const botoes = [{ nome: 'anotar', lado: 56 }, { nome: 'voltar', lado: 48 }, { nome: 'apagar', lado: 24 }];
for (const b of botoes) console.log(b.nome, b.lado >= 48 ? 'serve' : `pequeno: faltam ${48 - b.lado} dp`);
```
```tela
tela simples: 48 dp = 48 pontos, uns 7.6 mm
tela média: 48 dp = 96 pontos, uns 7.6 mm
tela densa: 48 dp = 144 pontos, uns 7.6 mm
anotar serve
voltar serve
apagar pequeno: faltam 24 dp
```

A mesma medida dá **quase o mesmo tamanho no dedo**, em qualquer tela. Quem desenha em pontos faz um botão bom no próprio aparelho e minúsculo no do vizinho.

O 48 vem da [recomendação do Google](https://support.google.com/accessibility/android/answer/7101858): área de toque com pelo menos 48 dp de lado. A página fala em cerca de 9 mm, um pouco mais do que a nossa conta. O ícone pode ser menor; o que conta é a área em volta dele que responde ao dedo.

## Bateria: o custo que ninguém vê
A tela acesa, o rádio (a conversa com a antena) e o GPS estão entre os que mais gastam. Duas regras ajudam:

- **Junte.** Dez envios pequenos acordam o rádio dez vezes. Um envio com dez itens acorda uma.
- **Pare.** Ninguém está olhando? Então não atualize a tela nem peça a posição.

O sistema também se defende. Parado, fora da tomada e com a tela apagada por um tempo, o Android entra no [modo Soneca](https://developer.android.com/training/monitoring-device-state/doze-standby) e adia o trabalho dos aplicativos. Um app que conta com "rodar a cada minuto" vai falhar. Não é defeito: é a regra da casa.

## Passo a passo: antes da primeira linha
1. Escreva a situação: onde, com que mão, com que luz, com que sinal.
2. Escolha **uma** tarefa que tem de dar certo.
3. Pergunte se um site resolve. Se sim, faça o site.
4. Liste o que o aparelho precisa dar: câmera, posição, aviso.
5. Veja que aparelhos as pessoas têm **hoje**.
6. Desenhe a tela no papel, em tamanho real, e aperte com o polegar.
7. Leve para o lugar de verdade antes de programar o resto.

## Para fazer hoje
- [ ] Use um app seu com a mão que você não usa, andando. Anote o primeiro botão que você errou.
