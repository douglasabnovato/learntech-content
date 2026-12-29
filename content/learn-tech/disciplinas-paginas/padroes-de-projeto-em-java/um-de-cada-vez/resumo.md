# Um de cada vez

Às três da tarde, o mesmo carrinho estava "emprestado" e "em conserto". O programa guardava dois campos, `emprestado` e `quebrado`, e ninguém tinha dito que os dois não podiam ser verdade juntos. Enquanto o Davi procurava o erro, duas voluntárias mexiam na mesma prateleira, e a contagem não fechava.

**Para quem é.** Quem tem objetos que mudam de situação, coleções que mudam durante a contagem, ou peças que falam todas com todas. **Para ir mais fundo:** o laço que percorre uma lista em Java, em [Coleções e genéricos](/disciplinas/orientacao-a-objetos/colecoes-e-genericos).

## A ideia central: uma vez, um lugar, uma situação
| Padrão | O que fica "um de cada vez" |
|---|---|
| **iterador** (*iterator*) | os **itens**: quem percorre recebe um, sem ver como estão guardados |
| **estado** (*state*) | a **situação**: o objeto está em uma, e ela diz o que pode |
| **mediador** (*mediator*) | a **conversa**: as peças falam com o centro, e não umas com as outras |

## Exemplo completo: um brinquedo, uma situação
Dois campos de sim ou não permitem quatro combinações, e só três fazem sentido. Com **um** estado, a combinação impossível deixa de existir:

```js
const estados = {
  prateleira: { emprestar: 'emprestado', quebrar: 'conserto' },
  emprestado: { devolver: 'prateleira', quebrar: 'conserto' },
  conserto: { consertar: 'prateleira', aposentar: 'aposentado' },
  aposentado: {},
};
class Brinquedo {
  constructor(nome) { this.nome = nome; this.estado = 'prateleira'; }
  pode() { return Object.keys(estados[this.estado]); }
  agir(acao) {
    const proximo = Object.hasOwn(estados[this.estado], acao) && estados[this.estado][acao];
    if (!proximo) return `${this.nome}: não dá para ${acao} (está em ${this.estado})`;
    const antes = this.estado;
    this.estado = proximo;
    return `${this.nome}: ${antes} → ${proximo}`;
  }
}
const carrinho = new Brinquedo('carrinho');
for (const acao of ['emprestar', 'quebrar', 'emprestar', 'consertar']) console.log(carrinho.agir(acao));
console.log('agora pode:', carrinho.pode());
```
```tela
carrinho: prateleira → emprestado
carrinho: emprestado → conserto
carrinho: não dá para emprestar (está em conserto)
carrinho: conserto → prateleira
agora pode: [ 'emprestar', 'quebrar' ]
```

A tabela é o desenho. Dá para lê-la com a Marta, que não programa, e ela acha o que falta: "e quando a criança **perde** o brinquedo?"

O padrão *State* do livro faz um passo a mais: cada situação é uma **classe**, com o seu comportamento. Em Java, cada valor de um `enum` também pode ter o seu código. Compensa quando cada estado tem muito código próprio. Quando só mudam as transições, a tabela é mais clara.

> **Java não compilado aqui.**

```java
enum Estado {
    PRATELEIRA { @Override Estado emprestar() { return EMPRESTADO; } },
    EMPRESTADO { @Override Estado devolver() { return PRATELEIRA; } };

    Estado emprestar() { throw new IllegalStateException("não dá, está em " + this); }
    Estado devolver() { throw new IllegalStateException("não dá, está em " + this); }
}
```

O brinquedo guarda o estado e troca assim: `estado = estado.emprestar();`. No trecho estão só duas das quatro situações.

Estado e estratégia têm desenho igual. Na estratégia, **quem usa** escolhe a regra. No estado, é o próprio objeto que passa de uma situação a outra.

## O iterador: receber sem ver a prateleira
A brinquedoteca tem duas salas, cada uma guardada de um jeito. Quem conta não deveria saber:

```js
const sala1 = ['urso', 'pipa'];
const sala2 = new Map([['A1', 'dominó'], ['B4', 'damas']]);
function* todos() { yield* sala1; yield* sala2.values(); }
for (const nome of todos()) console.log(nome);
const it = todos();
console.log(it.next(), it.next().value);

const vistos = [];
const outra = ['a', 'b', 'c', 'd'];
for (const x of outra) { vistos.push(x); if (x === 'b') outra.splice(1, 1); }
console.log('vistos:', vistos, '| ficou:', outra);
```
```tela
urso
pipa
dominó
damas
{ value: 'urso', done: false } pipa
vistos: [ 'a', 'b', 'd' ] | ficou: [ 'a', 'c', 'd' ]
```

No fim, um defeito de propósito: o `c` **não foi visto**. O laço tirou o `b`, todos andaram uma casa, e o `c` caiu no lugar já visitado. Muitas coleções do Java preferem avisar: lançam um erro quando percebem a mudança no meio do caminho. Percorra uma cópia, ou anote o que tirar e tire depois.

## O mediador: um combinado no meio
Na sala de festas, três coisas dependem umas das outras: som, luz e porta. Se cada uma falar com as outras, são três ligações, uma por par. Com o mediador, também são três: com tão poucas peças, o ganho é ter o combinado num lugar só. Com dez peças, são 45 contra 10.

```js
const sala = { som: 'desligado', luz: 'acesa', porta: 'aberta' };
const combinado = {
  começou: () => { sala.som = 'alto'; sala.luz = 'colorida'; sala.porta = 'fechada'; },
  parabéns: () => { sala.som = 'baixo'; sala.luz = 'apagada'; },
  acabou: () => { sala.som = 'desligado'; sala.luz = 'acesa'; sala.porta = 'aberta'; },
};
const avisar = (fato) => { combinado[fato](); return Object.values(sala).join(', '); };
for (const fato of Object.keys(combinado)) console.log(fato, '→', avisar(fato));
for (const n of [3, 6, 10]) console.log(n, 'peças:', n * (n - 1) / 2, 'ligações diretas ou', n, 'com mediador');
```
```tela
começou → alto, colorida, fechada
parabéns → baixo, apagada, fechada
acabou → desligado, acesa, aberta
3 peças: 3 ligações diretas ou 3 com mediador
6 peças: 15 ligações diretas ou 6 com mediador
10 peças: 45 ligações diretas ou 10 com mediador
```

É uma versão reduzida: num sistema maior, a própria porta avisaria o centro ao se fechar. O combinado inteiro está num lugar, e dá para ler. O som não sabe que a luz existe.

O perigo é conhecido: o mediador vira o dono de tudo. Quando fica comprido demais para ler de uma vez, divida por assunto. E não o confunda com o observador. No observador, quem avisa **não sabe** o que vai acontecer. No mediador, alguém **decide** o que acontece.

## Passo a passo: desenhar os estados
1. Liste as situações, com as palavras de quem trabalha ali.
2. Para cada uma: que ações existem, e para onde levam?
3. Pergunte por cada casa vazia: é proibido ou foi esquecido?
4. Troque os campos de sim ou não por **um** campo de estado.
5. Mude o estado só num lugar.
6. Teste uma ação permitida e uma proibida em cada situação.
7. Grave quando mudou. A pergunta "desde quando?" sempre vem.

## Para fazer hoje
- [ ] Ache um objeto seu com dois ou mais campos de sim ou não. Liste as combinações e risque as impossíveis.
