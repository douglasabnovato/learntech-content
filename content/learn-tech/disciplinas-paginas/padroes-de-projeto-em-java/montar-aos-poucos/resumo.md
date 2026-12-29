# Montar aos poucos, copiar o pronto

"Reserva para a Bia, sábado, quebra-cabeça, sem pilha, com sacola, sem multa." No programa, isso virou `new Reserva('Bia', 6, 'quebra-cabeça', false, true, false)`. O Davi trocou os dois últimos valores de lugar, e a Bia ficou sem sacola e com multa. O programa não reclamou: para ele, os dois são só `true` ou `false`.

**Para quem é.** Quem tem construtores com muitos parâmetros, copia objetos ou guarda algo "que só pode existir um". **Para ir mais fundo:** as fábricas, no [capítulo 2](/disciplinas/padroes-de-projeto-em-java/quem-cria-o-brinquedo); referência e cópia em Java, em [Objetos que trabalham juntos](/disciplinas/orientacao-a-objetos/objetos-que-trabalham-juntos).

## A ideia central: três jeitos de não depender do `new`
| Padrão | Problema | Solução |
|---|---|---|
| ***Builder*** (construtor passo a passo) | muitas partes, várias opcionais | dizer uma por vez, com nome, e conferir no fim |
| ***Prototype*** (protótipo) | montar do zero é longo, e já há um bom exemplar | copiar o exemplar e mudar o que difere |
| ***Singleton*** (único) | dois exemplares seriam um erro | a própria classe garante um só |

## Exemplo completo: a reserva que se explica
```js
class MontaReserva {
  #dados = { sacola: false, multa: 0 };
  de(crianca) { this.#dados.crianca = crianca; return this; }
  leva(brinquedo) { this.#dados.brinquedo = brinquedo; return this; }
  noDia(dia) { this.#dados.dia = dia; return this; }
  comSacola() { this.#dados.sacola = true; return this; }
  pronta() {
    const falta = ['crianca', 'brinquedo', 'dia'].filter((c) => !this.#dados[c]);
    if (falta.length) throw new Error('falta: ' + falta.join(', '));
    return Object.freeze({ ...this.#dados });
  }
}
console.log(new MontaReserva().de('Bia').leva('quebra-cabeça').noDia('sábado').comSacola().pronta());
try { new MontaReserva().de('Bia').pronta(); } catch (erro) { console.log(erro.message); }
```
```tela
{
  sacola: true,
  multa: 0,
  crianca: 'Bia',
  brinquedo: 'quebra-cabeça',
  dia: 'sábado'
}
falta: brinquedo, dia
```

Três coisas melhoraram. Cada parte tem **nome**. Nenhuma reserva sai **pela metade**, porque o `pronta` confere tudo junto. E a reserva pronta não muda mais.

Cada passo devolve `this`, e por isso as chamadas se encadeiam. Em JavaScript, um objeto com nomes (`{ crianca, dia }`) já resolve boa parte disso. Em Java, que não tem parâmetro com nome, o padrão rende mais:

> **Java não compilado aqui.**

```java
Reserva r = Reserva.para("Bia")
        .leva("quebra-cabeça")
        .noDia(DayOfWeek.SATURDAY)
        .comSacola()
        .pronta();
```

## Copiar o pronto, sem copiar o problema
O kit de aniversário tem doze itens, e quase toda festa muda só um. Mais fácil copiar o **exemplar** e ajustar. O perigo está na cópia rasa:

```js
const exemplar = { nome: 'kit festa', itens: ['toalha', 'copos'] };

const rasa = { ...exemplar, nome: 'festa da Bia' };
rasa.itens.push('balões');
console.log('exemplar depois da cópia rasa :', exemplar.itens);

exemplar.itens.pop();
const copiar = (k) => ({ ...k, itens: [...k.itens] });
const funda = copiar(exemplar);
funda.itens.push('velas');
console.log('exemplar depois da cópia funda:', exemplar.itens);
```
```tela
exemplar depois da cópia rasa : [ 'toalha', 'copos', 'balões' ]
exemplar depois da cópia funda: [ 'toalha', 'copos' ]
```

Na primeira, os dois kits apontavam para a **mesma lista**. Os balões da Bia foram parar em todas as festas seguintes. Uma cópia de verdade leva junto tudo o que pode mudar.

Em Java há o método `clone()`, que copia **campo por campo**: é a cópia rasa. Ele só funciona em classes que declaram a interface [`Cloneable`](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Cloneable.html), que é uma autorização e não traz método nenhum. Muita gente prefere um método próprio, como `kit.copia()`, que diz o que copia.

## O único, com desconfiança
A brinquedoteca tem um livro de empréstimos. Dois livros, e o mesmo urso sai duas vezes. O *singleton* faz a classe garantir um só:

```js
class LivroDeEmprestimos {
  static #unico;
  static pegar() { return (this.#unico ??= new LivroDeEmprestimos()); }
  linhas = [];
}
LivroDeEmprestimos.pegar().linhas.push('urso → Bia');
console.log(LivroDeEmprestimos.pegar() === LivroDeEmprestimos.pegar());
console.log(LivroDeEmprestimos.pegar().linhas);
```
```tela
true
[ 'urso → Bia' ]
```

Aqui nada impede um `new LivroDeEmprestimos()` por fora. Em Java, o construtor `private` fecha essa porta. Lá, crie o único já na declaração do campo, ou use um `enum` de um valor só: criar na primeira chamada pode gerar dois, se duas tarefas chegarem juntas.

É o padrão mais fácil de escrever e o mais fácil de abusar. Três preços:

- **Dependência escondida.** Qualquer função pode usar o livro, e a assinatura dela não conta.
- **Testes grudados.** O que um teste escreve no livro aparece no seguinte.
- **"Único" onde?** É um por programa rodando. Com dois servidores, são dois livros. Quem garante um empréstimo só é o **banco de dados**.

Quase sempre serve o mais simples: crie **um** no começo do programa e entregue a quem precisa. Continua um só, e todos veem quem usa.

## Passo a passo: escolher o jeito de criar
1. São até três partes, todas obrigatórias? Construtor comum.
2. Há opcionais, ou vários do mesmo tipo em seguida? Passo a passo, ou nomes.
3. O que não pode sair pela metade? Escreva no `pronta`.
4. Vai copiar? Liste o que dentro do objeto **pode mudar** e copie isso também.
5. Teste a cópia: mude-a e confira o original.
6. Acha que só pode existir um? Pergunte o que acontece com dois. "Nada" quer dizer que não é singleton.
7. Se for um só, crie no começo e passe adiante.

## Para fazer hoje
- [ ] Ache uma chamada sua com dois `true` ou `false` seguidos. Reescreva de um jeito que se leia em voz alta.
