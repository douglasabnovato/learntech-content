# O pedido vira objeto

"Desfaz, desfaz!" A voluntária tinha dado baixa no brinquedo errado. O programa sabia dar baixa, e não sabia voltar atrás. Para o Davi, dar baixa era uma chamada de função: aconteceu e sumiu. Não havia nada para desfazer, porque não havia sobrado **nada**.

**Para quem é.** Quem precisa desfazer, repetir, agendar ou passar um pedido de mão em mão. **Para ir mais fundo:** o observador, que avisa em vez de pedir, em [Soluções com nome próprio](/disciplinas/engenharia-de-software/solucoes-com-nome-proprio).

## A ideia central: guardar o que antes sumia
| Padrão | O que vira objeto | Para quê |
|---|---|---|
| **comando** (*command*) | a **ação** | guardar, desfazer, pôr na fila, registrar |
| **memento** | o **estado** de um momento | voltar a ele, sem abrir o objeto |
| **cadeia** (*chain of responsibility*) | **quem pode atender** | o pedido anda até alguém resolver |

## Exemplo completo: uma ação que sabe voltar
```js
const situacao = { urso: 'emprestado', pipa: 'emprestado' };
const darBaixa = (nome) => {
  let antes;
  return {
    texto: `baixa de ${nome}`,
    fazer() { antes = situacao[nome]; situacao[nome] = 'prateleira'; },
    desfazer() { situacao[nome] = antes; },
  };
};
const feitos = [], desfeitos = [];
const executar = (c) => { c.fazer(); feitos.push(c); desfeitos.length = 0; };
const desfazer = () => { const c = feitos.pop(); if (!c) return 'nada a desfazer'; c.desfazer(); desfeitos.push(c); return `desfeito: ${c.texto}`; };
const refazer = () => { const c = desfeitos.pop(); if (!c) return 'nada a refazer'; c.fazer(); feitos.push(c); return `refeito: ${c.texto}`; };

executar(darBaixa('pipa'));
console.log(situacao);
console.log(desfazer(), situacao);
console.log(refazer(), situacao.pipa);
console.log(desfazer(), '/', desfazer());
```
```tela
{ urso: 'emprestado', pipa: 'prateleira' }
desfeito: baixa de pipa { urso: 'emprestado', pipa: 'emprestado' }
refeito: baixa de pipa prateleira
desfeito: baixa de pipa / nada a desfazer
```

Há quatro papéis aqui. O **comando** (`darBaixa`) guarda o que fazer. Quem **executa** (`executar`) não sabe o que há dentro. O **receptor** (`situacao`) é quem muda. E o **cliente** monta o comando e o entrega.

O `executar` esvazia os desfeitos. Se você desfaz, faz outra coisa e pede para refazer, a ação antiga já não combina com o que está na tela.

Nem toda ação volta. Uma mensagem enviada não se desenvia. Nesse caso, o honesto é uma ação de **compensação**, como mandar uma correção, e não um botão "desfazer" que mente.

> **Java não compilado aqui.**

```java
interface Comando { void fazer(); void desfazer(); }

final class Historico {
    private final Deque<Comando> feitos = new ArrayDeque<>();
    void executar(Comando c) { c.fazer(); feitos.push(c); }
    void desfazer() { if (!feitos.isEmpty()) feitos.pop().desfazer(); }
}
```

## O memento: uma foto lacrada
Às vezes desfazer passo a passo é difícil, e é mais fácil guardar uma foto do estado. O cuidado está em **quem abre** a foto. Só o dono:

```js
class Tabuleiro {
  #casas = ['', '', ''];
  jogar(i, peca) { this.#casas[i] = peca; }
  ver() { return this.#casas.map((c) => c || '·').join(' '); }
  foto() { const guardadas = [...this.#casas]; return { voltar: () => { this.#casas = [...guardadas]; } }; }
}
const t = new Tabuleiro();
t.jogar(0, 'X');
const antes = t.foto();
t.jogar(1, 'O'); t.jogar(2, 'X');
console.log(t.ver());
antes.voltar();
console.log(t.ver());
console.log('o que se vê na foto:', Object.keys(antes));
```
```tela
X O X
X · ·
o que se vê na foto: [ 'voltar' ]
```

Quem guarda a foto não consegue ler nem mudar as casas. Só pode pedir para voltar.

O preço é a memória: cada foto copia o estado. Guarde as últimas vinte, e não todas. O comando guarda **a diferença** e gasta menos; a foto é mais simples de acertar.

## A cadeia: de mão em mão
Um brinquedo quebrado chega. O Davi resolve o que é cola. O Seu Olavo, costura. O resto vai para a oficina. Quem recebe o brinquedo não precisa saber quem resolve:

```js
const etapa = (nome, sabe, proxima) => (defeito) =>
  sabe.includes(defeito) ? `${nome} conserta: ${defeito}` : proxima ? proxima(defeito) : `ninguém conserta: ${defeito}`;
const conserto = etapa('Davi', ['descolado'], etapa('Seu Olavo', ['rasgado', 'sem olho'], etapa('oficina', ['motor'])));
for (const d of ['descolado', 'sem olho', 'motor', 'derretido']) console.log(conserto(d));
```
```tela
Davi conserta: descolado
Seu Olavo conserta: sem olho
oficina conserta: motor
ninguém conserta: derretido
```

A última linha importa. Uma cadeia pode terminar sem ninguém atender. Decida antes o que acontece: um "ninguém conserta" claro é melhor do que silêncio.

Há uma variação muito usada: cada elo faz **a sua parte** e passa adiante. Um confere a senha, outro anota, outro comprime a resposta. É assim que servidores web tratam um pedido, e o [capítulo 11](/disciplinas/padroes-de-projeto-em-java/da-tela-ao-banco) monta um.

## Passo a passo: pôr um "desfazer"
1. Liste as ações. Marque as que **não voltam** (mensagem, pagamento, impressão).
2. Para cada uma que volta, escreva o que precisa ser lembrado **antes** de fazer.
3. Escolha: a diferença (comando) ou a foto (memento).
4. Guarde em pilha, com limite.
5. Ação nova limpa o "refazer".
6. Teste: fazer, desfazer, comparar com o começo.
7. Escreva na tela **o que** será desfeito, e não só "desfazer".

## Para fazer hoje
- [ ] Escolha uma ação do seu programa. Escreva o que seria preciso lembrar para desfazê-la.
