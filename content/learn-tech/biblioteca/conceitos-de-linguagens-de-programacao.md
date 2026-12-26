# Conceitos de Linguagens de Programação, de Robert W. Sebesta: aprenda a aprender linguagens

**O que é.** Um livro de faculdade, na 11ª edição: história, sintaxe, nomes e escopos, tipos, expressões, funções, objetos, concorrência e programação funcional.

**Para quem.** Quem já usa uma linguagem e vai para a segunda ou a terceira.

**O que foi lido para esta página.** Partes do capítulo 1 (critérios de avaliação), do 5 (escopo), do 7 (expressões) e do 9 (passagem de parâmetros). O resto não é avaliado aqui. Os exemplos são nossos, em JavaScript.

## A ideia central: toda facilidade tem um preço
O livro avalia linguagens por quatro critérios. Eles puxam para lados diferentes:

| Critério | Pergunta | Preço comum |
|---|---|---|
| Legibilidade | quem chega entende? | mais texto para escrever |
| Facilidade de escrita | digo muito com pouco? | atalhos que poucos conhecem |
| Confiabilidade | faz o combinado em toda situação? | verificações custam tempo |
| Custo | treinar, escrever, executar, manter | baixar um pode subir outro |

Verificar os limites de um vetor a cada acesso custa tempo e evita desastre. C escolheu a velocidade, e JavaScript, a verificação. Nenhuma está errada: os problemas são outros. Quem pergunta "**o que se ganha e o que se perde?**" sai da briga de "qual é a melhor".

## Escopo: de quem é este nome?
**Escopo estático:** olha-se **onde a função foi escrita**. **Escopo dinâmico:** olha-se **quem chamou**. Quase todas as linguagens atuais usam o estático, e há um bom motivo: dá para saber de quem é o nome só lendo o código.

```js
const cidade = 'Juiz de Fora';
function mostrar() {
  return cidade;
}
function visitar() {
  const cidade = 'Santos';
  return mostrar();
}
```

`visitar()` devolve **Juiz de Fora**. `mostrar` foi escrita ao lado da primeira `cidade`, e não importa quem a chamou. Com escopo dinâmico, seria Santos.

**Aviso sobre o livro.** Na tradução lida (11ª edição, de 2018, versão digital), o fecho da seção 5.5.7 atribui as vantagens de leitura ao escopo dinâmico. O argumento da própria seção é que elas são do **estático**.

## Exemplo completo: ler uma linguagem nova em cinco perguntas
Responda com um programa de três linhas para cada pergunta, e não pela fama. Aqui, com JavaScript.

**1. Onde vale um nome?** Dentro do bloco, com `let` e `const`. Na função inteira, com `var`.

**2. Quando o tipo é conferido?** Só ao executar. `'5' * 2` dá 10, e `'5' + 2` dá `'52'`.

**3. A função recebe cópia ou acesso?** Uma cópia da **referência**. Dá para mudar o conteúdo, e não para trocar o objeto de quem chamou:

```js
function acrescentar(lista) {
  lista.push('novo');
}
function trocar(lista) {
  lista = ['outra'];
  return lista;
}
```

Depois de `acrescentar(a)`, `a` mudou. Depois de `trocar(a)`, não.

**4. Como trata um erro?** Com `throw` e `try`. Mas dividir por zero não é erro: `1 / 0` dá `Infinity`.

**5. Em que ordem calcula?** Da esquerda para a direita, para os operandos. Isso importa quando uma função muda algo:

```js
let a = 10;
function mudar() {
  a = 20;
  return 1;
}
const primeiro = a + mudar();
a = 10;
const segundo = mudar() + a;
```

`primeiro` é **11** e `segundo` é **21**. A soma "na outra ordem" deu outro número. Em C, a ordem entre os dois lados não é garantida. **A saída não é decorar:** é não usar, na mesma conta, uma função que muda o que a conta usa.

## Passo a passo para a sua próxima linguagem
1. Responda às cinco perguntas, com código executado.
2. Escreva o que surpreendeu. É aí que você vai errar.
3. Refaça um programa seu, pequeno.
4. Leia um projeto pronto e marque o que não entendeu.
5. Pergunte de cada novidade: o que se ganha e o que se perde?

## Exercícios resolvidos
### 1. O laço que surpreende
O que dá cada lista, ao chamar as três funções?

```js
const comVar = [];
for (var i = 0; i < 3; i++) comVar.push(() => i);
const comLet = [];
for (let j = 0; j < 3; j++) comLet.push(() => j);
```

<details>
<summary>Resposta do exercício 1</summary>

`comVar` dá **3, 3, 3**, e `comLet`, **0, 1, 2**. Com `var`, há uma só variável para o laço inteiro, e ela termina em 3. Com `let`, cada volta tem a sua.

</details>

### 2. `2  3 ** 2`?**

<details>
<summary>Resposta do exercício 2</summary>

**512.** Em JavaScript, a potência agrupa pela direita: 2 ** 9. Pela esquerda, seria 8 ** 2 = 64.

</details>

### 3. `10 - 4 - 3`?

<details>
<summary>Resposta do exercício 3</summary>

**3.** A subtração agrupa pela esquerda: 6 − 3. Pela direita, daria 9.

</details>

### 4. Uma linguagem sem precedência
Em APL, todos os operadores valem o mesmo e agrupam pela direita. Quanto dá 2 × 3 + 4?

<details>
<summary>Resposta do exercício 4</summary>

2 × (3 + 4) = **14**, e não 10. "Multiplicação primeiro" é uma escolha de cada linguagem, e não uma lei.

</details>

### 5. `g` roda?
`f() && g()`, com `f()` falsa.

<details>
<summary>Resposta do exercício 5</summary>

Não. É o **curto-circuito**: o resultado já está decidido. Por isso `usuario && usuario.nome` não quebra sem usuário.

</details>

### 6. A busca que não quebra
Por que a ordem importa em `i < lista.length && lista[i].nome !== alvo`?

<details>
<summary>Resposta do exercício 6</summary>

Porque a primeira parte protege a segunda. Invertida, ela lê `.nome` de uma casa que não existe, e dá erro quando o alvo não está na lista.

</details>

### 7. Dois nomes, uma caixa
`const b = a; b.total = 0;`. O que houve com `a.total`?

<details>
<summary>Resposta do exercício 7</summary>

Virou 0 também. São **apelidos** do mesmo objeto. Eles atrapalham a leitura, porque a mudança aparece longe de onde foi feita. Se quer uma cópia, faça `{ ...a }`, e lembre que ela é rasa.

</details>

### 8. Esta função é confiável?

```js
let desconto = 0.1;
const preco = (valor) => valor * (1 - desconto);
```

<details>
<summary>Resposta do exercício 8</summary>

A mesma chamada pode dar resultados diferentes: `preco(100)` é 90 e, depois de `desconto = 0.2`, é 80. Receba o desconto como parâmetro, e a resposta passa a depender só do que se vê.

</details>

### 9. Escolha
Um script de uma tarde e um sistema de hospital. Que critério pesa mais em cada um?

<details>
<summary>Resposta do exercício 9</summary>

No script, a facilidade de escrita. No hospital, a confiabilidade, e depois a legibilidade, porque muita gente vai mantê-lo por anos.

</details>

### Uma lição para todas
Na dúvida, ponha parênteses. Quem lê não deveria precisar da tabela de precedência.

## Onde encontrar
Robert W. Sebesta, editora Bookman. Lemos a 11ª edição brasileira, de 2018, ISBN 978-85-8260-469-4. A obra original está na [página da Pearson](https://www.pearson.com/en-gb/subject-catalog/p/concepts-of-programming-languages-global-edition/P200000007241/9781292446905), hoje na 12ª edição, em inglês.

## Para fazer hoje
- [ ] Respondi às cinco perguntas para duas linguagens, executando o código.
