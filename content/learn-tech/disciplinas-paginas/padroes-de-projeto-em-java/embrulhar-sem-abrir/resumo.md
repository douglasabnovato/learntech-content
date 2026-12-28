# Embrulhar sem abrir

O carrinho custa 4 reais por semana. Com pilha, 6. Com sacola, 5. Com pilha e sacola, 7. Alguém pediu "com pilha, sacola e duas semanas", e o Davi abriu a classe `Carrinho` pela sexta vez no mês. O Seu Olavo, que conserta os brinquedos, embrulhava um urso para presente. "Eu não abro o urso para pôr o laço", disse.

**Para quem é.** Quem vive abrindo a mesma classe para pôr mais um extra. **Para ir mais fundo:** o adaptador, que também embrulha, em [Soluções com nome próprio](/disciplinas/engenharia-de-software/solucoes-com-nome-proprio); e herdar em Java, e quando não herdar, em [Herança e polimorfismo](/disciplinas/orientacao-a-objetos/heranca-e-polimorfismo).

## A ideia central: por fora igual, por dentro mais
Um embrulho tem **a mesma forma** do que está dentro. Quem usa não percebe a diferença. O que muda é a intenção:

| Embrulho | A forma por fora | Para quê |
|---|---|---|
| **decorador** (*decorator*) | a mesma | **somar** algo; pode empilhar vários |
| **procurador** (*proxy*) | a mesma | **controlar** o acesso: adiar, guardar, negar, contar |
| **adaptador** (*adapter*) | **outra** | traduzir entre dois jeitos de falar |

## Exemplo completo: laços que se somam
```js
const carrinho = { nome: () => 'carrinho', preco: () => 4 };
const comPilha = (b) => ({ nome: () => b.nome() + ' + pilha', preco: () => b.preco() + 2 });
const comSacola = (b) => ({ nome: () => b.nome() + ' + sacola', preco: () => b.preco() + 1 });
const porSemanas = (b, n) => ({ nome: () => `${b.nome()} (${n} semanas)`, preco: () => b.preco() * n });

const mostrar = (b) => console.log(b.nome(), '→ R$', b.preco());
mostrar(carrinho);
mostrar(comSacola(comPilha(carrinho)));
mostrar(porSemanas(comSacola(comPilha(carrinho)), 2));
mostrar(comSacola(porSemanas(comPilha(carrinho), 2)));
```
```tela
carrinho → R$ 4
carrinho + pilha + sacola → R$ 7
carrinho + pilha + sacola (2 semanas) → R$ 14
carrinho + pilha (2 semanas) + sacola → R$ 13
```

A função `mostrar` não sabe se recebeu um carrinho ou três embrulhos. E ninguém abriu o `carrinho`.

Olhe as duas últimas linhas: as mesmas peças, em **outra ordem**, e outro preço. Numa, a sacola é cobrada por semana; na outra, uma vez só. As duas podem estar certas. A regra da Marta decide, e o teste registra.

Em Java, o embrulho implementa a mesma interface e guarda o de dentro:

> **Java não compilado aqui.**

```java
interface Item { String nome(); int preco(); }

record ComPilha(Item dentro) implements Item {
    public String nome() { return dentro.nome() + " + pilha"; }
    public int preco() { return dentro.preco() + 2; }
}
```

## O procurador: alguém na porta
As fotos dos brinquedos são pesadas, e quase ninguém abre todas. O procurador se apresenta como a foto e só busca a verdadeira quando alguém pede:

```js
let buscas = 0;
const fotoDeVerdade = (nome) => { buscas++; return { mostrar: () => `[foto de ${nome}]` }; };
const fotoPreguicosa = (nome) => {
  let foto;
  return { mostrar: () => (foto ??= fotoDeVerdade(nome)).mostrar() };
};
const album = ['urso', 'pipa', 'dominó'].map(fotoPreguicosa);
console.log('álbum aberto, buscas:', buscas);
console.log(album[0].mostrar(), album[0].mostrar());
console.log('depois de ver o urso duas vezes, buscas:', buscas);
```
```tela
álbum aberto, buscas: 0
[foto de urso] [foto de urso]
depois de ver o urso duas vezes, buscas: 1
```

Com a mesma forma, o procurador pode fazer outros trabalhos: conferir **permissão**, **guardar** a resposta para a próxima vez, **contar** os usos, ou falar com um objeto que está em **outro computador**.

Este último esconde uma armadilha. `foto.mostrar()` parece uma chamada comum, e pode demorar, falhar ou cair no meio. Uma forma igual por fora não torna igual o que acontece por dentro. Diga isso no nome ou na documentação.

## Os preços
- **Pilha difícil de ler.** Com seis embrulhos, o erro aparece no de dentro, e você desce camada por camada.
- **O embrulho não é o embrulhado.** `comPilha(carrinho) === carrinho` é falso. Quem compara objetos se engana.
- **A forma larga demais.** Se o item tivesse vinte métodos, cada decorador precisaria repassar os vinte. O padrão gosta de interfaces pequenas.

## Passo a passo: pôr um extra sem abrir a classe
1. Escreva a menor forma comum: o que quem usa realmente chama?
2. Faça a classe original seguir essa forma.
3. Cada extra vira um embrulho com a mesma forma, que chama o de dentro.
4. Some ou controle? Dê o nome certo.
5. Teste o embrulho com uma peça simples dentro.
6. Teste **duas ordens**. Se o resultado muda, escreva qual vale.
7. Monte num lugar só, para ninguém esquecer um laço.

## Para fazer hoje
- [ ] Escreva um embrulho que conta quantas vezes uma função sua é chamada, sem mexer nela.
