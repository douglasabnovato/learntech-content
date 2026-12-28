# Contar sem listar

As fichas da festa terão um código: duas letras e dois números, como `QJ47`. Dá para vender 50 mil sem repetir? Ninguém vai escrever todas para descobrir.

## A ideia central: escolha por escolha, multiplicando

Se há 26 opções para a primeira letra e, **para cada uma**, 26 para a segunda, são 26 × 26 pares. Siga até o fim:

> 26 × 26 × 10 × 10 = **67.600** códigos. Dá.

É o **princípio da multiplicação**. Quase toda conta de contagem sai dele e de duas perguntas. Na tabela, n é quantas opções há, p é quantas você escolhe, e p! é p × (p − 1) × … × 1:

| | A ordem importa | A ordem não importa |
|---|---|---|
| **Pode repetir** | senha: n × n × … = nᵖ | sabores: ver adiante |
| **Não pode repetir** | pódio: n × (n−1) × … | equipe: pódio ÷ p! |

Os nomes tradicionais são arranjo, permutação e combinação. As duas perguntas valem mais que os nomes.

## Exemplo completo: diretoria ou equipe?
Dez voluntários. Escolher **três**:

- **com cargos** (caixa, som, segurança): 10 × 9 × 8 = 720. Trocar as pessoas de cargo muda o resultado.
- **para a mesma tarefa** (montar a barraca): Ana, Beto e Caio são a mesma equipe em qualquer ordem. Cada equipe foi contada 3 × 2 × 1 = 6 vezes. 720 ÷ 6 = 120.

O produto 3 × 2 × 1 se escreve **3!**, "três fatorial". Por convenção, 0! = 1: há um jeito só de pôr ninguém em fila.

Não acredite na fórmula. Mande contar um por um:

```js
let cargos = 0, equipes = 0;
for (let a = 1; a <= 10; a++)
  for (let b = 1; b <= 10; b++)
    for (let c = 1; c <= 10; c++) {
      if (a !== b && a !== c && b !== c) cargos++;
      if (a < b && b < c) equipes++;
    }
console.log(cargos, equipes, cargos / equipes);
```
```tela
720 120 6
```

A condição `a < b && b < c` guarda uma só ordem de cada equipe.

## Quando algo se repete
- **Letras iguais.** ARRAIAL tem 7 letras: três A, dois R, I e L. Trocar um A por outro não muda nada. 7! ÷ (3! × 2!) = 5.040 ÷ 12 = **420** ordens.
- **Em roda.** Quatro pessoas na quadrilha, em círculo: girar todo mundo não muda quem está à direita de quem. 4! ÷ 4 = **6**.
- **Sabores.** Oito pastéis, de três sabores, em qualquer mistura. Desenhe 8 bolinhas e 2 barras que separam os sabores: `ooo|oo|ooo`. São 10 lugares, e você escolhe quais 2 são barras: 10 × 9 ÷ 2 = **45**.

```js
let misturas = 0;
for (let carne = 0; carne <= 8; carne++)
  for (let queijo = 0; carne + queijo <= 8; queijo++) misturas++;
console.log(misturas);
```
```tela
45
```

O sabor que falta, palmito, é o que sobra até 8. Por isso bastam dois laços.

## Mais pombos que casas
Com 13 pessoas, duas fazem aniversário no mesmo mês. Não é provável: é **certo**. Há 12 meses e 13 pessoas.

É o **princípio da casa dos pombos**: se há mais coisas que lugares, algum lugar fica com pelo menos duas. Ele não diz qual, só que existe. E muda a pergunta de "será que repete?" para "o que faço quando repetir?".

## Cuidado com o material
O material do curso diz que 62⁶, o número de senhas de 6 letras e números, passa de 60 bilhões. A conta dá 56.800.235.584: **menos** de 57 bilhões. A ordem de grandeza está certa, o número não. Potência se confere em um segundo:

```js
console.log(62 ** 6);
console.log(62 ** 8 / 62 ** 6);
```
```tela
56800235584
3844
```

Duas letras a mais multiplicam por 3.844. Entre senhas **sorteadas**, a mais longa ganha. Repetir a mesma letra doze vezes também é longo, e é fácil de adivinhar.

## Passo a passo
1. Escreva **um** resultado de exemplo.
2. Troque dois itens de lugar. Virou outro resultado? Então a ordem importa.
3. Pergunte se pode repetir.
4. Multiplique escolha por escolha, começando pela mais presa.
5. Cada resultado foi contado o mesmo número de vezes? Divida por esse número. Só alguns se repetiram? Tire os repetidos, como no [capítulo 1](/disciplinas/matematica-e-logica/quem-esta-em-cada-lista).
6. Faça um caso pequeno à mão, ou com um laço.

## Para fazer hoje
- [ ] Contei quantos códigos cabem num formato que uso, e quando ele acaba.
