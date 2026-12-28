# O objeto que sabe dizer não

Uma classe `Produto`, feita em aula, tinha tudo no lugar: atributos privados, um método para ler e outro para mudar cada um. Crie um produto e venda cinco, sem ter nenhum. O estoque vai a **−5**, e nada avisa.

> **Sobre os trechos em PHP:** foram conferidos na leitura e no manual, e não executados. O programa em JavaScript, inteiro no fim da página, faz o mesmo e foi testado.

**Antes de começar:** funções estão em [Funções](/disciplinas/algoritmos/funcoes), e o que é um objeto, em [Classes e objetos](/disciplinas/orientacao-a-objetos/classes-e-objetos).

## A ideia central: a classe guarda uma promessa
Um objeto junta dados e o que se faz com eles. A vantagem é poder **prometer** algo: "o estoque nunca fica negativo". Para cumprir, só há um caminho: **todo** jeito de mudar o dado passa pela regra.

`private` fecha a porta dos fundos. Não adianta se a porta da frente aceita qualquer coisa.

## Exemplo completo: o produto
**1. A venda sem pergunta.** O trecho é nosso, com o defeito da classe da aula:

```php
public function vender(int $quantas): void {
    $this->vendidos += $quantas;
    $this->estoque -= $quantas;
}
```

A conta está certa. Falta a pergunta: **posso?**

**2. Escreva a promessa.** O estoque nunca é negativo. Vendido só cresce. Quantidade é um inteiro maior que zero.

**3. Procure as portas.** O estoque muda em três lugares: ao receber, ao vender e num método de definir o estoque, que aceita qualquer valor. Com essa última aberta, as outras duas não garantem nada.

**4. Troque "mudar o dado" por "fazer a ação".** Ninguém "define o estoque como 7". As pessoas recebem e vendem.

```js
vender(quantas) {
  if (inteiroPositivo(quantas) > this.#estoque) throw new Error(`só há ${this.#estoque}`);
  this.#estoque -= quantas;
  this.#vendidos += quantas;
}
```

**5. A ordem importa.** Primeiro as perguntas, depois as mudanças. Se a venda é recusada, **nada** mudou: nem estoque, nem vendidos.

**6. Teste o não.** Receba 3 e tente vender 5: recusa, e o estoque continua 3. Venda 3: fica 0. Tente vender −2: recusa. Sem essa regra, vender −2 **aumentaria** o estoque.

**7. O mesmo em PHP de hoje.** O tipo `int` já recusa texto que não é número. O `readonly` deixa ler o nome, mas não trocar. Pede PHP 8.1 ou mais novo.

```php
class Produto {
    private int $estoque = 0;
    private int $vendidos = 0;

    public function __construct(public readonly string $nome) {}

    public function receber(int $quantas): void {
        $this->estoque += self::positivo($quantas);
    }
    public function vender(int $quantas): void {
        if (self::positivo($quantas) > $this->estoque) {
            throw new DomainException("só há {$this->estoque}");
        }
        $this->estoque -= $quantas;
        $this->vendidos += $quantas;
    }
    public function estoque(): int { return $this->estoque; }
    public function vendidos(): int { return $this->vendidos; }

    private static function positivo(int $n): int {
        if ($n <= 0) throw new InvalidArgumentException('a quantidade é maior que zero');
        return $n;
    }
}
```

## Recusar em voz alta
Outra classe da época recusava valores errados, mas em silêncio. Refizemos o defeito num pedido de camiseta:

```php
public function escolherTamanho(string $tamanho): void {
    if (!in_array($tamanho, ['P', 'M', 'G'], true)) {
        return; // recusou, e ninguém fica sabendo
    }
    $this->tamanho = $tamanho;
}
```

Quem chamou com outro valor não fica sabendo. O erro aparece longe dali, como um campo vazio num relatório. **Avise na hora**, com um erro que diga o que era esperado.

Há também uma lição de produto: uma lista fechada demais recusa pessoas de verdade. Aqui, quem veste GG fica sem camiseta. Antes de criar um campo, pergunte se ele é necessário e se falta alguma opção. Se o dado é pessoal, permita "prefiro não dizer".

## O objeto nasce pronto
O construtor roda quando o objeto é criado. Depois dele, a promessa já tem de valer. Veja esta agenda, escrita por nós com um defeito comum:

```php
class Agenda {
    private ?array $contatos = null;

    public function __construct() {
        $contatos = [];
    }
}
```

Parece criar a lista. Mas, sem `$this->`, isso é uma variável **do construtor**, que some no fim dele. O atributo da agenda continua `null`, sem ser uma lista.

E o fim? Em PHP, o destrutor roda quando **ninguém mais** aponta para o objeto. Com `$b = $a`, há dois nomes para o mesmo objeto. Apagar `$a` não o destrói: `$b` ainda aponta para ele.

## `var` e `public`
As primeiras classes da turma usavam `var $saldo`. Em PHP, isso é o mesmo que `public`: qualquer parte do programa muda o saldo direto. Comece com `private` e abra só o que alguém precisa.

## Um produto que é mais que um produto
Iogurte é um produto, e tem validade. Copiar a classe toda para mudar uma regra daria duas promessas para cuidar. Em vez disso, **herde**: a filha recebe tudo da mãe, e acrescenta o que é dela.

```js
export class Perecivel extends Produto {
  #vence;
  constructor(nome, vence) { super(nome); this.#vence = vence; }
  vender(quantas, hoje = new Date().toISOString().slice(0, 10)) {
    if (hoje > this.#vence) throw new Error("vencido");
    super.vender(quantas);
  }
}
```

A filha não alcança o `#estoque` da mãe. É bom: a promessa continua com um dono só, e a filha pede `super.vender`. Em PHP é [igual, como diz o manual em inglês](https://www.php.net/manual/en/language.oop5.inheritance.php): `extends` herda, `private` não passa para a filha, e `parent::` chama a mãe. Há ainda o `protected`, que a filha alcança e quem está de fora não. Use pouco: ele abre a porta dos fundos para toda filha futura.

```php
class Perecivel extends Produto {
    public function __construct(string $nome, private string $vence) {
        parent::__construct($nome);
    }
    public function vender(int $quantas, ?string $hoje = null): void {
        if (($hoje ?? date('Y-m-d')) > $this->vence) {
            throw new DomainException('vencido');
        }
        parent::vender($quantas);
    }
}
```

**É um, ou tem um?** Iogurte **é um** produto: herde. Uma venda **tem** produtos: guarde uma lista deles dentro da venda. Caixa de ovos não "é um" ovo. Se a frase soa errada, a herança também está. Para ver mais, há [Herança e polimorfismo](/disciplinas/orientacao-a-objetos/heranca-e-polimorfismo), com exemplos em Java.

**Uma classe por arquivo.** Para usar uma classe de outro arquivo, o PHP pede [`require_once`](https://www.php.net/manual/en/function.require-once.php): traz o arquivo, para se ele faltar, e não o traz duas vezes. Trazer duas vezes a mesma classe é erro. Nos projetos de hoje, isso é [automático](https://www.php.net/manual/en/language.oop5.autoload.php): o PHP procura o arquivo pelo nome da classe. O `include` também traz o arquivo, mas, se ele faltar, só avisa e segue em frente.

## O programa inteiro, para copiar
Roda no Node 22 ou mais novo, sem instalar nada. Salve como `classes.mjs`.

```js
// Objetos que recusam o que não faz sentido.
const inteiroPositivo = (n) => { if (!Number.isInteger(n) || n <= 0) throw new RangeError("a quantidade é um inteiro maior que zero"); return n; };

export class Produto {
  #estoque = 0;
  #vendidos = 0;
  constructor(nome) { this.nome = nome; }
  get estoque() { return this.#estoque; }
  get vendidos() { return this.#vendidos; }
  receber(quantas) { this.#estoque += inteiroPositivo(quantas); }
  vender(quantas) {
    if (inteiroPositivo(quantas) > this.#estoque) throw new Error(`só há ${this.#estoque}`);
    this.#estoque -= quantas;
    this.#vendidos += quantas;
  }
}

export class Conta {
  #saldo = 0; // em centavos
  constructor(limite = 40000) { this.limite = limite; }
  get saldo() { return this.#saldo; }
  depositar(centavos) { this.#saldo += inteiroPositivo(centavos); }
  sacar(centavos) {
    if (inteiroPositivo(centavos) > this.#saldo + this.limite) throw new Error("passa do limite");
    this.#saldo -= centavos;
  }
}

// A filha acrescenta uma regra. O estoque continua com a mãe.
export class Perecivel extends Produto {
  #vence;
  constructor(nome, vence) { super(nome); this.#vence = vence; }
  vender(quantas, hoje = new Date().toISOString().slice(0, 10)) {
    if (hoje > this.#vence) throw new Error("vencido");
    super.vender(quantas);
  }
}
```

Para experimentar, salve este outro como `experimente.mjs`, na mesma pasta:

```js
import { Produto } from "./classes.mjs";
const caderno = new Produto("Caderno");
caderno.receber(3);
try { caderno.vender(5); } catch (erro) { console.log(erro.message); }
caderno.vender(3);
console.log(caderno.estoque, caderno.vendidos);
```

E rode, num terminal do Linux, do Mac ou no Git Bash:

```bash
node experimente.mjs
```

```tela
só há 3
0 3
```

## Passo a passo
1. Escreva em uma frase o que **nunca** pode acontecer.
2. Liste os métodos que mudam cada dado.
3. Troque os "definir" por ações com nome de verbo.
4. Em cada ação: pergunte, recuse com um erro claro, e só depois mude.
5. Garanta a promessa já no construtor.
6. Teste os casos recusados e confira que nada mudou.

## Para fazer hoje
Pegue uma classe sua e procure um "set" que ninguém chama. Tire. Depois procure um que aceite qualquer valor.
