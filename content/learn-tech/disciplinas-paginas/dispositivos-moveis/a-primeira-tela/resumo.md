# A primeira tela

A tela do Téo mostrava "3 pássaros". Ele tocou em "+1", a lista cresceu, e o número continuou 3. O contador era uma variável, a lista era outra, e uma terceira guardava o texto da tela. As três contavam a mesma coisa, e cada uma contava um número.

**Para quem é.** Quem sabe funções e objetos em JavaScript e vai montar a primeira tela. **Para ir mais fundo:** a mesma ideia no navegador, em [React e Redux](/fundamentos-da-web/react-e-redux) e em [React Hooks](/fundamentos-da-web/react-hooks).

## A ideia central: a tela é uma conta sobre o estado
**Estado** é o que o programa precisa lembrar. A tela não se conserta pedaço por pedaço: ela é **calculada** a partir do estado, toda vez que ele muda.

- Um toque não mexe na tela. Ele muda o **estado**.
- Uma função recebe o estado e devolve como a tela deve ser.
- O React Native compara com o que está lá e troca só o que mudou.

A regra que evita a confusão do Téo: **não guarde o que dá para calcular**. Se há a lista, o total é o tamanho dela.

## Exemplo completo: contar pássaros
Primeiro, a parte que pensa, sem tela nenhuma:

```js
const inicio = { vistos: [] };
function mudar(estado, acao) {
  switch (acao.tipo) {
    case 'vi': return { vistos: [...estado.vistos, acao.especie] };
    case 'errei': return { vistos: estado.vistos.slice(0, -1) };
    default: throw new Error(`ação desconhecida: ${acao.tipo}`);
  }
}
const total = (e) => e.vistos.length;
const especies = (e) => new Set(e.vistos).size;
const tela = (e) => `${total(e)} pássaro${total(e) === 1 ? '' : 's'}, ${especies(e)} espécie${especies(e) === 1 ? '' : 's'}`;

let estado = inicio;
for (const acao of [{ tipo: 'vi', especie: 'sabiá' }, { tipo: 'vi', especie: 'sabiá' }, { tipo: 'vi', especie: 'tucano' }, { tipo: 'errei' }]) {
  estado = mudar(estado, acao);
  console.log(acao.tipo, acao.especie ?? '', '→', tela(estado));
}
console.log('o início continua vazio:', inicio.vistos.length === 0);
```
```tela
vi sabiá → 1 pássaro, 1 espécie
vi sabiá → 2 pássaros, 1 espécie
vi tucano → 3 pássaros, 2 espécies
errei  → 2 pássaros, 1 espécie
o início continua vazio: true
```

O número e a lista não podem mais discordar, porque só a lista existe.

Repare em `mudar`: ela devolve um estado **novo**, em vez de mexer no antigo. O React decide se precisa redesenhar comparando o estado antigo com o novo. Se você empurra um item na mesma lista (`vistos.push`), a lista é a mesma, e a tela pode ficar parada.

Agora a tela, que só mostra e avisa:

```jsx
import { useReducer } from 'react';
import { View, Text, Pressable } from 'react-native';

export default function Contagem() {
  const [estado, avisar] = useReducer(mudar, inicio);
  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 24, gap: 16 }}>
      <Text style={{ fontSize: 24 }}>{tela(estado)}</Text>
      <Pressable
        accessibilityRole="button"
        onPress={() => avisar({ tipo: 'vi', especie: 'sabiá' })}
        style={{ minHeight: 56, justifyContent: 'center' }}>
        <Text>Vi um sabiá</Text>
      </Pressable>
    </View>
  );
}
```

> **React Native não executado aqui.** `View` é uma caixa, `Text` é texto e `Pressable` é algo que se aperta. Não há `div` nem `button` do HTML.

A divisão vale mais do que o desenho. A `mudar` pode ser testada sem celular, e a tela pode trocar de cara sem mexer na conta.

## Onde mora cada estado
| Exemplo | Quem precisa | Onde fica |
|---|---|---|
| o texto sendo digitado | um campo | no próprio componente |
| a contagem de hoje | a tela inteira | no componente da tela |
| quem está usando o app | várias telas | acima de todas |
| a contagem do mês passado | o app, amanhã | guardada no aparelho ([capítulo 5](/disciplinas/dispositivos-moveis/sem-sinal-no-meio-da-mata)) |

Comece embaixo. Suba só quando dois precisarem do mesmo dado. Estado que mora alto demais redesenha a tela inteira a cada letra.

## A tela precisa ser ouvida
Quem não enxerga usa um leitor de tela, que fala o que está sob o dedo. Um botão só com o desenho de uma lixeira vira "botão", sem mais nada. O React Native tem o [`accessibilityLabel`](https://reactnative.dev/docs/accessibility) para isso: "apagar a última anotação". Quando há texto dentro do botão, o rótulo sai dele sozinho.

Teste com o leitor do próprio celular, de olhos fechados. Cinco minutos mostram o que uma lista de regras não mostra.

## Passo a passo: uma tela nova
1. Liste o que a tela mostra.
2. Risque o que dá para **calcular**. O que sobrou é o estado.
3. Liste o que a pessoa pode fazer. São as ações.
4. Escreva a função que recebe estado e ação e devolve o novo estado.
5. Teste essa função sem tela.
6. Desenhe as quatro caras: carregando, vazia, erro, dados.
7. Dê nome aos botões que só têm desenho.

## Para fazer hoje
- [ ] Abra uma tela sua e liste tudo o que ela guarda. Risque o que dá para calcular.
