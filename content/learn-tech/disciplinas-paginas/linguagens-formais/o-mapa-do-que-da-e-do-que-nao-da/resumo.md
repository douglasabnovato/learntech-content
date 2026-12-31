# O mapa do que dá e do que não dá

Um programa que avisa se outro programa vai travar seria muito útil. Ninguém escreveu um que acerte sempre. Não é falta de tempo: **não existe**. Este capítulo junta tudo num mapa, do campo de preço até esse limite.

**Antes de começar:** os capítulos [2](/disciplinas/linguagens-formais/seguir-todos-os-caminhos), [4](/disciplinas/linguagens-formais/o-que-falta-quando-falta-memoria) e [5](/disciplinas/linguagens-formais/da-regra-a-arvore).

## A ideia central: mais memória, mais linguagens, menos garantias

| Tipo | Gramática | Máquina | Memória | Exemplo do que alcança | Exemplo do que escapa |
|---|---|---|---|---|---|
| 3 | regular | finita | só o estado | número, data, palavra-chave | parênteses sem limite |
| 2 | livre de contexto | com pilha | uma pilha | parênteses, contas, JSON sem conferir repetição | `aaabbbccc` |
| 1 | sensível ao contexto | com fita limitada | espaço proporcional ao texto | `aaabbbccc`, dois pedaços iguais | alguns problemas de tamanho absurdo |
| 0 | sem restrição | de Turing | fita sem limite | tudo o que um programa calcula | decidir se um programa qualquer para |

É a **hierarquia de Chomsky**, e os tipos são dela: Noam Chomsky classificou as **gramáticas** pelo que uma regra pode ter do lado esquerdo. Nos tipos 3 e 2, um nome sozinho. No tipo 1, o nome pode ter vizinhos, e a troca nunca encurta o texto (fora o caso da palavra vazia). No tipo 0, vale tudo. Cada linha contém a de cima.

Na última linha há uma diferença. A máquina de Turing **reconhece** os programas que param: roda, e um dia diz sim. Ela não **decide**: quando o programa não para, ela nunca diz não.

Subir tem preço. Para duas máquinas finitas, dá para saber **com certeza** se fazem o mesmo ([capítulo 3](/disciplinas/linguagens-formais/conferir-a-maquina-antes-de-ligar)). Para dois programas quaisquer, não dá. Por isso o conselho é usar a máquina **mais fraca** que resolva.

## Exemplo completo: reconhecer qualquer gramática com uma tabela
A calculadora do capítulo 5 pediu uma gramática arrumada à mão. O método [CYK](https://en.wikipedia.org/wiki/CYK_algorithm) aceita qualquer gramática deste tipo que não gere o texto vazio, com uma condição: cada regra vira **duas partes** ou **uma letra**. Isso não exclui ninguém: toda gramática livre de contexto pode ser reescrita assim, na **forma normal de Chomsky**. O [capítulo 8](/disciplinas/linguagens-formais/arrumar-a-gramatica) mostra como. Para os parênteses:

```text
S → A B | A C | S S      A → (
C → S B                  B → )
```

Agora preencha por tamanho. Para `(())`:

| Tamanho | Trecho | Quem gera | Por quê |
|---|---|---|---|
| 1 | `(` `(` `)` `)` | A, A, B, B | direto |
| 2 | `()`, no meio | S | A e B |
| 3 | `())` | C | S e B |
| 4 | `(())` | **S** | A e C |

O texto inteiro sai do S: aceito. Cada trecho é calculado uma vez, a partir de trechos menores. Guardar o que já foi calculado, para não refazer, chama-se **programação dinâmica**.

O custo cresce com o **cubo** do tamanho: texto dez vezes maior, cerca de mil vezes mais trabalho. Por isso as linguagens de programação preferem gramáticas arrumadas.

## Duas pilhas já são tudo
Uma pilha não confere `aaabbbccc`. E **duas**? Ponha na da esquerda o que ficou para trás e na da direita o que vem pela frente. Passar uma letra de uma para outra é andar numa fita. O texto começa na da direita, com a primeira letra no topo. Com duas pilhas, a máquina finita vira uma **máquina de Turing**.

Este programa risca um `a`, um `b` e um `c` por volta, e volta ao começo. Cada casa da tabela diz o estado novo, o que escrever e para que lado andar, direita (D) ou esquerda (E):

```js
const tabela = {
  'início': { a: ['procura b', 'x', 'D'], y: ['confere', 'y', 'D'], _: ['sim', '_', 'D'] },
  'procura b': { a: ['procura b', 'a', 'D'], y: ['procura b', 'y', 'D'], b: ['procura c', 'y', 'D'] },
  'procura c': { b: ['procura c', 'b', 'D'], z: ['procura c', 'z', 'D'], c: ['volta', 'z', 'E'] },
  volta: { a: ['volta', 'a', 'E'], b: ['volta', 'b', 'E'], y: ['volta', 'y', 'E'], z: ['volta', 'z', 'E'], x: ['início', 'x', 'D'] },
  confere: { y: ['confere', 'y', 'D'], z: ['confere', 'z', 'D'], _: ['sim', '_', 'D'] },
};
function duasPilhas(texto) {
  const esquerda = [], direita = [...texto].reverse();
  let estado = 'início', passos = 0;
  while (estado !== 'sim') {
    passos++;
    const regra = tabela[estado][direita.pop() ?? '_']; // _ é o fim do texto
    if (!regra) return { aceita: false, passos };
    const [novo, escreve, lado] = regra;
    estado = novo;
    if (lado === 'D') esquerda.push(escreve);
    else direita.push(escreve, esquerda.pop() ?? '_');
  }
  return { aceita: true, passos };
}
console.log(duasPilhas('aaabbbccc')); // { aceita: true, passos: 46 }
```

Ele aceita `aaabbbccc` em **46** passos. Uma terceira pilha não acrescenta nada além de rapidez.

## Só com funções
Na mesma época, veio outra resposta para "o que é calcular?", sem fita e sem estado: o **cálculo lambda**. Só há três coisas: um nome, uma função (a **abstração**) e uma **aplicação**. A função que devolve o que recebe é `λx.x`. Calcular é **trocar** o nome pelo valor, a **redução beta**:

```text
(λx.x x) y
y y
```

**Cuidado com nomes iguais.** Em `(λx.λy.x) y`, o `y` de fora não é o de dentro. Mude antes o nome do de dentro: `(λx.λa.x) y` vira `λa.y`. Sem isso, daria `λy.y`, que é outra função.

E os números? O 2 é "faça duas vezes": `λf.λx.f (f x)`. Somar *m* e *n* é fazer *n* vezes e depois *m* vezes. Em JavaScript, dá para rodar:

```js
const dois = (f) => (x) => f(f(x));
const tres = (f) => (x) => f(f(f(x)));
const soma = (m) => (n) => (f) => (x) => m(f)(n(f)(x));
const vezes = (m) => (n) => (f) => m(n(f));
const ver = (n) => n((k) => k + 1)(0);
```

`ver(soma(dois)(tres))` é **5**, e `ver(vezes(dois)(tres))` é **6**. Há também o laço sem fim: `(λx.x x) (λx.x x)` vira ele mesmo, para sempre.

As duas respostas alcançam [exatamente as mesmas funções](https://plato.stanford.edu/entries/lambda-calculus/). Que esse seja o limite de **qualquer** jeito de calcular é a **tese de Church e Turing**: ninguém achou exceção, e ela não é um teorema. As funções sem nome das linguagens de hoje vêm daí.

A [demonstração](/laboratorio/o-mapa-do-que-da-e-do-que-nao-da) preenche a tabela de `(())`, anda com duas pilhas, troca nomes por valores e faz a pergunta que derruba o `para`.

## O limite: o programa que não pode existir
Suponha que exista `para(programa, entrada)`, que sempre responde certo: verdadeiro se o programa termina, falso se roda para sempre. Escreva então:

```text
função teimoso(programa):
    se para(programa, programa): rode para sempre
    senão: termine
```

E pergunte: o que faz `teimoso(teimoso)`?

- Se `para` diz que termina, ele roda para sempre.
- Se `para` diz que roda para sempre, ele termina.

Nos dois casos, `para` errou. Logo, ela não existe. Que faltam programas para quase todas as perguntas, o [capítulo 7](/disciplinas/linguagens-formais/infinitos-de-tamanhos-diferentes) mostra contando. É o **problema da parada**, ligado ao [trabalho de Turing](https://plato.stanford.edu/entries/turing-machine/).

O limite é sobre acertar **todos** os casos. Ferramentas que acertam muitos, e dizem "não sei" no resto, existem e são ótimas.

## Passo a passo: escolher a máquina
1. O problema tem um número fixo de situações? Máquina finita: tabela ou expressão regular.
2. Há coisas dentro de coisas? Gramática, com um leitor pronto ou três funções.
3. É preciso comparar partes distantes? Programa comum.
4. Pedem para analisar o comportamento de um programa qualquer? Aceite "não sei" como resposta, e ponha limite de tempo.
5. Confira a repetição de nomes e os tipos **depois** da árvore. Isso não é trabalho da gramática.

## Para fazer hoje
Escolha três validações do seu projeto e diga a que linha do mapa cada uma pertence. Alguma usa ferramenta forte demais, ou fraca demais?
