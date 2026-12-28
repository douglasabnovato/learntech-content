# Do toque à lista

Trinta anos de cadernos da Dona Lina viraram 9.000 anotações. A lista do Téo desenhou todas de uma vez, e o celular levou onze segundos para abrir. Depois, a Iara, que organiza o grupo, tocou numa anotação, viu os detalhes, apertou "voltar" e saiu do aplicativo.

**Para quem é.** Quem já tem uma tela e agora precisa de formulário, várias telas e listas compridas. **Para ir mais fundo:** as listas e os campos no navegador, em [React e Redux](/fundamentos-da-web/react-e-redux); a conferência de um formulário, em [Um formulário que reage](/disciplinas/desenvolvimento-web-if/um-formulario-que-reage). Aqui fica o que muda no aparelho.

## A ideia central: só o que está à vista
Uma tela de celular mostra uns dez itens. Desenhar 9.000 é trabalho jogado fora. A lista desenha uma **janela**: o que se vê, mais um pouco acima e abaixo. As telas também são assim: ficam **empilhadas**, e só a de cima aparece.

## Exemplo completo: a janela da lista
Com linhas de altura fixa, saber o que está à vista é uma divisão:

```js
function janela({ total, altura, tela, rolagem, folga = 3 }) {
  const primeiro = Math.floor(rolagem / altura);
  const ultimo = Math.ceil((rolagem + tela) / altura) - 1;
  const de = Math.max(0, primeiro - folga), ate = Math.min(total - 1, ultimo + folga);
  return { de, ate, desenha: Math.max(0, ate - de + 1) };
}
const lista = { total: 9000, altura: 64, tela: 640 };
console.log('no topo :', janela({ ...lista, rolagem: 0 }));
console.log('no meio :', janela({ ...lista, rolagem: 6400 }));
console.log('no fim  :', janela({ ...lista, rolagem: 9000 * 64 - 640 }));
console.log('vazia   :', janela({ ...lista, total: 0, rolagem: 0 }));
```
```tela
no topo : { de: 0, ate: 12, desenha: 13 }
no meio : { de: 97, ate: 112, desenha: 16 }
no fim  : { de: 8987, ate: 8999, desenha: 13 }
vazia   : { de: 0, ate: -1, desenha: 0 }
```

Em vez de 9.000 linhas, 17 no máximo: 16 quando a rolagem cai no começo de uma linha, e 17 quando há uma cortada em cada ponta. No React Native, quem cuida da janela é a `FlatList`. A folga dela é bem maior que a nossa: por padrão, [até dez telas para cada lado](https://reactnative.dev/docs/virtualizedlist).

> **React Native não executado aqui.** Faltam os `import`, como nos próximos capítulos.

```jsx
<FlatList
  data={anotacoes}
  keyExtractor={(a) => a.id}
  renderItem={({ item }) => <Linha anotacao={item} />}
  getItemLayout={(_, i) => ({ length: 64, offset: 64 * i, index: i })}
  ListEmptyComponent={<Text>Nenhuma anotação ainda.</Text>}
/>
```

O [manual avisa](https://reactnative.dev/docs/flatlist) de três efeitos. Rolando depressa, pode aparecer um pedaço em branco por um instante. O que uma linha guardava **dentro dela** se perde quando ela sai da janela; por isso o "marcado" de cada item mora nos dados. Se ele morar fora da lista, passe-o também em `extraData`, ou a linha pode não se redesenhar. E o `getItemLayout` é opcional: serve quando a altura é fixa e poupa a medição.

## A chave de cada linha
O `keyExtractor` diz quem é quem. Use um código que pertença ao item, e não a posição na lista. Se a chave é a posição, uma anotação nova no topo empurra todas, e a marca da linha 0 passa para outra:

```js
const marcadas = { porPosicao: new Set([0]), porId: new Set(['a7']) };
let anotacoes = [{ id: 'a7', ave: 'tucano' }, { id: 'a3', ave: 'sabiá' }];
const ver = () => ({
  posicao: anotacoes.filter((_, i) => marcadas.porPosicao.has(i)).map((a) => a.ave),
  id: anotacoes.filter((a) => marcadas.porId.has(a.id)).map((a) => a.ave),
});
console.log('antes :', ver());
anotacoes = [{ id: 'a9', ave: 'garça' }, ...anotacoes];
console.log('depois:', ver());
```
```tela
antes : { posicao: [ 'tucano' ], id: [ 'tucano' ] }
depois: { posicao: [ 'garça' ], id: [ 'tucano' ] }
```

Quem marcou o tucano passou a ver a garça marcada.

## Telas empilhadas
Abrir os detalhes **põe** uma tela em cima. Voltar **tira**. O botão de voltar do Android tira a de cima; se só resta uma, sai do aplicativo. O defeito da Iara era este: o Téo **trocava** a tela, em vez de empilhar, e não havia nada embaixo.

| Ação | Pilha |
|---|---|
| abre o app | lista |
| toca numa anotação | lista, detalhe |
| toca em "editar" | lista, detalhe, edição |
| salva | lista, detalhe |

Uma exceção: depois de **entrar com a senha**, troque a tela. Ninguém quer voltar para a senha.

Há também as **abas**, para lugares do mesmo nível. Cada aba tem a sua pilha. E toda tela que faz sentido sozinha merece um endereço, para que um aviso ou um link possa abri-la direto.

## O formulário no celular
Digitar no celular custa caro. Quatro cuidados:

- **Peça menos.** A data e a hora já se sabem. A espécie se escolhe numa lista com as mais vistas em cima.
- **Teclado certo.** Para número, abra o de números.
- **O teclado cobre metade da tela.** O campo e o botão precisam continuar à vista.
- **Erro ao lado do campo**, em palavras, e sem apagar o que foi digitado.

Conferir na tela ajuda a pessoa. Não protege o servidor, que confere tudo de novo: [Tudo que entra passa pela mesa](/disciplinas/desenvolvimento-de-software-seguro/tudo-que-entra-passa-pela-mesa).

```js
function conferir({ especie, quantos }) {
  const erros = {};
  if (!especie?.trim()) erros.especie = 'escolha a espécie';
  const n = Number(quantos);
  if (!/^\d+$/.test(String(quantos).trim())) erros.quantos = 'use só números, como 3';
  else if (n < 1 || n > 500) erros.quantos = 'entre 1 e 500';
  return erros;
}
for (const f of [{ especie: 'sabiá', quantos: '3' }, { especie: ' ', quantos: 'três' }, { especie: 'garça', quantos: '0' }])
  console.log(f, '→', conferir(f));
```
```tela
{ especie: 'sabiá', quantos: '3' } → {}
{ especie: ' ', quantos: 'três' } → { especie: 'escolha a espécie', quantos: 'use só números, como 3' }
{ especie: 'garça', quantos: '0' } → { quantos: 'entre 1 e 500' }
```

## Passo a passo: da lista ao detalhe
1. Gere dados falsos na quantidade verdadeira.
2. Use a lista que desenha por janela.
3. Dê a cada item um código próprio.
4. Guarde marcações nos dados, e não na linha.
5. Desenhe a pilha no papel. O que acontece ao voltar de cada tela?
6. Corte campos do formulário até doer.
7. Teste com o teclado aberto.

## Para fazer hoje
- [ ] Abra um app, entre três telas para dentro e volte. Desenhe a pilha que você acha que ele usa.
