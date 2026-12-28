# Quando o sinal volta

Na saída do parque, os celulares acharam a antena, e as anotações subiram. A garça da Iara subiu três vezes. O Téo achou o motivo: o servidor tinha recebido a primeira, mas a resposta se perdeu no caminho. O app não soube, e tentou de novo. E de novo.

**Para quem é.** Quem já guarda no aparelho ([capítulo 5](/disciplinas/dispositivos-moveis/sem-sinal-no-meio-da-mata)) e agora precisa enviar. **Para ir mais fundo:** o pedido e a resposta na web, em [Buscar sem recarregar](/disciplinas/desenvolvimento-web-ads/buscar-sem-recarregar).

## A ideia central: não saber também é resposta
Um pedido pela rede não termina só em "deu certo" ou "deu errado":

| O que aconteceu | O que o app sabe | O que fazer |
|---|---|---|
| o servidor aceitou e respondeu | deu certo | tirar da fila |
| o servidor recusou | deu errado, e por quê | corrigir ou avisar; repetir igual não adianta |
| o servidor não pode agora (503), a sessão venceu (401) ou o app está velho (426) | o pedido está bom | manter na fila; esperar, entrar de novo ou atualizar |
| **ninguém respondeu** | **nada**: pode ter chegado ou não | repetir, com cuidado |

A última linha é a que mais se esquece, e no celular ela aparece todo dia. Para repetir sem medo, repetir precisa ser **inofensivo**: a segunda vez não cria nada novo. O nome disso é **idempotência**.

Como conseguir? O código da anotação nasce no aparelho. O servidor olha o código: se já tem, responde "recebido" e não grava outra vez.

## Exemplo completo: a fila
Um servidor de mentira, que às vezes grava e perde a resposta:

```js
function criarServidor(roteiro) {
  const guardadas = new Map();
  return {
    guardadas,
    receber(item) {
      const caso = roteiro.shift() ?? 'ok';
      if (caso === 'sem rede') throw new Error('sem resposta');
      if (item.quantos < 1) return { codigo: 400 };
      if (!guardadas.has(item.id)) guardadas.set(item.id, item);   // mesmo código: não grava de novo
      if (caso === 'resposta perdida') throw new Error('sem resposta');
      return { codigo: 200 };
    },
  };
}
function esvaziar(fila, servidor, maximo = 5) {
  const esperas = [], recusadas = [];
  let falhas = 0, parou = 'vazia';
  while (fila.length && falhas < maximo) {
    try {
      const { codigo } = servidor.receber(fila[0]);
      if (codigo === 429 || codigo >= 500) throw new Error('indisponível');  // passa: esperar e repetir
      if (codigo === 401 || codigo === 426) {            // nada sai da fila
        parou = codigo === 401 ? 'entrar' : 'atualizar';
        break;
      }
      const item = fila.shift();                         // só sai depois da resposta
      if (codigo < 200 || codigo >= 300) recusadas.push(item.id);
      falhas = 0;
    } catch { esperas.push(2 ** falhas++); }
  }
  if (falhas === maximo) parou = 'esperar';
  return { esperas, recusadas, naFila: fila.length, parou };
}
const servidor = criarServidor(['resposta perdida', 'sem rede', 'ok']);
const fila = [{ id: 'g1', ave: 'garça', quantos: 1 }, { id: 'x9', ave: 'sabiá', quantos: 0 }, { id: 't4', ave: 'tucano', quantos: 2 }];
console.log(esvaziar(fila, servidor));
console.log('no servidor:', [...servidor.guardadas.keys()]);
```
```tela
{ esperas: [ 1, 2 ], recusadas: [ 'x9' ], naFila: 0, parou: 'vazia' }
no servidor: [ 'g1', 't4' ]
```

A garça foi enviada três vezes e gravada **uma**. O sabiá com quantidade 0 foi recusado, saiu da frente e ficou anotado para a pessoa corrigir. Sem isso, um item ruim trancaria a fila para sempre. O `parou` diz à tela o que pedir: entrar de novo, atualizar ou só esperar. Corrigir uma anotação já enviada é **outro** pedido, com a sua versão: é o assunto da próxima parte. Vale também para a que ficou **sem resposta**: ela pode já estar lá. Mande a primeira e, depois, a correção.

As esperas **dobram**: 1, 2, 4 segundos. É a [espera exponencial](https://developer.android.com/topic/architecture/data-layer/offline-first), que o guia do Android recomenda para esvaziar a fila. Num app de verdade, some um pedacinho sorteado a cada espera: quando o sinal volta para o grupo inteiro, os celulares não batem no servidor no mesmo instante.

Os códigos curtos, como `g1`, são só para ler o exemplo. Se desse para adivinhar o código, um estranho poderia ocupá-lo, e a sua anotação seria "recebida" sem ser gravada. Use um UUID sorteado, e faça o servidor conferir se o que já existe é da **mesma pessoa**.

A fila mora no **banco**, e não na memória. É a coluna `enviada` do capítulo 5, com um terceiro valor para "recusada". O app pode morrer no meio.

## Dois mexeram na mesma anotação
A Iara corrigiu a espécie no celular dela. A Dona Lina corrigiu a quantidade no dela. As duas estavam sem rede. Três saídas:

| Regra | Como é | Custo |
|---|---|---|
| **vale a última** | a hora maior ganha | simples; perde em silêncio a outra mudança |
| **juntar por campo** | cada campo que mudou entra | só há conflito se for o mesmo campo |
| **perguntar** | mostra as duas à pessoa | certo, e cansa se for toda hora |

```js
function juntar(antes, minha, dela) {
  const junto = { ...antes }, conflitos = [];
  for (const campo of Object.keys(antes)) {
    const euMudei = minha[campo] !== antes[campo], elaMudou = dela[campo] !== antes[campo];
    if (euMudei && elaMudou && minha[campo] !== dela[campo]) conflitos.push(campo);
    else if (euMudei) junto[campo] = minha[campo];
    else if (elaMudou) junto[campo] = dela[campo];
  }
  return { junto, conflitos };
}
const antes = { ave: 'garça', quantos: 1 };
console.log(juntar(antes, { ave: 'socó', quantos: 1 }, { ave: 'garça', quantos: 2 }));
console.log(juntar(antes, { ave: 'socó', quantos: 1 }, { ave: 'biguá', quantos: 1 }));
```
```tela
{ junto: { ave: 'socó', quantos: 2 }, conflitos: [] }
{ junto: { ave: 'garça', quantos: 1 }, conflitos: [ 'ave' ] }
```

Para juntar, é preciso ter o **antes**: a versão que as duas viram. O Git faz algo parecido com linhas de texto.

E cuidado com a hora do celular: ela pode estar errada. "Vale a última" pelo relógio do aparelho dá a vitória a quem está adiantado. Prefira um número de versão dado pelo servidor.

## A tela diz a verdade
Três marcas bastam: **só neste celular**, **enviado** e **precisa de você**. Um círculo girando não diz nada. "3 anotações esperando sinal" diz tudo.

Ter antena também não é ter internet: o Wi-Fi do quiosque conecta e pede cadastro. A única prova de que há caminho é uma **resposta do seu servidor**.

## Passo a passo: enviar sem perder nem repetir
1. Dê um código a cada item, no aparelho.
2. Grave no aparelho primeiro. Depois, ponha na fila.
3. Faça o servidor reconhecer código repetido.
4. Só tire da fila com resposta.
5. Separe "recusado" de "sem resposta".
6. Dobre a espera, com um limite.
7. Escolha a regra de conflito **antes** do primeiro conflito.
8. Teste cortando a rede no meio do envio.

## Para fazer hoje
- [ ] Escreva uma mensagem em modo avião, envie e religue a rede. O app mostrou que estava esperando e, depois, que enviou?
