# Teste de mesa: a lógica no papel, antes do computador

**O que é.** Fazer o papel do computador, com papel e lápis: uma linha por passo, uma coluna por variável.

**Para quem.** Quem nunca programou, ou programa por tentativa.

**O que foi lido.** Só a lista de temas de um curso de extensão a distância, de 100 horas, feito de abril a agosto de 2012: descrição narrativa, fluxograma e pseudocódigo. Os exemplos e os exercícios são nossos.

## A ideia central: acompanhe o valor, e não a intenção
Quem escreveu o programa lê o que **quis** dizer. O computador faz o que está escrito. O teste de mesa obriga você a ler como ele: anote cada valor na hora em que muda, sem pular passo. O erro aparece na primeira linha que surpreende.

## Três jeitos de escrever a mesma ideia
**Narrativa:** "Some os preços. Se passar de 100, tire 10%."

**Fluxograma:** entrada → somar → *passou de 100?* → sim: desconto → saída.

**Pseudocódigo:**

```text
total <- 0
para cada preco em precos faça
    total <- total + preco
fim-para
se total > 100 então
    total <- total * 0,90
fim-se
escreva total
```

A narrativa ajuda a conversar; o fluxograma mostra os caminhos; o pseudocódigo quase vira programa.

## Exemplo completo: o desconto da loja
Preços: 40, 35 e 45.

| Passo | preco | total |
|---|---|---|
| início | | 0 |
| 1 | 40 | 40 |
| 2 | 35 | 75 |
| 3 | 45 | 120 |
| 120 > 100? sim | | **108** |

Funcionou. Agora o limite, que é onde os erros moram:

| Compra | Passou de 100? | Paga |
|---|---|---|
| 100 | não | 100 |
| 105 | sim | 94,50 |

Quem gasta **mais** paga **menos**. O programa está certo, e a regra é que está estranha. O teste de mesa faz essa pergunta antes do cliente.

## Segundo exemplo: o caixa que entrega notas
Um caixa tem notas de 50, 20 e 10. Quantas entregar?

```text
se valor resto 10 <> 0 então
    escreva "valor impossível"
senão
    para cada nota em [50, 20, 10] faça
        quantidade <- valor div nota
        valor <- valor resto nota
        escreva quantidade, nota
    fim-para
fim-se
```

Com 180:

| nota | quantidade | sobra |
|---|---|---|
| 50 | 3 | 30 |
| 20 | 1 | 10 |
| 10 | 1 | 0 |

São 5 notas. Em JavaScript:

```js
function notas(valor) {
  if (!Number.isInteger(valor) || valor < 0 || valor % 10 !== 0) return null;
  const resultado = {};
  for (const nota of [50, 20, 10]) {
    resultado[nota] = Math.floor(valor / nota);
    valor = valor % nota;
  }
  return resultado;
}
```

## Vale a pena hoje?
Sim. A lógica não envelhece, e o papel mostra o caminho inteiro de uma vez. Depois, junte o teste automático: cada linha da sua mesa vira um teste que o computador repete por você.

## Exercícios resolvidos
### 1. Na loja do exemplo, quanto paga quem leva 80 e 50?

<details>
<summary>Resposta do exercício 1</summary>

O total vai de 0 a 80 e a 130. 130 passa de 100: 130 × 0,90 = **117**.

</details>

### 2. Até que valor compensa gastar mais só para ganhar o desconto?

<details>
<summary>Resposta do exercício 2</summary>

Até **111,11**: 90% disso são 99,999, um pouco menos que 100. De 100,01 a 111,11, a pessoa leva mais e paga menos do que quem gastou 100.

</details>

### 3. Mude a regra para isso não acontecer

<details>
<summary>Resposta do exercício 3</summary>

Dê o desconto só na parte que passa de 100:

```js
function comDesconto(total) {
  return total > 100 ? total - (total - 100) * 0.1 : total;
}
```

105 paga **104,50**, e 120 paga **118**. Quem gasta mais sempre paga mais.

</details>

### 4. O cliente diz "a partir de 100". O que muda?

<details>
<summary>Resposta do exercício 4</summary>

O sinal: `>` vira `>=`, e a compra de 100 ganha o desconto. "Passar de" e "a partir de" são regras diferentes. Pergunte antes de escrever.

</details>

### 5. Quantas notas o caixa entrega para 290?

<details>
<summary>Resposta do exercício 5</summary>

5 de 50, sobram 40; 2 de 20, sobra 0; nenhuma de 10. São **7 notas**.

</details>

### 6. O que `notas(185)` devolve? E `notas(0)`?

<details>
<summary>Resposta do exercício 6</summary>

`null`: 185 não é múltiplo de 10. Já o zero passa na conferência e devolve zero de cada nota. Decida se isso é o que você quer: talvez o caixa deva recusar.

</details>

### 7. O caixa ficou sem notas de 10. O mesmo método funciona para 80?

<details>
<summary>Resposta do exercício 7</summary>

**Não.** Ele pega uma de 50, sobram 30; uma de 20, sobram 10; e para. Mas 80 é possível: quatro de 20. Pegar sempre a maior nota é rápido e nem sempre acha a resposta. É preciso tentar com menos notas de 50:

```js
function so50e20(valor) {
  for (let c = Math.floor(valor / 50); c >= 0; c--) {
    const resto = valor - c * 50;
    if (resto % 20 === 0) return { 50: c, 20: resto / 20 };
  }
  return null;
}
```

</details>

### 8. Só com notas de 50 e 20, que múltiplos de 10 são impossíveis?

<details>
<summary>Resposta do exercício 8</summary>

Só **10 e 30**. Com 20 e 50, dá para fazer 20, 40, 50, 60 e 70. Daí em diante, basta somar notas de 20 a um deles.

</details>

### 9. O que este laço escreve?

```text
i <- 1
enquanto i <> 10 faça
    escreva i
    i <- i + 2
fim-enquanto
```

<details>
<summary>Resposta do exercício 9</summary>

1, 3, 5, 7, 9, 11, 13… e **não para**: `i` pula o 10. A mesa mostra isso na sexta linha. Troque `<>` por `<`, e ele para depois do 9.

</details>

### 10. Para trocar os valores de `a` e `b`, alguém escreveu `a <- b` e depois `b <- a`. Com 3 e 5, o que acontece?

<details>
<summary>Resposta do exercício 10</summary>

| Passo | a | b |
|---|---|---|
| início | 3 | 5 |
| `a <- b` | 5 | 5 |
| `b <- a` | 5 | 5 |

O 3 se perdeu. Guarde-o antes: `guarda <- a`, `a <- b`, `b <- guarda`.

</details>

## Para fazer hoje
- [ ] Fiz o teste de mesa de uma compra de 130 e conferi rodando o código.
- [ ] Testei o valor exato do limite num programa meu.
- [ ] Transformei uma linha da mesa num teste automático.
