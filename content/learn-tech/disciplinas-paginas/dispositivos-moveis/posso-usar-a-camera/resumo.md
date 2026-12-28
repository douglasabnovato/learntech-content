# Posso usar a câmera?

Na primeira abertura, o app pediu câmera, microfone, localização, contatos e avisos. Cinco perguntas seguidas, antes de mostrar um pássaro. A Bete, nova no grupo, negou todas e disse: "Nem me apresentei, e ele já quer meus contatos." Depois, tocou em "fotografar", e nada aconteceu. Nem um recado.

**Para quem é.** Quem vai usar câmera, posição ou avisos.

## A ideia central: a pergunta tem hora
Câmera, microfone, posição e contatos são da **pessoa**. O sistema só entrega ao app com a permissão dela, e ela pode retirar quando quiser. Três regras:

- **Peça na hora do uso.** Quem tocou em "fotografar" entende por que o app pede a câmera.
- **Peça o mínimo.** Dá para fazer com menos? Então faça.
- **Funcione sem.** Um "não" tira um recurso. Não tira o app.

É também o que diz o [guia do Android](https://developer.android.com/training/permissions/requesting): pedir no contexto, não bloquear a pessoa e, se ela negar, seguir com o que dá.

## Exemplo completo: o que fazer com cada resposta
```js
function proximoPasso(situacao, { jaExpliquei = false } = {}) {
  switch (situacao) {
    case 'concedida': return 'abrir a câmera';
    case 'nunca pedida': return 'pedir';
    case 'negada': return jaExpliquei ? 'seguir sem foto' : 'explicar e oferecer pedir de novo';
    case 'negada de vez': return 'seguir sem foto e mostrar o caminho das configurações';
    default: throw new Error(`situação desconhecida: ${situacao}`);
  }
}
for (const s of ['nunca pedida', 'concedida', 'negada', 'negada de vez']) console.log(`${s} → ${proximoPasso(s)}`);
console.log('negada, já explicada →', proximoPasso('negada', { jaExpliquei: true }));
```
```tela
nunca pedida → pedir
concedida → abrir a câmera
negada → explicar e oferecer pedir de novo
negada de vez → seguir sem foto e mostrar o caminho das configurações
negada, já explicada → seguir sem foto
```

A última situação surpreende quem testa pouco. No Android, se a pessoa nega a mesma permissão **mais de uma vez**, o sistema deixa de mostrar a pergunta. O app pede, e nada aparece. A Bete só tinha negado uma vez: o silêncio que ela viu foi do próprio app, que não tratava o "não".

> **React Native não executado aqui.** Só para Android; no iPhone, a permissão se pede por outro caminho. Ela também precisa estar declarada no projeto, e quem usa o Expo segue o guia dele.

```jsx
async function pedirCamera() {
  const r = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.CAMERA);
  if (r === PermissionsAndroid.RESULTS.GRANTED) return 'concedida';
  if (r === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) return 'negada de vez';
  return 'negada';
}
```

Os três resultados estão no [manual do React Native](https://reactnative.dev/docs/permissionsandroid). E **confira** toda vez antes de usar, com o `check`, que consulta o sistema sem abrir pergunta: a pessoa pode ter retirado a permissão ontem, nas configurações.

## A posição: perto não é em cima
O Android separa duas precisões. A [aproximada](https://developer.android.com/training/location/permissions) dá uma área de uns 3 quilômetros quadrados. A precisa aponta o lugar. A pessoa pode conceder só a primeira, e o app tem de aceitar.

Para "que aves há nesta região", a aproximada basta. Para "em que árvore está o ninho", não. E aqui há outra pergunta: o ninho de uma ave rara deve ir para um mapa público?

O GPS também erra. Cada posição vem com uma **margem**, em metros. No Android, ela é o raio em que o aparelho está com [68% de confiança](https://developer.android.com/reference/android/location/Location), e não uma garantia. Juntar posições exige medir a distância e respeitar a margem:

```js
function metros(a, b) {
  const rad = (g) => g * Math.PI / 180, R = 6371000;
  const dLat = rad(b.lat - a.lat), dLon = rad(b.lon - a.lon);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
const mesmoLugar = (a, b) => metros(a, b) <= a.margem + b.margem;
const lago = { lat: -10.7612, lon: -50.3524, margem: 8 };   // coordenadas inventadas
const banco = { lat: -10.7613, lon: -50.3525, margem: 10 };
const portao = { lat: -10.7632, lon: -50.3524, margem: 8 };
for (const [nome, p] of [['banco', banco], ['portão', portao]])
  console.log(`lago → ${nome}: ${Math.round(metros(lago, p))} m, ${mesmoLugar(lago, p) ? 'pode ser o mesmo lugar' : 'provavelmente outro lugar'}`);
const publico = (p) => ({ lat: Number(p.lat.toFixed(2)), lon: Number(p.lon.toFixed(2)) });
console.log('para o mapa público:', publico(lago), `(a ${Math.round(metros(lago, publico(lago)))} m do lago)`);
console.log('e o portão:', publico(portao));
```
```tela
lago → banco: 16 m, pode ser o mesmo lugar
lago → portão: 222 m, provavelmente outro lugar
para o mapa público: { lat: -10.76, lon: -50.35 } (a 294 m do lago)
e o portão: { lat: -10.76, lon: -50.35 }
```

`publico` arredonda para duas casas: o lago e o portão viram o mesmo ponto, longe dos dois. Quem lê o mapa sabe a região, e não a árvore. O que chega ao servidor é o arredondado, e o que não foi enviado não vaza.

## A foto conta mais do que mostra
Uma foto pode levar dentro dela a posição, a hora e o modelo do aparelho. Tire isso **no celular, antes de enviar**. Senão, a posição arredondada vai no texto, e o lugar exato do ninho vai dentro da foto. E pode haver **gente** no fundo: o observador fotografou o tucano, e também a criança no balanço.

## Avisos: peça por último
Aviso bom é o que a pessoa **escolheu**: "avise quando alguém vir uma ave rara". Peça depois que ela tocar nisso. Aviso para "sentimos sua falta" ensina a desligar todos.

## Passo a passo: pedir direito
1. Liste as permissões. Para cada uma, escreva **para quê**, numa frase que a pessoa entenda.
2. Risque as que têm outro jeito.
3. Ligue cada pedido a um toque.
4. Escreva a tela do "não": o que continua funcionando.
5. Trate a negação de vez, com o caminho das configurações.
6. Para posição, comece pela aproximada.
7. Decida o que **não** sobe para o servidor.
8. Teste negando tudo.

## Para fazer hoje
- [ ] Abra as permissões do seu celular. Retire três que você não lembra por que deu.
