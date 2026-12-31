# O roteiro fixo e a visita

Todo fim de dia, alguém fecha a brinquedoteca: conta, confere, anota, apaga a luz. Na sala dos pequenos, conferir é lavar. Na sala dos jogos, é contar peças. O roteiro é o mesmo; um passo muda. E, uma vez por ano, vem a Dona Célia, da associação, que passa por tudo com uma pergunta diferente a cada visita: quanto vale, o que está velho, o que falta.

**Para quem é.** Quem tem roteiros quase iguais, perguntas novas sobre a mesma árvore, ou regras que as pessoas querem escrever. **Para ir mais fundo:** o método-modelo em Java, passo a passo, em [Classes abstratas e interfaces](/disciplinas/orientacao-a-objetos/classes-abstratas-e-interfaces), na parte "O roteiro na mãe"; a árvore de caixas, no [capítulo 5](/disciplinas/padroes-de-projeto-em-java/um-balcao-na-frente); a função que chama a si mesma, em [Recursividade](/disciplinas/estrutura-de-dados-1/recursividade).

## A ideia central: o que é fixo e o que se troca
| Padrão | Fixo | O que se troca |
|---|---|---|
| **método-modelo** (*template method*) | a **ordem** dos passos | alguns passos |
| **visitante** (*visitor*) | os **tipos** da estrutura | a **operação** sobre eles |
| **interpretador** (*interpreter*) | as **peças** de uma linguagem pequena | a frase que se monta com elas |

## Exemplo completo: fechar a sala
```js
class Fechamento {
  fechar() {                                   // o modelo: a ordem não se mexe
    return ['contar', ...this.conferir(), 'anotar', ...this.extra(), 'apagar a luz'].join(' → ');
  }
  conferir() { throw new Error('diga como esta sala confere'); }   // obrigatório
  extra() { return []; }                                           // opcional
}
class SalaDosPequenos extends Fechamento { conferir() { return ['lavar', 'secar']; } }
class SalaDosJogos extends Fechamento {
  conferir() { return ['contar peças']; }
  extra() { return ['trancar o armário']; }
}
console.log(new SalaDosPequenos().fechar());
console.log(new SalaDosJogos().fechar());
```
```tela
contar → lavar → secar → anotar → apagar a luz
contar → contar peças → anotar → trancar o armário → apagar a luz
```

Há passos **obrigatórios**, que dão erro se faltarem, e **ganchos**, que podem ficar vazios. A luz se apaga sempre no fim, e nenhuma sala consegue esquecer.

Você já viu esse desenho no [capítulo 2](/disciplinas/padroes-de-projeto-em-java/quem-cria-o-brinquedo). O método fábrica costuma ser um passo de um método-modelo: o passo que **cria**.

O preço é o da herança. A subclasse depende da ordem escrita lá em cima, e mudar o modelo mexe em todas. Com um passo só, uma função como parâmetro resolve sem herança.

> **Java não compilado aqui.** O `final` impede a subclasse de trocar a ordem, o que em JavaScript é só um combinado.

```java
abstract class Fechamento {
    final void fechar() { contar(); conferir(); anotar(); extra(); apagarLuz(); }
    protected abstract void conferir();
    protected void extra() { }
    private void contar() { /* ... */ }
    private void anotar() { /* ... */ }
    private void apagarLuz() { /* ... */ }
}
```

## O visitante: uma pergunta nova sem mexer na árvore
O acervo é uma árvore de caixas e brinquedos. A Dona Célia traz uma pergunta por ano. Pôr um método novo em cada classe, a cada visita, encheria as classes de assuntos que não são delas. No visitante, a peça só diz **que tipo ela é**:

```js
const brinquedo = (nome, valor, ano) => ({ receber: (v) => v.brinquedo({ nome, valor, ano }) });
const caixa = (nome, ...dentro) => ({ receber: (v) => v.caixa({ nome, partes: dentro.map((x) => x.receber(v)) }) });
const acervo = caixa('acervo', brinquedo('urso', 40, 2019), caixa('jogos', brinquedo('dominó', 25, 2024), brinquedo('damas', 30, 2016)));

const quantoVale = { brinquedo: (b) => b.valor, caixa: (c) => c.partes.reduce((a, x) => a + x, 0) };
const antigos = { brinquedo: (b) => (b.ano < 2020 ? [b.nome] : []), caixa: (c) => c.partes.flat() };
console.log('vale:', acervo.receber(quantoVale));
console.log('de antes de 2020:', acervo.receber(antigos));
```
```tela
vale: 95
de antes de 2020: [ 'urso', 'damas' ]
```

A segunda pergunta não mexeu em nenhuma peça. A terceira também não vai mexer.

Agora o outro lado. Se surgir um **tipo** novo, como "fantasia", todo visitante precisa aprender a tratá-la. Repare na simetria com a fábrica abstrata:

| Muda muito | Prefira |
|---|---|
| a lista de **operações**, com tipos estáveis | visitante |
| a lista de **tipos**, com operações estáveis | um método em cada classe, como no [capítulo 5](/disciplinas/padroes-de-projeto-em-java/um-balcao-na-frente) |

Em Java recente, tipos fechados (`sealed`) com `switch` fazem parte desse trabalho com menos cerimônia, e o compilador avisa quando falta um tipo.

## O interpretador: uma regra que a Marta escreve
"Até 6 anos e sem pilha" é uma frase numa linguagem bem pequena. Cada peça da frase vira um objeto, ou uma função, que sabe responder sobre um brinquedo. No código, `idade` é a idade mínima indicada para ele:

```js
const ate = (anos) => ({ vale: (b) => b.idade <= anos, texto: `até ${anos} anos` });
const temPilha = { vale: (b) => b.pilha, texto: 'com pilha' };
const nao = (r) => ({ vale: (b) => !r.vale(b), texto: `não (${r.texto})` });
const e = (x, y) => ({ vale: (b) => x.vale(b) && y.vale(b), texto: `${x.texto} e ${y.texto}` });

const regra = e(ate(6), nao(temPilha));
const lista = [{ nome: 'urso', idade: 1, pilha: false }, { nome: 'robô', idade: 5, pilha: true }, { nome: 'damas', idade: 7, pilha: false }];
console.log(regra.texto, '→', lista.filter(regra.vale).map((b) => b.nome));
```
```tela
até 6 anos e não (com pilha) → [ 'urso' ]
```

A regra é uma árvore: um "e" com duas partes, uma delas um "não". É o composto do capítulo 5, com significado.

O padrão trata da **árvore**, e não de ler o texto digitado. Transformar "até 6 e sem pilha" em árvore é outro trabalho, visto em [Linguagens Formais, capítulo 5](/disciplinas/linguagens-formais/da-regra-a-arvore). E, antes de inventar uma linguagem, pergunte se três caixinhas de marcar na tela não resolvem. Quase sempre resolvem.

Nunca troque isso por `eval` no texto que a pessoa digitou. Isso entrega o programa a quem digita.

## Passo a passo: fixar o roteiro
1. Ponha os roteiros parecidos lado a lado e marque o que é igual.
2. A **ordem** é a mesma? Se não for, pare: não é este padrão.
3. Escreva a ordem uma vez, com nomes de passos.
4. Separe os obrigatórios dos opcionais.
5. Só um passo muda? Passe uma função.
6. Há uma árvore e perguntas novas todo mês? Visitante.
7. Há tipos novos todo mês? Método em cada tipo.

## Para fazer hoje
- [ ] Ache dois roteiros seus quase iguais. Escreva a ordem comum e circule o passo que muda.
