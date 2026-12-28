# Linguagens de programação e algoritmos

## A aula em cinco linhas
- **Algoritmo** é a receita: passos claros, em ordem, que acabam.
- **Linguagem de programação** é um jeito de escrever a receita que o computador entende.
- Antes de rodar, o programa passa por três análises: **léxica**, **sintática** e **semântica**.
- Quase todo programa é feito de **sequência**, **decisão** e **repetição**.
- Travou num erro? Leia a mensagem, reduza o problema e só então pesquise.

# Linguagens

## Para o computador e para a gente
O processador só entende **código de máquina**: números que dizem o que fazer.

| \ | Baixo nível | Alto nível |
|---|---|---|
| Exemplo | Assembly | Python, JavaScript, Java |
| Perto de | processador | linguagem humana |
| O mesmo código em outro computador | em geral, precisa ser reescrito | em geral, funciona |
| Controle fino do hardware | sim | pouco |
| Escrever e corrigir | demora | é mais rápido |

O **assembler** (montador) traduz Assembly para código de máquina.

## HTML e CSS são linguagens de programação?
Não costumam ser chamadas assim. **HTML** é de marcação: diz o que cada parte é. **CSS** é de estilo: diz como aparece. Quem dá comportamento à página é o **JavaScript**.

A pergunta rende discussão, e a resposta muda pouco no trabalho: são três ferramentas, e a página usa as três.

## Compilar e interpretar
| \ | Compilar | Interpretar |
|---|---|---|
| Traduz | o programa todo, antes | durante a execução |
| Erro de escrita na última linha | aparece antes de começar | pode aparecer no meio, se a leitura for linha a linha |
| Para rodar em outra pessoa | vai o programa pronto | é preciso ter o interpretador |

Isto é uma escolha da **ferramenta**, e não da linguagem. Muitas misturam as duas coisas:
- o **Python** mais comum compila para um código intermediário (bytecode) e depois interpreta;
- os navegadores fazem o mesmo com **JavaScript**, e compilam para código de máquina os trechos mais usados, durante a execução. É a compilação *just in time*, ou JIT.

Por isso o JavaScript avisa de um erro de sintaxe na última linha **antes** de rodar a primeira.

# Do texto ao programa

## As três análises
| Análise | Pergunta | Exemplo de erro |
|---|---|---|
| **Léxica** | esta palavra existe? | `total <- 10 § 2` |
| **Sintática** | a frase está bem montada? | `total <- 10 2` |
| **Semântica** | a frase faz sentido? | `total <- 10 - "2"` |

`se professor = "Ana"` passa pelas duas primeiras. A semântica recusa, se `professor` nunca recebeu valor.

## Análise e síntese
```text
código fonte -> análise léxica, sintática e semântica -> código intermediário
código intermediário -> otimização -> geração do código final
```
A primeira parte é a **análise**, também chamada de *front-end* do compilador. A segunda é a **síntese**, o *back-end*. Aqui essas palavras não têm a ver com as partes de um site.

A [demonstração da aula](/fundamentos-da-web/linguagens-e-algoritmos/demonstracao) tem um compilador pequeno, com todas essas etapas. Escreva um programa em português e veja as palavras e as instruções.

# Algoritmos

## O que é
Um algoritmo tem passos **bem definidos**, em **ordem**, e **termina**. Pode haver vários para o mesmo problema: um é melhor quando gasta menos passos, ou quando é mais fácil de entender.

**Pseudocódigo** é a receita escrita quase em português, antes de escolher a linguagem.

## Variáveis e tipos
Uma **variável** é um nome para um valor que pode mudar. Uma **constante** não muda.

| Tipo | Exemplos | Em outras linguagens |
|---|---|---|
| número inteiro | `7` | `int` |
| número com casas | `7.5` | `float`, `double` |
| texto | `"bom dia"` | `string` |
| um caractere | `'a'` | `char`, em algumas |
| lógico | `verdadeiro`, `falso` | `bool` |

`"10"` é um texto. Para fazer contas, converta para número.

Algumas linguagens pedem o tipo, como `int idade = 7;` em Java. Outras descobrem pelo valor, como `idade = 7` em Python.

**Atribuir não é comparar.** `x <- x + 1` quer dizer: calcule a direita e guarde na esquerda.

| \ | Português | Python | JavaScript |
|---|---|---|---|
| guardar | `x <- 5` | `x = 5` | `x = 5` |
| comparar | `x = 5` | `x == 5` | `x === 5` |
| diferente | `x <> 5` | `x != 5` | `x !== 5` |

## Operadores
- **Aritméticos:** `+ - * /`, potência, divisão inteira (`div`) e resto (`mod`). 17 `div` 5 = 3, e 17 `mod` 5 = 2.
- **Relacionais:** comparam e respondem verdadeiro ou falso.
- **Lógicos:** juntam respostas.

| a | b | a **e** b | a **ou** b | **não** a |
|---|---|---|---|---|
| V | V | V | V | F |
| V | F | F | V | F |
| F | V | F | V | V |
| F | F | F | F | V |

Na dúvida sobre a ordem, use parênteses.

O computador guarda números em binário, e alguns decimais ficam aproximados: 0.1 + 0.2 aparece como 0.30000000000000004. Para dinheiro, conte em centavos.

## Decidir
```text
se media >= 5 então
  escreva "Passou"
senão
  escreva "Não passou"
fim_se
```
Só um dos caminhos roda. Quando a pergunta é "qual destes valores?", `escolha` fica mais legível que vários `se`.

## Repetir
| Estrutura | Pergunta | Roda pelo menos uma vez? | Use quando |
|---|---|---|---|
| `enquanto` | antes | não | não se sabe quantas vezes |
| `repita … até` | depois | sim | é preciso fazer para saber |
| `para` | conta sozinho | não | se sabe quantas vezes |

`enquanto` diz quando **continuar**. `até` diz quando **parar**. Trocar um pelo outro pede a condição ao contrário.

Toda repetição precisa de algo, lá dentro, que a leve ao fim.

## O mesmo programa em três linguagens
```text
soma <- 0
para i de 1 até 5 faça
  soma <- soma + i
fim_para
escreva soma
```
```python
soma = 0
for i in range(1, 6):
    soma = soma + i
print(soma)
```
```js
let soma = 0;
for (let i = 1; i <= 5; i++) {
  soma = soma + i;
}
console.log(soma);
```
Os três escrevem 15. Aprendeu a ideia numa, falta só a escrita nas outras.

# Lógica

## Deduzir e supor
Regra: **se chove, levo o guarda-chuva**.

| Sei que | Concluo | Certeza |
|---|---|---|
| chove | levo | sim |
| não levo | não chove | sim |
| levo | chove? | não: posso ter levado por outro motivo |
| não chove | não levo? | não: a regra não fala desse caso |

As duas primeiras são **deduções**. Tirar a causa a partir do efeito é um palpite: útil para procurar um defeito, mas é preciso conferir.

## Dividir o problema
- **Torre de Hanói:** para levar 3 discos, leve 2, mova o maior e leve os 2 para cima dele. O problema grande vira dois menores, do mesmo tipo.
- **Moeda falsa mais leve:** divida em **três** grupos. A balança tem três respostas: esquerda, direita e igual. Com 9 moedas, bastam 2 pesagens.
- **Jarras:** anote cada situação possível e siga sem repetir nenhuma.

# Quando der erro

## Antes de pesquisar
1. **Leia a mensagem inteira.** Ela diz o tipo, o arquivo e a linha.
2. **Reduza:** tire partes até sobrar o menor código que ainda falha. Muitas vezes a causa aparece aqui.
3. **Diga em uma frase** o que você esperava e o que aconteceu.

## Na busca
| Escreva | Para |
|---|---|
| a mensagem em inglês, com o nome da linguagem | achar mais respostas |
| sem nomes do seu projeto | não limitar a busca |
| `"frase exata"` | só páginas com a frase |
| `site:developer.mozilla.org flexbox` | um site só, sem espaço depois dos dois pontos |
| `-jquery` | tirar um termo |
| `before:2021`, `after:2024` | por data |
| `filetype:pdf` | um tipo de arquivo |

Não cole na busca, nem num chat, senhas, chaves ou dados de clientes que apareçam na mensagem.

## Perguntar a alguém
Uma boa pergunta tem: o que você quer fazer, o **menor código** que mostra o problema, a mensagem de erro em texto e o que já tentou. No Stack Overflow, procure antes se a pergunta já existe e marque a linguagem.

Copiou uma resposta? Entenda antes de usar, veja a data e a licença, e teste.

# Enganos comuns
| Costuma-se ler | O certo |
|---|---|
| JavaScript é executado à medida que é traduzido, trecho a trecho | o arquivo todo passa pela análise antes, e há compilação durante a execução |
| texto que só tem números não serve para contas | serve, depois de convertido |
| baixo nível abstrai a máquina | é o contrário: alto nível abstrai, e baixo nível expõe |
| `related:` acha termos relacionados | não consta na lista atual de operadores do Google que consultamos |

As fontes estão em [Usos práticos e fontes](#usos-praticos-e-fontes).

## Para conferir se entendeu
1. `escreva "Olá` tem erro de qual tipo?
2. Um programa que soma errado, mas roda, tem erro semântico?
3. Com 27 moedas e uma mais leve, quantas pesagens bastam?

<details>
<summary>Respostas</summary>

1. Léxico: as aspas não fecham, e a palavra não se completa.
2. Não no sentido do compilador, que não vê problema nenhum. É um erro de **lógica**: só testes o encontram.
3. Três: 27, 9, 3, 1.

</details>
