# Orientação a objetos em JavaScript

## A aula em cinco linhas
- Um **objeto** junta dados (atributos) e o que se faz com eles (métodos).
- Uma **classe** é o molde. `new` cria um objeto a partir dela.
- Dentro de um método, `this` é o objeto que está antes do ponto na chamada.
- **É um** pede herança (`extends`). **Tem um** pede composição.
- Esconda com `#` o que não pode ser mudado de qualquer jeito.

# Classes e objetos

## Duas formas de organizar
Na programação **estruturada**, o programa é dividido em funções, e os dados passam de uma para outra. Na **orientada a objetos**, cada dado anda junto das funções que cuidam dele.

Nenhuma é melhor sempre. Para uma conta simples, uma função basta. Quando várias funções mexem nos mesmos dados, e há regras a respeitar, o objeto ajuda.

## Declarar e criar
```js
class Livro {
  emprestado = false;              // valor inicial de todo livro

  constructor(titulo, paginas) {   // roda a cada new
    this.titulo = titulo;
    this.paginas = paginas;
  }
  emprestar() {                    // método: sem a palavra function
    this.emprestado = true;
  }
}
const contos = new Livro("Contos", 120);
contos.emprestar();
```
- `contos` é uma **instância** de `Livro`.
- O construtor é opcional. Sem ele, o JavaScript usa um vazio. Numa subclasse, o padrão repassa tudo para a superclasse.
- A classe precisa ser declarada **antes** de ser usada.
- Esquecer o `new` dá erro: *Class constructor Livro cannot be invoked without 'new'*.

## Quem é o `this`
É o objeto antes do ponto, na hora da chamada. Se o método for passado solto, ele perde o dono:
```js
botao.addEventListener("click", contador.somar);         // o this será o botão
botao.addEventListener("click", () => contador.somar()); // certo
```

## Atribuir não copia
Números, textos e booleanos são copiados. Objetos, não: a atribuição dá mais um nome ao mesmo objeto.
```js
const b = a;                   // o mesmo objeto
const c = { ...a };            // cópia rasa: os objetos de dentro continuam os mesmos
const d = structuredClone(a);  // cópia completa
```
Com objetos de uma classe, as duas cópias perdem os métodos e os dados privados. Para copiar, crie outro com `new`.

## Modo estrito
Escreva `"use strict";` na primeira linha do arquivo. Um nome digitado errado passa a dar erro, em vez de criar uma variável global.

O ponto e vírgula fica **fora** das aspas. Módulos e o interior das classes já são estritos.

# Os pilares

## Encapsulamento
```js
class Conta {
  #saldo = 0;                          // privado
  depositar(valor) {
    if (!(valor > 0)) throw new RangeError("Valor inválido");
    this.#saldo += valor;
  }
  get saldo() { return this.#saldo; }  // lê-se conta.saldo, sem parênteses
}
```
O `#` vale para atributos e métodos. Só o código dentro das chaves da classe os vê: nem as subclasses.

Há dois jeitos de dar acesso:

| \ | Escreve-se | Usa-se |
|---|---|---|
| com `get` e `set` | `get saldo() { ... }` | `conta.saldo` |
| com métodos comuns | `getSaldo() { ... }` | `conta.getSaldo()` |

Não crie um `set` para tudo. Se qualquer um pode trocar qualquer valor, esconder não serviu para nada.

O `#` protege contra enganos no código. Não guarda segredos: tudo o que vai para o navegador pode ser lido.

## Herança
```js
class Ebook extends Livro {
  constructor(titulo, paginas, formato) {
    super(titulo, paginas);   // sempre antes do this
    this.formato = formato;
  }
}
```
- `super(...)` chama o construtor da superclasse.
- `super.metodo()` chama a versão dela de um método.
- `super.atributo` **não** lê um atributo do objeto. Para isso, use `this.atributo`.

## Polimorfismo
Classes diferentes respondem ao mesmo pedido, cada uma do seu jeito:
```js
for (const p of produtos) console.log(p.dados());
```
O laço não pergunta de que tipo é cada um. Um produto novo entra sem mexer nele. Para reescrever um método, declare outro com o mesmo nome na subclasse.

# Mais ferramentas

## O que é da classe
```js
class Musica {
  static formato = "mp3";
  static emMinutos(s) { return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; }
}
Musica.emMinutos(190); // "3:10"
```
O que é `static` pertence à classe, e não aos objetos. As subclasses também o alcançam: `Ebook.x` acha o que for estático em `Livro`.

## Composição
Um carrinho **tem** produtos e **tem** um cupom:
```js
class Carrinho {
  #itens = [];
  constructor(cupom) { this.cupom = cupom; }
  incluir(produto) { this.#itens.push(produto); }
}
```
A regra do desconto fica no cupom. Mudou a regra, só o cupom muda.

Na dúvida, prefira composição. A herança amarra: uma mudança na superclasse atinge todas as filhas. Mais de dois ou três níveis costumam virar confusão.

## Um arquivo por classe
```js
// livro.mjs
import { Produto } from "./produto.mjs";
export class Livro extends Produto { /* ... */ }
```
```html
<script type="module" src="principal.mjs"></script>
```
- As chaves em `import { Produto }` são obrigatórias para o que foi exportado pelo nome.
- O caminho leva `./` e a extensão.
- Módulos não carregam ao abrir o arquivo com dois cliques: é preciso um servidor. No VS Code, a extensão Live Server faz isso. O [exemplo](#exemplo) traz um pequeno, feito com Node.

## O que há por baixo
JavaScript procura um nome no objeto. Se não achar, sobe para o **protótipo** dele, onde ficam os métodos da classe, e assim por diante. Por isso o método existe uma vez só, e não em cada objeto. A [demonstração da aula](/fundamentos-da-web/orientacao-a-objetos/demonstracao) mostra essa busca.

# Enganos comuns
| Costuma-se ler | O certo |
|---|---|
| `"use strict;"`, com o ponto e vírgula dentro das aspas, liga o modo estrito | não liga, e não avisa. É `"use strict";` |
| toda classe precisa de um construtor | é opcional. Numa subclasse, o padrão chama `super` com os mesmos valores |
| `super` dá acesso aos atributos da superclasse | dá acesso aos métodos. Os atributos do objeto se leem com `this` |
| o estático pertence só à classe que o declarou | as subclasses também o alcançam |
| `get` e `set` servem para nomear métodos | servem, mas a linguagem também tem `get` e `set` próprios, usados sem parênteses |

As fontes estão em [Usos práticos e fontes](#usos-praticos-e-fontes).

## Para conferir se entendeu
1. Uma playlist deve herdar de `Musica`?
2. O que acontece com `const b = a; b.nome = "Rui";` se `a` é um objeto?
3. Por que `setTimeout(relogio.avancar, 1000)` falha?

<details>
<summary>Respostas</summary>

1. Não. Uma playlist **tem** músicas: é composição.
2. `a.nome` também passa a ser "Rui". São dois nomes para o mesmo objeto.
3. O método vai sem o dono, e o `this` dele deixa de ser `relogio`. Use `() => relogio.avancar()`.

</details>
