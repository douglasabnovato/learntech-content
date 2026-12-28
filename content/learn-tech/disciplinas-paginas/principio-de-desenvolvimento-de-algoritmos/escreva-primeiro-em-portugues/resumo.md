# Escreva primeiro em português

A Dalva tem uma sorveteria e queria saber, no fim do dia, quanto cada venda rendia em média. O sobrinho, Ivo, abriu o computador e já foi digitando `for`.

Meia hora depois, o programa somava tudo e mostrava `NaN`.

— O que é isso?

— É que hoje choveu — disse o Ivo. — Não teve venda.

— E ninguém pensou na chuva?

**Para quem é.** Para quem sabe o que quer, mas trava diante da tela vazia. **Para ir mais fundo:** as peças da linguagem, em [Decidir e repetir](/disciplinas/algoritmos/decidir-e-repetir); dividir um problema grande, em [Do enunciado ao programa](/disciplinas/algoritmos-if/do-enunciado-ao-programa-uma-eleicao).

## A ideia central: três versões do mesmo plano

Programar mistura duas tarefas: **decidir o que fazer** e **escrever de um jeito que o computador aceite**. Fazer as duas ao mesmo tempo é difícil, e uma atrapalha a outra.

Separe em três versões:

| Versão | Para quem | Exemplo |
|---|---|---|
| frase | a Dalva | "some as vendas e divida pela quantidade" |
| **pseudocódigo** | você e a equipe | `enquanto valor <> 0 faça` |
| código | o computador | `while (valor !== 0)` |

O pseudocódigo é português com regras. Usa poucas palavras, sempre as mesmas, e uma ação por linha:

| Palavra | O que faz |
|---|---|
| `leia` e `escreva` | recebe um valor; mostra um valor |
| `x <- 5` | guarda 5 em x |
| `se … então … senão … fimse` | escolhe um caminho |
| `enquanto … faça … fimenquanto` | repete enquanto a pergunta der sim |
| `para i de 1 até 10 faça … fimpara` | repete um número certo de vezes |

Há programas que executam uma versão disso, como o VisuAlg, usado em cursos no Brasil. Aqui, o pseudocódigo é para ler e conferir à mão. Cada livro muda um pouco a grafia; o que vale é a equipe usar a mesma.

## Exemplo completo: a média das vendas

**1. A frase.** "Digite o valor de cada venda. Zero encerra. Mostre quantas foram, o total e a média."

**2. As perguntas que a frase esconde.**

- E se o primeiro valor já for zero? Não há o que dividir.
- O zero conta como venda? Não: ele só avisa que acabou.
- E valor negativo? A Dalva decide: não entra, e o programa avisa.

**3. O pseudocódigo.** Só para ler, não para rodar:

```text
total <- 0
quantas <- 0
leia(valor)
enquanto valor <> 0 faça
  se valor < 0 então
    escreva("ignorado: ", valor)
  senão
    total <- total + valor
    quantas <- quantas + 1
  fimse
  leia(valor)
fimenquanto
se quantas = 0 então
  escreva("sem vendas hoje")
senão
  escreva(quantas, total, total / quantas)
fimse
```

Repare no `leia` que aparece duas vezes: antes do laço e no fim dele. Assim, todo valor passa pela pergunta **antes** de ser usado.

**4. Conferir à mão, antes de programar.** Entram 12, 8, −5, 10 e 0:

| Lido | total | quantas |
|---|---|---|
| (início) | 0 | 0 |
| 12 | 12 | 1 |
| 8 | 20 | 2 |
| −5 | 20 | 2 |
| 10 | 30 | 3 |
| 0 | acabou | |

Média: 30 ÷ 3 = 10. A [demonstração](/laboratorio/escreva-primeiro-em-portugues) faz esta conferência passo a passo.

**5. O código.** Linha por linha, quase uma tradução:

```js
function fechar(entradas) {
  let total = 0, quantas = 0, i = 0;
  let valor = entradas[i++];
  while (valor !== 0) {
    if (valor < 0) {
      console.log('ignorado:', valor);
    } else {
      total = total + valor;
      quantas = quantas + 1;
    }
    valor = entradas[i++];
  }
  if (quantas === 0) return 'sem vendas hoje';
  return `${quantas} vendas, total ${total}, média ${total / quantas}`;
}
console.log(fechar([12, 8, -5, 10, 0]));
console.log(fechar([0]));
```
```tela
ignorado: -5
3 vendas, total 30, média 10
sem vendas hoje
```

A lista faz o papel de quem digita. Ela **precisa** terminar em zero, como combinado. Se faltar o zero, o programa não para: esse é um limite desta versão, e o exercício 6 cuida dele.

## Um programa de setembro de 2008

Este é um programa de estudo da época, em VisuAlg. Está transcrito, sem a primeira linha (`algoritmo "…"`), sem os comentários e com o recuo arrumado. **Não o executamos no VisuAlg**; a versão em JavaScript, logo abaixo, foi testada.

```text
var a:inteiro
inicio
  escreval ("DIGITE UM NÚMERO: ")
  leia (a)
  se a=10 entao
    escreval ("O NÚMERO É DEZ")
  senao
    se a<10 entao
      se a mod 2=0 entao
        escreval ("O NÚMERO É PAR E MENOR QUE DEZ")
      senao
        escreval ("O NÚMERO É ÍMPAR E MENOR QUE DEZ")
      fimse
    senao
      escreval("O NÚMERO É MAIOR QUE DEZ")
    fimse
  fimse
fimalgoritmo
```

Dá para ler sem conhecer a linguagem. `mod` é o resto da divisão. Em JavaScript:

```js
function descreve(a) {
  if (a === 10) return 'é dez';
  if (a < 10) return a % 2 === 0 ? 'é par e menor que dez' : 'é ímpar e menor que dez';
  return 'é maior que dez';
}
for (const a of [10, 4, 7, -3, 11]) console.log(a, descreve(a));
```
```tela
10 é dez
4 é par e menor que dez
7 é ímpar e menor que dez
-3 é ímpar e menor que dez
11 é maior que dez
```

O `return` sai na hora, por isso os `senão` somem. O plano é o mesmo.

## Passo a passo: do pedido ao código

1. Escreva a frase, com o que entra e o que sai.
2. Procure os casos estranhos: nada, um só, negativo, repetido, enorme.
3. Pergunte a quem pediu o que fazer em cada um.
4. Escreva o pseudocódigo, uma ação por linha.
5. Confira à mão, com uma tabela, um caso comum e um estranho.
6. Só então traduza. Se o código não couber no plano, volte ao plano.

## Para fazer hoje

- [ ] Escolher uma tarefa da casa e escrevê-la em até dez linhas de pseudocódigo, com um caso estranho.
