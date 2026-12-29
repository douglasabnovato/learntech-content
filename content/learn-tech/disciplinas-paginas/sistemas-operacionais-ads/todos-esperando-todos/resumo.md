# Todos esperando todos

Para dar a palestra, é preciso o projetor e a chave da sala. Ana pegou a chave e foi atrás do projetor. Beto pegou o projetor e foi atrás da chave. Cada um espera, com educação, que o outro termine. Vão esperar para sempre.

Isso é um **impasse** (*deadlock*). No [capítulo 3](/disciplinas/sistemas-operacionais-ads/dois-ao-mesmo-tempo), a tranca resolvia. Com duas trancas, ela cria um problema novo.

**Para quem é.** Primeira leitura, depois do capítulo 3. Para ir mais fundo: [Você primeiro. Não, você primeiro](/disciplinas/sistemas-operacionais/voce-primeiro-nao-voce-primeiro), com a conta do banqueiro e como sair do impasse.

## A ideia central: quatro condições, e basta quebrar uma
O impasse só acontece com as quatro juntas:

| Condição | Na associação | Como quebrar |
|---|---|---|
| Uso exclusivo | a chave é de um por vez | tirar cópias da chave |
| Segura e espera | Ana segura a chave enquanto espera | pedir tudo de uma vez, ou nada |
| Ninguém toma | não se arranca da mão do outro | prazo: esperou demais, devolve |
| Espera em círculo | Ana → Beto → Ana | todos pegam na mesma ordem |

A última costuma ser a mais barata: combinar que **a chave vem sempre antes do projetor**.

## Exemplo completo: o programa procura o impasse
Exploramos todas as situações possíveis. Cada pessoa pega dois itens e depois devolve.

```js
function haImpasse(planos) {
  const nomes = Object.keys(planos);
  const vistas = new Set();
  function explorar(pos) {
    const marca = pos.join();
    if (vistas.has(marca)) return null;
    vistas.add(marca);
    const dono = {};
    nomes.forEach((n, i) => { if (pos[i] < 3) planos[n].slice(0, pos[i]).forEach((item) => { dono[item] = n; }); });
    let andou = false;
    for (let i = 0; i < nomes.length; i++) {
      if (pos[i] === 3) continue;
      const item = planos[nomes[i]][pos[i]];
      if (item && dono[item]) continue;
      andou = true;
      const achou = explorar(pos.map((p, k) => (k === i ? p + 1 : p)));
      if (achou) return achou;
    }
    return andou || pos.every((p) => p === 3) ? null : dono;
  }
  return explorar(nomes.map(() => 0));
}
console.log(haImpasse({ Ana: ['chave', 'projetor'], Beto: ['projetor', 'chave'] }));
console.log(haImpasse({ Ana: ['chave', 'projetor'], Beto: ['chave', 'projetor'] }));
```
```tela
{ chave: 'Ana', projetor: 'Beto' }
null
```

A primeira resposta é a fotografia do impasse: quem ficou com o quê. A segunda, `null`, diz que nenhuma ordem trava. A única mudança foi a **ordem** em que Beto pega.

Com três pessoas o círculo é maior, e a regra é a mesma:

```js
console.log(haImpasse({ Ana: ['chave', 'projetor'], Beto: ['projetor', 'som'], Caio: ['som', 'chave'] }));
console.log(haImpasse({ Ana: ['chave', 'projetor'], Beto: ['projetor', 'som'], Caio: ['chave', 'som'] }));
```
```tela
{ chave: 'Ana', projetor: 'Beto', som: 'Caio' }
null
```

## Quando não dá para combinar a ordem: tudo ou nada
Na festa junina, ninguém sabe em que ordem as barracas vão pedir as coisas. A saída é quebrar outra condição, a de **segurar enquanto espera**. Cada barraca pede tudo de uma vez. Se faltar um item, não leva nenhum.

```js
const livres = new Set(['mesa', 'extensão', 'panela']);
function pegarTudo(quem, itens) {
  const falta = itens.filter((i) => !livres.has(i));
  if (falta.length) return `${quem}: falta ${falta.join(' e ')}, não leva nada`;
  itens.forEach((i) => livres.delete(i));
  return `${quem}: levou ${itens.join(' e ')}`;
}
const devolver = (itens) => itens.forEach((i) => livres.add(i));
console.log(pegarTudo('Milho', ['mesa', 'panela']));
console.log(pegarTudo('Som', ['extensão', 'mesa']));
console.log('ainda livre:', [...livres].join(', '));
devolver(['mesa', 'panela']);
console.log(pegarTudo('Som', ['extensão', 'mesa']));
```
```tela
Milho: levou mesa e panela
Som: falta mesa, não leva nada
ainda livre: extensão
Som: levou extensão e mesa
```

O Som não ficou segurando a extensão, e outra barraca poderia usá-la. O preço aparece quando a festa enche: quem precisa de muita coisa pode nunca achar tudo livre ao mesmo tempo. É a fome da tabela abaixo.

Num programa de verdade, conferir e pegar precisam ser um passo só, com a tranca do [capítulo 3](/disciplinas/sistemas-operacionais-ads/dois-ao-mesmo-tempo). E existe um terceiro caminho: antes de emprestar, calcular se todos ainda conseguem terminar. É o algoritmo do banqueiro.

## Primos do impasse
| Nome | O que se vê | Saída |
|---|---|---|
| Impasse | todos parados, sem gastar processador | ordem fixa, prazo |
| Cortesia sem fim (*livelock*) | todos cedem ao mesmo tempo, recomeçam e cedem de novo | esperar um tempo sorteado |
| Fome (*starvation*) | um nunca é atendido; os outros andam | fila, ou prioridade que cresce com a espera |

## Passo a passo: tudo parou
1. Há gasto de processador? Se não, é espera.
2. Quem segura o quê, e quem espera o quê? Desenhe as setas.
3. As setas fecham um círculo? É impasse.
4. Para sair agora: encerre um deles.
5. Para não voltar: escreva a ordem das trancas num lugar só, e siga.

## Para fazer hoje
- [ ] Listei as trancas (ou tabelas) de um programa meu e escrevi a ordem em que são pegas.
