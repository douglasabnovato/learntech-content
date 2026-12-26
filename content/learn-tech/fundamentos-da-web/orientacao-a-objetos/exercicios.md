# Exercícios resolvidos

> O código das respostas 2 a 11 é lido desta página e executado em testes automáticos. A 1 e a 12 foram conferidas à mão.

# Classes e objetos

## 1. Dê o nome certo
**Enunciado.** Em `const rex = new Cachorro("Rex"); rex.latir();`, diga quem é: a) a classe; b) a instância; c) o argumento; d) o método.

**Resposta.** a) `Cachorro`; b) `rex`; c) `"Rex"`; d) `latir`.

## 2. O retângulo
**Enunciado.** Crie a classe `Retangulo`, com base e altura, e os métodos `area` e `ehQuadrado`.

**Resposta.**
```js
class Retangulo {
  constructor(base, altura) {
    this.base = base;
    this.altura = altura;
  }
  area() {
    return this.base * this.altura;
  }
  ehQuadrado() {
    return this.base === this.altura;
  }
}
```

## 3. Um objeto ou dois?
**Enunciado.** O que aparece?
```js
class Ponto {
  constructor(x) { this.x = x; }
}
const a = new Ponto(1);
const b = a;
const c = new Ponto(1);
b.x = 9;
console.log(a.x, c.x, a === b, a === c);
```
**Resposta.** `9 1 true false`. `b` é outro nome para `a`. `c` é outro objeto, mesmo tendo nascido igual.

# Dados protegidos

## 4. O termômetro
**Enunciado.** Guarde graus Celsius. Deixe ler e trocar também em Fahrenheit, e recuse valores abaixo de -273,15 °C.

**Resposta.**
```js
class Termometro {
  #celsius = 0;
  get celsius() {
    return this.#celsius;
  }
  set celsius(valor) {
    if (!(valor >= -273.15)) throw new RangeError("Temperatura impossível");
    this.#celsius = valor;
  }
  get fahrenheit() {
    return this.#celsius * 1.8 + 32;
  }
  set fahrenheit(valor) {
    this.celsius = (valor - 32) / 1.8;
  }
}
```
O `set fahrenheit` usa o `set celsius`: a regra fica num lugar só. A condição com `!` e `>=` também recusa `NaN`.

## 5. A conta que não fica negativa
**Enunciado.** Crie `Conta`, com `depositar`, `sacar` e um `saldo` que só se lê. Use centavos.

**Resposta.**
```js
class Conta {
  #saldo = 0;
  get saldo() {
    return this.#saldo;
  }
  #conferir(valor) {
    if (!Number.isSafeInteger(valor) || valor <= 0) throw new RangeError("Valor inválido");
  }
  depositar(valor) {
    this.#conferir(valor);
    this.#saldo += valor;
  }
  sacar(valor) {
    this.#conferir(valor);
    if (valor > this.#saldo) throw new RangeError("Saldo insuficiente");
    this.#saldo -= valor;
  }
}
```
`#conferir` é um método privado. Como não há `set saldo`, `conta.saldo = 999` não muda nada, e dá erro no modo estrito.

# Herança e polimorfismo

## 6. Os funcionários
**Enunciado.** Todo funcionário tem nome e salário. Quem gerencia recebe um bônus de 20%. Escreva `pagamento()` para os dois.

**Resposta.**
```js
class Funcionario {
  constructor(nome, salario) {
    this.nome = nome;
    this.salario = salario;
  }
  pagamento() {
    return this.salario;
  }
}
class Gerente extends Funcionario {
  pagamento() {
    return Math.round(super.pagamento() * 1.2);
  }
}
```
`Gerente` não precisa de construtor. Com `super.pagamento()`, a conta comum não se repete.

## 7. Conserte
**Enunciado.** Este código dá erro. Por quê?
```js
class Veiculo {
  constructor(rodas) { this.rodas = rodas; }
}
class Moto extends Veiculo {
  constructor(marca) {
    this.marca = marca;
  }
}
```
**Resposta.** Falta chamar `super` antes de usar `this`:
```js
class Veiculo {
  constructor(rodas) { this.rodas = rodas; }
}
class Moto extends Veiculo {
  constructor(marca) {
    super(2);
    this.marca = marca;
  }
}
```

## 8. Sem perguntar o tipo
**Enunciado.** Troque os `if` por polimorfismo.
```js
function som(bicho) {
  if (bicho.tipo === "gato") return "miau";
  if (bicho.tipo === "pato") return "quá";
  return "...";
}
```
**Resposta.**
```js
class Bicho {
  som() { return "..."; }
}
class Gato extends Bicho {
  som() { return "miau"; }
}
class Pato extends Bicho {
  som() { return "quá"; }
}
```
Para um bicho novo, cria-se uma classe, e nada do que existe muda.

# Mais ferramentas

## 9. Quantos já foram criados?
**Enunciado.** Dê a cada `Pedido` um número: 1, 2, 3...

**Resposta.**
```js
class Pedido {
  static #ultimo = 0;
  constructor() {
    this.numero = ++Pedido.#ultimo;
  }
  static get quantos() {
    return Pedido.#ultimo;
  }
}
```
O contador é da classe, e privado: ninguém de fora o estraga.

## 10. A playlist
**Enunciado.** Uma playlist tem músicas. Escreva `incluir` e `duracao`, que devolve o total em segundos.

**Resposta.**
```js
class Playlist {
  #musicas = [];
  incluir(...musicas) {
    this.#musicas.push(...musicas);
    return this;
  }
  get duracao() {
    return this.#musicas.reduce((soma, m) => soma + m.segundos, 0);
  }
}
```
É composição: a playlist não é uma música.

## 11. O contador que parou
**Enunciado.** `depois(c.somar)` dá erro. Conserte sem mudar a função `depois`.
```js
class Contador {
  valor = 0;
  somar() { this.valor++; }
}
const depois = (f) => f();
const c = new Contador();
```
**Resposta.** Passe uma função que faz a chamada inteira:
```js
class Contador {
  valor = 0;
  somar() { this.valor++; }
}
const depois = (f) => f();
const c = new Contador();
depois(() => c.somar());
```

## 12. A loja em arquivos separados
**Enunciado.** Monte um carrinho com produtos, livros e cupom de desconto, uma classe por arquivo.

**Resposta.** Está em `exemplo/`:
- [produto.mjs](/fundamentos-da-web/orientacao-a-objetos/exemplo/produto.mjs): o preço é conferido num lugar só;
- [livro.mjs](/fundamentos-da-web/orientacao-a-objetos/exemplo/livro.mjs): herda de produto e muda `dados()`;
- [cupom.mjs](/fundamentos-da-web/orientacao-a-objetos/exemplo/cupom.mjs): as faixas de desconto;
- [carrinho.mjs](/fundamentos-da-web/orientacao-a-objetos/exemplo/carrinho.mjs): tem produtos e tem um cupom.
