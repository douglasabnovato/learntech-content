# Quem cria o brinquedo

A Marta coordena a brinquedoteca e abriu um balcão só para bicicletas e patinetes. O Davi copiou o programa do balcão de jogos e trocou uma linha: onde estava `new FichaDeJogo()`, pôs `new FichaDeRodas()`. Uma semana depois, corrigiu um erro no balcão de jogos e esqueceu o outro. A linha trocada era a única diferença. As outras quarenta eram cópia.

**Para quem é.** Quem já viu um `new` no meio de uma função impedir que ela fosse usada em outro lugar. **Para ir mais fundo:** interfaces e polimorfismo em Java, em [Classes abstratas e interfaces](/disciplinas/orientacao-a-objetos/classes-abstratas-e-interfaces).

## A ideia central: tire o `new` do meio do caminho
Quem escreve `new FichaDeJogo()` fica preso àquela classe. O resto da função talvez servisse para qualquer ficha. As fábricas separam **usar** de **criar**, e há três tamanhos:

| \ | O que é | Quando basta |
|---|---|---|
| **função que cria** | um lugar só com o `new` | quase sempre: comece por aqui |
| ***Factory Method*** (método fábrica) | um roteiro pronto que deixa **um passo de criação** para a subclasse | o roteiro é o mesmo, e o objeto muda |
| ***Abstract Factory*** (fábrica abstrata) | um objeto que cria uma **família** que combina | misturar peças de famílias diferentes seria erro |

## Exemplo completo: um roteiro, dois balcões
```js
class Balcao {
  receber(nome) {                       // o roteiro, escrito uma vez
    const ficha = this.criarFicha(nome);
    const falta = ficha.conferir();
    return `${nome}: conferir ${falta.join(', ')}`;
  }
  criarFicha() { throw new Error('cada balcão diz qual ficha usa'); }
}
class FichaDeJogo { conferir() { return ['peças', 'manual']; } }
class FichaDeRodas { conferir() { return ['freio', 'pneu', 'capacete']; } }
class BalcaoDeJogos extends Balcao { criarFicha() { return new FichaDeJogo(); } }
class BalcaoDeRodas extends Balcao { criarFicha() { return new FichaDeRodas(); } }

console.log(new BalcaoDeJogos().receber('dominó'));
console.log(new BalcaoDeRodas().receber('patinete'));
try { new Balcao().receber('pipa'); } catch (erro) { console.log('erro:', erro.message); }
```
```tela
dominó: conferir peças, manual
patinete: conferir freio, pneu, capacete
erro: cada balcão diz qual ficha usa
```

O `receber` não conhece nenhuma ficha concreta. Um erro no roteiro se corrige num lugar só, e um balcão novo é uma classe de uma linha, mais a ficha dele, se ainda não existir.

O preço é uma subclasse por balcão. Se a **única** diferença for a ficha, passe a função que cria como parâmetro, e as subclasses somem.

Em Java, a linguagem confere o que aqui só descobrimos rodando: um método `abstract` esquecido nem compila.

> **Java não compilado aqui.** Os trechos em Java deste curso mostram o mesmo desenho e não passaram por um compilador. Faltam neles os `import` e algumas classes de apoio.

```java
abstract class Balcao {
    final String receber(String nome) {
        Ficha ficha = criarFicha();
        return nome + ": conferir " + String.join(", ", ficha.conferir());
    }
    protected abstract Ficha criarFicha();
}
class BalcaoDeRodas extends Balcao {
    @Override protected Ficha criarFicha() { return new FichaDeRodas(); }
}
```

## A família que tem de combinar
A brinquedoteca também empresta kits de festa. No sábado, saiu um com toalha de fundo do mar e convite de floresta. Cada peça estava certa; a **mistura**, não.

A fábrica abstrata resolve entregando a família inteira por uma porta só:

```js
const mar = { toalha: () => 'toalha de ondas', convite: (n) => `convite de peixe para ${n}` };
const floresta = { toalha: () => 'toalha de folhas', convite: (n) => `convite de onça para ${n}` };
const montarFesta = (kit, criancas) => [kit.toalha(), ...criancas.map((n) => kit.convite(n))];
console.log(montarFesta(mar, ['Bia', 'Rui']));
console.log(montarFesta(floresta, ['Bia']));
```
```tela
[
  'toalha de ondas',
  'convite de peixe para Bia',
  'convite de peixe para Rui'
]
[ 'toalha de folhas', 'convite de onça para Bia' ]
```

A `montarFesta` recebe **uma** fábrica e não tem como misturar. Tema novo é um objeto novo, e nada mais muda.

O ponto fraco é o outro lado. Se o kit ganhar um terceiro item, como o chapéu, **todas** as fábricas precisam aprender a fazê-lo. A fábrica abstrata facilita famílias novas e dificulta peças novas.

As duas se encontram: em muitos desenhos, cada criação da fábrica abstrata (`toalha`, `convite`) é um método fábrica que a família concreta preenche.

## Passo a passo: tirar um `new` do caminho
1. Procure o `new` no meio de uma função que faz outras coisas.
2. Pergunte: o que mudaria se a classe fosse outra? Se nada, deixe como está.
3. Leve o `new` para uma função com nome (`criarFicha`).
4. Apareceu a segunda classe? Receba a função como parâmetro.
5. Há um roteiro fixo, e já existe uma subclasse para cada caso? Deixe a criação como um passo dela: é o método fábrica. Se variam vários passos, veja o método-modelo, no [capítulo 9](/disciplinas/padroes-de-projeto-em-java/o-roteiro-e-a-visita).
6. São várias peças que têm de combinar? Fábrica abstrata.
7. Teste o roteiro com uma peça de mentira. Se deu para fazer isso, a separação funcionou.

## Para fazer hoje
- [ ] Escolha uma função sua com um `new` no meio. Passe a criação como parâmetro e escreva um teste com um objeto de mentira.
