# Ler documentação em inglês

A Iara abriu a página de uma biblioteca de datas. Tinha três colunas, quarenta links e nenhuma palavra em português.

Copiou tudo para um tradutor. Voltou um texto em que a função se chamava "adicionar dias". Ela digitou `adicionarDias(…)`, e o programa não conhecia ninguém com esse nome.

— Todo mundo começa assim — disse o Caetano, da mesa ao lado. — Mas o nome da função não se traduz. E você não precisava ler quase nada dessa página.

**Para quem é.** Para quem programa, ou está começando, e trava quando a página está em inglês. **Para ir mais fundo:** ganhar fôlego com histórias, em [Um livro curto em outra língua](/disciplinas/ler-em-ingles/um-livro-curto-em-outra-lingua).

## A ideia central: documentação se consulta

Um romance se lê do começo ao fim. Uma documentação, não: você chega com **uma pergunta**, acha a parte certa e sai.

Isso muda quanto inglês é preciso. As páginas se parecem, e as mesmas palavras voltam:

| No título | O que há ali | Vá quando |
|---|---|---|
| [*Getting started*]{en}, [*Quick start*]{en} | instalar e fazer o primeiro teste | nunca usou |
| [*Guide*]{en}, [*Tutorial*]{en} | um caminho, passo a passo | quer aprender |
| [*Reference*]{en}, [*API*]{en} | cada função, em detalhe | já sabe o nome |
| [*Parameters*]{en}, [*Options*]{en} | o que entra | vai chamar a função |
| [*Returns*]{en}, [*Return value*]{en} | o que sai | vai usar a resposta |
| [*Throws*]{en}, [*Errors*]{en} | quando falha | quer tratar o erro |
| [*Deprecated*]{en} | ainda existe, mas não é mais recomendado e pode sair | pare: procure o substituto |
| [*Changelog*]{en}, [*Release notes*]{en} | o que mudou em cada versão | atualizou e quebrou |

## Achar a parte certa da página

1. Confira a **versão**, em geral no alto ou no menu lateral. Tem de ser a que você usa.
2. Procure com Ctrl+F (Cmd+F no Mac) o nome exato da função, ou uma palavra da sua pergunta.
3. Leia só os títulos, de cima a baixo.
4. Entre em **uma** seção.

Nomes de função e de parâmetro não se traduzem. Mensagem de erro se copia como veio, em inglês, para buscar; traduza só para entender.

## Ler o exemplo antes do texto

O exemplo costuma mostrar em uma linha o que o parágrafo demora a explicar. E está numa língua que você já lê ou está aprendendo: código.

Esta documentação é inventada por nós. É só para ler:

```text
addDays(date, amount)

Returns a new date. The original date is not changed.

Parameters
  date     Required. The date to start from.
  amount   Optional. The number of days to add. Defaults to 1. May be negative.

Throws
  RangeError if amount is not an integer.

Example
  addDays(new Date('2027-02-27'), 2)   // 2027-03-01
```

A Iara leu na ordem dela:

| Ordem | Trecho | O que ela anotou |
|---|---|---|
| 1 | [*Example*]{en} | entra uma data e um número, sai outra data |
| 2 | [*Returns a **new** date*]{en} | a minha data não muda |
| 3 | [*Defaults to 1*]{en} | sem o segundo valor, soma um dia |
| 4 | [*Throws … not an integer*]{en} | com 1,5, dá erro |

[*Integer*]{en} ela não sabia. Procurou essa, e só essa: número inteiro.

## Exemplo completo: conferir se entendeu

Ler é um palpite até você testar. Escrevemos a função como a página promete, e a Iara fez uma pergunta para cada anotação, e mais uma para [*May be negative*]{en}:

```js
function addDays(date, amount = 1) {
  if (!Number.isInteger(amount)) throw new RangeError('amount must be an integer');
  const next = new Date(date);
  next.setUTCDate(next.getUTCDate() + amount);
  return next;
}
const dia = (d) => d.toISOString().slice(0, 10);
const inicio = new Date('2027-02-27');
console.log('exemplo da página:', dia(addDays(inicio, 2)));
console.log('sem o segundo valor:', dia(addDays(inicio)));
console.log('negativo:', dia(addDays(inicio, -27)));
console.log('a data original:', dia(inicio));
try { addDays(inicio, 1.5); } catch (e) { console.log(`${e.name}: ${e.message}`); }
```
```tela
exemplo da página: 2027-03-01
sem o segundo valor: 2027-02-28
negativo: 2027-01-31
a data original: 2027-02-27
RangeError: amount must be an integer
```

Cada linha confirma uma frase da documentação. Se alguma não batesse, haveria quatro suspeitos: a leitura, o teste, a versão ou a própria página.

## As palavras que mandam

Em documentação, três palavras curtas, e o [*not*]{en} junto delas, costumam mudar tudo:

| Palavra | Em português | Se eu não fizer |
|---|---|---|
| [*must*]{en} | tem de | está errado |
| [*should*]{en} | é recomendado | preciso de um bom motivo |
| [*may*]{en} | pode, se quiser | tudo bem |
| [*must not*]{en} | é proibido | está certo: o errado é fazer |

Essa força tem uma definição escrita, a [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119), usada em documentos que definem regras da internet. Nela, [MUST]{en} é uma exigência absoluta. [SHOULD]{en} admite exceção, desde que se entenda e se pese a consequência. [MAY]{en} é opcional de verdade.

A [RFC 8174](https://www.rfc-editor.org/rfc/rfc8174) esclarece: esse sentido especial vale para as palavras em **maiúsculas**, nos documentos que adotam a regra. Numa página comum, em minúsculas, elas têm o sentido de sempre, e o contexto decide.

Cuidado com [*may*]{en}: também indica possibilidade. Em [*the call may fail*]{en}, ninguém deu licença para falhar. A frase avisa que **pode acontecer**.

Outras que enganam:

| Palavra | Parece | Costuma ser |
|---|---|---|
| [*actually*]{en} | atualmente | na verdade |
| [*eventually*]{en} | eventualmente | no fim, mais cedo ou mais tarde |
| [*support*]{en} | suportar | aceitar, funcionar com |
| [*library*]{en} | livraria | biblioteca |
| [*unless*]{en} | — | a não ser que |

O [*unless*]{en} merece atenção. [*The file is kept unless you pass `force`*]{en} quer dizer: com `force`, o arquivo **não** é mantido.

## A mensagem de erro, por partes

Esta também é nossa:

```text
ConfigError: expected "port" to be a number, but received "80a"
    at readConfig (config.js:12:9)
    at start (server.js:4:3)
```

| Parte | Pergunta | Aqui |
|---|---|---|
| antes dos dois-pontos | que tipo de problema? | configuração |
| [*expected*]{en} | o que ele queria? | um número em `port` |
| [*received*]{en} | o que chegou? | o texto `80a` |
| primeira linha com [*at*]{en} | onde percebeu? | `config.js`, linha 12, coluna 9 |
| linhas seguintes | quem chamou? | `server.js`, linha 4 |

O programa **percebeu** na linha 12. O valor errado é o `80a`, que provavelmente veio de outro lugar. Se a primeira linha com [*at*]{en} for de uma biblioteca, desça até a primeira que cita um arquivo seu. Isso é no JavaScript. Em Python, a lista vem ao contrário: comece por baixo.

Palavras que voltam em mensagens: [*missing*]{en} (falta), [*denied*]{en} (negado), [*not found*]{en} (não encontrado), [*unexpected*]{en} (inesperado), [*invalid*]{en} (inválido), [*timeout*]{en} (tempo esgotado), [*already exists*]{en} (já existe).

Para buscar ajuda, copie a mensagem sem o que é só seu: tire nome de pasta, de pessoa e, principalmente, **senha e chave**. Vale também para o código que você cola. Se uma chave já foi publicada, troque a chave: apagar a mensagem não basta.

## Escrever uma pergunta curta

Uma pergunta boa em inglês simples vence uma longa e enfeitada. Quatro linhas bastam:

```text
I am using addDays from (library name) 2.1, with Node 22.
I expected 2027-03-01, but I got 2027-02-28.
Here is the smallest example that shows the problem: (code)
What am I missing?
```

O que uso, o que esperava, o que veio, o menor código. É o mesmo cuidado de [consertar um programa](/disciplinas/principio-de-desenvolvimento-de-algoritmos/o-programa-de-ontem): muita gente acha o erro enquanto encolhe o exemplo.

## Passo a passo: dez minutos numa página nova

1. Escreva a sua pergunta, em português, numa linha.
2. Confira a versão.
3. Leia os títulos e escolha um.
4. Leia o exemplo; depois, o que sai e o que entra.
5. Marque [*must*]{en}, [*not*]{en}, [*unless*]{en} e [*default*]{en}.
6. Procure no dicionário até três palavras.
7. Teste no menor código que puder.
8. Anote o link, a versão e a resposta.

## Para fazer hoje

- [ ] Abrir a página de uma função que você já usa e achar uma coisa que não sabia sobre ela.
